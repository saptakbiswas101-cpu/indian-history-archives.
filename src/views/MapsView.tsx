import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  APIProvider,
  APILoadingStatus,
  AdvancedMarker,
  InfoWindow,
  Map as GoogleMap,
  useApiLoadingStatus,
  useMap,
} from '@vis.gl/react-google-maps';
import { AlertTriangle, ArrowRight, Compass, Layers, MapPin, RotateCcw } from 'lucide-react';
import { useArchive } from '../context/ArchiveContext';
import type {
  GeoTerritoryFeature,
  HistoricalPlace,
  HistoricalRoute,
  PeriodId,
} from '../types/archive';

const PERIOD_FILTERS: { id: 'all' | PeriodId; label: string }[] = [
  { id: 'all', label: 'All Historical Eras' },
  { id: 'ancient', label: 'Ancient India' },
  { id: 'early-medieval', label: 'Early Medieval' },
  { id: 'medieval', label: 'Medieval' },
  { id: 'early-modern', label: 'Early Modern' },
  { id: 'colonial', label: 'Colonial' },
];

const PLACE_COLORS: Record<HistoricalPlace['placeType'], string> = {
  Capital: '#dfbf78',
  Fort: '#c97b4b',
  'Battle Site': '#c95b4b',
  'Epigraphic Site': '#8fb399',
  'Port & Trade Hub': '#7ca7b8',
};

const SUBCONTINENT_CENTER: google.maps.LatLngLiteral = { lat: 22.0, lng: 81.0 };
const SUBCONTINENT_ZOOM = 5;
const ATTRIBUTION_IDS = ['gmp_mcp_codeassist_v1_aistudio'];

type BaseMapType = 'roadmap' | 'terrain' | 'hybrid';

type ActiveInfo =
  | { kind: 'place'; position: google.maps.LatLngLiteral; place: HistoricalPlace }
  | { kind: 'territory'; position: google.maps.LatLngLiteral; territory: GeoTerritoryFeature }
  | { kind: 'route'; position: google.maps.LatLngLiteral; route: HistoricalRoute }
  | null;

interface CameraTarget {
  center: google.maps.LatLngLiteral;
  zoom: number;
  nonce: number;
}

interface HistoricalVectorOverlaysProps {
  territories: GeoTerritoryFeature[];
  routes: HistoricalRoute[];
  showTerritories: boolean;
  showRoutes: boolean;
  selectedTerritoryId: string;
  onSelectTerritory: (territory: GeoTerritoryFeature, position: google.maps.LatLngLiteral) => void;
  onSelectRoute: (route: HistoricalRoute, position: google.maps.LatLngLiteral) => void;
}

