import type { DrawMode, SpeedControlMode } from "@/types/physics";
import { Button } from "@/components/ui/button";
import { Slider } from "@/components/ui/slider";
import { cn } from "@/lib/utils";

interface ControlPanelProps {
  drawMode: DrawMode;
  setDrawMode: (mode: DrawMode) => void;
  speedControlMode: SpeedControlMode;
  setSpeedControlMode: (mode: SpeedControlMode) => void;
  initialVelocity: number;
  setInitialVelocity: (value: number) => void;
  horizontalSpeed: number;
  setHorizontalSpeed: (value: number) => void;
  verticalSpeed: number;
  setVerticalSpeed: (value: number) => void;
  friction: number;
  setFriction: (value: number) => void;
  showMeasurements: boolean;
  setShowMeasurements: (value: boolean) => void;
  isAnimating: boolean;
  bucketPlacementMode: boolean;
  currentPointsLength: number;
  pathLength: number;
  hasBucket: boolean;
  onCompleteSegment: () => void;
  onUndoLastPoint: () => void;
  onPlaceBucket: () => void;
  onRemoveBucket: () => void;
  onShowPredictions: () => void;
  showPredictions: boolean;
  onRunSimulation: () => void;
  onStopSimulation: () => void;
  onClearAll: () => void;
  className?: string;
}

