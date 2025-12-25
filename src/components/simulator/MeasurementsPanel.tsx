import type { Measurement } from "@/types/physics";
import { cn } from "@/lib/utils";

interface MeasurementsPanelProps {
  measurements: Measurement[];
  showMeasurements: boolean;
  bucketDistance: number | null;
  className?: string;
}

export function MeasurementsPanel({
  measurements,
  showMeasurements,
  bucketDistance,
  className,
}: MeasurementsPanelProps) {
  if (measurements.length === 0 || !showMeasurements) return null;

  return (
    <div className={cn("bg-info/10 border border-info/30 rounded-lg shadow-lg p-4", className)}>
      <h3 className="font-bold text-lg mb-3 flex items-center gap-2 text-info">
        📏 Path Measurements
      </h3>
      <div className="space-y-2 max-h-40 overflow-y-auto">
        {measurements.map((measurement, index) => (
          <div key={index} className="bg-card p-2 rounded border border-info/20 text-sm">
            <div className="grid grid-cols-3 gap-2">
              <div>
                <div className="text-xs text-measure-length">Length</div>
                <div className="font-bold">{measurement.length.toFixed(2)}m</div>
              </div>
              <div>
                <div className="text-xs text-measure-height">Height</div>
                <div className="font-bold">{measurement.height.toFixed(2)}m</div>
              </div>
              <div>
                <div className="text-xs text-measure-angle">Angle</div>
                <div className="font-bold">{Math.abs(measurement.angle).toFixed(1)}°</div>
              </div>
            </div>
          </div>
        ))}
      </div>
      {bucketDistance !== null && (
        <div className="mt-2 bg-accent/20 p-2 rounded border border-accent/40">
          <div className="text-xs text-accent">Distance to Bucket</div>
          <div className="font-bold text-accent">{bucketDistance.toFixed(2)} m</div>
        </div>
      )}
    </div>
  );
}
