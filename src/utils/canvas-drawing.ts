import type { Point, PathSegment, Bucket, Measurement } from "@/types/physics";
import { BALL_RADIUS, GROUND_Y, pixelsToMeters } from "./physics-constants";

// Draw mountain background
export const drawBackground = (ctx: CanvasRenderingContext2D, canvas: HTMLCanvasElement) => {
  // Sky gradient
  const skyGradient = ctx.createLinearGradient(0, 0, 0, canvas.height);
  skyGradient.addColorStop(0, "#87CEEB");
  skyGradient.addColorStop(0.7, "#B0E0E6");
  skyGradient.addColorStop(1, "#E0F6FF");
  ctx.fillStyle = skyGradient;
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  // Mountains
  ctx.fillStyle = "#8B7D6B";
  ctx.beginPath();
  ctx.moveTo(0, canvas.height);
  ctx.lineTo(0, canvas.height - 150);
  ctx.lineTo(150, canvas.height - 200);
  ctx.lineTo(250, canvas.height - 150);
  ctx.lineTo(300, canvas.height - 180);
  ctx.lineTo(canvas.width, canvas.height - 100);
  ctx.lineTo(canvas.width, canvas.height);
  ctx.closePath();
  ctx.fill();

  // Snow caps
  ctx.fillStyle = "#FFFFFF";
  ctx.beginPath();
  ctx.moveTo(150, canvas.height - 200);
  ctx.lineTo(130, canvas.height - 180);
  ctx.lineTo(170, canvas.height - 180);
  ctx.closePath();
  ctx.fill();

  ctx.beginPath();
  ctx.moveTo(300, canvas.height - 180);
  ctx.lineTo(280, canvas.height - 160);
  ctx.lineTo(320, canvas.height - 160);
  ctx.closePath();
  ctx.fill();

  // Ground
  ctx.fillStyle = "#C4A574";
  ctx.fillRect(0, GROUND_Y, canvas.width, canvas.height - GROUND_Y);
  ctx.fillStyle = "rgba(0, 0, 0, 0.1)";
  ctx.fillRect(0, GROUND_Y, canvas.width, 5);
};

// Draw bucket
export const drawBucket = (ctx: CanvasRenderingContext2D, bucket: Bucket) => {
  const bucketLeft = bucket.x - bucket.width / 2;
  const bucketRight = bucket.x + bucket.width / 2;
  const bucketTop = bucket.y - bucket.height;
  const bucketBottom = bucket.y;

  // Shadow
  ctx.fillStyle = "rgba(0, 0, 0, 0.2)";
  ctx.fillRect(bucketLeft + 3, bucketBottom + 3, bucket.width, 8);

  // Body gradient
  const bucketGradient = ctx.createLinearGradient(bucketLeft, bucketTop, bucketRight, bucketBottom);
  bucketGradient.addColorStop(0, "#8B7355");
  bucketGradient.addColorStop(0.5, "#6B5847");
  bucketGradient.addColorStop(1, "#5A4A3A");
  ctx.fillStyle = bucketGradient;
  ctx.fillRect(bucketLeft, bucketTop, bucket.width, bucket.height);

  // Rim
  ctx.fillStyle = "#4A3728";
  ctx.fillRect(bucketLeft - 5, bucketTop - 3, bucket.width + 10, 6);

  // Planks
  ctx.strokeStyle = "rgba(0, 0, 0, 0.3)";
  ctx.lineWidth = 1;
  for (let i = 0; i < 4; i++) {
    const plankY = bucketTop + (bucket.height / 4) * i;
    ctx.beginPath();
    ctx.moveTo(bucketLeft, plankY);
    ctx.lineTo(bucketRight, plankY);
    ctx.stroke();
  }

  // Handles
  ctx.strokeStyle = "#654321";
  ctx.lineWidth = 3;
  ctx.lineCap = "round";
  ctx.beginPath();
  ctx.arc(bucketLeft - 8, bucketTop + bucket.height / 3, 8, -Math.PI / 3, Math.PI / 3);
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(bucketRight + 8, bucketTop + bucket.height / 3, 8, (2 * Math.PI) / 3, (4 * Math.PI) / 3);
  ctx.stroke();

  // Hit indicator
  if (bucket.isHit) {
    ctx.shadowColor = "#10B981";
    ctx.shadowBlur = 20;
    ctx.strokeStyle = "#10B981";
    ctx.lineWidth = 4;
    ctx.strokeRect(bucketLeft - 2, bucketTop - 2, bucket.width + 4, bucket.height + 4);
    ctx.shadowBlur = 0;

    ctx.fillStyle = "#10B981";
    ctx.font = "bold 16px Inter, sans-serif";
    ctx.textAlign = "center";
    ctx.fillText("SUCCESS! 🎯", bucket.x, bucketTop - 20);
  }
};

