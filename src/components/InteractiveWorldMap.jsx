import { useId, useRef, memo } from "react";
import { useTranslation } from "react-i18next";
import {
  motion,
  AnimatePresence,
  useInView,
  useReducedMotion,
} from "motion/react";

import worldMap from "../data/worldMap.json";

import { networkRoutes, networkColors } from "../data/networkRoutes";

const origin = worldMap.pins.turkiye;

// Resolve existing geographical pins
const routes = networkRoutes
  .map((route) => ({
    ...route,
    point: worldMap.pins[route.destination],
  }))
  .filter(
    (route) =>
      Number.isFinite(route.point?.x) && Number.isFinite(route.point?.y),
  );

const routeStyles = {
  sea: {
    dash: "0.8 0.65",
    strokeWidth: 0.26,
  },
  road: {
    dash: undefined,
    strokeWidth: 0.3,
  },
  air: {
    dash: "0.35 0.65",
    strokeWidth: 0.22,
  },
};

// Create curved connections
function createRoute(start, end, curveOffset = 1) {
  const middleX = (start.x + end.x) / 2;

  const distance = Math.hypot(end.x - start.x, end.y - start.y);

  const curveHeight = Math.max(5, distance * 0.25) * curveOffset;

  const middleY = Math.min(start.y, end.y) - curveHeight;

  return `
    M ${start.x} ${start.y}
    Q ${middleX} ${middleY}
    ${end.x} ${end.y}
  `;
}

// Render the dotted map separately so it does not
// re-render unnecessarily when changing filters.
const MapDots = memo(function MapDots({ gradientId }) {
  return (
    <g>
      {worldMap.dots.map((point, index) => (
        <circle
          key={index}
          cx={point.x}
          cy={point.y}
          r="0.22"
          fill={`url(#${gradientId})`}
        />
      ))}
    </g>
  );
});

