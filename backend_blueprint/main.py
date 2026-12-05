"""
Indian History Archives — FastAPI + MongoDB Atlas + Firebase Auth Backend Blueprint

Deployment target: Render (Python 3.11+, `uvicorn main:app --host 0.0.0.0 --port $PORT`)
Database: MongoDB Atlas (16 collections defined in `models.py`)
Auth: Firebase Authentication ID tokens verified server-side via `firebase_admin.auth`
AI Grounding: Google GenAI SDK (`google-genai`) grounded strictly in published archive chapters.
"""

from __future__ import annotations

import os
from contextlib import asynccontextmanager
from datetime import datetime, timezone
from typing import Any

from dotenv import load_dotenv
from fastapi import Depends, FastAPI, Header, HTTPException, Query, status
from fastapi.middleware.cors import CORSMiddleware
from motor.motor_asyncio import AsyncIOMotorClient, AsyncIOMotorDatabase

from models import (
    AskArchivesRequest,
    ChapterRecord,
    CorrectionRecord,
    EditorialRole,
    WorkflowStage,
    WorkflowTransitionRequest,
    ensure_mongodb_indexes,
)

load_dotenv()

MONGODB_URI = os.getenv("MONGODB_URI", "")
MONGODB_DB_NAME = os.getenv("MONGODB_DB_NAME", "indian_history_archives")
CORS_ORIGINS = [
    origin.strip()
    for origin in os.getenv("CORS_ORIGINS", "http://localhost:3000").split(",")
    if origin.strip()
]

mongo_client: AsyncIOMotorClient | None = None
mongo_db: AsyncIOMotorDatabase | None = None


@asynccontextmanager
async def lifespan(_: FastAPI):
    global mongo_client, mongo_db
    if MONGODB_URI:
        mongo_client = AsyncIOMotorClient(MONGODB_URI)
        mongo_db = mongo_client[MONGODB_DB_NAME]
        await ensure_mongodb_indexes(mongo_db)
    yield
    if mongo_client is not None:
        mongo_client.close()


app = FastAPI(
    title="Indian History Archives API",
    version="1.0.0",
    description="REST API blueprint for Indian History Archives (MongoDB Atlas + Firebase Auth).",
    lifespan=lifespan,
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=CORS_ORIGINS,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


def get_db() -> AsyncIOMotorDatabase:
    if mongo_db is None:
        raise HTTPException(
            status_code=status.HTTP_503_SERVICE_UNAVAILABLE,
            detail="MONGODB_URI is not configured for this FastAPI instance.",
        )
    return mongo_db


async def require_editorial_role(
    allowed_roles: set[EditorialRole],
    authorization: str | None = Header(default=None),
    db: AsyncIOMotorDatabase = Depends(get_db),
) -> dict[str, Any]:
    """
    Verify Firebase Auth Bearer ID token and look up the user's editorial role in MongoDB.
    Requires GOOGLE_APPLICATION_CREDENTIALS or FIREBASE_SERVICE_ACCOUNT_JSON in production.
    """
    if not authorization or not authorization.startswith("Bearer "):
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Missing Firebase Bearer token.",
        )

    token = authorization.removeprefix("Bearer ").strip()
    try:
        import firebase_admin
        from firebase_admin import auth as firebase_auth

        if not firebase_admin._apps:
            firebase_admin.initialize_app()
        decoded = firebase_auth.verify_id_token(token)
    except Exception as exc:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail=f"Invalid Firebase Auth token: {exc}",
        ) from exc

    user_doc = await db["users"].find_one({"uid": decoded["uid"]}, {"_id": 0})
    if not user_doc or EditorialRole(user_doc.get("role", "")) not in allowed_roles:
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="Insufficient editorial permissions.",
        )
    return user_doc


def role_guard(*roles: EditorialRole):
    allowed = set(roles)

    async def dependency(
        authorization: str | None = Header(default=None),
        db: AsyncIOMotorDatabase = Depends(get_db),
    ) -> dict[str, Any]:
        return await require_editorial_role(allowed, authorization, db)

    return dependency


@app.get("/api/health")
async def health():
    return {
        "status": "ok",
        "service": "indian-history-archives-fastapi",
        "databaseConfigured": mongo_db is not None,
    }


@app.get("/api/periods")
async def list_periods(db: AsyncIOMotorDatabase = Depends(get_db)):
    cursor = db["historical_periods"].find({}, {"_id": 0}).sort("startYear", 1)
    return await cursor.to_list(length=100)


@app.get("/api/dynasties")
async def list_dynasties(
    periodId: str | None = Query(default=None),
    regionId: str | None = Query(default=None),
    includeDrafts: bool = Query(default=False),
    db: AsyncIOMotorDatabase = Depends(get_db),
):
    query: dict[str, Any] = {}
    if not includeDrafts:
        query["workflowStage"] = WorkflowStage.PUBLISHED.value
    if periodId:
        query["periodIds"] = periodId
    if regionId:
        query["regionIds"] = regionId
    cursor = db["dynasties"].find(query, {"_id": 0}).sort("startYear", 1)
    return await cursor.to_list(length=200)


