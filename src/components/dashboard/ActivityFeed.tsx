import { Card } from "@/components/ui/card";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { GitCommit, CheckCircle, Users, MessageSquare } from "lucide-react";

interface ActivityItem {
  id: string;
  user: string;
  action: string;
  target: string;
  time: string;
  type: "task" | "project" | "team" | "comment";
}

const ActivityFeed = () => {
  const activities: ActivityItem[] = [
    {
      id: "1",
      user: "Sarah Chen",
      action: "completed task",
      target: "API Authentication Setup",
      time: "2 minutes ago",
      type: "task"
    },
    {
      id: "2", 
      user: "Mike Rodriguez",
      action: "created project",
      target: "Mobile App Redesign",
      time: "15 minutes ago",
      type: "project"
    },
    {
      id: "3",
      user: "Emily Johnson",
      action: "joined team",
      target: "Frontend Development",
      time: "1 hour ago",
      type: "team"
    },
    {
      id: "4",
      user: "Alex Kumar",
      action: "commented on",
      target: "Database Schema Review",
      time: "2 hours ago",
      type: "comment"
    },
    {
      id: "5",
      user: "Lisa Park",
      action: "updated status",
      target: "User Testing Phase",
      time: "3 hours ago",
      type: "project"
    }
  ];

  const getIcon = (type: string) => {
    switch (type) {
      case "task": return <CheckCircle className="w-4 h-4 text-success" />;
      case "project": return <GitCommit className="w-4 h-4 text-primary" />;
      case "team": return <Users className="w-4 h-4 text-accent" />;
      case "comment": return <MessageSquare className="w-4 h-4 text-warning" />;
      default: return <GitCommit className="w-4 h-4 text-muted-foreground" />;
    }
  };

  const getActionColor = (type: string) => {
    switch (type) {
      case "task": return "text-success";
      case "project": return "text-primary";
      case "team": return "text-accent";
      case "comment": return "text-warning";
      default: return "text-muted-foreground";
    }
  };

  return (
    <Card className="bg-gradient-card border-card-border shadow-soft">
      <div className="p-6">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-lg font-semibold text-foreground">Recent Activity</h3>
          <Badge variant="outline" className="text-xs">
            Live
          </Badge>
        </div>
        
        <div className="space-y-4">
          {activities.map((activity) => (
            <div key={activity.id} className="flex items-start space-x-3 group">
              <Avatar className="w-8 h-8 shrink-0">
                <AvatarFallback className="bg-muted text-muted-foreground text-xs">
                  {activity.user.split(" ").map(n => n[0]).join("").toUpperCase()}
                </AvatarFallback>
              </Avatar>
              
              <div className="flex-1 min-w-0">
                <div className="flex items-center space-x-2 mb-1">
                  {getIcon(activity.type)}
                  <span className="text-sm font-medium text-foreground">{activity.user}</span>
                  <span className={`text-sm ${getActionColor(activity.type)}`}>
                    {activity.action}
                  </span>
                </div>
                
                <p className="text-sm text-foreground font-medium mb-1">
                  {activity.target}
                </p>
                
                <p className="text-xs text-muted-foreground">{activity.time}</p>
              </div>
              
              <div className="opacity-0 group-hover:opacity-100 transition-opacity">
                <div className="w-2 h-2 rounded-full bg-primary"></div>
              </div>
            </div>
          ))}
        </div>
        
        <div className="mt-6 pt-4 border-t border-card-border">
          <button className="text-sm text-primary hover:text-primary-hover font-medium transition-colors">
            View all activity →
          </button>
        </div>
      </div>
    </Card>
  );
};

export default ActivityFeed;