function InteractiveWorldMap({ activeMode = "all" }) {
  const { t } = useTranslation();

  const reducedMotion = useReducedMotion();

  const mapId = useId();
  const mapRef = useRef(null);

  const hasEntered = useInView(mapRef, {
    once: true,
    amount: 0.15,
  });

  const isInView = useInView(mapRef, {
    amount: 0.1,
  });

  const shouldAnimate = hasEntered && isInView && !reducedMotion;

  const glowId = `${mapId}-glow`;
  const gradientId = `${mapId}-gradient`;

  // Filter transportation connections
  const visibleRoutes = routes.filter(
    (route) => activeMode === "all" || route.mode === activeMode,
  );

  // Avoid duplicate destination markers
  const visibleDestinations = Array.from(
    new Map(
      visibleRoutes.map((route) => [
        route.destination,
        {
          id: route.destination,
          ...route.point,
          color:
            activeMode === "all"
              ? "var(--color-accent)"
              : networkColors[route.mode],
        },
      ]),
    ).values(),
  );

  if (!origin) return null;

  // Calculate top padding to prevent higher arcs
  // from being cropped.
  const topPadding = Math.max(
    18,
    ...routes.map((route) => {
      const distance = Math.hypot(
        route.point.x - origin.x,
        route.point.y - origin.y,
      );

      const curveHeight = Math.max(5, distance * 0.25) * route.curveOffset;

      const controlY = Math.min(origin.y, route.point.y) - curveHeight;

      return Math.max(0, -controlY + 3);
    }),
  );

  const rightPadding = 4;
  const bottomPadding = 12;
  const leftPadding = 4;

  return (
    <div ref={mapRef} className="relative w-full">
      <motion.svg
        viewBox={`
          ${-leftPadding}
          ${-topPadding}
          ${worldMap.width + leftPadding + rightPadding}
          ${worldMap.height + topPadding + bottomPadding}
        `}
        xmlns="http://www.w3.org/2000/svg"
        role="img"
        aria-label={t("networkPage.interactive.mapLabel")}
        className="h-auto w-full overflow-visible"
      >
        {/* Graphic definitions */}
        <defs>
          {/* Soft marker glow */}
          <filter id={glowId} x="-100%" y="-100%" width="300%" height="300%">
            <feGaussianBlur stdDeviation="0.65" result="blur" />

            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>

          {/* Dotted continent gradient */}
          <linearGradient id={gradientId} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="white" stopOpacity="0.22" />

            <stop offset="50%" stopColor="white" stopOpacity="0.42" />

            <stop offset="100%" stopColor="white" stopOpacity="0.22" />
          </linearGradient>
        </defs>

        {/* Dotted geographical map */}
        <MapDots gradientId={gradientId} />

        {/* Transportation connection lines */}
        <AnimatePresence initial={false}>
          {visibleRoutes.map((route) => {
            const path = createRoute(origin, route.point, route.curveOffset);

            const style = routeStyles[route.mode];

            return (
              <motion.path
                key={route.id}
                d={path}
                fill="none"
                stroke={networkColors[route.mode]}
                strokeWidth={style.strokeWidth}
                strokeDasharray={style.dash}
                strokeLinecap="round"
                initial={reducedMotion ? false : { opacity: 0 }}
                animate={{ opacity: 0.8 }}
                exit={{ opacity: 0 }}
                transition={{
                  duration: reducedMotion ? 0 : 0.45,
                }}
              />
            );
          })}
        </AnimatePresence>

        {/* Moving transportation particles */}
        {shouldAnimate &&
          visibleRoutes.map((route, index) => {
            const path = createRoute(origin, route.point, route.curveOffset);

            const distance = Math.hypot(
              route.point.x - origin.x,
              route.point.y - origin.y,
            );

            const duration = Math.min(7, Math.max(3, distance * 0.07));

            return (
              <circle
                key={`particle-${activeMode}-${route.id}`}
                r="0.36"
                fill={networkColors[route.mode]}
                filter={`url(#${glowId})`}
                opacity="0"
              >
                <animateMotion
                  path={path}
                  dur={`${duration}s`}
                  begin={`${index * 0.25}s`}
                  repeatCount="indefinite"
                  calcMode="paced"
                />

                <animate
                  attributeName="opacity"
                  values="0;1;1;0"
                  keyTimes="0;0.12;0.85;1"
                  dur={`${duration}s`}
                  begin={`${index * 0.25}s`}
                  repeatCount="indefinite"
                />
              </circle>
            );
          })}

        {/* Destination markers */}
        <AnimatePresence initial={false}>
          {visibleDestinations.map((destination) => (
            <motion.g
              key={destination.id}
              initial={reducedMotion ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{
                duration: reducedMotion ? 0 : 0.35,
              }}
            >
              {/* Outer marker ring */}
              <circle
                cx={destination.x}
                cy={destination.y}
                r="1.25"
                fill="none"
                stroke={destination.color}
                strokeWidth="0.15"
                opacity="0.6"
              />

              {/* Marker glow */}
              <circle
                cx={destination.x}
                cy={destination.y}
                r="0.9"
                fill={destination.color}
                opacity="0.15"
              />

              {/* Main destination dot */}
              <circle
                cx={destination.x}
                cy={destination.y}
                r="0.48"
                fill={destination.color}
                filter={`url(#${glowId})`}
              />
            </motion.g>
          ))}
        </AnimatePresence>

        {/* Türkiye origin marker */}
        <g>
          {/* Static outer rings */}
          {[1.5, 2.5, 3.5].map((radius, index) => (
            <circle
              key={radius}
              cx={origin.x}
              cy={origin.y}
              r={radius}
              fill="none"
              stroke="var(--color-accent)"
              strokeWidth="0.15"
              opacity={0.6 - index * 0.15}
            />
          ))}

          {/* Animated pulse rings */}
          {shouldAnimate &&
            [0, 1.5].map((delay) => (
              <motion.circle
                key={`pulse-${delay}`}
                cx={origin.x}
                cy={origin.y}
                r={1.2}
                fill="none"
                stroke="var(--color-accent)"
                strokeWidth="0.2"
                initial={{
                  r: 1.2,
                  opacity: 0,
                }}
                animate={{
                  r: [1.2, 5.5],
                  opacity: [0.75, 0],
                }}
                transition={{
                  duration: 3,
                  delay,
                  repeat: Infinity,
                  ease: "easeOut",
                }}
              />
            ))}

          {/* Main origin dot */}
          <circle
            cx={origin.x}
            cy={origin.y}
            r="0.8"
            fill="var(--color-accent)"
            filter={`url(#${glowId})`}
          />

          {/* Türkiye label */}
          <text
            x={origin.x}
            y={origin.y + 5.2}
            textAnchor="middle"
            fontSize="1.8"
            fontWeight="600"
            letterSpacing="0.15"
            fill="white"
          >
            {t("networkPage.interactive.origin")}
          </text>
        </g>
      </motion.svg>
    </div>
  );
}

export default InteractiveWorldMap;
