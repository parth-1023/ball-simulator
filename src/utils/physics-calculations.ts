import type { Point, EnergyData, Measurement, PhysicsCalculation, PathSegment } from "@/types/physics";
import {
  GRAVITY,
  GROUND_Y,
  BALL_MASS,
  BALL_RADIUS,
  TOLERANCE_PERCENTAGE,
  pixelsToMeters,
  metersToPixels,
} from "./physics-constants";

// Calculate measurement for a line segment
export const calculateMeasurement = (start: Point, end: Point): Measurement => {
  const deltaX = end.x - start.x;
  const deltaY = end.y - start.y;
  const length = Math.sqrt(deltaX * deltaX + deltaY * deltaY);
  const height = Math.abs(deltaY);
  const angle = Math.atan2(-deltaY, deltaX) * (180 / Math.PI);

  return {
    length: pixelsToMeters(length),
    height: pixelsToMeters(height),
    angle,
    start,
    end,
  };
};

// Calculate energy values
export const calculateEnergy = (
  velocityX: number,
  velocityY: number,
  ballY: number,
  initialEnergy: number
): EnergyData => {
  const velocitySquared = velocityX * velocityX + velocityY * velocityY;
  const kineticEnergy = 0.5 * BALL_MASS * velocitySquared;
  const height = GROUND_Y - ballY;
  const potentialEnergy = BALL_MASS * GRAVITY * height;
  const totalEnergy = kineticEnergy + potentialEnergy;
  const energyLoss = initialEnergy - totalEnergy;

  return {
    kineticEnergy,
    potentialEnergy,
    totalEnergy,
    energyLoss,
  };
};

// Calculate prediction accuracy
export const calculatePredictionAccuracy = (predicted: number, actual: number): number => {
  if (actual === 0) return predicted === 0 ? 100 : 0;
  return Math.max(0, 100 - Math.abs((predicted - actual) / actual) * 100);
};

// Check if prediction is within tolerance
export const isPredictionCorrect = (predicted: number, actual: number): boolean => {
  if (actual === 0) return Math.abs(predicted) < 0.1;
  return Math.abs((predicted - actual) / actual) * 100 <= TOLERANCE_PERCENTAGE;
};

// Physics calculations for the path
export const calculatePhysics = (
  path: PathSegment[],
  speedControlMode: "combined" | "separate",
  initialVelocity: number,
  horizontalSpeed: number,
  verticalSpeed: number
): PhysicsCalculation | null => {
  if (path.length === 0) return null;

  const firstSegment = path[0];
  if (firstSegment.points.length < 2) return null;

  const start = firstSegment.points[0];
  const end = firstSegment.points[firstSegment.points.length - 1];

  const rampMeasurement = calculateMeasurement(start, end);
  const rampLength = rampMeasurement.length;
  const rampAngle = Math.abs(rampMeasurement.angle) * (Math.PI / 180);

  const u =
    speedControlMode === "separate"
      ? Math.sqrt(horizontalSpeed * horizontalSpeed + verticalSpeed * verticalSpeed)
      : initialVelocity;

  const accelerationOnRamp = GRAVITY * Math.sin(rampAngle);
  const finalVelocityAfterRamp = Math.sqrt(u * u + 2 * accelerationOnRamp * rampLength);
  let timeOnRamp: number;
  if (rampLength <= 0) {
    timeOnRamp = 0;
  } else if (Math.abs(accelerationOnRamp) < 0.0001) {
    // Horizontal ramp (zero acceleration): use t = d/v
    timeOnRamp = u > 0 ? rampLength / u : 0;
  } else {
    // Normal case: use t = (v - u) / a
    timeOnRamp = (finalVelocityAfterRamp - u) / accelerationOnRamp;
  }


  const projectileStartHeight = pixelsToMeters(GROUND_Y - end.y);
  const horizontalVelocity = finalVelocityAfterRamp * Math.cos(rampAngle);
  const verticalVelocityCalc = finalVelocityAfterRamp * Math.sin(rampAngle);

  const discriminant =
    verticalVelocityCalc * verticalVelocityCalc + 2 * GRAVITY * projectileStartHeight;
  const projectileTime =
    discriminant > 0 ? (verticalVelocityCalc + Math.sqrt(discriminant)) / GRAVITY : 0;

  const maxHeightFromStart =
    projectileStartHeight + (verticalVelocityCalc * verticalVelocityCalc) / (2 * GRAVITY);
  const horizontalDistance = horizontalVelocity * projectileTime;

  const finalVerticalVelocity = verticalVelocityCalc + GRAVITY * projectileTime;
  const landingVelocity = Math.sqrt(
    horizontalVelocity * horizontalVelocity + finalVerticalVelocity * finalVerticalVelocity
  );

  const rampHorizontalDistance = rampLength * Math.cos(rampAngle);
  const totalDistance = rampHorizontalDistance + horizontalDistance;

  return {
    initialVelocity: u,
    finalVelocityAfterRamp,
    timeOnRamp,
    accelerationOnRamp,
    projectileTime,
    maxHeight: maxHeightFromStart,
    horizontalDistance,
    landingVelocity,
    totalDistance,
  };
};

