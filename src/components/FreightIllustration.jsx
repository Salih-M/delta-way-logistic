import { motion, useReducedMotion } from "motion/react";

function ContainerIllustration({ shared }) {
  return (
    <>
      {/* Container top */}
      <path
        d="M40 40 L68 18 H280 L252 40 Z"
        fill={shared ? "#e2e8f0" : "var(--color-secondary)"}
        stroke="var(--color-primary)"
        strokeWidth="1"
      />

      {/* Container side */}
      <path
        d="M252 40 L280 18 V88 L252 110 Z"
        fill={shared ? "#cbd5e1" : "var(--color-dark)"}
        stroke="var(--color-primary)"
        strokeWidth="1"
      />

      {/* Container body */}
      <rect
        x="40"
        y="40"
        width="212"
        height="70"
        rx="2"
        fill={shared ? "none" : "var(--color-primary)"}
        stroke="var(--color-primary)"
        strokeWidth="2"
      />

      {shared ? (
        // Shared cargo
        Array.from({ length: 8 }, (_, index) => {
          const x = 47 + (index % 4) * 50;
          const y = 47 + Math.floor(index / 4) * 28;

          const colors = [
            "var(--color-accent)",
            "var(--color-secondary)",
            "#94a3b8",
            "var(--color-primary)",
          ];

          return (
            <g key={index}>
              <rect
                x={x}
                y={y}
                width="45"
                height="24"
                rx="2"
                fill={colors[index % colors.length]}
              />

              <path
                d={`M${x + 18} ${y} v7 h9 v-7`}
                fill="none"
                stroke="white"
                opacity="0.6"
              />
            </g>
          );
        })
      ) : (
        // Dedicated container
        <>
          {Array.from({ length: 16 }, (_, index) => (
            <line
              key={index}
              x1={49 + index * 13}
              x2={49 + index * 13}
              y1="47"
              y2="103"
              stroke="white"
              strokeWidth="2"
              opacity="0.12"
            />
          ))}

          <rect
            x="46"
            y="46"
            width="200"
            height="58"
            rx="1"
            fill="none"
            stroke="var(--color-accent)"
            strokeWidth="1.5"
          />
        </>
      )}
    </>
  );
}

function TruckIllustration({ shared }) {
  return (
    <>
      {/* Trailer */}
      <rect
        x="15"
        y="25"
        width="205"
        height="75"
        rx="3"
        fill={shared ? "none" : "var(--color-primary)"}
        stroke="var(--color-primary)"
        strokeWidth="2"
      />

      {shared ? (
        Array.from({ length: 4 }, (_, index) => (
          <g key={index}>
            <rect
              x={22 + index * 48}
              y="33"
              width="43"
              height="59"
              rx="2"
              fill={
                [
                  "var(--color-accent)",
                  "#94a3b8",
                  "var(--color-secondary)",
                  "var(--color-primary)",
                ][index]
              }
            />

            <path
              d={`M${37 + index * 48} 33v10h12V33`}
              fill="none"
              stroke="white"
              opacity=".6"
            />
          </g>
        ))
      ) : (
        <>
          {Array.from({ length: 14 }, (_, index) => (
            <line
              key={index}
              x1={25 + index * 14}
              x2={25 + index * 14}
              y1="33"
              y2="92"
              stroke="white"
              strokeWidth="2"
              opacity=".12"
            />
          ))}

          <rect
            x="22"
            y="32"
            width="191"
            height="61"
            rx="1"
            fill="none"
            stroke="var(--color-accent)"
            strokeWidth="1.5"
          />
        </>
      )}

      {/* Truck cabin */}
      <path
        d="M226 48 H265 L298 76 V100 H226 Z"
        fill="var(--color-secondary)"
      />

      {/* Cabin window */}
      <path d="M238 55 H261 L282 75 H238 Z" fill="#b8d0df" />

      {/* Headlight */}
      <rect
        x="285"
        y="87"
        width="13"
        height="6"
        rx="2"
        fill="var(--color-accent)"
      />

      {/* Wheels */}
      {[42, 67, 182, 260].map((x) => (
        <g key={x}>
          <circle cx={x} cy="104" r="12" fill="var(--color-dark)" />

          <circle cx={x} cy="104" r="5" fill="#94a3b8" />
        </g>
      ))}
    </>
  );
}

function AirIllustration({ priority }) {
  return (
    <>
      {/* Aircraft silhouette */}
      <path
        d="
          M160 8
          Q168 8 170 24
          L174 50
          L275 78
          L275 90
          L174 76
          L172 105
          L200 118
          L200 125
          L160 116
          L120 125
          L120 118
          L148 105
          L146 76
          L45 90
          L45 78
          L146 50
          L150 24
          Q152 8 160 8 Z
        "
        fill="var(--color-primary)"
      />

      {/* Aircraft center detail */}
      <path d="M160 20V107" stroke="white" strokeWidth="1.5" opacity=".2" />

      {/* Engines */}
      <rect
        x="103"
        y="69"
        width="14"
        height="25"
        rx="6"
        fill="var(--color-secondary)"
      />

      <rect
        x="203"
        y="69"
        width="14"
        height="25"
        rx="6"
        fill="var(--color-secondary)"
      />

      {priority ? (
        // Clock symbol
        <g transform="translate(252 35)">
          <circle
            r="24"
            fill="var(--color-canvas)"
            stroke="var(--color-accent)"
            strokeWidth="2"
          />

          <circle
            r="17"
            fill="none"
            stroke="var(--color-accent)"
            strokeWidth="1.5"
          />

          <path
            d="M0 -10 V0 L8 5"
            fill="none"
            stroke="var(--color-accent)"
            strokeWidth="2"
            strokeLinecap="round"
          />
        </g>
      ) : (
        // Cargo packages
        <g transform="translate(235 12)">
          <rect width="27" height="25" rx="2" fill="var(--color-accent)" />

          <rect
            x="30"
            width="27"
            height="25"
            rx="2"
            fill="var(--color-secondary)"
          />

          <rect x="15" y="28" width="27" height="25" rx="2" fill="#94a3b8" />

          <path
            d="M10 0v8h7V0 M40 0v8h7V0 M25 28v8h7v-8"
            stroke="white"
            strokeWidth="1.5"
            fill="none"
            opacity=".7"
          />
        </g>
      )}
    </>
  );
}

function FreightIllustration({ type }) {
  const reducedMotion = useReducedMotion();

  return (
    <svg viewBox="0 0 320 140" aria-hidden="true" className="h-full w-full">
      {/* Ground shadow */}
      <ellipse
        cx="160"
        cy="128"
        rx="125"
        ry="6"
        fill="var(--color-primary)"
        opacity=".05"
      />

      <motion.g
        initial={reducedMotion ? false : { opacity: 0.4, x: -12 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{
          duration: reducedMotion ? 0 : 0.85,
          ease: [0.22, 1, 0.36, 1],
        }}
      >
        {(type === "fcl" || type === "lcl") && (
          <ContainerIllustration shared={type === "lcl"} />
        )}

        {(type === "ftl" || type === "ltl") && (
          <TruckIllustration shared={type === "ltl"} />
        )}

        {(type === "general" || type === "priority") && (
          <AirIllustration priority={type === "priority"} />
        )}
      </motion.g>
    </svg>
  );
}

export default FreightIllustration;
