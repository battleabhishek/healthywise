import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Button } from "@/components/ui/button";
import { Target, Trash2, CheckCircle2 } from "lucide-react";
import { format } from "date-fns";

interface GoalCardProps {
  id: string;
  metricType: string;
  targetValue: number;
  currentValue: number;
  deadline: string | null;
  completed: boolean;
  onDelete: (id: string) => void;
  onToggleComplete: (id: string, completed: boolean) => void;
}

export const GoalCard = ({
  id,
  metricType,
  targetValue,
  currentValue,
  deadline,
  completed,
  onDelete,
  onToggleComplete,
}: GoalCardProps) => {
  const progress = Math.min((currentValue / targetValue) * 100, 100);
  
  const getMetricLabel = (type: string) => {
    const labels: Record<string, string> = {
      steps: "Steps",
      water: "Water (glasses)",
      sleep: "Sleep (hours)",
      exercise: "Exercise (min)",
      meditation: "Meditation (min)",
      weight: "Weight (kg)",
      heart_rate: "Heart Rate",
      stress: "Stress Level",
    };
    return labels[type] || type;
  };

  return (
    <Card className="glass-card hover-glow border-cosmic">
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between">
          <div className="flex items-center gap-2">
            <Target className="h-5 w-5 text-cosmic-500" />
            <CardTitle className="text-base">{getMetricLabel(metricType)}</CardTitle>
          </div>
          <div className="flex gap-2">
            <Button
              variant="ghost"
              size="icon"
              className="h-8 w-8"
              onClick={() => onToggleComplete(id, !completed)}
            >
              <CheckCircle2 className={`h-4 w-4 ${completed ? "text-green-500" : "text-muted-foreground"}`} />
            </Button>
            <Button
              variant="ghost"
              size="icon"
              className="h-8 w-8"
              onClick={() => onDelete(id)}
            >
              <Trash2 className="h-4 w-4 text-destructive" />
            </Button>
          </div>
        </div>
      </CardHeader>
      <CardContent className="space-y-3">
        <div className="space-y-2">
          <div className="flex justify-between text-sm">
            <span className="text-muted-foreground">Progress</span>
            <span className="font-semibold">{currentValue} / {targetValue}</span>
          </div>
          <Progress value={progress} className="h-2" />
          <div className="text-xs text-right text-muted-foreground">
            {progress.toFixed(0)}%
          </div>
        </div>
        {deadline && (
          <div className="text-sm text-muted-foreground flex items-center gap-1">
            <span>Deadline:</span>
            <span className="font-medium">{format(new Date(deadline), 'MMM dd, yyyy')}</span>
          </div>
        )}
        {completed && (
          <div className="text-sm text-green-500 font-medium flex items-center gap-1">
            <CheckCircle2 className="h-4 w-4" />
            Completed!
          </div>
        )}
      </CardContent>
    </Card>
  );
};