// Check if ball is inside bucket
export const checkBucketHit = (
  ballX: number,
  ballY: number,
  bucket: { x: number; y: number; width: number; height: number }
): boolean => {
  const ballBottom = ballY + BALL_RADIUS;
  const bucketLeft = bucket.x - bucket.width / 2;
  const bucketRight = bucket.x + bucket.width / 2;
  const bucketTop = bucket.y - bucket.height;

  return (
    ballX >= bucketLeft &&
    ballX <= bucketRight &&
    ballBottom >= bucketTop &&
    ballBottom <= bucket.y
  );
};

// Get interpolated path points
export const getPathPoints = (path: PathSegment[]): Point[] => {
  const points: Point[] = [];

  path.forEach((segment) => {
    if (segment.type === "line") {
      for (let i = 0; i < segment.points.length - 1; i++) {
        const p1 = segment.points[i];
        const p2 = segment.points[i + 1];
        const distance = Math.hypot(p2.x - p1.x, p2.y - p1.y);
        const steps = Math.max(Math.floor(distance / 5), 1);

        for (let t = 0; t <= steps; t++) {
          const ratio = t / steps;
          points.push({
            x: p1.x + (p2.x - p1.x) * ratio,
            y: p1.y + (p2.y - p1.y) * ratio,
          });
        }
      }
    } else if (segment.type === "curve") {
      for (let i = 0; i < segment.points.length - 1; i++) {
        const p1 = segment.points[i];
        const p2 = segment.points[i + 1];
        const steps = 30;

        for (let t = 0; t <= steps; t++) {
          const ratio = t / steps;
          points.push({
            x: p1.x + (p2.x - p1.x) * ratio,
            y: p1.y + (p2.y - p1.y) * ratio,
          });
        }
      }
    }
  });

  return points;
};

// Check collision with path
export const getCollisionPoint = (ballPos: Point, pathPoints: Point[]): Point | null => {
  let closestPoint: Point | null = null;
  let minDistance = Infinity;

  for (let i = 0; i < pathPoints.length - 1; i++) {
    const p1 = pathPoints[i];
    const p2 = pathPoints[i + 1];

    const segmentX = p2.x - p1.x;
    const segmentY = p2.y - p1.y;
    const segmentLength = Math.sqrt(segmentX * segmentX + segmentY * segmentY);

    if (segmentLength === 0) continue;

    const segmentUnitX = segmentX / segmentLength;
    const segmentUnitY = segmentY / segmentLength;

    const ballToP1X = ballPos.x - p1.x;
    const ballToP1Y = ballPos.y - p1.y;

    const projectionLength = ballToP1X * segmentUnitX + ballToP1Y * segmentUnitY;
    const clampedProjection = Math.max(0, Math.min(segmentLength, projectionLength));

    const closestX = p1.x + clampedProjection * segmentUnitX;
    const closestY = p1.y + clampedProjection * segmentUnitY;

    const distance = Math.sqrt(
      (ballPos.x - closestX) * (ballPos.x - closestX) +
        (ballPos.y - closestY) * (ballPos.y - closestY)
    );

    if (
      distance < BALL_RADIUS + 2 &&
      ballPos.y >= closestY - BALL_RADIUS - 5 &&
      distance < minDistance
    ) {
      minDistance = distance;
      closestPoint = { x: closestX, y: closestY };
    }
  }

  return closestPoint;
};
