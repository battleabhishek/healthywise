import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { Session } from "@supabase/supabase-js";
import { HealthCard } from "@/components/HealthCard";
import { StatsChart } from "@/components/StatsChart";
import { QuickAction } from "@/components/QuickAction";
import { AddEntryDialog } from "@/components/AddEntryDialog";
import { GoalCard } from "@/components/GoalCard";
import { AddGoalDialog } from "@/components/AddGoalDialog";
import { ExportData } from "@/components/ExportData";
import { ShareStats } from "@/components/ShareStats";
import { NotificationManager } from "@/components/NotificationManager";
import { TrendChart } from "@/components/TrendChart";
import { Activity, Droplets, Brain, Heart, Settings, Moon, Dumbbell, Sparkles, Zap, Target, TrendingUp, Weight, Thermometer } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { Button } from "@/components/ui/button";
import { ThemeToggle } from "@/components/ThemeToggle";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

interface HealthData {
  steps: number;
  water: number;
  mental: number;
  sleep: number;
  exercise: number;
  meditation: number;
  heartRate: number;
  bloodOxygen: number;
  stress: number;
  calories: number;
  weight: number;
  weeklySteps: { day: string; value: number }[];
  weeklyWater: { day: string; value: number }[];
  weeklySleep: { day: string; value: number }[];
}

interface Goal {
  id: string;
  metric_type: string;
  target_value: number;
  current_value: number;
  deadline: string | null;
  completed: boolean;
}

