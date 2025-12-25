// Physics Simulation Constants

export const BALL_RADIUS = 15;
export const BALL_MASS = 1; // kg
export const GRAVITY = 9.8; // m/s²
export const GROUND_Y = 650;
export const TOLERANCE_PERCENTAGE = 10;
export const PIXELS_PER_METER = 50; // 50 pixels = 1 meter

// Friction coefficients
export const ROLLING_FRICTION = 0.002;
export const SLIDING_FRICTION = 0.05;

// Bucket dimensions
export const BUCKET_WIDTH = 80;
export const BUCKET_HEIGHT = 60;

// Unit conversions
export const pixelsToMeters = (pixels: number): number => pixels / PIXELS_PER_METER;
export const metersToPixels = (meters: number): number => meters * PIXELS_PER_METER;
