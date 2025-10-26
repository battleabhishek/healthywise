import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Plus } from "lucide-react";
import { cn } from "@/lib/utils";

interface HealthCardProps {
  title: string;
  value: string;
  goal: string;
  icon: React.ReactNode;
  gradientClass: string;
  progress: number;
  onAdd: () => void;
}

export const HealthCard = ({
  title,
  value,
  goal,
  icon,
  gradientClass,
  progress,
  onAdd,
}: HealthCardProps) => {
  return (
    <Card className="relative overflow-hidden border border-border/50 shadow-card bg-card hover:shadow-glow transition-all duration-500 backdrop-blur-cosmic animate-fade-in group">
      <div className={cn("absolute inset-0 opacity-10 group-hover:opacity-15 transition-opacity duration-500", gradientClass)} />
      <div className="shimmer absolute inset-0" />
      <div className="relative p-6">
        <div className="flex items-start justify-between mb-4">
          <div className={cn("p-3 rounded-2xl shadow-lg glow-effect", gradientClass)}>
            {icon}
          </div>
          <Button
            size="icon"
            variant="ghost"
            onClick={onAdd}
            className="rounded-full hover:bg-muted/50 hover:scale-110 transition-all duration-300"
          >
            <Plus className="h-5 w-5" />
          </Button>
        </div>
        
        <h3 className="text-sm font-medium text-muted-foreground mb-1">
          {title}
        </h3>
        <div className="flex items-baseline gap-2 mb-1">
          <span className="text-3xl font-bold text-foreground">{value}</span>
          <span className="text-sm text-muted-foreground">/ {goal}</span>
        </div>
        
        <div className="mt-4 h-2 bg-muted/30 rounded-full overflow-hidden backdrop-blur-sm">
          <div
            className={cn("h-full transition-all duration-700 shadow-glow", gradientClass)}
            style={{ width: `${Math.min(progress, 100)}%` }}
          />
        </div>
      </div>
    </Card>
  );
};