const Index = () => {
  const { toast } = useToast();
  const navigate = useNavigate();
  const [session, setSession] = useState<Session | null>(null);
  const [loading, setLoading] = useState(true);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [goalDialogOpen, setGoalDialogOpen] = useState(false);
  const [dialogType, setDialogType] = useState<"steps" | "water" | "mental" | "sleep" | "exercise" | "meditation">("steps");
  const [goals, setGoals] = useState<Goal[]>([]);
  const [allHealthData, setAllHealthData] = useState<any[]>([]);
  const [healthData, setHealthData] = useState<HealthData>({
    steps: 0,
    water: 0,
    mental: 5,
    sleep: 0,
    exercise: 0,
    meditation: 0,
    heartRate: 0,
    bloodOxygen: 0,
    stress: 0,
    calories: 0,
    weight: 0,
    weeklySteps: [],
    weeklyWater: [],
    weeklySleep: [],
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
      loadGoals();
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
      const weeklySleep = (weekData || []).map((d) => ({
        day: dayNames[new Date(d.date).getDay()],
        value: d.sleep_hours || 0,
      }));

      setHealthData({
        steps: todayData?.steps || 0,
        water: todayData?.water_intake || 0,
        mental: todayData?.mental_health_score || 5,
        sleep: todayData?.sleep_hours || 0,
        exercise: todayData?.exercise_minutes || 0,
        meditation: todayData?.meditation_minutes || 0,
        heartRate: todayData?.heart_rate || 0,
        bloodOxygen: todayData?.blood_oxygen || 0,
        stress: todayData?.stress_level || 0,
        calories: todayData?.food_calories || 0,
        weight: todayData?.weight || 0,
        weeklySteps,
        weeklyWater,
        weeklySleep,
      });
      
      setAllHealthData(weekData || []);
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

  const openDialog = (type: "steps" | "water" | "mental" | "sleep" | "exercise" | "meditation") => {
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
      } else if (dialogType === "mental") {
        updates.mental_health_score = value;
      } else if (dialogType === "sleep") {
        updates.sleep_hours = value;
      } else if (dialogType === "exercise") {
        updates.exercise_minutes = healthData.exercise + value;
      } else if (dialogType === "meditation") {
        updates.meditation_minutes = healthData.meditation + value;
      }

      const { error } = await supabase
        .from("health_data")
        .upsert(updates, { onConflict: "user_id,date" });

      if (error) throw error;

      setHealthData((prev) => ({
        ...prev,
        [dialogType]: (dialogType === "mental" || dialogType === "sleep") ? value : prev[dialogType] + value,
      }));

      toast({
        title: "Entry added!",
        description: `Your ${dialogType} data has been updated.`,
      });

      await loadHealthData();
      await loadGoals();
    } catch (error: any) {
      toast({
        title: "Error saving entry",
        description: error.message,
        variant: "destructive",
      });
    }
  };

  const loadGoals = async () => {
    try {
      const { data, error } = await supabase
        .from("goals")
        .select("*")
        .eq("user_id", session?.user.id)
        .order("created_at", { ascending: false });

      if (error) throw error;
      setGoals(data || []);
    } catch (error: any) {
      toast({
        title: "Error loading goals",
        description: error.message,
        variant: "destructive",
      });
    }
  };

  const handleCreateGoal = async (goal: { metricType: string; targetValue: number; deadline: Date | null }) => {
    try {
      const { error } = await supabase
        .from("goals")
        .insert({
          user_id: session?.user.id,
          metric_type: goal.metricType,
          target_value: goal.targetValue,
          deadline: goal.deadline?.toISOString().split("T")[0] || null,
        });

      if (error) throw error;

      toast({
        title: "Goal created!",
        description: "Your new goal has been added.",
      });

      await loadGoals();
    } catch (error: any) {
      toast({
        title: "Error creating goal",
        description: error.message,
        variant: "destructive",
      });
    }
  };

  const handleDeleteGoal = async (id: string) => {
    try {
      const { error } = await supabase
        .from("goals")
        .delete()
        .eq("id", id);

      if (error) throw error;

      toast({
        title: "Goal deleted",
        description: "Your goal has been removed.",
      });

      await loadGoals();
    } catch (error: any) {
      toast({
        title: "Error deleting goal",
        description: error.message,
        variant: "destructive",
      });
    }
  };

  const handleToggleGoalComplete = async (id: string, completed: boolean) => {
    try {
      const { error } = await supabase
        .from("goals")
        .update({ completed })
        .eq("id", id);

      if (error) throw error;

      toast({
        title: completed ? "Goal completed!" : "Goal reopened",
        description: completed ? "Congratulations on achieving your goal!" : "Keep working on it!",
      });

      await loadGoals();
    } catch (error: any) {
      toast({
        title: "Error updating goal",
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
    <div className="min-h-screen relative overflow-hidden">
      <div className="container mx-auto px-4 py-8 max-w-7xl">
        {/* Header */}
        <header className="mb-8 animate-fade-in">
          <div className="flex items-center justify-between">
            <div className="float">
              <h1 className="text-4xl font-bold bg-gradient-primary bg-clip-text text-transparent mb-2">
                ✨ Health Tracker
              </h1>
              <p className="text-muted-foreground">
                Your mystical wellness journey, all in one place
              </p>
            </div>
            <div className="flex items-center gap-2">
              <NotificationManager />
              <ShareStats stats={{ steps: healthData.steps, water: healthData.water, sleep: healthData.sleep, exercise: healthData.exercise, meditation: healthData.meditation }} />
              <ExportData data={allHealthData} />
              <ThemeToggle />
              <Button
                variant="ghost"
                size="icon"
                onClick={() => navigate("/account")}
                className="rounded-full hover:scale-110 transition-all duration-300"
              >
                <Settings className="h-5 w-5" />
              </Button>
              <div className="p-4 bg-gradient-primary rounded-2xl shadow-glow animate-glow-pulse">
                <Heart className="w-8 h-8 text-white" />
              </div>
            </div>
          </div>
        </header>

        {/* Quick Actions */}
        <div className="grid grid-cols-3 md:grid-cols-6 gap-4 mb-8">
          <QuickAction
            icon={<Activity className="w-6 h-6 text-white" />}
            label="Steps"
            gradientClass="bg-gradient-steps"
            onClick={() => openDialog("steps")}
          />
          <QuickAction
            icon={<Droplets className="w-6 h-6 text-white" />}
            label="Water"
            gradientClass="bg-gradient-water"
            onClick={() => openDialog("water")}
          />
          <QuickAction
            icon={<Brain className="w-6 h-6 text-white" />}
            label="Mood"
            gradientClass="bg-gradient-mental"
            onClick={() => openDialog("mental")}
          />
          <QuickAction
            icon={<Moon className="w-6 h-6 text-white" />}
            label="Sleep"
            gradientClass="bg-gradient-sleep"
            onClick={() => openDialog("sleep")}
          />
          <QuickAction
            icon={<Dumbbell className="w-6 h-6 text-white" />}
            label="Exercise"
            gradientClass="bg-gradient-exercise"
            onClick={() => openDialog("exercise")}
          />
          <QuickAction
            icon={<Sparkles className="w-6 h-6 text-white" />}
            label="Meditate"
            gradientClass="bg-gradient-meditation"
            onClick={() => openDialog("meditation")}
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
          <HealthCard
            title="Sleep Hours"
            value={healthData.sleep.toString()}
            goal="8 hrs"
            icon={<Moon className="w-6 h-6 text-white" />}
            gradientClass="bg-gradient-sleep"
            progress={(healthData.sleep / 8) * 100}
            onAdd={() => openDialog("sleep")}
          />
          <HealthCard
            title="Exercise"
            value={healthData.exercise.toString()}
            goal="60 min"
            icon={<Dumbbell className="w-6 h-6 text-white" />}
            gradientClass="bg-gradient-exercise"
            progress={(healthData.exercise / 60) * 100}
            onAdd={() => openDialog("exercise")}
          />
          <HealthCard
            title="Meditation"
            value={healthData.meditation.toString()}
            goal="20 min"
            icon={<Sparkles className="w-6 h-6 text-white" />}
            gradientClass="bg-gradient-meditation"
            progress={(healthData.meditation / 20) * 100}
            onAdd={() => openDialog("meditation")}
          />
        </div>

        {/* Tabs for Dashboard, Analytics, and Goals */}
        <Tabs defaultValue="dashboard" className="space-y-6">
          <TabsList className="grid w-full grid-cols-3 glass-card">
            <TabsTrigger value="dashboard">Dashboard</TabsTrigger>
            <TabsTrigger value="analytics">Analytics</TabsTrigger>
            <TabsTrigger value="goals">Goals</TabsTrigger>
          </TabsList>

          <TabsContent value="dashboard" className="space-y-6">
            {/* Weekly Charts */}
            <div className="grid md:grid-cols-3 gap-6">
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
              <StatsChart
                title="Weekly Sleep Hours"
                data={healthData.weeklySleep}
                color="hsl(var(--health-sleep))"
              />
            </div>
          </TabsContent>

          <TabsContent value="analytics" className="space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              <TrendChart
                data={healthData.weeklySteps.map((d, i) => ({ date: new Date(Date.now() - (6 - i) * 24 * 60 * 60 * 1000).toISOString(), value: d.value }))}
                title="Steps Trend"
                color="hsl(var(--health-steps))"
              />
              <TrendChart
                data={healthData.weeklyWater.map((d, i) => ({ date: new Date(Date.now() - (6 - i) * 24 * 60 * 60 * 1000).toISOString(), value: d.value }))}
                title="Water Intake Trend"
                color="hsl(var(--health-water))"
              />
              <TrendChart
                data={healthData.weeklySleep.map((d, i) => ({ date: new Date(Date.now() - (6 - i) * 24 * 60 * 60 * 1000).toISOString(), value: d.value }))}
                title="Sleep Trend"
                color="hsl(var(--health-sleep))"
              />
              <div className="glass-card border-cosmic p-6 space-y-4">
                <h3 className="text-lg font-semibold text-cosmic-gradient">Additional Metrics</h3>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <p className="text-sm text-muted-foreground">Heart Rate</p>
                    <p className="text-2xl font-bold">{healthData.heartRate || "--"} bpm</p>
                  </div>
                  <div className="space-y-1">
                    <p className="text-sm text-muted-foreground">Blood O₂</p>
                    <p className="text-2xl font-bold">{healthData.bloodOxygen || "--"}%</p>
                  </div>
                  <div className="space-y-1">
                    <p className="text-sm text-muted-foreground">Stress Level</p>
                    <p className="text-2xl font-bold">{healthData.stress || "--"}/10</p>
                  </div>
                  <div className="space-y-1">
                    <p className="text-sm text-muted-foreground">Calories</p>
                    <p className="text-2xl font-bold">{healthData.calories || "--"} kcal</p>
                  </div>
                  <div className="space-y-1">
                    <p className="text-sm text-muted-foreground">Weight</p>
                    <p className="text-2xl font-bold">{healthData.weight || "--"} kg</p>
                  </div>
                </div>
              </div>
            </div>
          </TabsContent>

          <TabsContent value="goals" className="space-y-6">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-bold text-cosmic-gradient">Your Goals</h2>
              <Button onClick={() => setGoalDialogOpen(true)} className="cosmic-button gap-2">
                <Target className="h-4 w-4" />
                New Goal
              </Button>
            </div>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {goals.length === 0 ? (
                <div className="col-span-full text-center py-12 glass-card border-cosmic rounded-lg">
                  <Target className="h-12 w-12 mx-auto mb-4 text-muted-foreground opacity-50" />
                  <p className="text-muted-foreground">No goals yet. Create one to get started!</p>
                </div>
              ) : (
                goals.map((goal) => (
                  <GoalCard
                    key={goal.id}
                    id={goal.id}
                    metricType={goal.metric_type}
                    targetValue={goal.target_value}
                    currentValue={goal.current_value}
                    deadline={goal.deadline}
                    completed={goal.completed}
                    onDelete={handleDeleteGoal}
                    onToggleComplete={handleToggleGoalComplete}
                  />
                ))
              )}
            </div>
          </TabsContent>
        </Tabs>
      </div>

      <AddEntryDialog
        open={dialogOpen}
        onOpenChange={setDialogOpen}
        type={dialogType}
        onSave={handleSaveEntry}
      />

      <AddGoalDialog
        open={goalDialogOpen}
        onOpenChange={setGoalDialogOpen}
        onSubmit={handleCreateGoal}
      />
    </div>
  );
};

export default Index;
