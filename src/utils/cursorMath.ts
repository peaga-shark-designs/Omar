export interface Point2D {
  x: number;
  y: number;
}

export interface RectBounds {
  left: number;
  top: number;
  width: number;
  height: number;
}

/**
 * Computes a frame-rate-independent exponential smoothing factor (alpha in (0, 1])
 * from a damping speed constant `lambda` (1/s) and frame delta `dtSeconds`.
 * Higher `lambda` reduces follow latency while remaining smooth across 60Hz/120Hz/144Hz displays.
 */
export function computeDampedAlpha(lambda: number, dtSeconds: number): number {
  const safeDt = Math.min(Math.max(dtSeconds, 0.0005), 0.05);
  const safeLambda = Math.max(lambda, 0.1);
  return 1 - Math.exp(-safeLambda * safeDt);
}

/**
 * Standard scalar linear interpolation clamped to [0, 1] alpha.
 */
export function lerpScalar(current: number, target: number, alpha: number): number {
  const t = Math.min(Math.max(alpha, 0), 1);
  return current + (target - current) * t;
}

/**
 * 2D linear interpolation step between `current` and `target`.
 */
export function lerpPoint(current: Point2D, target: Point2D, alpha: number): Point2D {
  return {
    x: lerpScalar(current.x, target.x, alpha),
    y: lerpScalar(current.y, target.y, alpha),
  };
}

/**
 * Computes a subtle magnetic pull target toward a bounding element (e.g., Navbar MonogramLogo)
 * without overriding pointer precision. `pullStrength` in [0, 1] blends pointer -> anchor center.
 */
export function computeMagneticTarget(
  pointer: Point2D,
  bounds: RectBounds | null,
  pullStrength = 0.24,
  anchorXRatio = 0.5,
  anchorYRatio = 0.5,
  maxOffsetPx = 14
): Point2D {
  if (!bounds || bounds.width <= 0 || bounds.height <= 0 || pullStrength <= 0) {
    return { x: pointer.x, y: pointer.y };
  }

  const anchorX = bounds.left + bounds.width * anchorXRatio;
  const anchorY = bounds.top + bounds.height * anchorYRatio;
  const dx = anchorX - pointer.x;
  const dy = anchorY - pointer.y;

  const pullX = dx * pullStrength;
  const pullY = dy * pullStrength;
  const mag = Math.hypot(pullX, pullY);

  if (mag > maxOffsetPx && mag > 0) {
    const scale = maxOffsetPx / mag;
    return {
      x: pointer.x + pullX * scale,
      y: pointer.y + pullY * scale,
    };
  }

  return {
    x: pointer.x + pullX,
    y: pointer.y + pullY,
  };
}

/**
 * Returns true when two 2D points are within `epsilon` pixels so RAF loops can snap/settle cleanly.
 */
export function hasPointerSettled(current: Point2D, target: Point2D, epsilon = 0.05): boolean {
  return Math.hypot(target.x - current.x, target.y - current.y) <= epsilon;
}
