import { useEffect, useId, useRef, useState } from "react";
import { useTranslation } from "react-i18next";

import {
  motion,
  AnimatePresence,
  useInView,
  useReducedMotion,
} from "motion/react";

import { geoNaturalEarth1, geoPath, geoGraticule10 } from "d3-geo";

import { feature, mesh } from "topojson-client";

import worldData from "world-atlas/countries-110m.json";
import MapControls from "./MapControls";
import useMapNavigation from "../hooks/useMapNavigation";

import {
  mapOrigin,
  cartographicRoutes,
  transportationColors,
} from "../data/cartographicRoutes";

const MAP_WIDTH = 1200;
const MAP_HEIGHT = 580;

// ==========================================
// GEOGRAPHICAL DATA
// ==========================================

const world = feature(worldData, worldData.objects.countries);

// Remove Antarctica
const countries = world.features.filter(
  (country) => String(country.id) !== "010",
);

// Geographical projection
const projection = geoNaturalEarth1().fitExtent(
  [
    [20, 20],
    [MAP_WIDTH - 20, MAP_HEIGHT - 20],
  ],
  {
    type: "FeatureCollection",
    features: countries,
  },
);

const pathGenerator = geoPath(projection);

// Project origin coordinates
const originPoint = projection(mapOrigin.coordinates);

// Geographical grid
const graticule = geoGraticule10();

// Internal country boundaries
const countryBorders = mesh(
  worldData,
  worldData.objects.countries,
  (a, b) => a !== b && String(a.id) !== "010" && String(b.id) !== "010",
);

// Precalculate country paths
const countryPaths = countries.map((country, index) => ({
  id: String(country.id),
  key: `${country.id}-${index}`,
  name: country.properties.name,
  path: pathGenerator(country),
}));

const graticulePath = pathGenerator(graticule);
const bordersPath = pathGenerator(countryBorders);

// ==========================================
// TRANSPORTATION ROUTES
// ==========================================

const routeStyles = {
  sea: {
    strokeWidth: 1.1,
    dash: "5 4",
  },
  road: {
    strokeWidth: 1.2,
    dash: undefined,
  },
  air: {
    strokeWidth: 1,
    dash: "2 4",
  },
};

// Create curved transportation connections
function createRoute(start, end, curve = 0.25) {
  const [startX, startY] = start;
  const [endX, endY] = end;

  const distance = Math.hypot(endX - startX, endY - startY);

  const middleX = (startX + endX) / 2;

  const curveHeight = Math.max(5, distance * curve);

  const middleY = Math.max(8, Math.min(startY, endY) - curveHeight);

  return `
    M ${startX} ${startY}
    Q ${middleX} ${middleY}
    ${endX} ${endY}
  `;
}

// Precalculate route positions and paths
const projectedRoutes = cartographicRoutes
  .map((route) => ({
    ...route,
    point: projection(route.coordinates),
  }))
  .filter((route) => route.point && route.point.every(Number.isFinite))
  .map((route) => {
    const distance = Math.hypot(
      route.point[0] - originPoint[0],
      route.point[1] - originPoint[1],
    );

    return {
      ...route,
      path: createRoute(originPoint, route.point, route.curve),
      duration: Math.min(9, Math.max(3, distance * 0.018)),
    };
  });

// ==========================================
// MAIN COMPONENT
// ==========================================

