import React from "react";

interface RangoliMotifProps {
  size?: number | string;
  animate?: boolean;
  loop?: boolean;
  className?: string;
  strokeColor?: string;
}

export const RangoliMotif: React.FC<RangoliMotifProps> = ({
  size = 120,
  animate = true,
  loop = false,
  className = "",
  strokeColor = "var(--marigold)",
}) => {
  const paths = [
    // Center flower core
    "M 100 70 A 30 30 0 1 0 100 130 A 30 30 0 1 0 100 70 Z",
    // 8 Petals (Cardinal & Diagonal)
    "M 100 70 C 85 40 115 40 100 70 Z",
    "M 100 130 C 85 160 115 160 100 130 Z",
    "M 70 100 C 40 85 40 115 70 100 Z",
    "M 130 100 C 160 85 160 115 130 100 Z",
    "M 78.79 78.79 C 57.57 57.57 78.79 36.36 78.79 78.79 Z",
    "M 121.21 121.21 C 142.43 142.43 121.21 163.64 121.21 121.21 Z",
    "M 78.79 121.21 C 57.57 142.43 36.36 121.21 78.79 121.21 Z",
    "M 121.21 78.79 C 142.43 57.57 163.64 78.79 121.21 78.79 Z",
    // Outer concentric star lattice
    "M 100 20 L 120 60 L 160 40 L 140 80 L 180 100 L 140 120 L 160 160 L 120 140 L 100 180 L 80 140 L 40 160 L 60 120 L 20 100 L 60 80 L 40 40 L 80 60 Z",
    // Outer circle frame
    "M 100 10 A 90 90 0 1 0 100 190 A 90 90 0 1 0 100 10 Z",
  ];

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 200 200"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`inline-block select-none ${loop ? "rangoli-spinner" : ""} ${className}`}
      aria-hidden="true"
    >
      <g stroke={strokeColor} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
        {paths.map((d, index) => (
          <path
            key={index}
            d={d}
            className={animate ? "rangoli-path" : ""}
            style={
              animate
                ? {
                    animationDelay: `${index * 0.15}s`,
                  }
                : { strokeDashoffset: 0 }
            }
          />
        ))}
      </g>
    </svg>
  );
};
