import { GradientCard, GradientCardContent, GradientCardHeader, GradientCardIcon } from "@/components/ui/gradient-card";
import { Button } from "@/components/ui/button";

export function ProjectTemplates() {
  const templates = [
    {
      id: 1,
      name: "Full-Stack Web App",
      description: "React + Node.js + DB",
      fullDescription: "Complete web application with frontend, backend, and database setup",
      icon: "fas fa-globe",
      variant: "cyan" as const,
      agents: [
        { name: "Frontend Agent", color: "blue" },
        { name: "Backend Agent", color: "green" },
        { name: "DB Agent", color: "purple" }
      ]
    },
    {
      id: 2,
      name: "Microservices API",
      description: "Scalable service architecture",
      fullDescription: "Distributed microservices with API gateway and service mesh",
      icon: "fas fa-microchip",
      variant: "default" as const,
      agents: [
        { name: "API Agent", color: "green" },
        { name: "Gateway Agent", color: "blue" },
        { name: "DevOps Agent", color: "orange" }
      ]
    },
    {
      id: 3,
      name: "AI/ML Pipeline",
      description: "Machine learning workflow",
      fullDescription: "End-to-end ML pipeline with data processing and model deployment",
      icon: "fas fa-brain",
      variant: "purple" as const,
      agents: [
        { name: "ML Agent", color: "purple" },
        { name: "Data Agent", color: "cyan" },
        { name: "Deploy Agent", color: "pink" }
      ]
    }
  ];

  const handleLaunchTemplate = (template: typeof templates[0]) => {
    // TODO: Implement template launch functionality
    console.log("Launching template:", template.name);
  };

  return (
    <section className="bg-gray-800/30 backdrop-blur-sm rounded-xl p-6 border border-gray-700/50">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-xl font-semibold text-white">Quick Start Templates</h3>
          <p className="text-gray-400">Launch new projects with pre-configured agent teams</p>
        </div>
        <Button className="bg-amber-500 hover:bg-amber-600 text-black font-medium">
          <i className="fas fa-plus mr-2"></i>
          Create Custom
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {templates.map((template) => (
          <GradientCard key={template.id} variant={template.variant}>
            <GradientCardContent>
              <GradientCardHeader>
                <GradientCardIcon variant={template.variant}>
                  <i className={`${template.icon} text-white text-lg`}></i>
                </GradientCardIcon>
                <div>
                  <h4 className="font-semibold text-white">{template.name}</h4>
                  <p className="text-sm text-gray-400">{template.description}</p>
                </div>
              </GradientCardHeader>
              
              <p className="text-sm text-gray-300 mb-4">{template.fullDescription}</p>
              
              <div className="flex flex-wrap gap-2 mb-4">
                {template.agents.map((agent, index) => (
                  <span 
                    key={index}
                    className={`px-2 py-1 bg-${agent.color}-500/20 text-${agent.color}-400 rounded text-xs`}
                  >
                    {agent.name}
                  </span>
                ))}
              </div>
              
              <Button 
                onClick={() => handleLaunchTemplate(template)}
                className="w-full bg-gray-800 hover:bg-gray-700 text-white group-hover:bg-cyan-500 group-hover:text-black transition-colors"
              >
                <i className="fas fa-rocket mr-2"></i>
                Launch Template
              </Button>
            </GradientCardContent>
          </GradientCard>
        ))}
      </div>
    </section>
  );
}
