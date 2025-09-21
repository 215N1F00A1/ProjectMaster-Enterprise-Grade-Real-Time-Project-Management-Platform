import { Card } from "@/components/ui/card";
import { LucideIcon } from "lucide-react";

interface StatsCardProps {
  title: string;
  value: string;
  change: string;
  trend: "up" | "down" | "neutral";
  icon: LucideIcon;
  color: "primary" | "success" | "warning" | "accent";
}

const StatsCard = ({ title, value, change, trend, icon: Icon, color }: StatsCardProps) => {
  const getColorClasses = (color: string) => {
    switch (color) {
      case "primary": return "text-primary bg-primary/10";
      case "success": return "text-success bg-success/10";
      case "warning": return "text-warning bg-warning/10";
      case "accent": return "text-accent bg-accent/10";
      default: return "text-primary bg-primary/10";
    }
  };

  const getTrendColor = (trend: string) => {
    switch (trend) {
      case "up": return "text-success";
      case "down": return "text-destructive";
      default: return "text-muted-foreground";
    }
  };

  const getTrendSymbol = (trend: string) => {
    switch (trend) {
      case "up": return "↗";
      case "down": return "↘";
      default: return "→";
    }
  };

  return (
    <Card className="bg-gradient-card border-card-border shadow-soft hover:shadow-medium transition-all duration-300">
      <div className="p-6">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-muted-foreground text-sm font-medium mb-1">{title}</p>
            <p className="text-2xl font-bold text-foreground">{value}</p>
            <div className="flex items-center mt-2">
              <span className={`text-sm font-medium ${getTrendColor(trend)}`}>
                {getTrendSymbol(trend)} {change}
              </span>
              <span className="text-muted-foreground text-sm ml-2">vs last month</span>
            </div>
          </div>
          <div className={`p-3 rounded-lg ${getColorClasses(color)}`}>
            <Icon className="w-6 h-6" />
          </div>
        </div>
      </div>
    </Card>
  );
};

export default StatsCard;