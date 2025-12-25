import type { PredictionResult } from "@/types/physics";
import { Button } from "@/components/ui/button";
import { TOLERANCE_PERCENTAGE } from "@/utils/physics-constants";

interface PredictionResultsModalProps {
  isOpen: boolean;
  onClose: () => void;
  onTryAgain: () => void;
  results: PredictionResult[];
}

export function PredictionResultsModal({
  isOpen,
  onClose,
  onTryAgain,
  results,
}: PredictionResultsModalProps) {
  if (!isOpen) return null;

  const correctCount = results.filter((r) => r.isCorrect).length;

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-card rounded-xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto animate-zoom-in">
        <div className="bg-gradient-to-r from-accent to-energy-loss text-accent-foreground p-6 rounded-t-xl">
          <div className="flex justify-between items-center">
            <div>
              <h2 className="text-2xl font-bold flex items-center gap-2">🏆 Prediction Results</h2>
            </div>
            <button
              onClick={onClose}
              className="text-accent-foreground/80 hover:text-accent-foreground text-2xl font-bold w-8 h-8 flex items-center justify-center rounded-full hover:bg-white/20 transition-colors"
            >
              ×
            </button>
          </div>
        </div>

        <div className="p-6">
          <div className="text-center mb-6">
            <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-gradient-to-br from-primary to-energy-total text-primary-foreground text-2xl font-bold mb-3">
              {correctCount}/{results.length}
            </div>
            <h3 className="text-xl font-bold text-foreground mb-1">Overall Score</h3>
            <p className="text-muted-foreground">
              {correctCount === results.length
                ? "🎉 Perfect predictions! You're a physics master!"
                : correctCount === 0
                ? "📚 Keep learning!"
                : `${((correctCount / results.length) * 100).toFixed(0)}% correct - Great effort!`}
            </p>
          </div>

          <div className="space-y-4">
            {results.map((result, index) => (
              <div
                key={index}
                className="border border-border rounded-lg p-4 hover:shadow-md transition-shadow"
              >
                <div className="flex justify-between items-start mb-3">
                  <h4 className="font-semibold text-foreground text-lg">{result.metric}</h4>
                  <span
                    className={`px-3 py-1 rounded-full text-sm font-bold ${
                      result.isCorrect
                        ? "bg-success/20 text-success border border-success/30"
                        : "bg-destructive/20 text-destructive border border-destructive/30"
                    }`}
                  >
                    {result.isCorrect ? "✓ Correct" : "✗ Incorrect"}
                  </span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-3">
                  <div className="bg-energy-total/10 p-3 rounded-lg border border-energy-total/20">
                    <p className="text-sm text-energy-total font-medium mb-1">Your Prediction</p>
                    <p className="text-xl font-bold text-energy-total">
                      {result.predicted.toFixed(2)}
                      {result.metric.includes("%") ? "%" : " J"}
                    </p>
                  </div>
                  <div className="bg-primary/10 p-3 rounded-lg border border-primary/20">
                    <p className="text-sm text-primary font-medium mb-1">Actual Result</p>
                    <p className="text-xl font-bold text-primary">
                      {result.actual.toFixed(2)}
                      {result.metric.includes("%") ? "%" : " J"}
                    </p>
                  </div>
                </div>

                <div className="bg-muted rounded-full h-3 mb-2">
                  <div
                    className={`h-3 rounded-full transition-all duration-500 ${
                      result.accuracy >= 90
                        ? "bg-success"
                        : result.accuracy >= 70
                        ? "bg-warning"
                        : "bg-destructive"
                    }`}
                    style={{ width: `${Math.max(result.accuracy, 5)}%` }}
                  />
                </div>
                <p className="text-sm text-muted-foreground text-right">
                  Accuracy: <span className="font-bold">{result.accuracy.toFixed(1)}%</span>
                </p>
              </div>
            ))}
          </div>

          <div className="mt-6 bg-info/10 border border-info/30 rounded-lg p-4">
            <h4 className="font-bold text-info mb-2 flex items-center gap-2">💡Note</h4>
            <p className="text-info/80 text-sm">
              Predictions within ±{TOLERANCE_PERCENTAGE}% are considered correct.
            </p>
          </div>

          <div className="flex gap-3 mt-6">
            <Button onClick={onClose} variant="outline" className="flex-1">
              Close
            </Button>
            <Button onClick={onTryAgain} className="flex-1">
              Try Again
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
