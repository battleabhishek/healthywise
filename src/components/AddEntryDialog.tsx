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
  type: "steps" | "water" | "mental";
  onSave: (value: number) => void;
}

export const AddEntryDialog = ({
  open,
  onOpenChange,
  type,
  onSave,
}: AddEntryDialogProps) => {
  const [value, setValue] = useState(type === "mental" ? 5 : 0);

  const getTitle = () => {
    switch (type) {
      case "steps":
        return "Add Steps";
      case "water":
        return "Add Water";
      case "mental":
        return "Rate Your Mood";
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
    }
  };

  const handleSave = () => {
    onSave(value);
    setValue(type === "mental" ? 5 : 0);
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>{getTitle()}</DialogTitle>
        </DialogHeader>
        <div className="space-y-4 py-4">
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
                  <span className="text-4xl font-bold text-primary">{value}</span>
                  <p className="text-sm text-muted-foreground mt-1">
                    {value <= 3 ? "😔 Tough day" : value <= 6 ? "😐 Okay" : "😊 Great!"}
                  </p>
                </div>
              </div>
            ) : (
              <Input
                id="value"
                type="number"
                value={value}
                onChange={(e) => setValue(Number(e.target.value))}
                placeholder={`Enter ${type === "steps" ? "steps" : "glasses"}`}
                min="0"
              />
            )}
          </div>
        </div>
        <DialogFooter>
          <Button variant="outline" onClick={() => onOpenChange(false)}>
            Cancel
          </Button>
          <Button onClick={handleSave}>Save</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};
