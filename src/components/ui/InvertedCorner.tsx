import type { SVGProps } from "react";

export type CornerOrientation =
  | "top-left"
  | "top-right"
  | "bottom-left"
  | "bottom-right";

interface InvertedCornerProps extends Omit<SVGProps<SVGSVGElement>, "fill"> {
  /** Which corner of the square carries the solid fill (the concave curve faces opposite). */
  corner: CornerOrientation;
  /** Size in px (matches the notch border-radius). Defaults to 28. */
  size?: number;
}

const PATH_BY_CORNER: Record<CornerOrientation, string> = {
  "top-right": "M 0 0 L 28 0 L 28 28 A 28 28 0 0 0 0 0 Z",
  "top-left": "M 28 0 L 0 0 L 0 28 A 28 28 0 0 1 28 0 Z",
  "bottom-right": "M 28 0 L 28 28 L 0 28 A 28 28 0 0 0 28 0 Z",
  "bottom-left": "M 0 0 L 0 28 L 28 28 A 28 28 0 0 1 0 0 Z",
};

export function InvertedCorner({
  corner,
  size = 28,
  className = "",
  ...rest
}: InvertedCornerProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 28 28"
      fill="currentColor"
      aria-hidden="true"
      className={`pointer-events-none block shrink-0 select-none text-[var(--bg-canvas)] transition-colors duration-500 ${className}`}
      {...rest}
    >
      <path d={PATH_BY_CORNER[corner]} />
    </svg>
  );
}
