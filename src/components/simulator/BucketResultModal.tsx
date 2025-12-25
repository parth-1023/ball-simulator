import { Button } from "@/components/ui/button";

interface BucketResultModalProps {
  isOpen: boolean;
  isHit: boolean;
  onClose: () => void;
  onTryAgain: () => void;
}

export function BucketResultModal({ isOpen, isHit, onClose, onTryAgain }: BucketResultModalProps) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-card rounded-xl shadow-2xl max-w-md w-full animate-zoom-in">
        <div
          className={`p-6 rounded-t-xl text-center ${
            isHit
              ? "bg-gradient-to-r from-success to-success/80"
              : "bg-gradient-to-r from-destructive to-destructive/80"
          } text-white`}
        >
          <div className="text-4xl mb-2">{isHit ? "🎯" : "😅"}</div>
          <h2 className="text-2xl font-bold">{isHit ? "Direct Hit!" : "Missed the Bucket!"}</h2>
          <p className="mt-2 text-lg">
            {isHit
              ? "Perfect aim! The ball landed right in the bucket!"
              : "Better luck next time! Try adjusting your path or speed."}
          </p>
        </div>
        <div className="p-6">
          <div className="flex gap-3">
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
