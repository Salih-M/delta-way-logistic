import { useId, useRef } from "react";
import { useTranslation } from "react-i18next";
import { motion, useInView, useReducedMotion } from "motion/react";

import worldMap from "../data/worldMap.json";

const destinationIds = [
  "western",
  "northern",
  "eastern",
  "southern",
  "atlantic",
  "southeast",
];

const origin = worldMap.pins.turkiye;

const destinations = destinationIds
  .map((id) => ({
    id,
    ...worldMap.pins[id],
  }))
  .filter((point) => Number.isFinite(point.x));

function createRoute(start, end) {
  const middleX = (start.x + end.x) / 2;

  const distance = Math.hypot(end.x - start.x, end.y - start.y);

  const curveHeight = Math.max(5, distance * 0.25);

  const middleY = Math.min(start.y, end.y) - curveHeight;

  return `M ${start.x} ${start.y}
          Q ${middleX} ${middleY}
          ${end.x} ${end.y}`;
}

function WorldMap() {
  const { t } = useTranslation();

  const reducedMotion = useReducedMotion();
  const mapId = useId();
  const mapRef = useRef(null);

  const hasEntered = useInView(mapRef, {
    once: true,
    amount: 0.25,
  });

  const isInView = useInView(mapRef, {
    amount: 0.1,
  });

  const shouldAnimate = hasEntered && isInView && !reducedMotion;

  const glowId = `${mapId}-glow`;
  const gradientId = `${mapId}-gradient`;


  if (!origin) return null;

  return (
    <div ref={mapRef} className="relative w-full">
      <motion.svg
        viewBox={`-2 -8 ${worldMap.width + 4} ${worldMap.height + 12}`}
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        initial={reducedMotion ? false : "hidden"}
        animate={hasEntered || reducedMotion ? "visible" : "hidden"}
        className="h-auto w-full overflow-visible"
      >
        {/* Graphic definitions */}
        <defs>
          {/* Soft glow */}
          <filter id={glowId} x="-100%" y="-100%" width="300%" height="300%">
            <feGaussianBlur stdDeviation="0.65" result="blur" />

            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>

          {/* Continent gradient */}
          <linearGradient id={gradientId} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="white" stopOpacity="0.22" />

            <stop offset="50%" stopColor="white" stopOpacity="0.45" />

            <stop offset="100%" stopColor="white" stopOpacity="0.22" />
          </linearGradient>
        </defs>

        {/* Dotted world map */}
        <motion.g
          variants={{
            hidden: {
              opacity: 0,
            },
            visible: {
              opacity: 1,
              transition: {
                duration: reducedMotion ? 0 : 0.9,
              },
            },
          }}
        >
          {worldMap.dots.map((point, index) => (
            <circle
              key={index}
              cx={point.x}
              cy={point.y}
              r="0.22"
              fill={`url(#${gradientId})`}
            />
          ))}
        </motion.g>

        {/* International connection lines */}
        {destinations.map((destination, index) => {
          const route = createRoute(origin, destination);

          return (
            <motion.path
              key={destination.id}
              id={`${mapId}-route-${destination.id}`}
              d={route}
              fill="none"
              stroke="var(--color-accent)"
              strokeWidth="0.22"
              strokeLinecap="round"
              variants={{
                hidden: {
                  pathLength: 0,
                  opacity: 0,
                },
                visible: {
                  pathLength: 1,
                  opacity: 0.75,
                  transition: {
                    duration: reducedMotion ? 0 : 1.5,
                    delay: reducedMotion ? 0 : 0.3 + index * 0.17,
                    ease: "easeInOut",
                  },
                },
              }}
            />
          );
        })}

        {/* Moving route particles */}
        {shouldAnimate &&
          destinations.map((destination, index) => {
            const route = createRoute(origin, destination);

            const distance = Math.hypot(
              destination.x - origin.x,
              destination.y - origin.y,
            );

            const duration = Math.min(7, Math.max(3, distance * 0.07));

            return (
              <circle
                key={`particle-${destination.id}`}
                r="0.36"
                fill="var(--color-accent)"
                filter={`url(#${glowId})`}
                opacity="0"
              >
                {/* Travel along the route */}
                <animateMotion
                  path={route}
                  dur={`${duration}s`}
                  begin={`${2 + index * 0.25}s`}
                  repeatCount="indefinite"
                  calcMode="paced"
                />

                {/* Fade in and out */}
                <animate
                  attributeName="opacity"
                  values="0;1;1;0"
                  keyTimes="0;0.12;0.85;1"
                  dur={`${duration}s`}
                  begin={`${2 + index * 0.25}s`}
                  repeatCount="indefinite"
                />
              </circle>
            );
          })}

        {/* Destination markers */}
        {destinations.map((destination, index) => (
          <motion.g
            key={destination.id}
            variants={{
              hidden: {
                opacity: 0,
              },
              visible: {
                opacity: 1,
                transition: {
                  duration: reducedMotion ? 0 : 0.4,
                  delay: reducedMotion ? 0 : 1.8 + index * 0.17,
                },
              },
            }}
          >
            {/* Outer ring */}
            <circle
              cx={destination.x}
              cy={destination.y}
              r="1.15"
              fill="none"
              stroke="var(--color-accent)"
              strokeWidth="0.13"
              opacity="0.5"
            />

            {/* Inner glow */}
            <circle
              cx={destination.x}
              cy={destination.y}
              r="0.85"
              fill="var(--color-accent)"
              opacity="0.12"
            />

            {/* Main destination point */}
            <circle
              cx={destination.x}
              cy={destination.y}
              r="0.45"
              fill="var(--color-accent)"
              filter={`url(#${glowId})`}
            />
          </motion.g>
        ))}

        {/* Türkiye marker */}
        <motion.g
          variants={{
            hidden: {
              opacity: 0,
            },
            visible: {
              opacity: 1,
              transition: {
                duration: reducedMotion ? 0 : 0.6,
              },
            },
          }}
        >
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

          {/* Main origin point */}
          <circle
            cx={origin.x}
            cy={origin.y}
            r="0.8"
            fill="var(--color-accent)"
            filter={`url(#${glowId})`}
          />

          {/* Origin label */}
          <text
            x={origin.x}
            y={origin.y + 5.2}
            textAnchor="middle"
            fontSize="1.8"
            fontWeight="600"
            letterSpacing="0.15"
            fill="white"
          >
            {t("globalNetwork.origin")}
          </text>
        </motion.g>
      </motion.svg>
    </div>
  );
}

export default WorldMap;
