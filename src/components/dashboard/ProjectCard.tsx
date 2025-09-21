import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { MoreHorizontal, Calendar, Users, CheckCircle } from "lucide-react";
import { Button } from "@/components/ui/button";

interface ProjectCardProps {
  project: {
    id: string;
    name: string;
    description: string;
    progress: number;
    status: "active" | "completed" | "on-hold";
    dueDate: string;
    teamMembers: string[];
    tasksCompleted: number;
    totalTasks: number;
    priority: "high" | "medium" | "low";
  };
}

const ProjectCard = ({ project }: ProjectCardProps) => {
  const getStatusColor = (status: string) => {
    switch (status) {
      case "active": return "bg-success text-success-foreground";
      case "completed": return "bg-primary text-primary-foreground";
      case "on-hold": return "bg-warning text-warning-foreground";
      default: return "bg-muted text-muted-foreground";
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case "high": return "border-l-destructive";
      case "medium": return "border-l-warning";
      case "low": return "border-l-success";
      default: return "border-l-muted";
    }
  };

  return (
    <Card className={`bg-gradient-card border-card-border shadow-medium hover:shadow-strong transition-all duration-300 hover:-translate-y-1 border-l-4 ${getPriorityColor(project.priority)}`}>
      <div className="p-6">
        {/* Header */}
        <div className="flex items-start justify-between mb-4">
          <div className="flex-1">
            <h3 className="text-lg font-semibold text-foreground mb-1">{project.name}</h3>
            <p className="text-muted-foreground text-sm line-clamp-2">{project.description}</p>
          </div>
          <Button variant="ghost" size="icon" className="shrink-0 ml-2">
            <MoreHorizontal className="w-4 h-4" />
          </Button>
        </div>

        {/* Status & Priority */}
        <div className="flex items-center gap-2 mb-4">
          <Badge className={getStatusColor(project.status)}>
            {project.status}
          </Badge>
          <Badge variant="outline" className="capitalize">
            {project.priority} priority
          </Badge>
        </div>

        {/* Progress */}
        <div className="mb-4">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-medium text-foreground">Progress</span>
            <span className="text-sm text-muted-foreground">{project.progress}%</span>
          </div>
          <Progress value={project.progress} className="h-2" />
        </div>

        {/* Stats Row */}
        <div className="grid grid-cols-3 gap-4 mb-4 p-3 bg-muted/20 rounded-lg">
          <div className="text-center">
            <div className="flex items-center justify-center mb-1">
              <CheckCircle className="w-4 h-4 text-success mr-1" />
              <span className="text-sm font-semibold text-foreground">{project.tasksCompleted}</span>
            </div>
            <p className="text-xs text-muted-foreground">Completed</p>
          </div>
          <div className="text-center">
            <div className="flex items-center justify-center mb-1">
              <Calendar className="w-4 h-4 text-primary mr-1" />
              <span className="text-sm font-semibold text-foreground">{project.totalTasks}</span>
            </div>
            <p className="text-xs text-muted-foreground">Total Tasks</p>
          </div>
          <div className="text-center">
            <div className="flex items-center justify-center mb-1">
              <Users className="w-4 h-4 text-accent mr-1" />
              <span className="text-sm font-semibold text-foreground">{project.teamMembers.length}</span>
            </div>
            <p className="text-xs text-muted-foreground">Members</p>
          </div>
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <span className="text-xs text-muted-foreground">Team:</span>
            <div className="flex -space-x-2">
              {project.teamMembers.slice(0, 3).map((member, index) => (
                <Avatar key={index} className="w-6 h-6 border-2 border-card">
                  <AvatarFallback className="text-xs bg-primary text-primary-foreground">
                    {member.slice(0, 2).toUpperCase()}
                  </AvatarFallback>
                </Avatar>
              ))}
              {project.teamMembers.length > 3 && (
                <div className="w-6 h-6 rounded-full bg-muted border-2 border-card flex items-center justify-center">
                  <span className="text-xs text-muted-foreground">+{project.teamMembers.length - 3}</span>
                </div>
              )}
            </div>
          </div>
          <div className="flex items-center text-xs text-muted-foreground">
            <Calendar className="w-3 h-3 mr-1" />
            Due {project.dueDate}
          </div>
        </div>
      </div>
    </Card>
  );
};

export default ProjectCard;