// Draw ball with shadow
export const drawBall = (ctx: CanvasRenderingContext2D, position: Point) => {
  if (!isFinite(position.x) || !isFinite(position.y)) return;

  // Shadow
  ctx.fillStyle = "rgba(0, 0, 0, 0.25)";
  ctx.beginPath();
  ctx.ellipse(position.x, position.y + BALL_RADIUS + 3, BALL_RADIUS * 0.9, BALL_RADIUS * 0.3, 0, 0, Math.PI * 2);
  ctx.fill();

  // Ball gradient
  const gradient = ctx.createRadialGradient(position.x - 5, position.y - 5, 2, position.x, position.y, BALL_RADIUS);
  gradient.addColorStop(0, "#ff6b6b");
  gradient.addColorStop(0.4, "#ee5a52");
  gradient.addColorStop(0.7, "#dc2626");
  gradient.addColorStop(1, "#991b1b");

  ctx.fillStyle = gradient;
  ctx.shadowColor = "rgba(220, 38, 38, 0.5)";
  ctx.shadowBlur = 15;
  ctx.beginPath();
  ctx.arc(position.x, position.y, BALL_RADIUS, 0, Math.PI * 2);
  ctx.fill();
  ctx.shadowBlur = 0;

  // Highlights
  ctx.fillStyle = "rgba(255, 255, 255, 0.6)";
  ctx.beginPath();
  ctx.arc(position.x - 5, position.y - 5, BALL_RADIUS * 0.25, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = "rgba(255, 255, 255, 0.3)";
  ctx.beginPath();
  ctx.arc(position.x - 3, position.y - 7, BALL_RADIUS * 0.15, 0, Math.PI * 2);
  ctx.fill();
};

// Draw path segments
export const drawPath = (ctx: CanvasRenderingContext2D, path: PathSegment[]) => {
  path.forEach((segment) => {
    // Shadow
    ctx.strokeStyle = "rgba(0, 0, 0, 0.3)";
    ctx.lineWidth = 8;
    ctx.lineCap = "round";
    ctx.lineJoin = "round";

    if (segment.type === "line" && segment.points.length >= 2) {
      ctx.beginPath();
      ctx.moveTo(segment.points[0].x + 2, segment.points[0].y + 3);
      for (let i = 1; i < segment.points.length; i++) {
        ctx.lineTo(segment.points[i].x + 2, segment.points[i].y + 3);
      }
      ctx.stroke();
    } else if (segment.type === "curve" && segment.points.length >= 2) {
      ctx.beginPath();
      ctx.moveTo(segment.points[0].x + 2, segment.points[0].y + 3);
      for (let i = 1; i < segment.points.length; i++) {
        const xc = (segment.points[i - 1].x + segment.points[i].x) / 2;
        const yc = (segment.points[i - 1].y + segment.points[i].y) / 2;
        ctx.quadraticCurveTo(segment.points[i - 1].x + 2, segment.points[i - 1].y + 3, xc + 2, yc + 3);
      }
      const last = segment.points[segment.points.length - 1];
      ctx.lineTo(last.x + 2, last.y + 3);
      ctx.stroke();
    }

    // Main path
    const pathGradient = ctx.createLinearGradient(0, 0, 0, 20);
    pathGradient.addColorStop(0, "#8B7355");
    pathGradient.addColorStop(0.5, "#6B5847");
    pathGradient.addColorStop(1, "#5A4A3A");
    ctx.strokeStyle = pathGradient;
    ctx.lineWidth = 6;

    if (segment.type === "line" && segment.points.length >= 2) {
      ctx.beginPath();
      ctx.moveTo(segment.points[0].x, segment.points[0].y);
      for (let i = 1; i < segment.points.length; i++) {
        ctx.lineTo(segment.points[i].x, segment.points[i].y);
      }
      ctx.stroke();

      // Planks
      ctx.strokeStyle = "rgba(0, 0, 0, 0.2)";
      ctx.lineWidth = 1;
      for (let i = 0; i < segment.points.length - 1; i++) {
        const segments = 10;
        for (let j = 0; j < segments; j++) {
          const t = j / segments;
          const x = segment.points[i].x + (segment.points[i + 1].x - segment.points[i].x) * t;
          const y = segment.points[i].y + (segment.points[i + 1].y - segment.points[i].y) * t;
          const dx = segment.points[i + 1].x - segment.points[i].x;
          const dy = segment.points[i + 1].y - segment.points[i].y;
          const len = Math.sqrt(dx * dx + dy * dy);
          if (len > 0) {
            const nx = (-dy / len) * 3;
            const ny = (dx / len) * 3;
            ctx.beginPath();
            ctx.moveTo(x + nx, y + ny);
            ctx.lineTo(x - nx, y - ny);
            ctx.stroke();
          }
        }
      }
    } else if (segment.type === "curve" && segment.points.length >= 2) {
      ctx.beginPath();
      ctx.moveTo(segment.points[0].x, segment.points[0].y);
      for (let i = 1; i < segment.points.length; i++) {
        const xc = (segment.points[i - 1].x + segment.points[i].x) / 2;
        const yc = (segment.points[i - 1].y + segment.points[i].y) / 2;
        ctx.quadraticCurveTo(segment.points[i - 1].x, segment.points[i - 1].y, xc, yc);
      }
      const last = segment.points[segment.points.length - 1];
      ctx.lineTo(last.x, last.y);
      ctx.stroke();
    }

    // Control points
    segment.points.forEach((point, idx) => {
      ctx.fillStyle = idx === 0 ? "#10b981" : "#6366f1";
      ctx.strokeStyle = "#ffffff";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(point.x, point.y, 6, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
    });
  });
};

// Draw current drawing points
export const drawCurrentPoints = (ctx: CanvasRenderingContext2D, points: Point[]) => {
  if (points.length === 0) return;

  ctx.strokeStyle = "#fbbf24";
  ctx.lineWidth = 4;
  ctx.setLineDash([8, 4]);
  ctx.beginPath();
  ctx.moveTo(points[0].x, points[0].y);
  for (let i = 1; i < points.length; i++) {
    ctx.lineTo(points[i].x, points[i].y);
  }
  ctx.stroke();
  ctx.setLineDash([]);

  points.forEach((point) => {
    ctx.fillStyle = "#fbbf24";
    ctx.strokeStyle = "#ffffff";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(point.x, point.y, 6, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
  });
};

// Draw measurements
export const drawMeasurements = (
  ctx: CanvasRenderingContext2D,
  measurements: Measurement[],
  bucket: Bucket | null,
  bucketDistance: number,
  path: PathSegment[],
  finalLandingPoint: Point | null
) => {
  measurements.forEach((measurement) => {
    const { start, end, length, height, angle } = measurement;

    ctx.save();
    ctx.strokeStyle = "#ff6b6b";
    ctx.lineWidth = 2;
    ctx.setLineDash([5, 5]);

    const midX = (start.x + end.x) / 2;
    const midY = (start.y + end.y) / 2;

    // Length line
    ctx.beginPath();
    ctx.moveTo(start.x, start.y - 20);
    ctx.lineTo(end.x, end.y - 20);
    ctx.stroke();

    // Length text
    ctx.fillStyle = "#ff6b6b";
    ctx.fillRect(midX - 25, midY - 35, 50, 20);
    ctx.fillStyle = "white";
    ctx.font = "12px Inter, sans-serif";
    ctx.textAlign = "center";
    ctx.fillText(`${length.toFixed(1)}m`, midX, midY - 22);

    // Height
    if (height > 0.1) {
      ctx.strokeStyle = "#10b981";
      ctx.beginPath();
      ctx.moveTo(Math.max(start.x, end.x) + 20, start.y);
      ctx.lineTo(Math.max(start.x, end.x) + 20, end.y);
      ctx.stroke();

      const heightMidY = (start.y + end.y) / 2;
      ctx.fillStyle = "#10b981";
      ctx.fillRect(Math.max(start.x, end.x) + 25, heightMidY - 10, 40, 20);
      ctx.fillStyle = "white";
      ctx.fillText(`h=${height.toFixed(1)}m`, Math.max(start.x, end.x) + 45, heightMidY + 3);
    }

    // Angle
    if (Math.abs(angle) > 1) {
      ctx.strokeStyle = "#8b5cf6";
      const angleRadius = 40;
      ctx.beginPath();
      ctx.arc(start.x, start.y, angleRadius, 0, -angle * (Math.PI / 180));
      ctx.stroke();

      ctx.fillStyle = "#8b5cf6";
      ctx.fillRect(start.x + 45, start.y - 10, 35, 20);
      ctx.fillStyle = "white";
      ctx.fillText(`${Math.abs(angle).toFixed(1)}°`, start.x + 62, start.y + 3);
    }

    ctx.restore();
  });

  // Bucket distance
  if (bucket && path.length > 0) {
    const startPoint = path[0].points[0];
    if (startPoint) {
      ctx.save();
      ctx.strokeStyle = "#f59e0b";
      ctx.lineWidth = 2;
      ctx.setLineDash([10, 5]);
      ctx.beginPath();
      ctx.moveTo(startPoint.x, startPoint.y + 30);
      ctx.lineTo(bucket.x, bucket.y + 30);
      ctx.stroke();

      const distMidX = (startPoint.x + bucket.x) / 2;
      ctx.fillStyle = "#f59e0b";
      ctx.fillRect(distMidX - 30, startPoint.y + 35, 60, 20);
      ctx.fillStyle = "white";
      ctx.font = "12px Inter, sans-serif";
      ctx.textAlign = "center";
      ctx.fillText(`${bucketDistance.toFixed(1)}m`, distMidX, startPoint.y + 48);
      ctx.restore();
    }
  }

  // Final landing point
  if (finalLandingPoint) {
    ctx.save();
    ctx.fillStyle = "rgba(34, 197, 94, 0.7)";
    ctx.strokeStyle = "#22c55e";
    ctx.lineWidth = 3;

    ctx.beginPath();
    ctx.arc(finalLandingPoint.x, finalLandingPoint.y - 10, 10, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    if (path.length > 0) {
      const startPoint = path[0].points[0];
      const distance = pixelsToMeters(Math.abs(finalLandingPoint.x - startPoint.x));
      ctx.fillStyle = "#22c55e";
      ctx.fillRect(finalLandingPoint.x - 35, finalLandingPoint.y - 60, 70, 20);
      ctx.fillStyle = "white";
      ctx.font = "12px Inter, sans-serif";
      ctx.textAlign = "center";
      ctx.fillText(`Final: ${distance.toFixed(1)}m`, finalLandingPoint.x, finalLandingPoint.y - 47);
    }
    ctx.restore();
  }
};
