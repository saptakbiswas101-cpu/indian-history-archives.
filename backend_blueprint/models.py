"""
Indian History Archives — Pydantic Schemas & MongoDB Atlas 16-Collection Index Blueprint

This module mirrors the exact TypeScript data model in `src/types/archive.ts` so the
React frontend can switch from the local archival adapter to a live FastAPI + MongoDB
Atlas deployment without reshaping API payloads.
"""

from __future__ import annotations

from datetime import datetime, timezone
from enum import Enum
from typing import Any, Literal, Optional
from pydantic import BaseModel, Field


class WorkflowStage(str, Enum):
    DRAFT = "draft"
    RESEARCH_REVIEW = "research_review"
    CITATION_CHECK = "citation_check"
    EDITORIAL_APPROVAL = "editorial_approval"
    PUBLISHED = "published"
    REVISION_REQUESTED = "revision_requested"


class EpistemicStatus(str, Enum):
    ESTABLISHED_EVIDENCE = "established_evidence"
    SCHOLARLY_INTERPRETATION = "scholarly_interpretation"
    DISPUTED_CLAIM = "disputed_claim"
    TRADITIONAL_ACCOUNT = "traditional_account"
    UNCERTAIN_CHRONOLOGY = "uncertain_chronology"


class EditorialRole(str, Enum):
    CONTRIBUTOR = "contributor"
    EDITOR = "editor"
    REVIEWER = "reviewer"
    ADMIN = "admin"


# All 16 canonical MongoDB Atlas collections
COLLECTIONS: dict[str, str] = {
    "historical_periods": "historical_periods",
    "regions": "regions",
    "dynasties": "dynasties",
    "rulers": "rulers",
    "chapters": "chapters",
    "events": "events",
    "places": "places",
    "sources": "sources",
    "citations": "citations",
    "questions": "questions",
    "maps": "maps",
    "relationships": "relationships",
    "media": "media",
    "users": "users",
    "bookmarks": "bookmarks",
    "corrections": "corrections",
}


class ChapterSectionModel(BaseModel):
    id: str
    heading: str
    paragraphs: list[str]
    pullQuote: Optional[dict[str, str]] = None
    citationIds: list[str] = Field(default_factory=list)


class ChapterRecord(BaseModel):
    id: str
    dynastyId: str
    periodId: str
    regionIds: list[str]
    chapterNumber: int
    title: str
    subtitle: str
    readingMinutes: int
    dateRange: str
    workflowStage: WorkflowStage = WorkflowStage.DRAFT
    epistemicStatus: EpistemicStatus = EpistemicStatus.ESTABLISHED_EVIDENCE
    summary: str
    keyDates: list[dict[str, str]] = Field(default_factory=list)
    keyPersonalities: list[str] = Field(default_factory=list)
    primaryEvidence: list[dict[str, str]] = Field(default_factory=list)
    scholarlyDebates: list[str] = Field(default_factory=list)
    sections: list[ChapterSectionModel] = Field(default_factory=list)
    sourceIds: list[str] = Field(default_factory=list)
    updatedAt: str = Field(default_factory=lambda: datetime.now(timezone.utc).isoformat())


class CorrectionRecord(BaseModel):
    id: str
    targetType: Literal["chapter", "dynasty", "figure", "event", "source", "map"]
    targetId: str
    targetTitle: str
    submittedBy: str
    email: Optional[str] = None
    category: Literal[
        "chronology",
        "citation",
        "terminology",
        "epistemic_label",
        "geography",
        "general",
    ]
    note: str
    proposedSource: Optional[str] = None
    status: Literal["open", "under_review", "resolved", "declined"] = "open"
    createdAt: str = Field(default_factory=lambda: datetime.now(timezone.utc).isoformat())


class WorkflowTransitionRequest(BaseModel):
    workflowStage: WorkflowStage
    note: str = ""


class AskArchivesRequest(BaseModel):
    question: str = Field(..., min_length=3, max_length=1200)
    context: list[dict[str, Any]] = Field(default_factory=list)


async def ensure_mongodb_indexes(db: Any) -> None:
    """Create recommended indexes across all 16 MongoDB Atlas collections."""
    await db["historical_periods"].create_index("id", unique=True)
    await db["regions"].create_index("id", unique=True)
    await db["dynasties"].create_index("id", unique=True)
    await db["dynasties"].create_index([("periodIds", 1), ("regionIds", 1), ("workflowStage", 1)])
    await db["rulers"].create_index("id", unique=True)
    await db["rulers"].create_index([("dynastyId", 1), ("workflowStage", 1)])
    await db["chapters"].create_index("id", unique=True)
    await db["chapters"].create_index([("dynastyId", 1), ("chapterNumber", 1)])
    await db["chapters"].create_index([("title", "text"), ("summary", "text")])
    await db["events"].create_index("id", unique=True)
    await db["events"].create_index([("year", 1), ("category", 1)])
    await db["places"].create_index("id", unique=True)
    await db["sources"].create_index("id", unique=True)
    await db["sources"].create_index("category")
    await db["citations"].create_index("id", unique=True)
    await db["questions"].create_index("id", unique=True)
    await db["questions"].create_index([("chapterId", 1), ("difficulty", 1)])
    await db["maps"].create_index("id", unique=True)
    await db["relationships"].create_index("id", unique=True)
    await db["media"].create_index("id", unique=True)
    await db["users"].create_index("uid", unique=True)
    await db["bookmarks"].create_index([("userUid", 1), ("itemId", 1)], unique=True)
    await db["corrections"].create_index([("status", 1), ("createdAt", -1)])
