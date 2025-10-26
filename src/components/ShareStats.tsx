import { Button } from "@/components/ui/button";
import { Share2, Copy } from "lucide-react";
import { toast } from "sonner";

interface ShareStatsProps {
  stats: {
    steps?: number;
    water?: number;
    sleep?: number;
    exercise?: number;
    meditation?: number;
  };
}

export const ShareStats = ({ stats }: ShareStatsProps) => {
  const generateShareText = () => {
    const lines = [];
    lines.push("🌟 My Health Stats Today 🌟");
    
    if (stats.steps) lines.push(`👣 Steps: ${stats.steps}`);
    if (stats.water) lines.push(`💧 Water: ${stats.water} glasses`);
    if (stats.sleep) lines.push(`😴 Sleep: ${stats.sleep} hours`);
    if (stats.exercise) lines.push(`💪 Exercise: ${stats.exercise} minutes`);
    if (stats.meditation) lines.push(`🧘 Meditation: ${stats.meditation} minutes`);
    
    return lines.join("\n");
  };

  const handleShare = async () => {
    const text = generateShareText();
    
    if (navigator.share) {
      try {
        await navigator.share({
          title: "My Health Stats",
          text: text,
        });
        toast.success("Stats shared successfully!");
      } catch (error) {
        if ((error as Error).name !== "AbortError") {
          handleCopy(text);
        }
      }
    } else {
      handleCopy(text);
    }
  };

  const handleCopy = (text: string) => {
    navigator.clipboard.writeText(text);
    toast.success("Stats copied to clipboard!");
  };

  return (
    <Button
      variant="outline"
      size="sm"
      onClick={handleShare}
      className="gap-2 cosmic-button"
    >
      <Share2 className="h-4 w-4" />
      Share Stats
    </Button>
  );
};