import { cn } from "@/lib/utils";

interface StatusBarProps {
  isAnimating: boolean;
  bucketPlacementMode: boolean;
  currentPointsCount: number;
  pathSegmentsCount: number;
  speedControlMode: "combined" | "separate";
  initialVelocity: number;
  horizontalSpeed: number;
  verticalSpeed: number;
  friction: number;
  bucketDistance: number | null;
  predictionScore: { correct: number; total: number } | null;
  finalDistance: number | null;
  className?: string;
}

export function StatusBar({
  isAnimating,
  bucketPlacementMode,
  currentPointsCount,
  pathSegmentsCount,
  speedControlMode,
  initialVelocity,
  horizontalSpeed,
  verticalSpeed,
  friction,
  bucketDistance,
  predictionScore,
  finalDistance,
  className,
}: StatusBarProps) {
  return (
    <div className={cn("glass border-t border-border py-2 px-6", className)}>
      <div className="max-w-7xl mx-auto text-center text-sm">
        {isAnimating ? (
          <p className="text-success font-medium">🎬 Physics simulation running...</p>
        ) : bucketPlacementMode ? (
          <p className="text-accent font-medium">🪣 Click anywhere to place the bucket</p>
        ) : (
          <p className="text-muted-foreground">
            Current points: {currentPointsCount} | Total segments: {pathSegmentsCount} |
            {speedControlMode === "combined"
              ? ` Velocity: ${initialVelocity.toFixed(1)} m/s`
              : ` H-Speed: ${horizontalSpeed.toFixed(1)}, V-Speed: ${verticalSpeed.toFixed(1)} m/s`}
            | Friction: {friction.toFixed(3)}
            {bucketDistance !== null && (
              <span className="ml-4 text-accent font-medium">
                | Bucket: {bucketDistance.toFixed(1)}m from start
              </span>
            )}
            {predictionScore && (
              <span className="ml-4 text-energy-total font-medium">
                | Last Score: {predictionScore.correct}/{predictionScore.total} correct
              </span>
            )}
            {finalDistance !== null && (
              <span className="ml-4 text-success font-medium">
                | Final Distance: {finalDistance.toFixed(1)}m
              </span>
            )}
          </p>
        )}
      </div>
    </div>
  );
}