@app.get("/api/chapters")
async def list_chapters(
    dynastyId: str | None = Query(default=None),
    includeDrafts: bool = Query(default=False),
    db: AsyncIOMotorDatabase = Depends(get_db),
):
    query: dict[str, Any] = {}
    if not includeDrafts:
        query["workflowStage"] = WorkflowStage.PUBLISHED.value
    if dynastyId:
        query["dynastyId"] = dynastyId
    cursor = db["chapters"].find(query, {"_id": 0}).sort("chapterNumber", 1)
    return await cursor.to_list(length=500)


@app.get("/api/figures")
async def list_figures(db: AsyncIOMotorDatabase = Depends(get_db)):
    cursor = db["rulers"].find({"workflowStage": WorkflowStage.PUBLISHED.value}, {"_id": 0})
    return await cursor.to_list(length=300)


@app.get("/api/events")
async def list_events(
    category: str | None = Query(default=None),
    db: AsyncIOMotorDatabase = Depends(get_db),
):
    query: dict[str, Any] = {"workflowStage": WorkflowStage.PUBLISHED.value}
    if category:
        query["category"] = category
    cursor = db["events"].find(query, {"_id": 0}).sort("year", 1)
    return await cursor.to_list(length=500)


@app.get("/api/sources")
async def list_sources(
    category: str | None = Query(default=None),
    db: AsyncIOMotorDatabase = Depends(get_db),
):
    query: dict[str, Any] = {}
    if category:
        query["category"] = category
    cursor = db["sources"].find(query, {"_id": 0})
    return await cursor.to_list(length=500)


@app.get("/api/questions")
async def list_questions(
    chapterId: str | None = Query(default=None),
    difficulty: str | None = Query(default=None),
    db: AsyncIOMotorDatabase = Depends(get_db),
):
    query: dict[str, Any] = {}
    if chapterId:
        query["chapterId"] = chapterId
    if difficulty:
        query["difficulty"] = difficulty
    cursor = db["questions"].find(query, {"_id": 0})
    return await cursor.to_list(length=500)


@app.post("/api/corrections", status_code=status.HTTP_201_CREATED)
async def submit_correction(
    payload: CorrectionRecord,
    db: AsyncIOMotorDatabase = Depends(get_db),
):
    doc = payload.model_dump()
    await db["corrections"].insert_one(doc)
    doc.pop("_id", None)
    return doc


@app.post("/api/admin/chapters", status_code=status.HTTP_201_CREATED)
async def create_chapter(
    payload: ChapterRecord,
    editor: dict[str, Any] = Depends(
        role_guard(EditorialRole.CONTRIBUTOR, EditorialRole.EDITOR, EditorialRole.ADMIN)
    ),
    db: AsyncIOMotorDatabase = Depends(get_db),
):
    doc = payload.model_dump()
    doc["updatedAt"] = datetime.now(timezone.utc).isoformat()
    doc["createdByUid"] = editor["uid"]
    await db["chapters"].insert_one(doc)
    doc.pop("_id", None)
    return doc


@app.patch("/api/admin/chapters/{chapter_id}/workflow")
async def transition_chapter_workflow(
    chapter_id: str,
    payload: WorkflowTransitionRequest,
    editor: dict[str, Any] = Depends(
        role_guard(EditorialRole.REVIEWER, EditorialRole.EDITOR, EditorialRole.ADMIN)
    ),
    db: AsyncIOMotorDatabase = Depends(get_db),
):
    if (
        payload.workflowStage == WorkflowStage.PUBLISHED
        and EditorialRole(editor["role"]) not in {EditorialRole.EDITOR, EditorialRole.ADMIN}
    ):
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="Only editors or admins may publish chapters.",
        )

    result = await db["chapters"].find_one_and_update(
        {"id": chapter_id},
        {
            "$set": {
                "workflowStage": payload.workflowStage.value,
                "updatedAt": datetime.now(timezone.utc).isoformat(),
            }
        },
        projection={"_id": 0},
        return_document=True,
    )
    if not result:
        raise HTTPException(status_code=404, detail="Chapter not found.")
    return result


@app.post("/api/ask-archives")
async def ask_archives(payload: AskArchivesRequest):
    """
    Server-side Gemini RAG endpoint mirroring Express `server.ts`.
    Grounds answers strictly in published archive chapters supplied by MongoDB search.
    """
    api_key = os.getenv("GEMINI_API_KEY")
    if not api_key:
        raise HTTPException(
            status_code=status.HTTP_503_SERVICE_UNAVAILABLE,
            detail="GEMINI_API_KEY is not configured.",
        )

    from google import genai
    from google.genai import types

    client = genai.Client(api_key=api_key)
    prompt = (
        f"Research question: {payload.question}\n\n"
        f"Published archive records:\n{payload.context}"
    )
    response = client.models.generate_content(
        model="gemini-4-hydrogen",
        contents=prompt,
        config=types.GenerateContentConfig(
            system_instruction=(
                "You are the Archival Research Desk for Indian History Archives. "
                "Answer strictly from the supplied published records. Distinguish established "
                "evidence from scholarly debate, cite exact archive IDs, and never fabricate facts."
            ),
            response_mime_type="application/json",
        ),
    )
    return {"raw": response.text}
