import { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Slider } from "@/components/ui/slider";

interface AddEntryDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  type: "steps" | "water" | "mental" | "sleep" | "exercise" | "meditation";
  onSave: (value: number) => void;
}

export const AddEntryDialog = ({
  open,
  onOpenChange,
  type,
  onSave,
}: AddEntryDialogProps) => {
  const [value, setValue] = useState(type === "mental" ? 5 : type === "sleep" ? 0 : 0);

  const getTitle = () => {
    switch (type) {
      case "steps":
        return "Add Steps";
      case "water":
        return "Add Water";
      case "mental":
        return "Rate Your Mood";
      case "sleep":
        return "Log Sleep Hours";
      case "exercise":
        return "Add Exercise";
      case "meditation":
        return "Add Meditation";
    }
  };

  const getLabel = () => {
    switch (type) {
      case "steps":
        return "Number of steps";
      case "water":
        return "Glasses of water";
      case "mental":
        return "How are you feeling? (1-10)";
      case "sleep":
        return "Hours slept";
      case "exercise":
        return "Minutes exercised";
      case "meditation":
        return "Minutes meditated";
    }
  };

  const handleSave = () => {
    onSave(value);
    setValue(type === "mental" ? 5 : type === "sleep" ? 0 : 0);
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md border-border/50 bg-card backdrop-blur-cosmic shadow-glow">
        <div className="shimmer absolute inset-0 rounded-lg" />
        <DialogHeader className="relative">
          <DialogTitle className="text-xl">{getTitle()}</DialogTitle>
        </DialogHeader>
        <div className="space-y-4 py-4 relative">
          <div className="space-y-2">
            <Label htmlFor="value">{getLabel()}</Label>
            {type === "mental" ? (
              <div className="space-y-4">
                <Slider
                  value={[value]}
                  onValueChange={(vals) => setValue(vals[0])}
                  min={1}
                  max={10}
                  step={1}
                  className="w-full"
                />
                <div className="text-center">
                  <span className="text-4xl font-bold text-primary glow-effect">{value}</span>
                  <p className="text-sm text-muted-foreground mt-1">
                    {value <= 3 ? "😔 Tough day" : value <= 6 ? "😐 Okay" : "😊 Great!"}
                  </p>
                </div>
              </div>
            ) : type === "sleep" ? (
              <div className="space-y-4">
                <Slider
                  value={[value]}
                  onValueChange={(vals) => setValue(vals[0])}
                  min={0}
                  max={12}
                  step={0.5}
                  className="w-full"
                />
                <div className="text-center">
                  <span className="text-4xl font-bold text-primary glow-effect">{value}</span>
                  <p className="text-sm text-muted-foreground mt-1">hours</p>
                </div>
              </div>
            ) : (
              <Input
                id="value"
                type="number"
                value={value}
                onChange={(e) => setValue(Number(e.target.value))}
                placeholder={type === "steps" ? "e.g., 5000" : type === "water" ? "e.g., 3" : "e.g., 30"}
                min="0"
                className="bg-input/50 backdrop-blur-sm border-border/50"
              />
            )}
          </div>
        </div>
        <DialogFooter className="relative">
          <Button variant="outline" onClick={() => onOpenChange(false)} className="backdrop-blur-sm">
            Cancel
          </Button>
          <Button onClick={handleSave} className="bg-gradient-primary shadow-glow">Save</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};
