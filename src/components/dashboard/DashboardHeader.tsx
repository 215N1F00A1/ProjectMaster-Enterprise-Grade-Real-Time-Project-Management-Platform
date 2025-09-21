import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Bell, Search, Plus } from "lucide-react";

const DashboardHeader = () => {
  return (
    <header className="border-b border-card-border bg-card/50 backdrop-blur-xl">
      <div className="container mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          {/* Logo & Brand */}
          <div className="flex items-center space-x-6">
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 rounded-lg bg-gradient-primary flex items-center justify-center">
                <span className="text-primary-foreground font-bold text-sm">PM</span>
              </div>
              <h1 className="text-xl font-semibold text-foreground">ProjectMaster</h1>
            </div>
            
            {/* Navigation */}
            <nav className="hidden md:flex items-center space-x-6">
              <a href="#" className="text-foreground font-medium hover:text-primary transition-smooth">
                Dashboard
              </a>
              <a href="#" className="text-muted-foreground hover:text-primary transition-smooth">
                Projects
              </a>
              <a href="#" className="text-muted-foreground hover:text-primary transition-smooth">
                Teams
              </a>
              <a href="#" className="text-muted-foreground hover:text-primary transition-smooth">
                Analytics
              </a>
            </nav>
          </div>

          {/* Search & Actions */}
          <div className="flex items-center space-x-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
              <Input 
                placeholder="Search projects, tasks..." 
                className="pl-10 w-80 bg-muted/50 border-card-border focus:border-primary"
              />
            </div>
            
            <Button variant="default" className="bg-gradient-primary hover:bg-primary-hover shadow-glow">
              <Plus className="w-4 h-4 mr-2" />
              New Project
            </Button>
            
            <Button variant="ghost" size="icon" className="relative">
              <Bell className="w-5 h-5" />
              <span className="absolute -top-1 -right-1 w-3 h-3 bg-primary rounded-full"></span>
            </Button>
            
            <Avatar className="w-8 h-8">
              <AvatarFallback className="bg-primary text-primary-foreground">JD</AvatarFallback>
            </Avatar>
          </div>
        </div>
      </div>
    </header>
  );
};

export default DashboardHeader;