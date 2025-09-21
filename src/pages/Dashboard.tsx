import DashboardHeader from "@/components/dashboard/DashboardHeader";
import ProjectCard from "@/components/dashboard/ProjectCard";
import StatsCard from "@/components/dashboard/StatsCard";
import ActivityFeed from "@/components/dashboard/ActivityFeed";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { 
  TrendingUp, 
  Users, 
  CheckCircle, 
  Clock,
  BarChart3,
  Filter,
  Plus
} from "lucide-react";
import heroImage from "@/assets/dashboard-hero.jpg";

const Dashboard = () => {
  const mockProjects = [
    {
      id: "1",
      name: "E-commerce Platform Redesign",
      description: "Complete overhaul of the online shopping experience with modern UI/UX principles and mobile-first approach.",
      progress: 78,
      status: "active" as const,
      dueDate: "Dec 15",
      teamMembers: ["Sarah Chen", "Mike Rodriguez", "Alex Kumar"],
      tasksCompleted: 24,
      totalTasks: 31,
      priority: "high" as const
    },
    {
      id: "2", 
      name: "API Documentation Portal",
      description: "Interactive documentation platform for all internal APIs with code examples and testing capabilities.",
      progress: 45,
      status: "active" as const,
      dueDate: "Jan 20",
      teamMembers: ["Emily Johnson", "Lisa Park"],
      tasksCompleted: 12,
      totalTasks: 28,
      priority: "medium" as const
    },
    {
      id: "3",
      name: "Mobile App Security Audit",
      description: "Comprehensive security review and penetration testing of the mobile application infrastructure.",
      progress: 100,
      status: "completed" as const,
      dueDate: "Nov 30",
      teamMembers: ["Alex Kumar", "Sarah Chen", "Mike Rodriguez", "David Kim"],
      tasksCompleted: 18,
      totalTasks: 18,
      priority: "high" as const
    },
    {
      id: "4",
      name: "Customer Analytics Dashboard",
      description: "Real-time analytics platform for tracking customer behavior and business metrics across all channels.",
      progress: 30,
      status: "on-hold" as const,
      dueDate: "Feb 10",
      teamMembers: ["Emily Johnson"],
      tasksCompleted: 8,
      totalTasks: 22,
      priority: "low" as const
    }
  ];

  const stats = [
    {
      title: "Active Projects",
      value: "12",
      change: "+15%",
      trend: "up" as const,
      icon: TrendingUp,
      color: "primary" as const
    },
    {
      title: "Team Members",
      value: "48",
      change: "+8%", 
      trend: "up" as const,
      icon: Users,
      color: "accent" as const
    },
    {
      title: "Tasks Completed",
      value: "284",
      change: "+23%",
      trend: "up" as const,
      icon: CheckCircle,
      color: "success" as const
    },
    {
      title: "Avg. Completion Time",
      value: "3.2d",
      change: "-12%",
      trend: "down" as const,
      icon: Clock,
      color: "warning" as const
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      <DashboardHeader />
      
      {/* Hero Section */}
      <section 
        className="relative h-96 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${heroImage})` }}
      >
        <div className="absolute inset-0 bg-background/80 backdrop-blur-sm"></div>
        <div className="relative container mx-auto px-6 h-full flex items-center">
          <div className="max-w-2xl">
            <h1 className="text-4xl font-bold text-foreground mb-4">
              Welcome back, <span className="text-primary">John</span>
            </h1>
            <p className="text-xl text-muted-foreground mb-6">
              Manage your projects efficiently with real-time collaboration and advanced analytics.
            </p>
            <div className="flex items-center space-x-4">
              <Button className="bg-gradient-primary hover:bg-primary-hover shadow-glow">
                <Plus className="w-4 h-4 mr-2" />
                Create Project
              </Button>
              <Button variant="outline" className="border-card-border">
                <BarChart3 className="w-4 h-4 mr-2" />
                View Analytics
              </Button>
            </div>
          </div>
        </div>
      </section>

      <div className="container mx-auto px-6 py-8">
        {/* Stats Section */}
        <section className="mb-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {stats.map((stat, index) => (
              <StatsCard key={index} {...stat} />
            ))}
          </div>
        </section>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Projects Section */}
          <section className="lg:col-span-2">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h2 className="text-2xl font-semibold text-foreground mb-2">Projects</h2>
                <p className="text-muted-foreground">Track progress and manage your active projects</p>
              </div>
              <div className="flex items-center space-x-3">
                <Button variant="outline" size="sm">
                  <Filter className="w-4 h-4 mr-2" />
                  Filter
                </Button>
                <Badge variant="outline" className="text-xs">
                  {mockProjects.filter(p => p.status === 'active').length} Active
                </Badge>
              </div>
            </div>
            
            <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
              {mockProjects.map((project) => (
                <ProjectCard key={project.id} project={project} />
              ))}
            </div>
          </section>

          {/* Activity Section */}
          <section>
            <ActivityFeed />
            
            {/* Quick Actions */}
            <Card className="bg-gradient-card border-card-border shadow-soft mt-6">
              <div className="p-6">
                <h3 className="text-lg font-semibold text-foreground mb-4">Quick Actions</h3>
                <div className="space-y-3">
                  <Button variant="ghost" className="w-full justify-start">
                    <Plus className="w-4 h-4 mr-3" />
                    Create New Task
                  </Button>
                  <Button variant="ghost" className="w-full justify-start">
                    <Users className="w-4 h-4 mr-3" />
                    Invite Team Member
                  </Button>
                  <Button variant="ghost" className="w-full justify-start">
                    <BarChart3 className="w-4 h-4 mr-3" />
                    Generate Report
                  </Button>
                  <Button variant="ghost" className="w-full justify-start">
                    <Clock className="w-4 h-4 mr-3" />
                    View Timeline
                  </Button>
                </div>
              </div>
            </Card>
          </section>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;