function CartographicWorldMap({ activeMode = "all", variant = "interactive" }) {
  const isPreview = variant === "preview";
  const [isMobile, setIsMobile] = useState(() => typeof window !== "undefined" && window.matchMedia("(max-width: 767px)").matches);
  useEffect(() => {
    const query = window.matchMedia("(max-width: 767px)");
    const update = () => setIsMobile(query.matches);
    update();
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);
  return (
    <ResponsiveMap
      key={isPreview ? "preview" : isMobile ? "mobile" : "desktop"}
      activeMode={activeMode}
      isMobile={!isPreview && isMobile}
      isPreview={isPreview}
    />
  );
}

function ResponsiveMap({ activeMode, isMobile, isPreview }) {
  const { t } = useTranslation();

  const mapId = useId();
  const mapRef = useRef(null);

  const reducedMotion = useReducedMotion();

  const [hoveredDestination, setHoveredDestination] = useState(null);

  const [focusedDestination, setFocusedDestination] = useState(null);

  const [activeDestination, setActiveDestination] = useState(null);

  const isInView = useInView(mapRef, {
    amount: 0.15,
  });

  const shouldAnimate = isInView && !reducedMotion;

  // Unique SVG definition IDs
  const countryGradientId = `${mapId}-countries`;
  const oceanGlowId = `${mapId}-ocean`;
  const markerGlowId = `${mapId}-marker-glow`;
  const originGlowId = `${mapId}-origin-glow`;

  const [originX, originY] = originPoint;
  const viewportWidth = isMobile ? 480 : MAP_WIDTH;
  const viewportHeight = isMobile ? 600 : MAP_HEIGHT;
  const [panEnabled, setPanEnabled] = useState(false);
  const {
    svgRef,
    zoom,
    minZoom,
    maxZoom,
    canReset,
    transform,
    isDragging,
    isZoomed,
    zoomIn,
    zoomOut,
    resetView,
    consumeDrag,
    pointerHandlers,
  } = useMapNavigation({
    width: MAP_WIDTH,
    height: MAP_HEIGHT,
    focusPoint: originPoint,
    viewportWidth,
    viewportHeight,
    initialZoom: isMobile ? 2.5 : 1,
    maxZoom: isMobile ? 4 : 3,
  });

  // ==========================================
  // FILTERED ROUTES
  // ==========================================

  const visibleRoutes = projectedRoutes.filter(
    (route) => activeMode === "all" || route.mode === activeMode,
  );

  // Highlight countries with visible destinations
  const highlightedCountries = new Set(
    visibleRoutes.map((route) => String(route.countryId)),
  );

  const highlightedColor =
    activeMode === "all"
      ? "var(--color-accent)"
      : transportationColors[activeMode];

  // Destination markers
  const visibleDestinations = visibleRoutes.map((route) => ({
    id: route.id,
    name: route.destination,
    mode: route.mode,
    point: route.point,
    color: transportationColors[route.mode],
  }));

  const selectedId =
    isMobile ? activeDestination : hoveredDestination || focusedDestination || activeDestination;

  const selectedDestination = visibleDestinations.find(
    (destination) => destination.id === selectedId,
  );

  // Toggle persistent destination selection
  const toggleDestination = (id) => {
    setActiveDestination((current) => (current === id ? null : id));
  };

  // Tooltip positioning
  const tooltipWidth = 150;
  const tooltipHeight = 42;

  const tooltipX = selectedDestination
    ? Math.max(
        6,
        Math.min(
          MAP_WIDTH - tooltipWidth - 6,
          selectedDestination.point[0] - tooltipWidth / 2,
        ),
      )
    : 0;

  const tooltipY = selectedDestination
    ? Math.max(6, selectedDestination.point[1] - 58)
    : 0;

  return (
    <div ref={mapRef} className="relative w-full overflow-hidden">
      {!isPreview && !isMobile && <MapControls zoom={zoom} minZoom={minZoom} maxZoom={maxZoom} canReset={canReset} onZoomIn={zoomIn} onZoomOut={zoomOut} onReset={resetView} />}

      <svg
        ref={svgRef}
        viewBox={`0 0 ${viewportWidth} ${viewportHeight}`} 
        xmlns="http://www.w3.org/2000/svg"
        role={isPreview ? "img" : "group"}
        aria-label={t("networkPage.interactive.mapLabel")}
        {...(!isPreview && (!isMobile || panEnabled) ? pointerHandlers : {})}
        onClick={isPreview ? undefined : () => {
          if (consumeDrag()) return;
          setActiveDestination(null);
          setHoveredDestination(null);
          setFocusedDestination(null);
        }}
        className={`block h-auto w-full select-none overflow-hidden ${
          isDragging ? "cursor-grabbing" : isZoomed ? "cursor-grab" : "cursor-default"
        } ${isZoomed && (!isMobile || panEnabled) ? "touch-none" : "touch-pan-y"}`}
      >
        {/* ==========================================
            GRAPHIC DEFINITIONS
        ========================================== */}

        <defs>
          {/* Default country gradient */}
          <linearGradient
            id={countryGradientId}
            x1="0%"
            y1="0%"
            x2="100%"
            y2="100%"
          >
            <stop offset="0%" stopColor="#294B65" />

            <stop offset="50%" stopColor="#24435C" />

            <stop offset="100%" stopColor="#1C354B" />
          </linearGradient>

          {/* Ocean lighting */}
          <radialGradient id={oceanGlowId}>
            <stop offset="0%" stopColor="#244C6A" stopOpacity="0.22" />

            <stop offset="100%" stopColor="#0C1C2C" stopOpacity="0" />
          </radialGradient>

          {/* Türkiye background illumination */}
          <radialGradient id={originGlowId}>
            <stop offset="0%" stopColor="#E89B3C" stopOpacity="0.18" />

            <stop offset="45%" stopColor="#E89B3C" stopOpacity="0.06" />

            <stop offset="100%" stopColor="#E89B3C" stopOpacity="0" />
          </radialGradient>

          {/* Refined marker glow */}
          <filter
            id={markerGlowId}
            x="-100%"
            y="-100%"
            width="300%"
            height="300%"
          >
            <feGaussianBlur stdDeviation="1.5" result="blur" />

            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* Fixed interaction surface for dragging across the ocean */}
        <rect width={MAP_WIDTH} height={MAP_HEIGHT} fill="transparent" />

        {/* All geographic elements share the same SVG transform */}
        <g transform={transform}>
          {/* ==========================================
              OCEAN AND GEOGRAPHICAL GRID
          ========================================== */}

          <rect
            width={MAP_WIDTH}
            height={MAP_HEIGHT}
            fill={`url(#${oceanGlowId})`}
          />

          <path
            d={graticulePath}
            fill="none"
            stroke="#54748D"
            strokeWidth="0.5"
            strokeOpacity="0.12"
            className="pointer-events-none"
          />

          {/* ==========================================
              BASE COUNTRY SHAPES
          ========================================== */}

          <g>
            {countryPaths.map((country) => (
              <path
                key={country.key}
                d={country.path}
                fill={`url(#${countryGradientId})`}
                stroke="#456078"
                strokeWidth="0.4"
                strokeLinejoin="round"
              />
            ))}
          </g>

          {/* Internal country boundaries */}
          <path
            d={bordersPath}
            fill="none"
            stroke="#547087"
            strokeWidth="0.55"
            strokeOpacity="0.55"
            strokeLinejoin="round"
            className="pointer-events-none"
          />

          {/* ==========================================
              HIGHLIGHTED DESTINATION COUNTRIES
          ========================================== */}

          <g className="pointer-events-none">
            {countryPaths.map((country) => {
              const isTurkiye = country.id === String(mapOrigin.countryId);

              const isHighlighted = highlightedCountries.has(country.id);

              if (!isTurkiye && !isHighlighted) {
                return null;
              }

              return (
                <path
                  key={`highlight-${country.key}`}
                  d={country.path}
                  fill={isTurkiye ? "var(--color-accent)" : "#365B78"}
                  fillOpacity={isTurkiye ? 0.55 : 0.75}
                  stroke={isTurkiye ? "var(--color-accent)" : highlightedColor}
                  strokeOpacity={isTurkiye ? 1 : 0.65}
                  strokeWidth={isTurkiye ? 1.2 : 0.7}
                  strokeLinejoin="round"
                  className="transition-all duration-500 motion-reduce:transition-none"
                />
              );
            })}
          </g>

          {/* ==========================================
              TÜRKİYE GEOGRAPHICAL ILLUMINATION
          ========================================== */}

          <circle
            cx={originX}
            cy={originY}
            r="55"
            fill={`url(#${originGlowId})`}
            className="pointer-events-none"
          />

          {/* ==========================================
              TRANSPORTATION CONNECTIONS
          ========================================== */}

          <g className="pointer-events-none">
            <AnimatePresence initial={false}>
              {visibleRoutes.map((route) => {
                const style = routeStyles[route.mode];

                return (
                  <motion.g
                    key={route.id}
                    initial={reducedMotion ? false : { opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{
                      duration: reducedMotion ? 0 : 0.4,
                    }}
                  >
                    {/* Subtle route illumination */}
                    <path
                      d={route.path}
                      fill="none"
                      stroke={transportationColors[route.mode]}
                      strokeWidth="4"
                      strokeOpacity="0.035"
                    />

                    {/* Main transportation route */}
                    <path
                      d={route.path}
                      fill="none"
                      stroke={transportationColors[route.mode]}
                      strokeWidth={style.strokeWidth}
                      strokeDasharray={style.dash}
                      strokeLinecap="round"
                      opacity="0.85"
                    />
                  </motion.g>
                );
              })}
            </AnimatePresence>
          </g>

          {/* ==========================================
              MOVING TRANSPORTATION PARTICLES
          ========================================== */}

          {shouldAnimate && (
            <g className="pointer-events-none">
              {visibleRoutes.map((route, index) => (
                <circle
                  key={`particle-${activeMode}-${route.id}`}
                  r="2"
                  fill={transportationColors[route.mode]}
                  filter={`url(#${markerGlowId})`}
                  opacity="0"
                >
                  <animateMotion
                    path={route.path}
                    dur={`${route.duration}s`}
                    begin={`${index * 0.25}s`}
                    repeatCount="indefinite"
                    calcMode="paced"
                  />

                  <animate
                    attributeName="opacity"
                    values="0;1;1;0"
                    keyTimes="0;0.12;0.85;1"
                    dur={`${route.duration}s`}
                    begin={`${index * 0.25}s`}
                    repeatCount="indefinite"
                  />
                </circle>
              ))}
            </g>
          )}

          {/* ==========================================
              DESTINATION MARKERS
          ========================================== */}

          <AnimatePresence initial={false}>
            {visibleDestinations.map((destination) => {
              const [x, y] = destination.point;

              const isActive = selectedId === destination.id;

              return (
                <motion.g
                  key={destination.id}
                  initial={reducedMotion ? false : { opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{
                    duration: reducedMotion ? 0 : 0.3,
                  }}
                  {...(isPreview ? {} : {
                    role: "button",
                    tabIndex: 0,
                    "aria-label": `${destination.name}, ${t(`networkPage.interactive.filters.${destination.mode}`)}`,
                    "aria-pressed": activeDestination === destination.id,
                    onPointerEnter: (event) => {
                      if (event.pointerType === "mouse") setHoveredDestination(destination.id);
                    },
                    onPointerLeave: () => setHoveredDestination(null),
                    onFocus: () => setFocusedDestination(destination.id),
                    onBlur: () => setFocusedDestination(null),
                    onClick: (event) => {
                      event.stopPropagation();
                      if (!consumeDrag()) toggleDestination(destination.id);
                    },
                    onKeyDown: (event) => {
                      if (event.key === "Enter" || event.key === " ") {
                        event.preventDefault();
                        toggleDestination(destination.id);
                      }
                      if (event.key === "Escape") {
                        setActiveDestination(null);
                        setHoveredDestination(null);
                        setFocusedDestination(null);
                      }
                    },
                  })}
                  className={isPreview ? "pointer-events-none" : "cursor-pointer outline-none"}
                >
                  {/* Invisible interaction area */}
                  <circle cx={x} cy={y} r={isMobile ? 16 : 11} fill="transparent" />

                  {/* Marker illumination */}
                  <circle
                    cx={x}
                    cy={y}
                    r={isActive ? 11 : 6}
                    fill={destination.color}
                    opacity={isActive ? 0.16 : 0.07}
                    className="pointer-events-none"
                  />

                  {/* Outer marker ring */}
                  <circle
                    cx={x}
                    cy={y}
                    r={isActive ? 7.5 : 4.5}
                    fill="none"
                    stroke={destination.color}
                    strokeWidth={isActive ? 1.1 : 0.65}
                    opacity={isActive ? 0.9 : 0.45}
                    className="pointer-events-none"
                  />

                  {/* Main destination point */}
                  <circle
                    cx={x}
                    cy={y}
                    r={isActive ? 3.5 : 2.5}
                    fill={destination.color}
                    filter={`url(#${markerGlowId})`}
                    className="pointer-events-none"
                  />

                  {/* Marker center */}
                  <circle
                    cx={x}
                    cy={y}
                    r="0.9"
                    fill="#FFFFFF"
                    className="pointer-events-none"
                  />
                </motion.g>
              );
            })}
          </AnimatePresence>

          {/* ==========================================
              TÜRKİYE ORIGIN MARKER
          ========================================== */}

          <g className="pointer-events-none">
            {/* Two refined static rings */}
            {[8, 15].map((radius, index) => (
              <circle
                key={radius}
                cx={originX}
                cy={originY}
                r={radius}
                fill="none"
                stroke="var(--color-accent)"
                strokeWidth="0.8"
                opacity={0.6 - index * 0.25}
              />
            ))}

            {/* Animated pulse rings */}
            {shouldAnimate &&
              [0, 1.5].map((delay) => (
                <motion.circle
                  key={`origin-pulse-${delay}`}
                  cx={originX}
                  cy={originY}
                  r={6}
                  fill="none"
                  stroke="var(--color-accent)"
                  strokeWidth="0.8"
                  initial={{
                    r: 6,
                    opacity: 0,
                  }}
                  animate={{
                    r: [6, 25],
                    opacity: [0.5, 0],
                  }}
                  transition={{
                    duration: 3,
                    delay,
                    repeat: Infinity,
                    ease: "easeOut",
                  }}
                />
              ))}

            {/* Inner marker illumination */}
            <circle
              cx={originX}
              cy={originY}
              r="7"
              fill="var(--color-accent)"
              opacity="0.2"
            />

            {/* Main origin point */}
            <circle
              cx={originX}
              cy={originY}
              r="4"
              fill="var(--color-accent)"
              filter={`url(#${markerGlowId})`}
            />

            {/* Origin marker center */}
            <circle cx={originX} cy={originY} r="1.6" fill="#FFFFFF" />

            {/* Minimal label connector */}
            <path
              d={`
                M ${originX + 6} ${originY - 6}
                L ${originX + 22} ${originY - 26}
                H ${originX + 34}
              `}
              fill="none"
              stroke="var(--color-accent)"
              strokeWidth="0.8"
              opacity="0.75"
            />

            {/* Türkiye label */}
            <text
              x={originX + 40}
              y={originY - 29}
              textAnchor="start"
              fontSize="11"
              fontWeight="700"
              letterSpacing="1.5"
              fill="#FFFFFF"
              stroke="#0C1C2C"
              strokeWidth="2.5"
              paintOrder="stroke"
              className="uppercase"
            >
              {t("networkPage.interactive.origin")}
            </text>

            {/* Origin subtitle */}
            <text
              x={originX + 40}
              y={originY - 17}
              textAnchor="start"
              fontSize="7"
              fontWeight="500"
              letterSpacing="1.1"
              fill="var(--color-accent)"
              stroke="#0C1C2C"
              strokeWidth="1.5"
              paintOrder="stroke"
              className="uppercase"
            >
              {t("networkPage.interactive.originPoint")}
            </text>
          </g>

          {/* ==========================================
              DESTINATION TOOLTIP
          ========================================== */}

          <AnimatePresence>
            {!isPreview && !isMobile && selectedDestination && (
              <motion.g
                key={selectedDestination.id}
                initial={reducedMotion ? false : { opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{
                  duration: reducedMotion ? 0 : 0.2,
                }}
                className="pointer-events-none"
              >
                {/* Tooltip connector */}
                <path
                  d={`
                    M ${selectedDestination.point[0]}
                      ${selectedDestination.point[1] - 5}
                    L ${tooltipX + tooltipWidth / 2}
                      ${tooltipY + tooltipHeight}
                  `}
                  stroke={selectedDestination.color}
                  strokeWidth="0.6"
                  strokeOpacity="0.65"
                  fill="none"
                />

                {/* Tooltip background */}
                <rect
                  x={tooltipX}
                  y={tooltipY}
                  width={tooltipWidth}
                  height={tooltipHeight}
                  rx="4"
                  fill="#0C1C2C"
                  stroke={selectedDestination.color}
                  strokeOpacity="0.55"
                  strokeWidth="0.7"
                />

                {/* Top accent */}
                <path
                  d={`
                    M ${tooltipX + 10} ${tooltipY}
                    H ${tooltipX + tooltipWidth - 10}
                  `}
                  fill="none"
                  stroke={selectedDestination.color}
                  strokeWidth="1.2"
                />

                {/* Destination name */}
                <text
                  x={tooltipX + tooltipWidth / 2}
                  y={tooltipY + 17}
                  textAnchor="middle"
                  fontSize="12"
                  fontWeight="600"
                  fill="#FFFFFF"
                >
                  {selectedDestination.name}
                </text>

                {/* Transportation method */}
                <text
                  x={tooltipX + tooltipWidth / 2}
                  y={tooltipY + 31}
                  textAnchor="middle"
                  fontSize="9"
                  fill={selectedDestination.color}
                >
                  {t(
                    `networkPage.interactive.filters.${selectedDestination.mode}`,
                  )}
                </text>
              </motion.g>
            )}
          </AnimatePresence>
        </g>
      </svg>

      {isPreview ? null : isMobile ? (
        <>
          <MapControls mobile zoom={zoom} minZoom={minZoom} maxZoom={maxZoom} canReset={canReset} onZoomIn={zoomIn} onZoomOut={zoomOut} onReset={resetView} panEnabled={panEnabled} onTogglePan={() => setPanEnabled(value => !value)} />
          <p className="mb-3 text-center text-xs text-white/60">
            {t(panEnabled && isZoomed ? "networkPage.interactive.controls.dragHint" : "networkPage.interactive.controls.mobileHint")}
          </p>
          <div className="min-h-16 rounded-md border border-white/10 bg-dark/40 px-3 py-3" aria-live="polite">
            {selectedDestination ? (
              <div className="flex items-center justify-between gap-3">
                <div>
                  <p className="font-semibold text-white">{selectedDestination.name}</p>
                  <p className="text-sm" style={{ color: selectedDestination.color }}>{t(`networkPage.interactive.filters.${selectedDestination.mode}`)}</p>
                </div>
                <button type="button" className="flex h-11 w-11 items-center justify-center rounded-md text-xl text-white/70 focus-visible:outline-2 focus-visible:outline-accent" aria-label={t("networkPage.interactive.controls.closeDestination")} onClick={() => { setActiveDestination(null); setHoveredDestination(null); setFocusedDestination(null); }}>×</button>
              </div>
            ) : <p className="text-sm text-white/65">{t("networkPage.interactive.controls.selectDestination")}</p>}
          </div>
        </>
      ) : (
        <div className="pointer-events-none absolute bottom-4 left-4 text-xs text-white/55">
          {t(isZoomed ? "networkPage.interactive.controls.dragHint" : "networkPage.interactive.controls.zoomHint")}
        </div>
      )}
    </div>
  );
}

export default CartographicWorldMap;
