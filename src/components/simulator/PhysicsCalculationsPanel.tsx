import type { PhysicsCalculation } from "@/types/physics";
import { cn } from "@/lib/utils";

interface PhysicsCalculationsPanelProps {
  calculations: PhysicsCalculation | null;
  className?: string;
}

export function PhysicsCalculationsPanel({ calculations, className }: PhysicsCalculationsPanelProps) {
  if (!calculations) return null;

  return (
    <div className={cn("bg-success/10 border border-success/30 rounded-lg shadow-lg p-4", className)}>
      <h3 className="font-bold text-lg mb-3 flex items-center gap-2 text-success">
        🧮 Physics Calculations
      </h3>
      <div className="space-y-2 text-sm">
        <div className="grid grid-cols-2 gap-2">
          <div className="bg-card p-2 rounded border">
            <div className="text-xs text-muted-foreground">Initial Velocity</div>
            <div className="font-bold text-success">{calculations.initialVelocity.toFixed(2)} m/s</div>
          </div>
          <div className="bg-card p-2 rounded border">
            <div className="text-xs text-muted-foreground">Final Velocity (Ramp)</div>
            <div className="font-bold text-success">{calculations.finalVelocityAfterRamp.toFixed(2)} m/s</div>
          </div>
          <div className="bg-card p-2 rounded border">
            <div className="text-xs text-muted-foreground">Acceleration</div>
            <div className="font-bold text-success">{calculations.accelerationOnRamp.toFixed(2)} m/s²</div>
          </div>
          <div className="bg-card p-2 rounded border">
            <div className="text-xs text-muted-foreground">Time on Ramp</div>
            <div className="font-bold text-success">{calculations.timeOnRamp.toFixed(2)} s</div>
          </div>
          <div className="bg-card p-2 rounded border">
            <div className="text-xs text-muted-foreground">Projectile Time</div>
            <div className="font-bold text-success">{calculations.projectileTime.toFixed(2)} s</div>
          </div>
          <div className="bg-card p-2 rounded border">
            <div className="text-xs text-muted-foreground">Max Height</div>
            <div className="font-bold text-success">{calculations.maxHeight.toFixed(2)} m</div>
          </div>
          <div className="bg-card p-2 rounded border">
            <div className="text-xs text-muted-foreground">Horizontal Distance</div>
            <div className="font-bold text-success">{calculations.horizontalDistance.toFixed(2)} m</div>
          </div>
          <div className="bg-card p-2 rounded border">
            <div className="text-xs text-muted-foreground">Landing Velocity</div>
            <div className="font-bold text-success">{calculations.landingVelocity.toFixed(2)} m/s</div>
          </div>
        </div>
      </div>
    </div>
  );
}
