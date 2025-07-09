import { Header } from "@/components/layout/header";
import { useQuery } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { useRealtimeUpdates } from "@/hooks/use-websocket";

export default function Collaboration() {
  const { data: collaborations } = useQuery({
    queryKey: ["/api/collaboration/active"],
  });

  const realtimeUpdates = useRealtimeUpdates();

  const activeCollaborators = [
    {
      id: 1,
      name: "Sarah Chen",
      email: "sarah@example.com",
      role: "Lead Developer",
      status: "online",
      activity: "Editing components/dashboard.tsx",
      lastSeen: "Now",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=40&h=40&fit=crop&crop=face",
      projects: ["Claude Flow Dashboard", "API Gateway"],
      skills: ["React", "TypeScript", "Node.js"]
    },
    {
      id: 2,
      name: "Marcus Rodriguez",
      email: "marcus@example.com",
      role: "DevOps Engineer",
      status: "online",
      activity: "Deploying to staging environment",
      lastSeen: "2 minutes ago",
      avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=40&h=40&fit=crop&crop=face",
      projects: ["Infrastructure", "CI/CD Pipeline"],
      skills: ["Docker", "Kubernetes", "AWS"]
    },
    {
      id: 3,
      name: "Emma Thompson",
      email: "emma@example.com",
      role: "UX Designer",
      status: "away",
      activity: "Reviewing design mockups",
      lastSeen: "1 hour ago",
      avatar: "https://images.unsplash.com/photo-1494790108755-2616b612b8bd?w=40&h=40&fit=crop&crop=face",
      projects: ["Design System", "User Research"],
      skills: ["Figma", "User Research", "Prototyping"]
    },
    {
      id: 4,
      name: "Alex Kim",
      email: "alex@example.com",
      role: "AI Specialist",
      status: "busy",
      activity: "Training neural models",
      lastSeen: "30 minutes ago",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=40&h=40&fit=crop&crop=face",
      projects: ["Neural Networks", "Agent Training"],
      skills: ["Python", "TensorFlow", "MLOps"]
    }
  ];

  const sharedProjects = [
    {
      id: 1,
      name: "Claude Flow Dashboard",
      description: "Main application dashboard with AI coordination",
      collaborators: 3,
      status: "active",
      lastActivity: "5 minutes ago",
      progress: 75,
      dueDate: "2025-01-15"
    },
    {
      id: 2,
      name: "API Gateway Service",
      description: "Microservices API gateway with load balancing",
      collaborators: 2,
      status: "active",
      lastActivity: "12 minutes ago",
      progress: 60,
      dueDate: "2025-01-20"
    },
    {
      id: 3,
      name: "Neural Model Training",
      description: "AI model training pipeline for agent optimization",
      collaborators: 1,
      status: "completed",
      lastActivity: "2 hours ago",
      progress: 100,
      dueDate: "2025-01-10"
    }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case "online": return "bg-green-500";
      case "away": return "bg-yellow-500";
      case "busy": return "bg-red-500";
      case "offline": return "bg-gray-500";
      default: return "bg-gray-500";
    }
  };

  const getProjectStatusColor = (status: string) => {
    switch (status) {
      case "active": return "bg-blue-500/20 text-blue-400";
      case "completed": return "bg-green-500/20 text-green-400";
      case "paused": return "bg-yellow-500/20 text-yellow-400";
      case "planning": return "bg-purple-500/20 text-purple-400";
      default: return "bg-gray-500/20 text-gray-400";
    }
  };

  return (
    <div className="space-y-8">
      <Header 
        title="Real-time Collaboration"
        description="Coordinate with team members and AI agents in real-time"
      />
      
      <div className="p-8 space-y-6">
        {/* Collaboration Overview */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <Card className="bg-gray-800/30 border-gray-700/50">
            <CardContent className="p-6 text-center">
              <div className="w-12 h-12 bg-green-500/20 rounded-xl flex items-center justify-center mx-auto mb-4">
                <i className="fas fa-users text-green-400 text-xl"></i>
              </div>
              <p className="text-2xl font-bold text-green-400">{activeCollaborators.length}</p>
              <p className="text-sm text-gray-400">Active Collaborators</p>
            </CardContent>
          </Card>
          
          <Card className="bg-gray-800/30 border-gray-700/50">
            <CardContent className="p-6 text-center">
              <div className="w-12 h-12 bg-blue-500/20 rounded-xl flex items-center justify-center mx-auto mb-4">
                <i className="fas fa-project-diagram text-blue-400 text-xl"></i>
              </div>
              <p className="text-2xl font-bold text-blue-400">{sharedProjects.length}</p>
              <p className="text-sm text-gray-400">Shared Projects</p>
            </CardContent>
          </Card>
          
          <Card className="bg-gray-800/30 border-gray-700/50">
            <CardContent className="p-6 text-center">
              <div className="w-12 h-12 bg-purple-500/20 rounded-xl flex items-center justify-center mx-auto mb-4">
                <i className="fas fa-comments text-purple-400 text-xl"></i>
              </div>
              <p className="text-2xl font-bold text-purple-400">127</p>
              <p className="text-sm text-gray-400">Messages Today</p>
            </CardContent>
          </Card>
          
          <Card className="bg-gray-800/30 border-gray-700/50">
            <CardContent className="p-6 text-center">
              <div className="w-12 h-12 bg-amber-500/20 rounded-xl flex items-center justify-center mx-auto mb-4">
                <i className="fas fa-clock text-amber-400 text-xl"></i>
              </div>
              <p className="text-2xl font-bold text-amber-400">5.2h</p>
              <p className="text-sm text-gray-400">Avg Session</p>
            </CardContent>
          </Card>
        </div>

        {/* Live Collaboration Feed */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2">
            <Card className="bg-gray-800/30 border-gray-700/50">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle className="text-white flex items-center gap-2">
                    <div className="w-3 h-3 bg-green-400 rounded-full animate-pulse"></div>
                    Live Activity Feed
                  </CardTitle>
                  <Button size="sm" className="bg-gray-700 hover:bg-gray-600 text-white">
                    <i className="fas fa-filter mr-2"></i>
                    Filter
                  </Button>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-4 max-h-96 overflow-y-auto">
                  {/* Real-time updates */}
                  {realtimeUpdates.slice(0, 10).map((update, index) => (
                    <div key={index} className="flex items-start gap-3 p-3 bg-gray-900/30 rounded-lg">
                      <div className="w-8 h-8 rounded-full bg-blue-500/20 flex items-center justify-center">
                        <i className="fas fa-bell text-blue-400 text-sm"></i>
                      </div>
                      <div className="flex-1">
                        <p className="text-sm text-white">{update.message || "New activity detected"}</p>
                        <p className="text-xs text-gray-400">{update.timestamp || "Just now"}</p>
                      </div>
                    </div>
                  ))}
                  
                  {/* Static activity examples */}
                  <div className="flex items-start gap-3 p-3 bg-gray-900/30 rounded-lg">
                    <img 
                      src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=32&h=32&fit=crop&crop=face" 
                      alt="Sarah" 
                      className="w-8 h-8 rounded-full"
                    />
                    <div className="flex-1">
                      <p className="text-sm text-white">
                        <span className="text-cyan-400">Sarah Chen</span> completed task: "Implement dashboard components"
                      </p>
                      <p className="text-xs text-gray-400">2 minutes ago</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start gap-3 p-3 bg-gray-900/30 rounded-lg">
                    <div className="w-8 h-8 rounded-full bg-amber-500 flex items-center justify-center">
                      <i className="fas fa-robot text-white text-sm"></i>
                    </div>
                    <div className="flex-1">
                      <p className="text-sm text-white">
                        <span className="text-amber-400">AI-Agent-Coder-02</span> optimized database queries for 15% performance improvement
                      </p>
                      <p className="text-xs text-gray-400">5 minutes ago</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start gap-3 p-3 bg-gray-900/30 rounded-lg">
                    <img 
                      src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=32&h=32&fit=crop&crop=face" 
                      alt="Marcus" 
                      className="w-8 h-8 rounded-full"
                    />
                    <div className="flex-1">
                      <p className="text-sm text-white">
                        <span className="text-purple-400">Marcus Rodriguez</span> deployed version 2.1.0 to staging
                      </p>
                      <p className="text-xs text-gray-400">8 minutes ago</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Active Collaborators */}
          <div>
            <Card className="bg-gray-800/30 border-gray-700/50">
              <CardHeader>
                <CardTitle className="text-white">Team Members</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {activeCollaborators.map((collaborator) => (
                    <div key={collaborator.id} className="flex items-center gap-3 p-3 bg-gray-900/30 rounded-lg hover:bg-gray-900/50 transition-colors">
                      <div className="relative">
                        <img 
                          src={collaborator.avatar} 
                          alt={collaborator.name} 
                          className="w-10 h-10 rounded-full"
                        />
                        <div className={`absolute -bottom-1 -right-1 w-4 h-4 ${getStatusColor(collaborator.status)} rounded-full border-2 border-gray-900`}></div>
                      </div>
                      <div className="flex-1 min-w-0">
                        <h4 className="font-medium text-white text-sm truncate">{collaborator.name}</h4>
                        <p className="text-xs text-gray-400 truncate">{collaborator.activity}</p>
                        <p className="text-xs text-gray-500">{collaborator.lastSeen}</p>
                      </div>
                      <Button size="sm" className="bg-gray-800 hover:bg-gray-700 text-white">
                        <i className="fas fa-comment"></i>
                      </Button>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Shared Projects */}
        <Card className="bg-gray-800/30 border-gray-700/50">
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle className="text-white">Shared Projects</CardTitle>
              <Button className="bg-cyan-500 hover:bg-cyan-600 text-white">
                <i className="fas fa-plus mr-2"></i>
                New Project
              </Button>
            </div>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {sharedProjects.map((project) => (
                <div key={project.id} className="bg-gray-900/30 rounded-lg p-4 border border-gray-700/50">
                  <div className="flex items-center justify-between mb-3">
                    <h4 className="font-semibold text-white">{project.name}</h4>
                    <Badge className={getProjectStatusColor(project.status)}>
                      {project.status}
                    </Badge>
                  </div>
                  
                  <p className="text-sm text-gray-400 mb-4">{project.description}</p>
                  
                  <div className="space-y-3">
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-400">Progress:</span>
                      <span className="text-white">{project.progress}%</span>
                    </div>
                    <div className="w-full bg-gray-700 rounded-full h-2">
                      <div 
                        className="bg-cyan-400 h-2 rounded-full transition-all duration-300"
                        style={{ width: `${project.progress}%` }}
                      ></div>
                    </div>
                    
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-400">Collaborators:</span>
                      <span className="text-white">{project.collaborators}</span>
                    </div>
                    
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-400">Due Date:</span>
                      <span className="text-white">{project.dueDate}</span>
                    </div>
                    
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-400">Last Activity:</span>
                      <span className="text-white">{project.lastActivity}</span>
                    </div>
                  </div>
                  
                  <div className="flex gap-2 mt-4">
                    <Button size="sm" className="flex-1 bg-gray-800 hover:bg-gray-700 text-white">
                      <i className="fas fa-eye mr-1"></i>
                      View
                    </Button>
                    <Button size="sm" className="bg-gray-800 hover:bg-gray-700 text-white">
                      <i className="fas fa-share"></i>
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Communication Hub */}
        <Card className="bg-gray-800/30 border-gray-700/50">
          <CardHeader>
            <CardTitle className="text-white">Communication Hub</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="text-center p-6 bg-gray-900/30 rounded-lg">
                <div className="w-12 h-12 bg-blue-500/20 rounded-xl flex items-center justify-center mx-auto mb-4">
                  <i className="fas fa-comments text-blue-400 text-xl"></i>
                </div>
                <h3 className="font-semibold text-white mb-2">Team Chat</h3>
                <p className="text-sm text-gray-400 mb-4">Real-time messaging with team members and AI agents</p>
                <Button className="bg-blue-500 hover:bg-blue-600 text-white">
                  <i className="fas fa-comment mr-2"></i>
                  Open Chat
                </Button>
              </div>
              
              <div className="text-center p-6 bg-gray-900/30 rounded-lg">
                <div className="w-12 h-12 bg-purple-500/20 rounded-xl flex items-center justify-center mx-auto mb-4">
                  <i className="fas fa-video text-purple-400 text-xl"></i>
                </div>
                <h3 className="font-semibold text-white mb-2">Video Calls</h3>
                <p className="text-sm text-gray-400 mb-4">Schedule and join video meetings with your team</p>
                <Button className="bg-purple-500 hover:bg-purple-600 text-white">
                  <i className="fas fa-video mr-2"></i>
                  Start Call
                </Button>
              </div>
              
              <div className="text-center p-6 bg-gray-900/30 rounded-lg">
                <div className="w-12 h-12 bg-green-500/20 rounded-xl flex items-center justify-center mx-auto mb-4">
                  <i className="fas fa-share-alt text-green-400 text-xl"></i>
                </div>
                <h3 className="font-semibold text-white mb-2">Screen Share</h3>
                <p className="text-sm text-gray-400 mb-4">Share your screen and collaborate in real-time</p>
                <Button className="bg-green-500 hover:bg-green-600 text-white">
                  <i className="fas fa-share-alt mr-2"></i>
                  Share Screen
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
