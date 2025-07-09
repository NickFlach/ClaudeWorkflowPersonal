import { Header } from "@/components/layout/header";
import { useQuery } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { GradientCard, GradientCardContent } from "@/components/ui/gradient-card";

export default function Workflows() {
  const { data: workflows } = useQuery({
    queryKey: ["/api/workflows"],
  });

  const workflowTemplates = [
    {
      id: 1,
      name: "CI/CD Pipeline",
      description: "Automated testing, building, and deployment",
      steps: ["Test", "Build", "Security Scan", "Deploy"],
      complexity: "Medium",
      estimatedTime: "15-30 min",
      icon: "fas fa-rocket",
      color: "cyan"
    },
    {
      id: 2,
      name: "Code Review Process",
      description: "Automated code analysis and review coordination",
      steps: ["Analysis", "Agent Review", "Human Review", "Merge"],
      complexity: "Low",
      estimatedTime: "5-10 min",
      icon: "fas fa-code-branch",
      color: "purple"
    },
    {
      id: 3,
      name: "ML Model Training",
      description: "End-to-end machine learning pipeline",
      steps: ["Data Prep", "Training", "Validation", "Deployment"],
      complexity: "High",
      estimatedTime: "2-6 hours",
      icon: "fas fa-brain",
      color: "amber"
    },
    {
      id: 4,
      name: "Security Audit",
      description: "Comprehensive security analysis and reporting",
      steps: ["Scan", "Analyze", "Report", "Remediate"],
      complexity: "Medium",
      estimatedTime: "30-60 min",
      icon: "fas fa-shield-alt",
      color: "green"
    }
  ];

  const activeWorkflows = [
    {
      id: 1,
      name: "Frontend Deployment",
      template: "CI/CD Pipeline",
      status: "running",
      progress: 75,
      currentStep: "Deploy",
      startedAt: "10 minutes ago",
      estimatedCompletion: "5 minutes"
    },
    {
      id: 2,
      name: "API Security Scan",
      template: "Security Audit",
      status: "running",
      progress: 45,
      currentStep: "Analyze",
      startedAt: "25 minutes ago",
      estimatedCompletion: "15 minutes"
    },
    {
      id: 3,
      name: "User Model Training",
      template: "ML Model Training",
      status: "completed",
      progress: 100,
      currentStep: "Deployment",
      startedAt: "3 hours ago",
      estimatedCompletion: "Completed"
    }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case "running": return "bg-blue-500/20 text-blue-400";
      case "completed": return "bg-green-500/20 text-green-400";
      case "failed": return "bg-red-500/20 text-red-400";
      case "pending": return "bg-yellow-500/20 text-yellow-400";
      default: return "bg-gray-500/20 text-gray-400";
    }
  };

  const getComplexityColor = (complexity: string) => {
    switch (complexity) {
      case "Low": return "text-green-400";
      case "Medium": return "text-yellow-400";
      case "High": return "text-red-400";
      default: return "text-gray-400";
    }
  };

  return (
    <div className="space-y-8">
      <Header 
        title="Workflow Automation"
        description="Manage and orchestrate AI-powered development workflows"
      />
      
      <div className="p-8 space-y-6">
        {/* Workflow Overview */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <Card className="bg-gray-800/30 border-gray-700/50">
            <CardContent className="p-6 text-center">
              <div className="w-12 h-12 bg-cyan-500/20 rounded-xl flex items-center justify-center mx-auto mb-4">
                <i className="fas fa-play text-cyan-400 text-xl"></i>
              </div>
              <p className="text-2xl font-bold text-cyan-400">8</p>
              <p className="text-sm text-gray-400">Active Workflows</p>
            </CardContent>
          </Card>
          
          <Card className="bg-gray-800/30 border-gray-700/50">
            <CardContent className="p-6 text-center">
              <div className="w-12 h-12 bg-green-500/20 rounded-xl flex items-center justify-center mx-auto mb-4">
                <i className="fas fa-check-circle text-green-400 text-xl"></i>
              </div>
              <p className="text-2xl font-bold text-green-400">156</p>
              <p className="text-sm text-gray-400">Completed Today</p>
            </CardContent>
          </Card>
          
          <Card className="bg-gray-800/30 border-gray-700/50">
            <CardContent className="p-6 text-center">
              <div className="w-12 h-12 bg-purple-500/20 rounded-xl flex items-center justify-center mx-auto mb-4">
                <i className="fas fa-clock text-purple-400 text-xl"></i>
              </div>
              <p className="text-2xl font-bold text-purple-400">12.3</p>
              <p className="text-sm text-gray-400">Avg Time (min)</p>
            </CardContent>
          </Card>
          
          <Card className="bg-gray-800/30 border-gray-700/50">
            <CardContent className="p-6 text-center">
              <div className="w-12 h-12 bg-amber-500/20 rounded-xl flex items-center justify-center mx-auto mb-4">
                <i className="fas fa-percentage text-amber-400 text-xl"></i>
              </div>
              <p className="text-2xl font-bold text-amber-400">97.8%</p>
              <p className="text-sm text-gray-400">Success Rate</p>
            </CardContent>
          </Card>
        </div>

        {/* Active Workflows */}
        <Card className="bg-gray-800/30 border-gray-700/50">
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle className="text-white">Active Workflows</CardTitle>
              <Button className="bg-cyan-500 hover:bg-cyan-600 text-white">
                <i className="fas fa-plus mr-2"></i>
                Start Workflow
              </Button>
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {activeWorkflows.map((workflow) => (
                <div 
                  key={workflow.id}
                  className="bg-gray-900/30 rounded-lg p-4 border border-gray-700/50"
                >
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-lg bg-blue-500/20 flex items-center justify-center">
                        <i className="fas fa-cogs text-blue-400"></i>
                      </div>
                      <div>
                        <h4 className="font-semibold text-white">{workflow.name}</h4>
                        <p className="text-sm text-gray-400">Template: {workflow.template}</p>
                      </div>
                    </div>
                    <Badge className={getStatusColor(workflow.status)}>
                      {workflow.status}
                    </Badge>
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-3">
                    <div>
                      <p className="text-xs text-gray-400">Current Step</p>
                      <p className="text-sm text-white">{workflow.currentStep}</p>
                    </div>
                    <div>
                      <p className="text-xs text-gray-400">Started</p>
                      <p className="text-sm text-white">{workflow.startedAt}</p>
                    </div>
                    <div>
                      <p className="text-xs text-gray-400">ETA</p>
                      <p className="text-sm text-white">{workflow.estimatedCompletion}</p>
                    </div>
                    <div>
                      <p className="text-xs text-gray-400">Progress</p>
                      <p className="text-sm text-white">{workflow.progress}%</p>
                    </div>
                  </div>
                  
                  <div className="w-full bg-gray-700 rounded-full h-2">
                    <div 
                      className="bg-blue-400 h-2 rounded-full transition-all duration-300"
                      style={{ width: `${workflow.progress}%` }}
                    ></div>
                  </div>
                  
                  <div className="flex gap-2 mt-3">
                    <Button size="sm" className="bg-gray-800 hover:bg-gray-700 text-white">
                      <i className="fas fa-eye mr-1"></i>
                      View Details
                    </Button>
                    <Button size="sm" className="bg-gray-800 hover:bg-gray-700 text-white">
                      <i className="fas fa-pause mr-1"></i>
                      Pause
                    </Button>
                    <Button size="sm" className="bg-red-600 hover:bg-red-700 text-white">
                      <i className="fas fa-stop mr-1"></i>
                      Stop
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Workflow Templates */}
        <Card className="bg-gray-800/30 border-gray-700/50">
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle className="text-white">Workflow Templates</CardTitle>
              <Button className="bg-purple-500 hover:bg-purple-600 text-white">
                <i className="fas fa-plus mr-2"></i>
                Create Template
              </Button>
            </div>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {workflowTemplates.map((template) => (
                <GradientCard key={template.id} variant={template.color as any}>
                  <GradientCardContent>
                    <div className="flex items-center gap-3 mb-4">
                      <div className={`w-12 h-12 rounded-xl bg-${template.color}-500/20 flex items-center justify-center`}>
                        <i className={`${template.icon} text-${template.color}-400 text-lg`}></i>
                      </div>
                      <div>
                        <h4 className="font-semibold text-white">{template.name}</h4>
                        <p className="text-sm text-gray-400">{template.description}</p>
                      </div>
                    </div>
                    
                    <div className="space-y-3 mb-4">
                      <div className="flex justify-between text-sm">
                        <span className="text-gray-400">Complexity:</span>
                        <span className={getComplexityColor(template.complexity)}>
                          {template.complexity}
                        </span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-gray-400">Est. Time:</span>
                        <span className="text-white">{template.estimatedTime}</span>
                      </div>
                      <div>
                        <p className="text-xs text-gray-400 mb-2">Steps:</p>
                        <div className="flex flex-wrap gap-1">
                          {template.steps.map((step, index) => (
                            <span 
                              key={index}
                              className="px-2 py-1 bg-gray-700/50 text-gray-300 rounded text-xs"
                            >
                              {step}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                    
                    <Button className="w-full bg-gray-800 hover:bg-gray-700 text-white group-hover:bg-cyan-500 group-hover:text-black transition-colors">
                      <i className="fas fa-play mr-2"></i>
                      Start Workflow
                    </Button>
                  </GradientCardContent>
                </GradientCard>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Workflow Builder */}
        <Card className="bg-gray-800/30 border-gray-700/50">
          <CardHeader>
            <CardTitle className="text-white">Workflow Builder</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-center py-12">
              <div className="w-16 h-16 bg-gradient-to-r from-cyan-500 to-purple-500 rounded-full flex items-center justify-center mx-auto mb-4">
                <i className="fas fa-plus text-white text-2xl"></i>
              </div>
              <h3 className="text-xl font-semibold text-white mb-2">Create Custom Workflow</h3>
              <p className="text-gray-400 mb-6">Design your own automated workflow with drag-and-drop components</p>
              <Button className="bg-gradient-to-r from-cyan-500 to-purple-500 hover:from-cyan-600 hover:to-purple-600 text-white">
                <i className="fas fa-magic mr-2"></i>
                Launch Workflow Builder
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
