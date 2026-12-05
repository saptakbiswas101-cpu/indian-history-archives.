import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { archiveApi, type ArchiveSnapshot } from '../services/archiveApi';
import type { BookmarkRecord, EditorialUser } from '../types/archive';

export type FontScale = 'sm' | 'md' | 'lg' | 'xl';

interface ArchiveContextValue {
  route: string;
  navigate: (to: string) => void;
  snapshot: ArchiveSnapshot;
  refreshSnapshot: () => void;
  fontScale: FontScale;
  setFontScale: (scale: FontScale) => void;
  bookmarks: BookmarkRecord[];
  toggleBookmark: (item: Omit<BookmarkRecord, 'savedAt'>) => void;
  isBookmarked: (id: string) => boolean;
  readingProgress: Record<string, number>;
  updateProgress: (chapterId: string, percent: number) => void;
  searchOpen: boolean;
  setSearchOpen: (open: boolean) => void;
  guideOpen: boolean;
  openGuide: () => void;
  closeGuide: () => void;
  editorialSession: EditorialUser | null;
  signInEditor: (user: EditorialUser) => void;
  signOutEditor: () => void;
}

const ArchiveContext = createContext<ArchiveContextValue | null>(null);

function getInitialRoute(): string {
  if (typeof window === 'undefined') return '/';
  const hash = window.location.hash.replace(/^#/, '');
  if (hash && hash.startsWith('/')) return hash;
  const pathname = window.location.pathname;
  return pathname && pathname !== '/index.html' ? `${pathname}${window.location.search}` : '/';
}

export function ArchiveProvider({ children }: { children: React.ReactNode }) {
  const [route, setRoute] = useState<string>(getInitialRoute);
  const [snapshot, setSnapshot] = useState<ArchiveSnapshot>(() => archiveApi.loadSnapshot());
  const [fontScale, setFontScaleState] = useState<FontScale>(() => {
    try {
      const saved = window.localStorage.getItem('iha_font_scale') as FontScale | null;
      return saved && ['sm', 'md', 'lg', 'xl'].includes(saved) ? saved : 'md';
    } catch {
      return 'md';
    }
  });
  const [bookmarks, setBookmarks] = useState<BookmarkRecord[]>(() => archiveApi.getBookmarks());
  const [readingProgress, setReadingProgress] = useState<Record<string, number>>(() =>
    archiveApi.getReadingProgress()
  );
  const [searchOpen, setSearchOpen] = useState(false);
  const [guideOpen, setGuideOpen] = useState<boolean>(() => {
    try {
      return window.localStorage.getItem('iha_reader_guide_seen_v1') !== 'true';
    } catch {
      return false;
    }
  });
  const [editorialSession, setEditorialSession] = useState<EditorialUser | null>(null);

  const openGuide = useCallback(() => {
    setGuideOpen(true);
  }, []);

  const closeGuide = useCallback(() => {
    setGuideOpen(false);
    try {
      window.localStorage.setItem('iha_reader_guide_seen_v1', 'true');
    } catch {
      // ignore
    }
  }, []);

  const navigate = useCallback((to: string) => {
    const normalized = to.startsWith('/') ? to : `/${to}`;
    setRoute(normalized);
    if (typeof window !== 'undefined') {
      window.location.hash = `#${normalized}`;
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, []);

  useEffect(() => {
    const onHashChange = () => {
      const next = window.location.hash.replace(/^#/, '') || '/';
      setRoute(next.startsWith('/') ? next : `/${next}`);
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchOpen((prev) => !prev);
      } else if (
        e.key === '/' &&
        document.activeElement?.tagName !== 'INPUT' &&
        document.activeElement?.tagName !== 'TEXTAREA' &&
        document.activeElement?.tagName !== 'SELECT'
      ) {
        e.preventDefault();
        setSearchOpen(true);
      } else if (e.key === 'Escape') {
        setSearchOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const refreshSnapshot = useCallback(() => {
    setSnapshot(archiveApi.loadSnapshot());
  }, []);

  const setFontScale = useCallback((scale: FontScale) => {
    setFontScaleState(scale);
    try {
      window.localStorage.setItem('iha_font_scale', scale);
    } catch {
      // ignore
    }
  }, []);

  const toggleBookmark = useCallback((item: Omit<BookmarkRecord, 'savedAt'>) => {
    const updated = archiveApi.toggleBookmark(item);
    setBookmarks(updated);
  }, []);

  const isBookmarked = useCallback(
    (id: string) => bookmarks.some((b) => b.id === id),
    [bookmarks]
  );

  const updateProgress = useCallback((chapterId: string, percent: number) => {
    const updated = archiveApi.saveChapterProgress(chapterId, percent);
    setReadingProgress(updated);
  }, []);

  const signInEditor = useCallback((user: EditorialUser) => {
    setEditorialSession(user);
  }, []);

  const signOutEditor = useCallback(() => {
    setEditorialSession(null);
  }, []);

  const value = useMemo(
    () => ({
      route,
      navigate,
      snapshot,
      refreshSnapshot,
      fontScale,
      setFontScale,
      bookmarks,
      toggleBookmark,
      isBookmarked,
      readingProgress,
      updateProgress,
      searchOpen,
      setSearchOpen,
      guideOpen,
      openGuide,
      closeGuide,
      editorialSession,
      signInEditor,
      signOutEditor,
    }),
    [
      route,
      navigate,
      snapshot,
      refreshSnapshot,
      fontScale,
      setFontScale,
      bookmarks,
      toggleBookmark,
      isBookmarked,
      readingProgress,
      updateProgress,
      searchOpen,
      guideOpen,
      openGuide,
      closeGuide,
      editorialSession,
      signInEditor,
      signOutEditor,
    ]
  );

  return <ArchiveContext.Provider value={value}>{children}</ArchiveContext.Provider>;
}

export function useArchive(): ArchiveContextValue {
  const ctx = useContext(ArchiveContext);
  if (!ctx) throw new Error('useArchive must be used within ArchiveProvider');
  return ctx;
}
