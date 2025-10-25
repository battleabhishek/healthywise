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
      className="border-0 shadow-soft hover:shadow-card transition-all duration-300 cursor-pointer group"
      onClick={onClick}
    >
      <div className="p-4 text-center">
        <div
          className={cn(
            "inline-flex items-center justify-center w-12 h-12 rounded-2xl mb-3 group-hover:scale-110 transition-transform duration-300",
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
