import { useState, useEffect } from "react";
import { HealthCard } from "@/components/HealthCard";
import { StatsChart } from "@/components/StatsChart";
import { QuickAction } from "@/components/QuickAction";
import { AddEntryDialog } from "@/components/AddEntryDialog";
import { Activity, Droplets, Brain, Heart, Plus } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

interface HealthData {
  steps: number;
  water: number;
  mental: number;
  weeklySteps: { day: string; value: number }[];
  weeklyWater: { day: string; value: number }[];
}

const Index = () => {
  const { toast } = useToast();
  const [dialogOpen, setDialogOpen] = useState(false);
  const [dialogType, setDialogType] = useState<"steps" | "water" | "mental">("steps");
  const [healthData, setHealthData] = useState<HealthData>(() => {
    const saved = localStorage.getItem("healthData");
    return saved
      ? JSON.parse(saved)
      : {
          steps: 3847,
          water: 5,
          mental: 7,
          weeklySteps: [
            { day: "Mon", value: 5200 },
            { day: "Tue", value: 7300 },
            { day: "Wed", value: 4100 },
            { day: "Thu", value: 8900 },
            { day: "Fri", value: 6700 },
            { day: "Sat", value: 3200 },
            { day: "Sun", value: 3847 },
          ],
          weeklyWater: [
            { day: "Mon", value: 8 },
            { day: "Tue", value: 6 },
            { day: "Wed", value: 7 },
            { day: "Thu", value: 9 },
            { day: "Fri", value: 5 },
            { day: "Sat", value: 6 },
            { day: "Sun", value: 5 },
          ],
        };
  });

  useEffect(() => {
    localStorage.setItem("healthData", JSON.stringify(healthData));
  }, [healthData]);

  const openDialog = (type: "steps" | "water" | "mental") => {
    setDialogType(type);
    setDialogOpen(true);
  };

  const handleSaveEntry = (value: number) => {
    setHealthData((prev) => ({
      ...prev,
      [dialogType]: dialogType === "mental" ? value : prev[dialogType] + value,
    }));

    toast({
      title: "Entry added!",
      description: `Your ${dialogType} data has been updated.`,
    });
  };

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8 max-w-7xl">
        {/* Header */}
        <header className="mb-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-4xl font-bold bg-gradient-primary bg-clip-text text-transparent mb-2">
                Health Tracker
              </h1>
              <p className="text-muted-foreground">
                Your wellness journey, all in one place
              </p>
            </div>
            <div className="p-4 bg-gradient-primary rounded-2xl">
              <Heart className="w-8 h-8 text-white" />
            </div>
          </div>
        </header>

        {/* Quick Actions */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          <QuickAction
            icon={<Activity className="w-6 h-6 text-white" />}
            label="Add Steps"
            gradientClass="bg-gradient-steps"
            onClick={() => openDialog("steps")}
          />
          <QuickAction
            icon={<Droplets className="w-6 h-6 text-white" />}
            label="Log Water"
            gradientClass="bg-gradient-water"
            onClick={() => openDialog("water")}
          />
          <QuickAction
            icon={<Brain className="w-6 h-6 text-white" />}
            label="Rate Mood"
            gradientClass="bg-gradient-mental"
            onClick={() => openDialog("mental")}
          />
          <QuickAction
            icon={<Plus className="w-6 h-6 text-white" />}
            label="Quick Add"
            gradientClass="bg-gradient-primary"
            onClick={() => openDialog("steps")}
          />
        </div>

        {/* Health Metrics */}
        <div className="grid md:grid-cols-3 gap-6 mb-8">
          <HealthCard
            title="Daily Steps"
            value={healthData.steps.toLocaleString()}
            goal="10,000"
            icon={<Activity className="w-6 h-6 text-white" />}
            gradientClass="bg-gradient-steps"
            progress={(healthData.steps / 10000) * 100}
            onAdd={() => openDialog("steps")}
          />
          <HealthCard
            title="Water Intake"
            value={healthData.water.toString()}
            goal="8 glasses"
            icon={<Droplets className="w-6 h-6 text-white" />}
            gradientClass="bg-gradient-water"
            progress={(healthData.water / 8) * 100}
            onAdd={() => openDialog("water")}
          />
          <HealthCard
            title="Mental Health"
            value={healthData.mental.toString()}
            goal="10"
            icon={<Brain className="w-6 h-6 text-white" />}
            gradientClass="bg-gradient-mental"
            progress={(healthData.mental / 10) * 100}
            onAdd={() => openDialog("mental")}
          />
        </div>

        {/* Weekly Charts */}
        <div className="grid md:grid-cols-2 gap-6">
          <StatsChart
            title="Weekly Steps"
            data={healthData.weeklySteps}
            color="hsl(var(--health-steps))"
          />
          <StatsChart
            title="Weekly Water Intake"
            data={healthData.weeklyWater}
            color="hsl(var(--health-water))"
          />
        </div>
      </div>

      <AddEntryDialog
        open={dialogOpen}
        onOpenChange={setDialogOpen}
        type={dialogType}
        onSave={handleSaveEntry}
      />
    </div>
  );
};

export default Index;