function HistoricalVectorOverlays({
  territories,
  routes,
  showTerritories,
  showRoutes,
  selectedTerritoryId,
  onSelectTerritory,
  onSelectRoute,
}: HistoricalVectorOverlaysProps) {
  const map = useMap();

  useEffect(() => {
    if (!map || typeof google === 'undefined' || !google.maps) return;

    const createdOverlays: (google.maps.Polygon | google.maps.Polyline)[] = [];
    const listeners: google.maps.MapsEventListener[] = [];

    // 1. Approximate pre-modern territorial polygons with dashed borders
    if (showTerritories) {
      for (const terr of territories) {
        if (!terr.polygon || terr.polygon.length < 3) continue;
        const path: google.maps.LatLngLiteral[] = terr.polygon.map(([lat, lng]) => ({ lat, lng }));
        const closedPath: google.maps.LatLngLiteral[] = [...path, path[0]];
        const isHighlighted = selectedTerritoryId === terr.id;

        const polygon = new google.maps.Polygon({
          paths: path,
          strokeColor: terr.color,
          strokeOpacity: 0.2,
          strokeWeight: 1,
          fillColor: terr.color,
          fillOpacity: isHighlighted ? 0.24 : 0.14,
          clickable: true,
          zIndex: isHighlighted ? 12 : 8,
          map,
        });

        const dashedOutline = new google.maps.Polyline({
          path: closedPath,
          strokeOpacity: 0,
          clickable: false,
          zIndex: isHighlighted ? 13 : 9,
          icons: [
            {
              icon: {
                path: 'M 0,-1 0,1',
                strokeOpacity: isHighlighted ? 0.95 : 0.78,
                strokeColor: terr.color,
                strokeWeight: isHighlighted ? 2.4 : 1.7,
                scale: 2.6,
              },
              offset: '0',
              repeat: '12px',
            },
          ],
          map,
        });

        const clickListener = polygon.addListener(
          'click',
          (ev: google.maps.MapMouseEvent) => {
            const pos = ev.latLng
              ? { lat: ev.latLng.lat(), lng: ev.latLng.lng() }
              : path[0];
            onSelectTerritory(terr, pos);
          }
        );

        createdOverlays.push(polygon, dashedOutline);
        listeners.push(clickListener);
      }
    }

    // 2. Historical land & maritime routes
    if (showRoutes) {
      for (const rt of routes) {
        if (!rt.coordinates || rt.coordinates.length < 2) continue;
        const path: google.maps.LatLngLiteral[] = rt.coordinates.map(([lat, lng]) => ({ lat, lng }));
        const isMaritime = rt.routeType === 'Maritime Trade & Naval';

        const polyline = new google.maps.Polyline({
          path,
          strokeColor: isMaritime ? '#7CA7B8' : '#DFC07A',
          strokeOpacity: isMaritime ? 0 : 0.78,
          strokeWeight: 2.2,
          clickable: true,
          zIndex: 15,
          icons: isMaritime
            ? [
                {
                  icon: {
                    path: 'M 0,-1 0,1',
                    strokeOpacity: 0.85,
                    strokeColor: '#7CA7B8',
                    strokeWeight: 2,
                    scale: 2.4,
                  },
                  offset: '0',
                  repeat: '11px',
                },
              ]
            : undefined,
          map,
        });

        const clickListener = polyline.addListener(
          'click',
          (ev: google.maps.MapMouseEvent) => {
            const mid = path[Math.floor(path.length / 2)];
            const pos = ev.latLng ? { lat: ev.latLng.lat(), lng: ev.latLng.lng() } : mid;
            onSelectRoute(rt, pos);
          }
        );

        createdOverlays.push(polyline);
        listeners.push(clickListener);
      }
    }

    return () => {
      for (const listener of listeners) {
        google.maps.event.removeListener(listener);
      }
      for (const overlay of createdOverlays) {
        overlay.setMap(null);
      }
    };
  }, [
    map,
    territories,
    routes,
    showTerritories,
    showRoutes,
    selectedTerritoryId,
    onSelectTerritory,
    onSelectRoute,
  ]);

  return null;
}

function CameraController({
  cameraTarget,
  focusTerritory,
}: {
  cameraTarget: CameraTarget | null;
  focusTerritory: GeoTerritoryFeature | null;
}) {
  const map = useMap();

  useEffect(() => {
    if (!map || !cameraTarget) return;
    map.panTo(cameraTarget.center);
    map.setZoom(cameraTarget.zoom);
  }, [map, cameraTarget]);

  useEffect(() => {
    if (!map || !focusTerritory || !focusTerritory.polygon.length) return;
    if (typeof google === 'undefined' || !google.maps) return;
    const bounds = new google.maps.LatLngBounds();
    for (const [lat, lng] of focusTerritory.polygon) {
      bounds.extend({ lat, lng });
    }
    map.fitBounds(bounds, 56);
  }, [map, focusTerritory]);

  return null;
}

function MapsLoadingBanner() {
  const status = useApiLoadingStatus();

  if (status === APILoadingStatus.FAILED || status === APILoadingStatus.AUTH_FAILURE) {
    return (
      <div className="absolute inset-0 z-20 flex flex-col items-center justify-center bg-[#0D0C0B]/95 p-6 text-center">
        <AlertTriangle className="h-7 w-7 text-[#C8A252]" />
        <h2 className="mt-3 font-display text-2xl text-[#F2ECE1]">
          Unable to Initialize Google Maps Atlas
        </h2>
        <p className="mt-2 max-w-md text-xs leading-relaxed text-[#CFC6B6]">
          The Maps JavaScript API returned an authentication or loading error. Verify that the Maps
          JavaScript API is enabled and that your API key restrictions allow this domain.
        </p>
      </div>
    );
  }

  return null;
}

