import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { Session } from "@supabase/supabase-js";
import { HealthCard } from "@/components/HealthCard";
import { StatsChart } from "@/components/StatsChart";
import { QuickAction } from "@/components/QuickAction";
import { AddEntryDialog } from "@/components/AddEntryDialog";
import { Activity, Droplets, Brain, Heart, Plus, Settings } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { Button } from "@/components/ui/button";
import { ThemeToggle } from "@/components/ThemeToggle";

interface HealthData {
  steps: number;
  water: number;
  mental: number;
  weeklySteps: { day: string; value: number }[];
  weeklyWater: { day: string; value: number }[];
}

const Index = () => {
  const { toast } = useToast();
  const navigate = useNavigate();
  const [session, setSession] = useState<Session | null>(null);
  const [loading, setLoading] = useState(true);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [dialogType, setDialogType] = useState<"steps" | "water" | "mental">("steps");
  const [healthData, setHealthData] = useState<HealthData>({
    steps: 0,
    water: 0,
    mental: 5,
    weeklySteps: [],
    weeklyWater: [],
  });

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      setSession(session);
      if (!session) {
        navigate("/auth");
      }
    });

    const { data: { subscription } } = supabase.auth.onAuthStateChange((event, session) => {
      setSession(session);
      if (!session) {
        navigate("/auth");
      }
    });

    return () => subscription.unsubscribe();
  }, [navigate]);

  useEffect(() => {
    if (session) {
      loadHealthData();
    }
  }, [session]);

  const loadHealthData = async () => {
    try {
      const today = new Date().toISOString().split("T")[0];
      
      const { data: todayData, error: todayError } = await supabase
        .from("health_data")
        .select("*")
        .eq("user_id", session?.user.id)
        .eq("date", today)
        .maybeSingle();

      if (todayError) throw todayError;

      const { data: weekData, error: weekError } = await supabase
        .from("health_data")
        .select("*")
        .eq("user_id", session?.user.id)
        .gte("date", new Date(Date.now() - 6 * 24 * 60 * 60 * 1000).toISOString().split("T")[0])
        .order("date", { ascending: true });

      if (weekError) throw weekError;

      const dayNames = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
      const weeklySteps = (weekData || []).map((d) => ({
        day: dayNames[new Date(d.date).getDay()],
        value: d.steps || 0,
      }));
      const weeklyWater = (weekData || []).map((d) => ({
        day: dayNames[new Date(d.date).getDay()],
        value: d.water_intake || 0,
      }));

      setHealthData({
        steps: todayData?.steps || 0,
        water: todayData?.water_intake || 0,
        mental: todayData?.mental_health_score || 5,
        weeklySteps,
        weeklyWater,
      });
    } catch (error: any) {
      toast({
        title: "Error loading health data",
        description: error.message,
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  const openDialog = (type: "steps" | "water" | "mental") => {
    setDialogType(type);
    setDialogOpen(true);
  };

  const handleSaveEntry = async (value: number) => {
    try {
      const today = new Date().toISOString().split("T")[0];
      const updates: any = { user_id: session?.user.id, date: today };

      if (dialogType === "steps") {
        updates.steps = healthData.steps + value;
      } else if (dialogType === "water") {
        updates.water_intake = healthData.water + value;
      } else {
        updates.mental_health_score = value;
      }

      const { error } = await supabase
        .from("health_data")
        .upsert(updates, { onConflict: "user_id,date" });

      if (error) throw error;

      setHealthData((prev) => ({
        ...prev,
        [dialogType]: dialogType === "mental" ? value : prev[dialogType] + value,
      }));

      toast({
        title: "Entry added!",
        description: `Your ${dialogType} data has been updated.`,
      });

      await loadHealthData();
    } catch (error: any) {
      toast({
        title: "Error saving entry",
        description: error.message,
        variant: "destructive",
      });
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-muted-foreground">Loading your health data...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-health-primary/5 via-background to-health-secondary/5">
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
            <div className="flex items-center gap-2">
              <ThemeToggle />
              <Button
                variant="ghost"
                size="icon"
                onClick={() => navigate("/account")}
                className="rounded-full"
              >
                <Settings className="h-5 w-5" />
              </Button>
              <div className="p-4 bg-gradient-primary rounded-2xl">
                <Heart className="w-8 h-8 text-white" />
              </div>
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
