import React, { useState } from 'react';
import {
  Bookmark,
  Compass,
  HelpCircle,
  Menu,
  Search,
  ShieldCheck,
  X,
} from 'lucide-react';
import { useArchive } from '../context/ArchiveContext';

const PRIMARY_NAV_LINKS = [
  { label: 'Library', route: '/library' },
  { label: 'Dynasties', route: '/dynasties' },
  { label: 'Figures', route: '/figures' },
  { label: 'Timeline & Maps', route: '/timeline' },
  { label: 'Research', route: '/research' },
];

const FULL_DIRECTORY_ITEMS = [
  { label: 'Home', route: '/', description: 'Institutional frontispiece and curated holdings' },
  { label: 'History Library', route: '/library', description: 'Seven overlapping periods from Prehistoric to Modern India' },
  { label: 'Dynasties & Kingdoms', route: '/dynasties', description: '25 catalogued polities across Ancient, Medieval & Northeast India' },
  { label: 'Historical Figures', route: '/figures', description: 'Detailed biographies with uncertain dates and source debates' },
  { label: 'Historical Events', route: '/events', description: 'Wars, treaties, resistance movements, and scientific milestones' },
  { label: 'Historical Timeline', route: '/timeline', description: 'Interactive BCE–CE chronology and simultaneous kingdoms' },
  { label: 'Historical Maps', route: '/maps', description: 'Interactive Google Maps historical geography atlas' },
  { label: 'Research Library', route: '/research', description: 'Primary sources, inscriptions, coins, and academic citations' },
  { label: 'Question Bank', route: '/questions', description: '8 assessment formats across 4 academic difficulty levels' },
  { label: 'Ask the Archives', route: '/ask', description: 'Source-grounded AI research desk backed by published chapters' },
  { label: 'About the Archive', route: '/about', description: 'Editorial policy, epistemic standards, and corrections' },
  { label: 'Editorial Admin', route: '/admin', description: 'Protected editorial workflow and publishing console' },
];