export function ControlPanel({
  drawMode,
  setDrawMode,
  speedControlMode,
  setSpeedControlMode,
  initialVelocity,
  setInitialVelocity,
  horizontalSpeed,
  setHorizontalSpeed,
  verticalSpeed,
  setVerticalSpeed,
  friction,
  setFriction,
  showMeasurements,
  setShowMeasurements,
  isAnimating,
  bucketPlacementMode,
  currentPointsLength,
  pathLength,
  hasBucket,
  onCompleteSegment,
  onUndoLastPoint,
  onPlaceBucket,
  onRemoveBucket,
  onShowPredictions,
  showPredictions,
  onRunSimulation,
  onStopSimulation,
  onClearAll,
  className,
}: ControlPanelProps) {
  return (
    <div className={cn("glass border-b border-border shadow-sm", className)}>
      <div className="max-w-7xl mx-auto px-6 py-3">
        {/* Action Buttons */}
        <div className="flex flex-wrap gap-2 items-center justify-center mb-3">
          <Button
            onClick={() => setDrawMode("line")}
            disabled={isAnimating}
            variant={drawMode === "line" ? "default" : "secondary"}
            size="sm"
          >
            Line Mode
          </Button>
          <Button
            onClick={() => setDrawMode("curve")}
            disabled={isAnimating}
            variant={drawMode === "curve" ? "default" : "secondary"}
            size="sm"
          >
            Curve Mode
          </Button>
          <Button
            onClick={onCompleteSegment}
            disabled={currentPointsLength < 2 || isAnimating}
            variant="default"
            size="sm"
            className="bg-success hover:bg-success/90"
          >
            ✓ Complete Segment
          </Button>
          <Button
            onClick={onUndoLastPoint}
            disabled={currentPointsLength === 0 || isAnimating || bucketPlacementMode}
            variant="default"
            size="sm"
            className="bg-accent hover:bg-accent/90"
          >
            ⤴️ Undo Point (Ctrl+Z)
          </Button>
          <Button
            onClick={() => setShowMeasurements(!showMeasurements)}
            disabled={isAnimating}
            variant={showMeasurements ? "default" : "secondary"}
            size="sm"
            className={showMeasurements ? "bg-energy-total hover:bg-energy-total/90" : ""}
          >
            📏 {showMeasurements ? "Hide" : "Show"} Measurements
          </Button>
          <Button
            onClick={onPlaceBucket}
            disabled={isAnimating || bucketPlacementMode}
            variant="default"
            size="sm"
            className="bg-accent hover:bg-accent/90"
          >
            🪣 {hasBucket ? "Move" : "Place"} Bucket
          </Button>
          {hasBucket && (
            <Button
              onClick={onRemoveBucket}
              disabled={isAnimating}
              variant="destructive"
              size="sm"
            >
              ❌ Remove Bucket
            </Button>
          )}
          <Button
            onClick={onShowPredictions}
            disabled={isAnimating || pathLength === 0}
            variant="default"
            size="sm"
            className="bg-energy-total hover:bg-energy-total/90"
          >
            🎯 Make Predictions
          </Button>
          <Button
            onClick={onRunSimulation}
            disabled={pathLength === 0 || isAnimating}
            variant="default"
            size="sm"
            className="bg-energy-loss hover:bg-energy-loss/90 font-bold"
          >
            ▶ Run Simulation
          </Button>
          <Button
            onClick={onStopSimulation}
            disabled={!isAnimating}
            variant="destructive"
            size="sm"
            className="font-bold"
          >
            ⏹ Stop
          </Button>
          <Button onClick={onClearAll} disabled={isAnimating} variant="outline" size="sm">
            Clear All
          </Button>
        </div>

        {/* Speed Control Mode */}
        <div className="flex items-center justify-center gap-4 mb-3 pt-2 border-t border-border">
          <span className="font-medium text-foreground text-sm">Speed Control:</span>
          <Button
            onClick={() => setSpeedControlMode("combined")}
            disabled={isAnimating}
            variant={speedControlMode === "combined" ? "default" : "secondary"}
            size="sm"
          >
            Combined
          </Button>
          <Button
            onClick={() => setSpeedControlMode("separate")}
            disabled={isAnimating}
            variant={speedControlMode === "separate" ? "default" : "secondary"}
            size="sm"
          >
            Separate H/V
          </Button>
        </div>

        {/* Sliders */}
        <div className="space-y-3">
          {speedControlMode === "combined" ? (
            <div className="flex items-center justify-center gap-4">
              <label className="font-medium text-foreground flex items-center gap-2 text-sm">
                <span>🚀 Initial Velocity:</span>
                <span className="text-energy-kinetic font-bold min-w-[3rem] text-right">
                  {initialVelocity.toFixed(1)} m/s
                </span>
              </label>
              <Slider
                value={[initialVelocity]}
                onValueChange={([v]) => setInitialVelocity(v)}
                min={0.5}
                max={5}
                step={0.1}
                disabled={isAnimating}
                className="w-64"
              />
              <div className="text-xs text-muted-foreground flex gap-4">
                <span>Slow (0.5)</span>
                <span>Fast (5)</span>
              </div>
            </div>
          ) : (
            <>
              <div className="flex items-center justify-center gap-4">
                <label className="font-medium text-foreground flex items-center gap-2 text-sm">
                  <span>➡️ Horizontal Speed:</span>
                  <span className="text-success font-bold min-w-[3rem] text-right">
                    {horizontalSpeed.toFixed(1)} m/s
                  </span>
                </label>
                <Slider
                  value={[horizontalSpeed]}
                  onValueChange={([v]) => setHorizontalSpeed(v)}
                  min={-5}
                  max={5}
                  step={0.2}
                  disabled={isAnimating}
                  className="w-64"
                />
                <div className="text-xs text-muted-foreground flex gap-4">
                  <span>Left (-5)</span>
                  <span>Right (5)</span>
                </div>
              </div>
              <div className="flex items-center justify-center gap-4">
                <label className="font-medium text-foreground flex items-center gap-2 text-sm">
                  <span>⬇️ Vertical Speed:</span>
                  <span className="text-energy-total font-bold min-w-[3rem] text-right">
                    {verticalSpeed.toFixed(1)} m/s
                  </span>
                </label>
                <Slider
                  value={[verticalSpeed]}
                  onValueChange={([v]) => setVerticalSpeed(v)}
                  min={-5}
                  max={5}
                  step={0.2}
                  disabled={isAnimating}
                  className="w-64"
                />
                <div className="text-xs text-muted-foreground flex gap-4">
                  <span>Up (-5)</span>
                  <span>Down (5)</span>
                </div>
              </div>
              <div className="flex items-center justify-center text-sm text-muted-foreground">
                <span>Combined velocity magnitude: </span>
                <span className="font-bold text-primary ml-1">
                  {Math.sqrt(horizontalSpeed * horizontalSpeed + verticalSpeed * verticalSpeed).toFixed(1)} m/s
                </span>
              </div>
            </>
          )}

          {/* Friction Slider */}
          <div className="flex items-center justify-center gap-4">
            <label className="font-medium text-foreground flex items-center gap-2 text-sm">
              <span>🎚️ Friction:</span>
              <span className="text-primary font-bold min-w-[3rem] text-right">{friction.toFixed(3)}</span>
            </label>
            <Slider
              value={[friction]}
              onValueChange={([v]) => setFriction(v)}
              min={0.002}
              max={0.02}
              step={0.001}
              disabled={isAnimating}
              className="w-64"
            />
            <div className="text-xs text-muted-foreground flex gap-4">
              <span>Low (0.002)</span>
              <span>High (0.02)</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
