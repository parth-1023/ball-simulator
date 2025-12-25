import { cn } from "@/lib/utils";

interface InstructionsPanelProps {
  className?: string;
}

export function InstructionsPanel({ className }: InstructionsPanelProps) {
  return (
    <div className={cn("bg-card rounded-lg shadow-lg p-4", className)}>
      <h3 className="font-bold text-lg mb-2 flex items-center gap-2">📋 Instructions</h3>
      <ol className="list-decimal list-inside text-sm text-muted-foreground space-y-1">
        <li>Select Line or Curve mode</li>
        <li>Click on canvas to create a path</li>
        <li>Click &quot;Complete Segment&quot; when done</li>
        <li>Toggle measurements to see angles/distances</li>
        <li>Place bucket and see distance measurements</li>
        <li>Choose speed control mode</li>
        <li>Make predictions (optional)</li>
        <li>Adjust velocity & friction sliders</li>
        <li>Click &quot;Run Simulation&quot;</li>
        <li>Compare predicted vs actual results! 🎯</li>
      </ol>
      <div className="mt-3 p-2 bg-info/10 rounded border border-info/30">
        <p className="text-xs text-info">
          <strong>Scale:</strong> 50 pixels = 1 meter in real physics calculations
        </p>
      </div>
    </div>
  );
}
