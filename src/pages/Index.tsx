import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { ArrowRight, Zap, Users, BarChart3, Shield } from "lucide-react";
import { Link } from "react-router-dom";
import heroImage from "@/assets/dashboard-hero.jpg";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-card-border bg-card/50 backdrop-blur-xl">
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 rounded-lg bg-gradient-primary flex items-center justify-center">
                <span className="text-primary-foreground font-bold text-sm">PM</span>
              </div>
              <h1 className="text-xl font-semibold text-foreground">ProjectMaster</h1>
            </div>
            
            <Link to="/dashboard">
              <Button className="bg-gradient-primary hover:bg-primary-hover shadow-glow">
                <ArrowRight className="w-4 h-4 mr-2" />
                View Dashboard
              </Button>
            </Link>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section 
        className="relative h-screen bg-cover bg-center bg-no-repeat flex items-center"
        style={{ backgroundImage: `url(${heroImage})` }}
      >
        <div className="absolute inset-0 bg-background/85 backdrop-blur-sm"></div>
        <div className="relative container mx-auto px-6 text-center">
          <h1 className="text-5xl md:text-6xl font-bold text-foreground mb-6">
            Professional Project
            <br />
            <span className="text-primary">Management Platform</span>
          </h1>
          <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
            A full-stack enterprise solution showcasing real-time collaboration, 
            advanced analytics, and modern development practices that impress recruiters.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12">
            <Link to="/dashboard">
              <Button size="lg" className="bg-gradient-primary hover:bg-primary-hover shadow-glow">
                <Zap className="w-5 h-5 mr-2" />
                Explore Live Demo
              </Button>
            </Link>
            <Button size="lg" variant="outline" className="border-card-border">
              <BarChart3 className="w-5 h-5 mr-2" />
              View Analytics
            </Button>
          </div>

          {/* Feature Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
            <Card className="bg-gradient-card border-card-border shadow-medium backdrop-blur-sm">
              <div className="p-6 text-center">
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-4">
                  <Users className="w-6 h-6 text-primary" />
                </div>
                <h3 className="font-semibold text-foreground mb-2">Real-time Collaboration</h3>
                <p className="text-sm text-muted-foreground">
                  Live updates, team messaging, and synchronized workflows
                </p>
              </div>
            </Card>

            <Card className="bg-gradient-card border-card-border shadow-medium backdrop-blur-sm">
              <div className="p-6 text-center">
                <div className="w-12 h-12 bg-success/10 rounded-lg flex items-center justify-center mx-auto mb-4">
                  <BarChart3 className="w-6 h-6 text-success" />
                </div>
                <h3 className="font-semibold text-foreground mb-2">Advanced Analytics</h3>
                <p className="text-sm text-muted-foreground">
                  Performance metrics, progress tracking, and detailed reports
                </p>
              </div>
            </Card>

            <Card className="bg-gradient-card border-card-border shadow-medium backdrop-blur-sm">
              <div className="p-6 text-center">
                <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center mx-auto mb-4">
                  <Shield className="w-6 h-6 text-accent" />
                </div>
                <h3 className="font-semibold text-foreground mb-2">Enterprise Security</h3>
                <p className="text-sm text-muted-foreground">
                  Role-based access, data encryption, and audit trails
                </p>
              </div>
            </Card>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Index;