export function Layout({ children }: { children: React.ReactNode }) {
  const { route, navigate, setSearchOpen, openGuide, bookmarks } = useArchive();
  const [directoryOpen, setDirectoryOpen] = useState(false);

  const cleanPath = route.split('?')[0];

  const isNavActive = (target: string) => {
    if (target === '/library') return cleanPath.startsWith('/library');
    if (target === '/dynasties') {
      return cleanPath.startsWith('/dynasties') || cleanPath.startsWith('/chapters');
    }
    if (target === '/figures') return cleanPath.startsWith('/figures');
    if (target === '/timeline') {
      return (
        cleanPath.startsWith('/timeline') ||
        cleanPath.startsWith('/maps') ||
        cleanPath.startsWith('/events')
      );
    }
    if (target === '/research') {
      return (
        cleanPath.startsWith('/research') ||
        cleanPath.startsWith('/questions') ||
        cleanPath.startsWith('/about')
      );
    }
    return cleanPath === target;
  };

  const handleDirectoryNav = (target: string) => {
    setDirectoryOpen(false);
    navigate(target);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#0D0C0B] text-[#F2ECE1]">
      {/* Top Bar: Strict 1-row, 3-zone contract */}
      <header className="sticky top-0 z-40 border-b border-[#26211B] bg-[#0D0C0B]/95 backdrop-blur-sm">
        <div className="mx-auto flex max-w-[1400px] items-center justify-between gap-8 px-6 py-4">
          {/* Zone 1: Single-line Brand Wordmark */}
          <button
            type="button"
            onClick={() => navigate('/')}
            className="font-display text-xl sm:text-2xl font-semibold tracking-[0.06em] text-[#F2ECE1] hover:text-[#DFC07A] transition-colors whitespace-nowrap shrink-0 text-left focus-visible:outline-2 focus-visible:outline-[#C8A252]"
          >
            INDIAN HISTORY ARCHIVES
          </button>

          {/* Zone 2: 5 concise single-line navigation links */}
          <nav
            aria-label="Primary Navigation"
            className="hidden lg:flex items-center gap-7 text-sm text-[#CFC6B6]"
          >
            {PRIMARY_NAV_LINKS.map((link) => {
              const active = isNavActive(link.route);
              return (
                <button
                  key={link.route}
                  type="button"
                  onClick={() => navigate(link.route)}
                  className={`relative py-1 transition-colors whitespace-nowrap shrink-0 ${
                    active ? 'text-[#DFC07A]' : 'hover:text-[#F2ECE1]'
                  }`}
                >
                  {link.label}
                  {active && (
                    <span className="absolute inset-x-0 -bottom-[17px] h-[1px] bg-[#C8A252]" />
                  )}
                </button>
              );
            })}
          </nav>

          {/* Zone 3: Primary Action + Compact Directory Trigger */}
          <div className="flex items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={openGuide}
              aria-label="Open Reader’s Guide"
              title="How to Use Indian History Archives"
              className="hidden md:inline-flex items-center gap-1.5 border border-[#2B2620] px-2.5 py-2 text-xs text-[#CFC6B6] hover:border-[#5C4B2C] hover:text-[#DFC07A] transition-colors whitespace-nowrap shrink-0"
            >
              <HelpCircle className="h-3.5 w-3.5" />
              <span>Guide</span>
            </button>
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              aria-label="Search Archive"
              title="Search Archive (/ or ⌘K)"
              className="hidden sm:inline-flex items-center gap-2 border border-[#2B2620] px-3 py-2 text-xs text-[#CFC6B6] hover:border-[#5C4B2C] hover:text-[#DFC07A] transition-colors whitespace-nowrap shrink-0"
            >
              <Search className="h-3.5 w-3.5" />
              <span>Search</span>
            </button>
            <button
              type="button"
              onClick={() => navigate('/ask')}
              className="border border-[#C8A252] bg-[#C8A252] px-4 py-2 text-xs font-medium text-[#0D0C0B] hover:bg-[#DFC07A] transition-colors whitespace-nowrap shrink-0"
            >
              Ask the Archives
            </button>
            <button
              type="button"
              onClick={() => setDirectoryOpen(true)}
              aria-label="Open Full Archive Directory"
              className="inline-flex items-center justify-center border border-[#2B2620] p-2 text-[#CFC6B6] hover:border-[#5C4B2C] hover:text-[#DFC07A] transition-colors shrink-0"
            >
              <Menu className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Sub-navigation quick ribbon on desktop when inside multi-view sections */}
        {cleanPath !== '/' && (
          <div className="hidden md:block border-t border-[#1E1A16] bg-[#11100E]">
            <div className="mx-auto flex max-w-[1400px] items-center justify-between px-6 py-2 text-xs text-[#9C9284]">
              <div className="flex items-center gap-5 overflow-x-auto">
                {[
                  { label: 'Home', to: '/' },
                  { label: 'History Library', to: '/library' },
                  { label: 'Dynasties', to: '/dynasties' },
                  { label: 'Figures', to: '/figures' },
                  { label: 'Events', to: '/events' },
                  { label: 'Timeline', to: '/timeline' },
                  { label: 'Historical Maps', to: '/maps' },
                  { label: 'Source Library', to: '/research' },
                  { label: 'Question Bank', to: '/questions' },
                  { label: 'About', to: '/about' },
                ].map((item) => (
                  <button
                    key={item.to}
                    type="button"
                    onClick={() => navigate(item.to)}
                    className={`whitespace-nowrap shrink-0 transition-colors ${
                      cleanPath === item.to ||
                      (item.to !== '/' && cleanPath.startsWith(item.to))
                        ? 'text-[#DFC07A]'
                        : 'hover:text-[#F2ECE1]'
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
              <button
                type="button"
                onClick={() => navigate('/admin')}
                className={`inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 pl-4 border-l border-[#26211B] transition-colors ${
                  cleanPath.startsWith('/admin')
                    ? 'text-[#DFC07A]'
                    : 'text-[#8B8175] hover:text-[#CFC6B6]'
                }`}
              >
                <ShieldCheck className="h-3.5 w-3.5" />
                <span>Editorial Console</span>
              </button>
            </div>
          </div>
        )}
      </header>

      {/* Slide-Over Complete Archive Directory & Bookmarks Drawer */}
      {directoryOpen && (
        <div
          className="fixed inset-0 z-50 flex justify-end bg-black/75"
          onClick={() => setDirectoryOpen(false)}
        >
          <aside
            className="flex h-full w-full max-w-md flex-col border-l border-[#2B2620] bg-[#12100E] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-[#2B2620] px-6 py-5">
              <div>
                <p className="font-display text-2xl text-[#F2ECE1]">Archive Directory</p>
                <p className="text-xs text-[#9C9284]">Discover. Document. Preserve.</p>
              </div>
              <button
                type="button"
                onClick={() => setDirectoryOpen(false)}
                aria-label="Close directory"
                className="p-2 text-[#9C9284] hover:text-[#F2ECE1]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-6 py-5 space-y-6">
              <button
                type="button"
                onClick={() => {
                  setDirectoryOpen(false);
                  openGuide();
                }}
                className="flex w-full items-center gap-3 border border-[#3B3123] bg-[#181511] px-4 py-3 text-left text-sm text-[#DFC07A] hover:border-[#C8A252] transition-colors"
              >
                <HelpCircle className="h-4 w-4 text-[#C8A252]" />
                <span>Reader’s Orientation Guide (How to Use)</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  setDirectoryOpen(false);
                  setSearchOpen(true);
                }}
                className="flex w-full items-center gap-3 border border-[#2B2620] bg-[#181512] px-4 py-3 text-left text-sm text-[#9C9284] hover:border-[#5C4B2C] hover:text-[#F2ECE1] transition-colors"
              >
                <Search className="h-4 w-4 text-[#C8A252]" />
                <span>Search all published records...</span>
              </button>

              <nav aria-label="Complete Archive Directory" className="divide-y divide-[#221E19]">
                {FULL_DIRECTORY_ITEMS.map((item) => {
                  const active =
                    item.route === '/'
                      ? cleanPath === '/'
                      : cleanPath.startsWith(item.route);
                  return (
                    <button
                      key={item.route}
                      type="button"
                      onClick={() => handleDirectoryNav(item.route)}
                      className="flex w-full flex-col py-3 text-left group"
                    >
                      <span
                        className={`font-display text-xl transition-colors ${
                          active
                            ? 'text-[#DFC07A]'
                            : 'text-[#F2ECE1] group-hover:text-[#DFC07A]'
                        }`}
                      >
                        {item.label}
                      </span>
                      <span className="mt-0.5 text-xs text-[#9C9284]">{item.description}</span>
                    </button>
                  );
                })}
              </nav>

              {/* Saved Bookmarks */}
              <div className="border-t border-[#2B2620] pt-5">
                <div className="flex items-center justify-between mb-3">
                  <span className="inline-flex items-center gap-2 text-xs text-[#CFC6B6]">
                    <Bookmark className="h-3.5 w-3.5 text-[#C8A252]" />
                    Saved Reading Bookmarks
                  </span>
                  <span className="font-mono text-xs text-[#9C9284]">{bookmarks.length}</span>
                </div>
                {bookmarks.length === 0 ? (
                  <p className="text-xs text-[#7D7468]">
                    Bookmark any chapter, dynasty, figure, or primary source to keep your personal
                    reading shelf in this browser.
                  </p>
                ) : (
                  <ul className="space-y-2">
                    {bookmarks.slice(0, 6).map((b) => (
                      <li key={b.id}>
                        <button
                          type="button"
                          onClick={() => handleDirectoryNav(b.route)}
                          className="w-full border border-[#25201B] bg-[#161411] px-3 py-2 text-left hover:border-[#5C4B2C] transition-colors"
                        >
                          <p className="text-sm text-[#F2ECE1] truncate">{b.title}</p>
                          <p className="text-[11px] text-[#9C9284] truncate">{b.subtitle}</p>
                        </button>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </div>
          </aside>
        </div>
      )}

      {/* Main Content */}
      <main className="flex-1">{children}</main>

      {/* Institutional Footer */}
      <footer className="border-t border-[#26211B] bg-[#090807] text-[#A69C8E]">
        <div className="mx-auto max-w-[1400px] px-6 py-14">
          <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
            <div className="md:col-span-5 space-y-4">
              <p className="font-display text-2xl tracking-[0.06em] text-[#F2ECE1]">
                INDIAN HISTORY ARCHIVES
              </p>
              <p className="text-sm text-[#C8A252]">Discover. Document. Preserve.</p>
              <p className="max-w-md text-sm leading-relaxed text-[#9C9284]">
                Every dynasty has a story. Every ruler has a history. Every event deserves
                documentation. Every historical claim deserves evidence.
              </p>
              <p className="text-xs text-[#7D7468]">
                Free, publicly accessible scholarly encyclopedia covering all regions, political
                traditions, communities, and historical periods of the Indian subcontinent.
              </p>
            </div>

            <div className="md:col-span-2 space-y-2.5 text-sm">
              <p className="font-display text-lg text-[#F2ECE1]">Collections</p>
              <ul className="space-y-2 text-xs">
                <li>
                  <button type="button" onClick={() => navigate('/library')} className="hover:text-[#DFC07A]">
                    History Library
                  </button>
                </li>
                <li>
                  <button type="button" onClick={() => navigate('/dynasties')} className="hover:text-[#DFC07A]">
                    Dynasties & Kingdoms
                  </button>
                </li>
                <li>
                  <button type="button" onClick={() => navigate('/figures')} className="hover:text-[#DFC07A]">
                    Historical Figures
                  </button>
                </li>
                <li>
                  <button type="button" onClick={() => navigate('/events')} className="hover:text-[#DFC07A]">
                    Historical Events
                  </button>
                </li>
              </ul>
            </div>

            <div className="md:col-span-2 space-y-2.5 text-sm">
              <p className="font-display text-lg text-[#F2ECE1]">Research Tools</p>
              <ul className="space-y-2 text-xs">
                <li>
                  <button type="button" onClick={() => navigate('/timeline')} className="hover:text-[#DFC07A]">
                    BCE–CE Timeline
                  </button>
                </li>
                <li>
                  <button type="button" onClick={() => navigate('/maps')} className="hover:text-[#DFC07A]">
                    Historical Maps Atlas
                  </button>
                </li>
                <li>
                  <button type="button" onClick={() => navigate('/research')} className="hover:text-[#DFC07A]">
                    Source Library
                  </button>
                </li>
                <li>
                  <button type="button" onClick={() => navigate('/questions')} className="hover:text-[#DFC07A]">
                    Question Bank
                  </button>
                </li>
                <li>
                  <button type="button" onClick={() => navigate('/ask')} className="hover:text-[#DFC07A]">
                    Ask the Archives
                  </button>
                </li>
              </ul>
            </div>

            <div className="md:col-span-3 space-y-2.5 text-sm">
              <p className="font-display text-lg text-[#F2ECE1]">Governance & Standards</p>
              <ul className="space-y-2 text-xs">
                <li>
                  <button type="button" onClick={openGuide} className="text-[#DFC07A] hover:underline">
                    Reader’s Guide & App Tour
                  </button>
                </li>
                <li>
                  <button type="button" onClick={() => navigate('/about')} className="hover:text-[#DFC07A]">
                    About & Editorial Policy
                  </button>
                </li>
                <li>
                  <button type="button" onClick={() => navigate('/about#methodology')} className="hover:text-[#DFC07A]">
                    Source Transparency & Licensing
                  </button>
                </li>
                <li>
                  <button type="button" onClick={() => navigate('/about#corrections')} className="hover:text-[#DFC07A]">
                    Submit Errata / Contact
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => navigate('/admin')}
                    className="inline-flex items-center gap-1.5 text-[#C8A252] hover:text-[#DFC07A]"
                  >
                    <Compass className="h-3.5 w-3.5" />
                    Editorial Admin Console
                  </button>
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-12 flex flex-col gap-2 border-t border-[#1D1916] pt-6 text-xs text-[#7D7468] sm:flex-row sm:items-center sm:justify-between">
            <p>© {new Date().getFullYear()} Indian History Archives. Publicly accessible educational archive.</p>
            <p>
              Local archival storage active · FastAPI & MongoDB Atlas architecture documented in repository
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
