import type { PredictionData } from "@/types/physics";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { cn } from "@/lib/utils";
import { TOLERANCE_PERCENTAGE } from "@/utils/physics-constants";

interface PredictionPanelProps {
  predictions: PredictionData;
  onPredictionChange: (field: keyof PredictionData, value: string) => void;
  isAnimating: boolean;
  className?: string;
}

export function PredictionPanel({
  predictions,
  onPredictionChange,
  isAnimating,
  className,
}: PredictionPanelProps) {
  return (
    <div className={cn("bg-energy-total/10 border border-energy-total/30 rounded-lg shadow-lg p-4", className)}>
      <h3 className="font-bold text-lg mb-3 flex items-center gap-2 text-energy-total">
        🎯 Make Your Predictions
      </h3>
      <div className="space-y-3">
        <div>
          <Label className="block text-sm font-medium text-energy-total mb-1">
            Initial Total Energy (J):
          </Label>
          <Input
            type="number"
            step="0.1"
            value={predictions.initialTotalEnergy}
            onChange={(e) => onPredictionChange("initialTotalEnergy", e.target.value)}
            disabled={isAnimating}
            placeholder="e.g., 5.2"
            className="text-sm"
          />
        </div>
        <div>
          <Label className="block text-sm font-medium text-energy-total mb-1">
            Final Total Energy (J):
          </Label>
          <Input
            type="number"
            step="0.1"
            value={predictions.finalTotalEnergy}
            onChange={(e) => onPredictionChange("finalTotalEnergy", e.target.value)}
            disabled={isAnimating}
            placeholder="e.g., 2.8"
            className="text-sm"
          />
        </div>
        <div>
          <Label className="block text-sm font-medium text-energy-total mb-1">
            Energy Loss (J):
          </Label>
          <Input
            type="number"
            step="0.1"
            value={predictions.energyLoss}
            onChange={(e) => onPredictionChange("energyLoss", e.target.value)}
            disabled={isAnimating}
            placeholder="e.g., 2.4"
            className="text-sm"
          />
        </div>
        <div>
          <Label className="block text-sm font-medium text-energy-total mb-1">Efficiency (%):</Label>
          <Input
            type="number"
            step="1"
            value={predictions.efficiency}
            onChange={(e) => onPredictionChange("efficiency", e.target.value)}
            disabled={isAnimating}
            placeholder="e.g., 65"
            className="text-sm"
          />
        </div>
        <div className="text-xs text-energy-total/80 mt-2 p-2 bg-energy-total/10 rounded-md">
          💡 Tip: Predictions within ±{TOLERANCE_PERCENTAGE}% are considered correct!
        </div>
      </div>
    </div>
  );
}