export function MapsView({ initialPlaceId }: { initialPlaceId?: string }) {
  const { snapshot, navigate } = useArchive();

  const buildTimeApiKey = (import.meta.env.VITE_GOOGLE_MAPS_API_KEY || '').trim();
  const [mapsApiKey, setMapsApiKey] = useState<string>(buildTimeApiKey);
  const [resolvingKey, setResolvingKey] = useState<boolean>(!buildTimeApiKey);

  const [periodFilter, setPeriodFilter] = useState<'all' | PeriodId>('all');
  const [showTerritories, setShowTerritories] = useState(true);
  const [showRoutes, setShowRoutes] = useState(true);
  const [showPlaces, setShowPlaces] = useState(true);
  const [mapTypeId, setMapTypeId] = useState<BaseMapType>('roadmap');
  const [selectedTerritoryId, setSelectedTerritoryId] = useState<string>('all');
  const [cameraTarget, setCameraTarget] = useState<CameraTarget | null>(null);
  const [activeInfo, setActiveInfo] = useState<ActiveInfo>(null);

  const [focusedPlace, setFocusedPlace] = useState<HistoricalPlace | null>(() => {
    if (initialPlaceId) {
      return snapshot.places.find((p) => p.id === initialPlaceId) || null;
    }
    return snapshot.places[0] || null;
  });

  // Resolve runtime-injected Maps API key if not embedded at build time
  useEffect(() => {
    if (buildTimeApiKey) {
      setMapsApiKey(buildTimeApiKey);
      setResolvingKey(false);
      return;
    }

    let cancelled = false;
    fetch('/api/maps-config')
      .then((res) => (res.ok ? res.json() : { apiKey: '' }))
      .then((data: { apiKey?: string }) => {
        if (!cancelled) {
          setMapsApiKey((data.apiKey || '').trim());
          setResolvingKey(false);
        }
      })
      .catch(() => {
        if (!cancelled) {
          setResolvingKey(false);
        }
      });

    return () => {
      cancelled = true;
    };
  }, [buildTimeApiKey]);

  const visibleTerritories = useMemo(() => {
    return snapshot.territories.filter((t) => {
      if (selectedTerritoryId !== 'all' && t.id !== selectedTerritoryId) return false;
      if (periodFilter !== 'all' && t.periodId !== periodFilter) return false;
      return true;
    });
  }, [snapshot.territories, periodFilter, selectedTerritoryId]);

  const visiblePlaces = useMemo(() => {
    return snapshot.places.filter((p) => {
      if (periodFilter !== 'all' && !p.periodIds.includes(periodFilter)) return false;
      return true;
    });
  }, [snapshot.places, periodFilter]);

  const visibleRoutes = useMemo(() => {
    return snapshot.routes.filter((r) => {
      if (periodFilter !== 'all' && r.periodId !== periodFilter) return false;
      return true;
    });
  }, [snapshot.routes, periodFilter]);

  const focusedTerritory = useMemo(() => {
    if (selectedTerritoryId === 'all') return null;
    return snapshot.territories.find((t) => t.id === selectedTerritoryId) || null;
  }, [selectedTerritoryId, snapshot.territories]);

  // Pan to initialPlaceId if requested via route query parameter
  useEffect(() => {
    if (!initialPlaceId) return;
    const found = snapshot.places.find((p) => p.id === initialPlaceId);
    if (found) {
      const pos = { lat: found.coordinates[0], lng: found.coordinates[1] };
      setFocusedPlace(found);
      setActiveInfo({ kind: 'place', position: pos, place: found });
      setCameraTarget({ center: pos, zoom: 7, nonce: Date.now() });
    }
  }, [initialPlaceId, snapshot.places]);

  const handleSelectPlace = useCallback((pl: HistoricalPlace) => {
    const pos = { lat: pl.coordinates[0], lng: pl.coordinates[1] };
    setFocusedPlace(pl);
    setActiveInfo({ kind: 'place', position: pos, place: pl });
    setCameraTarget({ center: pos, zoom: 7, nonce: Date.now() });
  }, []);

  const handleSelectTerritory = useCallback(
    (territory: GeoTerritoryFeature, position: google.maps.LatLngLiteral) => {
      setActiveInfo({ kind: 'territory', position, territory });
    },
    []
  );

  const handleSelectRoute = useCallback(
    (route: HistoricalRoute, position: google.maps.LatLngLiteral) => {
      setActiveInfo({ kind: 'route', position, route });
    },
    []
  );

  const handleResetView = () => {
    setSelectedTerritoryId('all');
    setActiveInfo(null);
    setCameraTarget({
      center: SUBCONTINENT_CENTER,
      zoom: SUBCONTINENT_ZOOM,
      nonce: Date.now(),
    });
  };

  return (
    <div className="mx-auto max-w-[1440px] px-6 py-12">
      <header className="border-b border-[#26211B] pb-7">
        <p className="font-mono text-xs tracking-[0.18em] text-[#C8A252]">
          HISTORICAL GEOGRAPHY · GOOGLE MAPS CARTOGRAPHIC ATLAS
        </p>
        <h1 className="mt-2.5 font-display text-4xl sm:text-5xl text-[#F2ECE1]">
          Historical Maps of the Indian Subcontinent
        </h1>
        <p className="mt-3 max-w-3xl text-sm sm:text-base leading-relaxed text-[#CFC6B6]">
          Inspect capitals, Sahyadri and riverine forts, battle sites, imperial highways, and
          approximate historical territorial spheres on Google Maps. Dashed polygon boundaries
          explicitly denote approximate pre-modern zones of authority where fixed modern
          nation-state borders did not exist.
        </p>

        {/* Controls Bar */}
        <div className="mt-6 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-wrap gap-1.5">
            {PERIOD_FILTERS.map((pf) => (
              <button
                key={pf.id}
                type="button"
                onClick={() => {
                  setPeriodFilter(pf.id);
                  setSelectedTerritoryId('all');
                  setActiveInfo(null);
                }}
                className={`px-3 py-1.5 text-xs transition-colors whitespace-nowrap ${
                  periodFilter === pf.id
                    ? 'border border-[#5C4B2C] bg-[#211C16] text-[#DFC07A]'
                    : 'border border-[#26211B] bg-[#13110F] text-[#A69C8E] hover:text-[#F2ECE1]'
                }`}
              >
                {pf.label}
              </button>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-3 text-xs">
            <label className="inline-flex items-center gap-1.5 text-[#CFC6B6] cursor-pointer">
              <input
                type="checkbox"
                checked={showTerritories}
                onChange={(e) => setShowTerritories(e.target.checked)}
                className="accent-[#C8A252]"
              />
              Approximate Polygons
            </label>
            <label className="inline-flex items-center gap-1.5 text-[#CFC6B6] cursor-pointer">
              <input
                type="checkbox"
                checked={showRoutes}
                onChange={(e) => setShowRoutes(e.target.checked)}
                className="accent-[#C8A252]"
              />
              Historical Routes
            </label>
            <label className="inline-flex items-center gap-1.5 text-[#CFC6B6] cursor-pointer">
              <input
                type="checkbox"
                checked={showPlaces}
                onChange={(e) => setShowPlaces(e.target.checked)}
                className="accent-[#C8A252]"
              />
              Capitals, Forts & Battles
            </label>
          </div>
        </div>
      </header>

      {/* Map + Inspection Sidebar */}
      <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div className="lg:col-span-8 flex flex-col">
          {/* Map Surface Toolbar */}
          <div className="flex flex-wrap items-center justify-between gap-2 border border-b-0 border-[#2B2620] bg-[#13110F] px-3.5 py-2 text-xs">
            <div className="flex items-center gap-1.5">
              <Compass className="h-3.5 w-3.5 text-[#C8A252]" />
              <span className="font-mono text-[11px] text-[#9C9284] mr-2">BASE LAYER</span>
              {(
                [
                  { id: 'roadmap', label: 'Dark Atlas' },
                  { id: 'terrain', label: 'Terrain' },
                  { id: 'hybrid', label: 'Satellite' },
                ] as { id: BaseMapType; label: string }[]
              ).map((mode) => (
                <button
                  key={mode.id}
                  type="button"
                  onClick={() => setMapTypeId(mode.id)}
                  className={`px-2.5 py-1 text-[11px] transition-colors ${
                    mapTypeId === mode.id
                      ? 'border border-[#5C4B2C] bg-[#211C16] text-[#DFC07A]'
                      : 'border border-[#26211B] bg-[#171411] text-[#A69C8E] hover:text-[#F2ECE1]'
                  }`}
                >
                  {mode.label}
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={handleResetView}
              className="inline-flex items-center gap-1.5 border border-[#26211B] bg-[#171411] px-2.5 py-1 text-[11px] text-[#CFC6B6] hover:border-[#5C4B2C] hover:text-[#DFC07A]"
            >
              <RotateCcw className="h-3 w-3" />
              Reset Subcontinent View
            </button>
          </div>

          {/* Explicit-height Google Maps Container (CF2) */}
          <div className="relative h-[540px] w-full border border-[#2B2620] bg-[#0D0C0B]">
            {resolvingKey ? (
              <div className="flex h-full w-full items-center justify-center text-xs font-mono text-[#9C9284]">
                Initializing Google Maps Platform atlas...
              </div>
            ) : !mapsApiKey ? (
              <div className="flex h-full w-full flex-col items-center justify-center p-6 text-center">
                <AlertTriangle className="h-7 w-7 text-[#C8A252]" />
                <h2 className="mt-3 font-display text-2xl text-[#F2ECE1]">
                  Google Maps API Key Required
                </h2>
                <p className="mt-2 max-w-md text-xs leading-relaxed text-[#CFC6B6]">
                  Configure <code className="text-[#DFC07A]">VITE_GOOGLE_MAPS_API_KEY</code> in your
                  environment secrets and reload to render the interactive Google Maps historical
                  atlas.
                </p>
              </div>
            ) : (
              <APIProvider
                apiKey={mapsApiKey}
                language="en"
                region="IN"
                libraries={['marker']}
              >
                <MapsLoadingBanner />
                <GoogleMap
                  mapId="DEMO_MAP_ID"
                  colorScheme="DARK"
                  mapTypeId={mapTypeId}
                  defaultCenter={SUBCONTINENT_CENTER}
                  defaultZoom={SUBCONTINENT_ZOOM}
                  minZoom={4}
                  maxZoom={12}
                  gestureHandling="greedy"
                  streetViewControl={false}
                  mapTypeControl={false}
                  fullscreenControl={true}
                  zoomControl={true}
                  internalUsageAttributionIds={ATTRIBUTION_IDS}
                  onClick={() => setActiveInfo(null)}
                  style={{ width: '100%', height: '100%' }}
                >
                  <CameraController
                    cameraTarget={cameraTarget}
                    focusTerritory={focusedTerritory}
                  />

                  <HistoricalVectorOverlays
                    territories={visibleTerritories}
                    routes={visibleRoutes}
                    showTerritories={showTerritories}
                    showRoutes={showRoutes}
                    selectedTerritoryId={selectedTerritoryId}
                    onSelectTerritory={handleSelectTerritory}
                    onSelectRoute={handleSelectRoute}
                  />

                  {showPlaces &&
                    visiblePlaces.map((pl) => {
                      const isSelected = focusedPlace?.id === pl.id;
                      const markerColor = PLACE_COLORS[pl.placeType];
                      return (
                        <AdvancedMarker
                          key={pl.id}
                          position={{ lat: pl.coordinates[0], lng: pl.coordinates[1] }}
                          title={`${pl.name} (${pl.placeType})`}
                          zIndex={isSelected ? 40 : 25}
                          onClick={() => handleSelectPlace(pl)}
                        >
                          <div className="group relative flex flex-col items-center cursor-pointer">
                            <span
                              className="block rounded-full transition-transform duration-150 group-hover:scale-125"
                              style={{
                                width: isSelected ? 16 : 12,
                                height: isSelected ? 16 : 12,
                                backgroundColor: markerColor,
                                border: isSelected
                                  ? '2.5px solid #F2ECE1'
                                  : '1.5px solid #0D0C0B',
                                boxShadow: isSelected
                                  ? `0 0 0 4px rgba(200, 162, 82, 0.35), 0 2px 8px rgba(0, 0, 0, 0.8)`
                                  : '0 1px 5px rgba(0, 0, 0, 0.75)',
                              }}
                            />
                            {isSelected && (
                              <span className="mt-1 whitespace-nowrap border border-[#5C4B2C] bg-[#0D0C0B]/92 px-1.5 py-0.5 font-mono text-[10px] text-[#F2ECE1] shadow">
                                {pl.name}
                              </span>
                            )}
                          </div>
                        </AdvancedMarker>
                      );
                    })}

                  {activeInfo && (
                    <InfoWindow
                      position={activeInfo.position}
                      onCloseClick={() => setActiveInfo(null)}
                      maxWidth={290}
                    >
                      {activeInfo.kind === 'place' && (
                        <div className="p-1 text-left">
                          <p className="font-mono text-[10px] tracking-wider text-[#C8A252]">
                            {activeInfo.place.placeType.toUpperCase()}
                          </p>
                          <p className="mt-0.5 font-display text-lg leading-snug text-[#F2ECE1]">
                            {activeInfo.place.name}
                          </p>
                          <p className="mt-1 text-xs leading-relaxed text-[#CFC6B6]">
                            {activeInfo.place.description}
                          </p>
                        </div>
                      )}

                      {activeInfo.kind === 'territory' && (
                        <div className="p-1 text-left">
                          <p className="font-mono text-[10px] tracking-wider text-[#C8A252]">
                            APPROXIMATE HISTORICAL SPHERE
                          </p>
                          <p className="mt-0.5 font-display text-lg leading-snug text-[#F2ECE1]">
                            {activeInfo.territory.name}
                          </p>
                          <p className="text-[11px] text-[#CFC6B6]">
                            {activeInfo.territory.eraLabel}
                          </p>
                          <p className="mt-1.5 text-[11px] leading-relaxed text-[#A69C8E]">
                            {activeInfo.territory.accuracyCaveat}
                          </p>
                          <button
                            type="button"
                            onClick={() => navigate(`/dynasties/${activeInfo.territory.dynastyId}`)}
                            className="mt-2 inline-flex items-center gap-1 text-[11px] font-medium text-[#DFC07A] hover:underline"
                          >
                            Open Dynasty Monograph <ArrowRight className="h-3 w-3" />
                          </button>
                        </div>
                      )}

                      {activeInfo.kind === 'route' && (
                        <div className="p-1 text-left">
                          <p className="font-mono text-[10px] tracking-wider text-[#C8A252]">
                            {activeInfo.route.routeType.toUpperCase()}
                          </p>
                          <p className="mt-0.5 font-display text-lg leading-snug text-[#F2ECE1]">
                            {activeInfo.route.name}
                          </p>
                          <p className="mt-1 text-xs leading-relaxed text-[#CFC6B6]">
                            {activeInfo.route.description}
                          </p>
                        </div>
                      )}
                    </InfoWindow>
                  )}
                </GoogleMap>
              </APIProvider>
            )}
          </div>

          {/* Cartographic Legend & Accuracy Notice */}
          <div className="mt-4 flex flex-wrap items-center justify-between gap-4 border border-[#26211B] bg-[#13110F] px-4 py-3 text-xs">
            <div className="flex flex-wrap items-center gap-4">
              {(Object.keys(PLACE_COLORS) as HistoricalPlace['placeType'][]).map((type) => (
                <span key={type} className="inline-flex items-center gap-1.5 text-[#CFC6B6]">
                  <span
                    className="inline-block h-2.5 w-2.5 rounded-full"
                    style={{ backgroundColor: PLACE_COLORS[type] }}
                  />
                  {type}
                </span>
              ))}
            </div>
            <span className="font-mono text-[11px] text-[#C8A252]">
              Dashed polygons = Approximate pre-modern extent
            </span>
          </div>
        </div>

        {/* Right Inspection Panel */}
        <aside className="lg:col-span-4 space-y-5">
          {/* Focus Dynasty Polygon Selector */}
          <div className="border border-[#26211B] bg-[#13110F] p-5">
            <div className="flex items-center gap-2 font-mono text-xs text-[#C8A252] mb-3">
              <Layers className="h-3.5 w-3.5" />
              <span>TERRITORIAL OVERLAYS</span>
            </div>
            <select
              aria-label="Highlight specific empire polygon"
              value={selectedTerritoryId}
              onChange={(e) => {
                setSelectedTerritoryId(e.target.value);
                setActiveInfo(null);
              }}
              className="w-full border border-[#2B2620] bg-[#171411] px-3 py-2 text-xs text-[#F2ECE1] focus:border-[#C8A252] focus:outline-none"
            >
              <option value="all">Show All Filtered Era Polygons</option>
              {snapshot.territories.map((t) => (
                <option key={t.id} value={t.id}>
                  {t.name} ({t.eraLabel})
                </option>
              ))}
            </select>
            {selectedTerritoryId !== 'all' &&
              (() => {
                const terr = snapshot.territories.find((t) => t.id === selectedTerritoryId);
                if (!terr) return null;
                return (
                  <div className="mt-3 border-t border-[#24201B] pt-3 text-xs space-y-2">
                    <p className="text-[#CFC6B6] leading-relaxed">{terr.accuracyCaveat}</p>
                    <button
                      type="button"
                      onClick={() => navigate(`/dynasties/${terr.dynastyId}`)}
                      className="inline-flex items-center gap-1 text-[#DFC07A] hover:underline"
                    >
                      Open Dynasty Monograph <ArrowRight className="h-3 w-3" />
                    </button>
                  </div>
                );
              })()}
          </div>

          {/* Selected Historical Site Dossier */}
          {focusedPlace && (
            <div className="border border-[#3A3125] bg-[#15120F] p-5">
              <div className="flex items-center justify-between text-xs">
                <span className="font-mono text-[#C8A252]">
                  {focusedPlace.placeType.toUpperCase()}
                </span>
                <span className="font-mono text-[#9C9284]">
                  {focusedPlace.coordinates[0].toFixed(2)}°N, {focusedPlace.coordinates[1].toFixed(2)}°E
                </span>
              </div>
              <h2 className="mt-2 font-display text-2xl text-[#F2ECE1]">{focusedPlace.name}</h2>
              <p className="mt-0.5 text-xs italic text-[#9C9284]">
                Historical names: {focusedPlace.historicalNames.join(', ')}
              </p>
              <p className="mt-3 text-sm leading-relaxed text-[#CFC6B6]">
                {focusedPlace.description}
              </p>

              <div className="mt-4 flex flex-wrap gap-2 border-t border-[#26211B] pt-3 text-xs">
                {focusedPlace.dynastyIds.map((did) => {
                  const dyn = snapshot.dynasties.find((d) => d.id === did);
                  if (!dyn) return null;
                  return (
                    <button
                      key={did}
                      type="button"
                      onClick={() => navigate(`/dynasties/${did}`)}
                      className="border border-[#3B3123] bg-[#1A1611] px-2.5 py-1 text-[#DFC07A] hover:border-[#C8A252]"
                    >
                      {dyn.name} →
                    </button>
                  );
                })}
                {focusedPlace.linkedEventId && (
                  <button
                    type="button"
                    onClick={() => navigate(`/events?event=${focusedPlace.linkedEventId}`)}
                    className="border border-[#2B2620] px-2.5 py-1 text-[#CFC6B6] hover:border-[#C8A252]"
                  >
                    View Linked Event →
                  </button>
                )}
              </div>
            </div>
          )}

          {/* Quick Gazetteer Jump List */}
          <div className="border border-[#26211B] bg-[#13110F] p-5">
            <p className="font-mono text-xs text-[#C8A252] mb-3">
              GAZETTEER SITES ({visiblePlaces.length})
            </p>
            <div className="max-h-56 overflow-y-auto divide-y divide-[#221E19]">
              {visiblePlaces.map((pl) => (
                <button
                  key={pl.id}
                  type="button"
                  onClick={() => handleSelectPlace(pl)}
                  className={`flex w-full items-center justify-between py-2 text-left text-xs transition-colors ${
                    focusedPlace?.id === pl.id
                      ? 'text-[#DFC07A]'
                      : 'text-[#CFC6B6] hover:text-[#DFC07A]'
                  }`}
                >
                  <span className="inline-flex items-center gap-1.5 truncate">
                    <MapPin className="h-3 w-3 shrink-0 text-[#C8A252]" />
                    <span className="truncate">{pl.name}</span>
                  </span>
                  <span className="text-[10px] text-[#8E8477] ml-2 shrink-0">{pl.placeType}</span>
                </button>
              ))}
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
