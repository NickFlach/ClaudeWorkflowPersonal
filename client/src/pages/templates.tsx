import { Header } from "@/components/layout/header";
import { useQuery } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { GradientCard, GradientCardContent, GradientCardHeader, GradientCardIcon } from "@/components/ui/gradient-card";

export default function Templates() {
  const { data: templates } = useQuery({
    queryKey: ["/api/templates"],
  });

  const projectTemplates = [
    {
      id: 1,
      name: "Full-Stack Web Application",
      description: "Complete web app with React frontend, Node.js backend, and PostgreSQL database",
      category: "Web Development",
      complexity: "Medium",
      estimatedTime: "2-4 hours",
      icon: "fas fa-globe",
      variant: "cyan" as const,
      technologies: ["React", "Node.js", "PostgreSQL", "TypeScript"],
      agents: [
        { name: "Frontend Agent", type: "coder", capabilities: ["React", "TypeScript", "Tailwind CSS"] },
        { name: "Backend Agent", type: "coder", capabilities: ["Node.js", "Express", "API Design"] },
        { name: "Database Agent", type: "analyst", capabilities: ["PostgreSQL", "Schema Design"] },
        { name: "Testing Agent", type: "tester", capabilities: ["Jest", "Cypress", "Unit Testing"] }
      ],
      features: [
        "Authentication system",
        "REST API endpoints",
        "Responsive UI components",
        "Database migrations",
        "Unit and integration tests"
      ]
    },
    {
      id: 2,
      name: "Microservices Architecture",
      description: "Scalable microservices with API gateway, service mesh, and containerization",
      category: "Backend",
      complexity: "High",
      estimatedTime: "4-8 hours",
      icon: "fas fa-microchip",
      variant: "purple" as const,
      technologies: ["Docker", "Kubernetes", "Node.js", "Redis"],
      agents: [
        { name: "API Gateway Agent", type: "coder", capabilities: ["Gateway", "Load Balancing"] },
        { name: "Service Agent", type: "coder", capabilities: ["Microservices", "REST APIs"] },
        { name: "DevOps Agent", type: "devops", capabilities: ["Docker", "Kubernetes", "CI/CD"] },
        { name: "Monitoring Agent", type: "analyst", capabilities: ["Observability", "Metrics"] }
      ],
      features: [
        "Service discovery",
        "API gateway",
        "Container orchestration",
        "Health monitoring",
        "Auto-scaling configuration"
      ]
    },
    {
      id: 3,
      name: "AI/ML Pipeline",
      description: "End-to-end machine learning pipeline with data processing and model deployment",
      category: "AI/ML",
      complexity: "High",
      estimatedTime: "6-12 hours",
      icon: "fas fa-brain",
      variant: "amber" as const,
      technologies: ["Python", "TensorFlow", "Jupyter", "MLflow"],
      agents: [
        { name: "Data Scientist Agent", type: "analyst", capabilities: ["Data Analysis", "Feature Engineering"] },
        { name: "ML Engineer Agent", type: "coder", capabilities: ["Model Training", "MLOps"] },
        { name: "Data Engineer Agent", type: "coder", capabilities: ["ETL", "Data Pipelines"] },
        { name: "Deployment Agent", type: "devops", capabilities: ["Model Serving", "Monitoring"] }
      ],
      features: [
        "Data preprocessing pipeline",
        "Model training automation",
        "Experiment tracking",
        "Model versioning",
        "Deployment automation"
      ]
    },
    {
      id: 4,
      name: "Mobile App (React Native)",
      description: "Cross-platform mobile application with native features and backend integration",
      category: "Mobile",
      complexity: "Medium",
      estimatedTime: "3-6 hours",
      icon: "fas fa-mobile-alt",
      variant: "default" as const,
      technologies: ["React Native", "Expo", "Firebase", "TypeScript"],
      agents: [
        { name: "Mobile UI Agent", type: "coder", capabilities: ["React Native", "UI/UX"] },
        { name: "Native Features Agent", type: "coder", capabilities: ["Native APIs", "Device Features"] },
        { name: "Backend Integration Agent", type: "coder", capabilities: ["API Integration", "State Management"] },
        { name: "QA Agent", type: "tester", capabilities: ["Mobile Testing", "Device Testing"] }
      ],
      features: [
        "Cross-platform compatibility",
        "Native device features",
        "Push notifications",
        "Offline functionality",
        "App store deployment"
      ]
    }
  ];

  const getComplexityColor = (complexity: string) => {
    switch (complexity) {
      case "Low": return "bg-green-500/20 text-green-400";
      case "Medium": return "bg-yellow-500/20 text-yellow-400";
      case "High": return "bg-red-500/20 text-red-400";
      default: return "bg-gray-500/20 text-gray-400";
    }
  };

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case "Web Development": return "fas fa-globe";
      case "Backend": return "fas fa-server";
      case "AI/ML": return "fas fa-brain";
      case "Mobile": return "fas fa-mobile-alt";
      default: return "fas fa-code";
    }
  };

  return (
    <div className="space-y-8">
      <Header 
        title="Project Templates"
        description="Launch new projects with pre-configured agent teams and workflows"
      />
      
      <div className="p-8 space-y-6">
        {/* Template Overview */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <Card className="bg-gray-800/30 border-gray-700/50">
            <CardContent className="p-6 text-center">
              <div className="w-12 h-12 bg-cyan-500/20 rounded-xl flex items-center justify-center mx-auto mb-4">
                <i className="fas fa-layer-group text-cyan-400 text-xl"></i>
              </div>
              <p className="text-2xl font-bold text-cyan-400">{projectTemplates.length}</p>
              <p className="text-sm text-gray-400">Available Templates</p>
            </CardContent>
          </Card>
          
          <Card className="bg-gray-800/30 border-gray-700/50">
            <CardContent className="p-6 text-center">
              <div className="w-12 h-12 bg-purple-500/20 rounded-xl flex items-center justify-center mx-auto mb-4">
                <i className="fas fa-rocket text-purple-400 text-xl"></i>
              </div>
              <p className="text-2xl font-bold text-purple-400">47</p>
              <p className="text-sm text-gray-400">Projects Launched</p>
            </CardContent>
          </Card>
          
          <Card className="bg-gray-800/30 border-gray-700/50">
            <CardContent className="p-6 text-center">
              <div className="w-12 h-12 bg-green-500/20 rounded-xl flex items-center justify-center mx-auto mb-4">
                <i className="fas fa-star text-green-400 text-xl"></i>
              </div>
              <p className="text-2xl font-bold text-green-400">4.8</p>
              <p className="text-sm text-gray-400">Avg Rating</p>
            </CardContent>
          </Card>
          
          <Card className="bg-gray-800/30 border-gray-700/50">
            <CardContent className="p-6 text-center">
              <div className="w-12 h-12 bg-amber-500/20 rounded-xl flex items-center justify-center mx-auto mb-4">
                <i className="fas fa-clock text-amber-400 text-xl"></i>
              </div>
              <p className="text-2xl font-bold text-amber-400">2.3h</p>
              <p className="text-sm text-gray-400">Avg Setup Time</p>
            </CardContent>
          </Card>
        </div>

        {/* Quick Actions */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <Button className="h-16 bg-cyan-500/20 hover:bg-cyan-500/30 border border-cyan-500/30 text-cyan-400">
            <div className="text-center">
              <i className="fas fa-plus mb-2 block text-xl"></i>
              <span>Create Template</span>
            </div>
          </Button>
          
          <Button className="h-16 bg-purple-500/20 hover:bg-purple-500/30 border border-purple-500/30 text-purple-400">
            <div className="text-center">
              <i className="fas fa-download mb-2 block text-xl"></i>
              <span>Import Template</span>
            </div>
          </Button>
          
          <Button className="h-16 bg-amber-500/20 hover:bg-amber-500/30 border border-amber-500/30 text-amber-400">
            <div className="text-center">
              <i className="fas fa-share mb-2 block text-xl"></i>
              <span>Share Template</span>
            </div>
          </Button>
          
          <Button className="h-16 bg-green-500/20 hover:bg-green-500/30 border border-green-500/30 text-green-400">
            <div className="text-center">
              <i className="fas fa-history mb-2 block text-xl"></i>
              <span>Recent Projects</span>
            </div>
          </Button>
        </div>

        {/* Template Gallery */}
        <Card className="bg-gray-800/30 border-gray-700/50">
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle className="text-white">Template Gallery</CardTitle>
              <div className="flex gap-2">
                <Button size="sm" variant="outline" className="text-gray-400 border-gray-600">
                  <i className="fas fa-filter mr-2"></i>
                  Filter
                </Button>
                <Button size="sm" variant="outline" className="text-gray-400 border-gray-600">
                  <i className="fas fa-sort mr-2"></i>
                  Sort
                </Button>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {projectTemplates.map((template) => (
                <GradientCard key={template.id} variant={template.variant}>
                  <GradientCardContent>
                    <GradientCardHeader>
                      <GradientCardIcon variant={template.variant}>
                        <i className={`${template.icon} text-white text-lg`}></i>
                      </GradientCardIcon>
                      <div className="flex-1">
                        <div className="flex items-center justify-between mb-1">
                          <h4 className="font-semibold text-white">{template.name}</h4>
                          <Badge className={getComplexityColor(template.complexity)}>
                            {template.complexity}
                          </Badge>
                        </div>
                        <p className="text-sm text-gray-400">{template.description}</p>
                      </div>
                    </GradientCardHeader>
                    
                    <div className="space-y-4">
                      <div className="grid grid-cols-2 gap-4 text-sm">
                        <div>
                          <span className="text-gray-400">Category:</span>
                          <p className="text-white font-medium">{template.category}</p>
                        </div>
                        <div>
                          <span className="text-gray-400">Est. Time:</span>
                          <p className="text-white font-medium">{template.estimatedTime}</p>
                        </div>
                      </div>
                      
                      <div>
                        <p className="text-sm text-gray-400 mb-2">Technologies:</p>
                        <div className="flex flex-wrap gap-1">
                          {template.technologies.map((tech, index) => (
                            <span 
                              key={index}
                              className="px-2 py-1 bg-gray-700/50 text-gray-300 rounded text-xs"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>
                      </div>
                      
                      <div>
                        <p className="text-sm text-gray-400 mb-2">AI Agents ({template.agents.length}):</p>
                        <div className="space-y-1">
                          {template.agents.slice(0, 2).map((agent, index) => (
                            <div key={index} className="flex items-center gap-2 text-xs">
                              <div className="w-2 h-2 bg-cyan-400 rounded-full"></div>
                              <span className="text-gray-300">{agent.name}</span>
                              <span className="text-gray-500">({agent.type})</span>
                            </div>
                          ))}
                          {template.agents.length > 2 && (
                            <p className="text-xs text-gray-500">+{template.agents.length - 2} more agents</p>
                          )}
                        </div>
                      </div>
                      
                      <div>
                        <p className="text-sm text-gray-400 mb-2">Key Features:</p>
                        <div className="grid grid-cols-1 gap-1">
                          {template.features.slice(0, 3).map((feature, index) => (
                            <div key={index} className="flex items-center gap-2 text-xs">
                              <i className="fas fa-check text-green-400"></i>
                              <span className="text-gray-300">{feature}</span>
                            </div>
                          ))}
                          {template.features.length > 3 && (
                            <p className="text-xs text-gray-500 ml-4">+{template.features.length - 3} more features</p>
                          )}
                        </div>
                      </div>
                    </div>
                    
                    <div className="flex gap-2 mt-6">
                      <Button className="flex-1 bg-gray-800 hover:bg-gray-700 text-white group-hover:bg-cyan-500 group-hover:text-black transition-colors">
                        <i className="fas fa-rocket mr-2"></i>
                        Launch Project
                      </Button>
                      <Button className="bg-gray-800 hover:bg-gray-700 text-white">
                        <i className="fas fa-eye"></i>
                      </Button>
                      <Button className="bg-gray-800 hover:bg-gray-700 text-white">
                        <i className="fas fa-heart"></i>
                      </Button>
                    </div>
                  </GradientCardContent>
                </GradientCard>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Template Builder */}
        <Card className="bg-gray-800/30 border-gray-700/50">
          <CardHeader>
            <CardTitle className="text-white">Custom Template Builder</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-center py-12">
              <div className="w-16 h-16 bg-gradient-to-r from-cyan-500 to-purple-500 rounded-full flex items-center justify-center mx-auto mb-4">
                <i className="fas fa-magic text-white text-2xl"></i>
              </div>
              <h3 className="text-xl font-semibold text-white mb-2">Create Your Own Template</h3>
              <p className="text-gray-400 mb-6">Design custom project templates with your preferred tech stack and agent configuration</p>
              <Button className="bg-gradient-to-r from-cyan-500 to-purple-500 hover:from-cyan-600 hover:to-purple-600 text-white">
                <i className="fas fa-plus mr-2"></i>
                Start Building Template
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
