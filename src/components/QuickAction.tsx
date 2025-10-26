import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { cn } from "@/lib/utils";

interface QuickActionProps {
  icon: React.ReactNode;
  label: string;
  gradientClass: string;
  onClick: () => void;
}

export const QuickAction = ({
  icon,
  label,
  gradientClass,
  onClick,
}: QuickActionProps) => {
  return (
    <Card
      className="border border-border/50 shadow-soft hover:shadow-glow bg-card backdrop-blur-cosmic transition-all duration-500 cursor-pointer group animate-fade-in hover:scale-105"
      onClick={onClick}
    >
      <div className="shimmer absolute inset-0 rounded-lg" />
      <div className="p-4 text-center relative">
        <div
          className={cn(
            "inline-flex items-center justify-center w-12 h-12 rounded-2xl mb-3 group-hover:scale-125 transition-all duration-500 shadow-lg glow-effect",
            gradientClass
          )}
        >
          {icon}
        </div>
        <p className="text-sm font-medium text-foreground">{label}</p>
      </div>
    </Card>
  );
};
