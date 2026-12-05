import { useEffect, useState } from 'react';
import { ArchiveProvider, useArchive } from './context/ArchiveContext';
import { Layout } from './components/Layout';
import { GlobalSearchModal } from './components/GlobalSearchModal';
import { ArchiveGuideModal } from './components/ArchiveGuideModal';
import { HomeView } from './views/HomeView';
import { HistoryLibraryView } from './views/HistoryLibraryView';
import { PeriodDetailView } from './views/PeriodDetailView';
import { DynastiesDirectoryView } from './views/DynastiesDirectoryView';
import { DynastyDetailView } from './views/DynastyDetailView';
import { ChapterReaderView } from './views/ChapterReaderView';
import { FiguresDirectoryView, FigureDetailView } from './views/FiguresView';
import { EventsView } from './views/EventsView';
import { TimelineView } from './views/TimelineView';
import { MapsView } from './views/MapsView';
import { ResearchLibraryView } from './views/ResearchLibraryView';
import { QuestionBankView } from './views/QuestionBankView';
import { AskArchivesView } from './views/AskArchivesView';
import { AboutArchiveView } from './views/AboutArchiveView';
import { AdminDashboardView } from './views/AdminDashboardView';

interface ParsedRoute {
  pathname: string;
  segments: string[];
  params: URLSearchParams;
}

function parseRoute(rawRoute: string): ParsedRoute {
  const [rawPath, rawQuery = ''] = rawRoute.split('?');
  const cleanedPath = rawPath.replace(/\/+$/, '') || '/';
  const segments = cleanedPath === '/' ? [] : cleanedPath.slice(1).split('/').map(decodeURIComponent);
  return {
    pathname: cleanedPath,
    segments,
    params: new URLSearchParams(rawQuery),
  };
}

function ArchiveRouter() {
  const { route, snapshot } = useArchive();
  const { segments, params } = parseRoute(route);

  const root = segments[0] ?? '';
  const subId = segments[1] ?? '';

  useEffect(() => {
    const base = 'Indian History Archives';
    let title = `${base} — Discover. Document. Preserve.`;

    if (root === 'library' && subId) {
      const p = snapshot.periods.find((item) => item.id === subId);
      title = p ? `${p.name} — ${base}` : `History Library — ${base}`;
    } else if (root === 'library') {
      title = `History Library — ${base}`;
    } else if (root === 'dynasties' && subId) {
      const d = snapshot.dynasties.find((item) => item.id === subId);
      title = d ? `${d.name} — ${base}` : `Dynasties & Kingdoms — ${base}`;
    } else if (root === 'dynasties') {
      title = `Dynasties & Kingdoms — ${base}`;
    } else if (root === 'chapters' && subId) {
      const ch = snapshot.chapters.find((item) => item.id === subId);
      title = ch ? `${ch.title} — ${base}` : `Chapter Reader — ${base}`;
    } else if (root === 'figures' && subId) {
      const fig = snapshot.figures.find((item) => item.id === subId);
      title = fig ? `${fig.fullName} — ${base}` : `Historical Figures — ${base}`;
    } else if (root === 'figures') {
      title = `Historical Figures — ${base}`;
    } else if (root === 'events') {
      title = `Historical Events — ${base}`;
    } else if (root === 'timeline') {
      title = `Historical Timeline — ${base}`;
    } else if (root === 'maps') {
      title = `Historical Maps — ${base}`;
    } else if (root === 'research') {
      title = `Research & Source Library — ${base}`;
    } else if (root === 'questions') {
      title = `Question Bank — ${base}`;
    } else if (root === 'ask') {
      title = `Ask the Archives — ${base}`;
    } else if (root === 'about') {
      title = `About the Archive — ${base}`;
    } else if (root === 'admin') {
      title = `Editorial Studio — ${base}`;
    }

    document.title = title;
  }, [root, subId, snapshot.periods, snapshot.dynasties, snapshot.chapters, snapshot.figures]);

  let content: React.ReactNode;

  if (!root) {
    content = <HomeView />;
  } else if (root === 'library') {
    content = subId ? <PeriodDetailView periodId={subId} /> : <HistoryLibraryView />;
  } else if (root === 'dynasties') {
    content = subId ? <DynastyDetailView dynastyId={subId} /> : <DynastiesDirectoryView />;
  } else if (root === 'chapters' && subId) {
    content = <ChapterReaderView chapterId={subId} />;
  } else if (root === 'figures') {
    content = subId ? <FigureDetailView figureId={subId} /> : <FiguresDirectoryView />;
  } else if (root === 'events') {
    content = <EventsView selectedEventId={params.get('event') ?? undefined} />;
  } else if (root === 'timeline') {
    content = <TimelineView />;
  } else if (root === 'maps') {
    content = <MapsView initialPlaceId={params.get('place') ?? undefined} />;
  } else if (root === 'research') {
    content = <ResearchLibraryView initialSourceId={params.get('source') ?? undefined} />;
  } else if (root === 'questions') {
    content = <QuestionBankView initialChapterId={params.get('chapter') ?? undefined} />;
  } else if (root === 'ask') {
    content = <AskArchivesView />;
  } else if (root === 'about') {
    content = <AboutArchiveView />;
  } else if (root === 'admin') {
    content = <AdminDashboardView />;
  } else {
    content = <HomeView />;
  }

  return (
    <Layout>
      {content}
      <GlobalSearchModal />
      <ArchiveGuideModal />
    </Layout>
  );
}

export default function App() {
  const [gmpQuotaExceeded, setGmpQuotaExceeded] = useState(false);

  useEffect(() => {
    const handleQuotaExceeded = () => setGmpQuotaExceeded(true);
    window.addEventListener('gmp-quota-exceeded', handleQuotaExceeded);
    return () => window.removeEventListener('gmp-quota-exceeded', handleQuotaExceeded);
  }, []);

  return (
    <ArchiveProvider>
      {gmpQuotaExceeded && (
        <div className="bg-amber-50 border-b border-amber-200 text-amber-900 px-4 py-2.5 text-xs md:text-sm text-center sticky top-0 z-50 shadow-sm">
          <span>
            Google Maps Platform quota reached. If you are the app owner, visit{' '}
            <a
              href="https://developers.google.com/maps/ai/ai-studio?utm_campaign=gmp_mcp_codeassist_v1_aistudio#quota_exceeded_errors"
              target="_blank"
              rel="noopener noreferrer"
              className="underline font-semibold text-amber-950 hover:text-amber-800"
            >
              maps developer site
            </a>{' '}
            for instructions to update your account.
          </span>
        </div>
      )}
      <ArchiveRouter />
    </ArchiveProvider>
  );
}
