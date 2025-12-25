import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Badge } from "@/components/ui/badge";
import { FileQuestion, Play, Beaker } from "lucide-react";
import { physicsQuestions } from "@/data/physics-questions";
import type { PhysicsQuestion } from "@/types/physics";

interface QuestionsPanelProps {
  selectedQuestion: PhysicsQuestion | null;
  onSelectQuestion: (question: PhysicsQuestion) => void;
  onLoadQuestion: () => void;
  isAnimating: boolean;
}

export function QuestionsPanel({
  selectedQuestion,
  onSelectQuestion,
  onLoadQuestion,
  isAnimating,
}: QuestionsPanelProps) {
  return (
    <Card className="bg-card/80 backdrop-blur border-primary/20">
      <CardHeader className="pb-2">
        <CardTitle className="text-sm flex items-center gap-2 text-primary">
          <FileQuestion className="w-4 h-4" />
          Physics Questions
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-3">
        <ScrollArea className="h-[300px] pr-2">
          <div className="space-y-2">
            {physicsQuestions.map((q) => (
              <div
                key={q.id}
                className={`p-3 rounded-lg border cursor-pointer transition-all ${
                  selectedQuestion?.id === q.id
                    ? "border-primary bg-primary/10"
                    : "border-border/50 bg-background/50 hover:border-primary/50"
                }`}
                onClick={() => onSelectQuestion(q)}
              >
                <div className="flex items-start gap-2">
                  <Badge variant="outline" className="shrink-0 mt-0.5">
                    Q{q.id}
                  </Badge>
                  <p className="text-xs text-muted-foreground line-clamp-3">
                    {q.question}
                  </p>
                </div>
                {q.parameters.type === "custom" && (
                  <div className="mt-2 flex items-center gap-1">
                    <Beaker className="w-3 h-3 text-accent" />
                    <span className="text-xs text-accent">Free Design Mode</span>
                  </div>
                )}
              </div>
            ))}
          </div>
        </ScrollArea>

        {selectedQuestion && (
          <div className="space-y-2 pt-2 border-t border-border/50">
            <div className="p-2 bg-secondary/50 rounded-lg">
              <p className="text-xs text-foreground">
                <strong>Selected:</strong> Question {selectedQuestion.id}
              </p>
              {selectedQuestion.parameters.type !== "custom" && (
                <div className="mt-1 text-xs text-muted-foreground">
                  {selectedQuestion.parameters.rampHeight && (
                    <span>Ramp: {selectedQuestion.parameters.rampHeight}m @ {selectedQuestion.parameters.rampAngle}° • </span>
                  )}
                  {selectedQuestion.parameters.initialSpeed && (
                    <span>v₀: {selectedQuestion.parameters.initialSpeed} m/s</span>
                  )}
                  {selectedQuestion.parameters.dropHeight && (
                    <span> • Drop: {selectedQuestion.parameters.dropHeight}m</span>
                  )}
                </div>
              )}
            </div>
            <Button
              onClick={onLoadQuestion}
              disabled={isAnimating}
              className="w-full gap-2"
              size="sm"
            >
              <Play className="w-4 h-4" />
              Load Question
            </Button>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
