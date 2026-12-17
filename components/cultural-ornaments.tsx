import type { CSSProperties } from "react";

/**
 * Subtle Javanese Batik Kawung geometric pattern overlay.
 * Designed at low opacity so it adds Nusantara heritage without visual clutter.
 */
export function BatikKawungPattern({
  color = "#F5B316",
  opacity = 0.08,
  id = "batik-kawung",
  style,
}: {
  color?: string;
  opacity?: number;
  id?: string;
  style?: CSSProperties;
}) {
  return (
    <svg
      aria-hidden="true"
      className="ornament-pattern"
      style={{
        position: "absolute",
        inset: 0,
        width: "100%",
        height: "100%",
        pointerEvents: "none",
        opacity,
        ...style,
      }}
    >
      <defs>
        <pattern
          id={id}
          width="56"
          height="56"
          patternUnits="userSpaceOnUse"
        >
          {/* Four-petal Kawung motif */}
          <ellipse
            cx="28"
            cy="14"
            rx="7"
            ry="13"
            fill="none"
            stroke={color}
            strokeWidth="1.1"
          />
          <ellipse
            cx="28"
            cy="42"
            rx="7"
            ry="13"
            fill="none"
            stroke={color}
            strokeWidth="1.1"
          />
          <ellipse
            cx="14"
            cy="28"
            rx="13"
            ry="7"
            fill="none"
            stroke={color}
            strokeWidth="1.1"
          />
          <ellipse
            cx="42"
            cy="28"
            rx="13"
            ry="7"
            fill="none"
            stroke={color}
            strokeWidth="1.1"
          />
          {/* Corner interlocking Kawung arcs */}
          <circle
            cx="0"
            cy="0"
            r="6"
            fill="none"
            stroke={color}
            strokeWidth="0.9"
          />
          <circle
            cx="56"
            cy="0"
            r="6"
            fill="none"
            stroke={color}
            strokeWidth="0.9"
          />
          <circle
            cx="0"
            cy="56"
            r="6"
            fill="none"
            stroke={color}
            strokeWidth="0.9"
          />
          <circle
            cx="56"
            cy="56"
            r="6"
            fill="none"
            stroke={color}
            strokeWidth="0.9"
          />
          {/* Center diamond dot (cecek) */}
          <circle cx="28" cy="28" r="2.2" fill={color} />
          <circle cx="28" cy="14" r="1.2" fill={color} />
          <circle cx="28" cy="42" r="1.2" fill={color} />
          <circle cx="14" cy="28" r="1.2" fill={color} />
          <circle cx="42" cy="28" r="1.2" fill={color} />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill={`url(#${id})`} />
    </svg>
  );
}

/**
 * Minimalist horizontal divider inspired by Thai Lai Kanok / Prajamyam lotus petals
 * with a central Dhammacakka-inspired medallion.
 */
export function ThaiKanokDivider({
  className = "",
  color = "#D97A1E",
}: {
  className?: string;
  color?: string;
}) {
  return (
    <div
      className={`thai-divider ${className}`}
      aria-hidden="true"
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        gap: "16px",
      }}
    >
      <span
        style={{
          flex: 1,
          height: "1px",
          background: `linear-gradient(90deg, transparent, ${color}55)`,
        }}
      />
      <svg
        width="108"
        height="28"
        viewBox="0 0 108 28"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Left Thai Kanok flame/petal sweep */}
        <path
          d="M42 14C34 14 31 6 22 6C16 6 12 10 8 14C12 18 16 22 22 22C31 22 34 14 42 14Z"
          stroke={color}
          strokeWidth="1.25"
          strokeOpacity="0.72"
        />
        <path
          d="M36 14C31 14 28 10 23 10C19.5 10 17 12 14.5 14C17 16 19.5 18 23 18C28 18 31 14 36 14Z"
          fill={color}
          fillOpacity="0.16"
        />
        {/* Center Thai Prajamyam / Lotus Medallion */}
        <path
          d="M54 3L57.5 10.5L65 14L57.5 17.5L54 25L50.5 17.5L43 14L50.5 10.5L54 3Z"
          fill={color}
          fillOpacity="0.18"
          stroke={color}
          strokeWidth="1.3"
        />
        <circle cx="54" cy="14" r="2.6" fill={color} />
        {/* Right Thai Kanok flame/petal sweep */}
        <path
          d="M66 14C74 14 77 6 86 6C92 6 96 10 100 14C96 18 92 22 86 22C77 22 74 14 66 14Z"
          stroke={color}
          strokeWidth="1.25"
          strokeOpacity="0.72"
        />
        <path
          d="M72 14C77 14 80 10 85 10C88.5 10 91 12 93.5 14C91 16 88.5 18 85 18C80 18 77 14 72 14Z"
          fill={color}
          fillOpacity="0.16"
        />
      </svg>
      <span
        style={{
          flex: 1,
          height: "1px",
          background: `linear-gradient(270deg, transparent, ${color}55)`,
        }}
      />
    </div>
  );
}

/**
 * Delicate Thai lotus / Kanok corner ornament for hero & feature banners.
 */
export function ThaiCornerOrnament({
  position = "top-right",
  color = "#F7C348",
  size = 110,
}: {
  position?: "top-right" | "bottom-left";
  color?: string;
  size?: number;
}) {
  const posStyle: CSSProperties =
    position === "top-right"
      ? { top: 0, right: 0 }
      : { bottom: 0, left: 0, transform: "rotate(180deg)" };

  return (
    <svg
      aria-hidden="true"
      width={size}
      height={size}
      viewBox="0 0 120 120"
      fill="none"
      style={{
        position: "absolute",
        pointerEvents: "none",
        opacity: 0.28,
        ...posStyle,
      }}
    >
      <path
        d="M120 0V78C105 64 96 48 92 28C72 24 56 15 42 0H120Z"
        fill={color}
        fillOpacity="0.12"
      />
      <path
        d="M120 16C98 16 82 32 82 54C82 38 70 26 54 26C76 26 92 10 92 0"
        stroke={color}
        strokeWidth="1.4"
        strokeLinecap="round"
      />
      <path
        d="M120 38C104 38 92 50 92 66C92 54 83 45 71 45C87 45 99 33 99 17"
        stroke={color}
        strokeWidth="1.1"
        strokeLinecap="round"
        strokeOpacity="0.7"
      />
      <circle cx="96" cy="24" r="3" fill={color} />
      <circle cx="82" cy="38" r="2" fill={color} fillOpacity="0.7" />
    </svg>
  );
}
