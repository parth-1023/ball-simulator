import type { EnergyData } from "@/types/physics";
import { cn } from "@/lib/utils";

interface EnergyDisplayProps {
  energyData: EnergyData;
  finalEnergyData: EnergyData | null;
  isAnimating: boolean;
  initialEnergy: number;
  className?: string;
}

export function EnergyDisplay({
  energyData,
  finalEnergyData,
  isAnimating,
  initialEnergy,
  className,
}: EnergyDisplayProps) {
  return (
    <div className={cn("bg-card rounded-lg shadow-lg p-4 flex-1", className)}>
      <h3 className="font-bold text-lg mb-3 flex items-center gap-2">⚡ Energy Metrics</h3>

      {isAnimating && (
        <div className="mb-3 px-3 py-2 bg-success/10 border border-success/30 rounded-md">
          <p className="text-success font-semibold text-sm text-center">🎬 Live Data</p>
        </div>
      )}

      <div className="space-y-3">
        {/* Kinetic Energy */}
        <div className="bg-gradient-to-r from-red-50 to-red-100 dark:from-red-950/30 dark:to-red-900/30 p-3 rounded-lg border border-energy-kinetic/20">
          <div className="flex justify-between items-center mb-1">
            <span className="text-sm font-semibold text-energy-kinetic">🏃 Kinetic Energy</span>
          </div>
          <div className="text-2xl font-bold text-energy-kinetic">
            {energyData.kineticEnergy.toFixed(2)}
            <span className="text-sm ml-1">J</span>
          </div>
          <div className="text-xs text-energy-kinetic/70 mt-1">½mv² (motion energy)</div>
        </div>

        {/* Potential Energy */}
        <div className="bg-gradient-to-r from-blue-50 to-blue-100 dark:from-blue-950/30 dark:to-blue-900/30 p-3 rounded-lg border border-energy-potential/20">
          <div className="flex justify-between items-center mb-1">
            <span className="text-sm font-semibold text-energy-potential">⛰️ Potential Energy</span>
          </div>
          <div className="text-2xl font-bold text-energy-potential">
            {energyData.potentialEnergy.toFixed(2)}
            <span className="text-sm ml-1">J</span>
          </div>
          <div className="text-xs text-energy-potential/70 mt-1">mgh (height energy)</div>
        </div>

        {/* Total Energy */}
        <div className="bg-gradient-to-r from-purple-50 to-purple-100 dark:from-purple-950/30 dark:to-purple-900/30 p-3 rounded-lg border border-energy-total/20">
          <div className="flex justify-between items-center mb-1">
            <span className="text-sm font-semibold text-energy-total">💫 Total Energy</span>
          </div>
          <div className="text-2xl font-bold text-energy-total">
            {energyData.totalEnergy.toFixed(2)}
            <span className="text-sm ml-1">J</span>
          </div>
          <div className="text-xs text-energy-total/70 mt-1">KE + PE</div>
        </div>

        {/* Energy Loss */}
        <div className="bg-gradient-to-r from-orange-50 to-orange-100 dark:from-orange-950/30 dark:to-orange-900/30 p-3 rounded-lg border border-energy-loss/20">
          <div className="flex justify-between items-center mb-1">
            <span className="text-sm font-semibold text-energy-loss">🔥 Energy Loss</span>
          </div>
          <div className="text-2xl font-bold text-energy-loss">
            {energyData.energyLoss.toFixed(2)}
            <span className="text-sm ml-1">J</span>
          </div>
          <div className="text-xs text-energy-loss/70 mt-1">Due to friction</div>
        </div>
      </div>

      {/* Final Readings */}
      {finalEnergyData && !isAnimating && (
        <div className="mt-4 pt-4 border-t-2 border-border">
          <h4 className="font-bold text-md mb-2 text-foreground flex items-center gap-2">
            🎯 Final Readings
          </h4>
          <div className="bg-muted p-3 rounded-lg border border-border space-y-2 text-sm">
            <div className="flex justify-between">
              <span className="text-muted-foreground">Kinetic:</span>
              <span className="font-bold text-energy-kinetic">
                {finalEnergyData.kineticEnergy.toFixed(2)} J
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Potential:</span>
              <span className="font-bold text-energy-potential">
                {finalEnergyData.potentialEnergy.toFixed(2)} J
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Total:</span>
              <span className="font-bold text-energy-total">
                {finalEnergyData.totalEnergy.toFixed(2)} J
              </span>
            </div>
            <div className="flex justify-between pt-2 border-t border-border">
              <span className="text-muted-foreground font-semibold">Energy Lost:</span>
              <span className="font-bold text-energy-loss">
                {finalEnergyData.energyLoss.toFixed(2)} J
              </span>
            </div>
            <div className="flex justify-between text-xs">
              <span className="text-muted-foreground">Efficiency:</span>
              <span className="font-semibold text-foreground">
                {(((initialEnergy - finalEnergyData.energyLoss) / initialEnergy) * 100).toFixed(1)}%
              </span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
