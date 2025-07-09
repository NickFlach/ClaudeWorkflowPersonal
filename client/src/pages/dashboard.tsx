import { Header } from "@/components/layout/header";
import { SystemStatus } from "@/components/dashboard/system-status";
import { SwarmVisualization } from "@/components/dashboard/swarm-visualization";
import { ProjectTemplates } from "@/components/dashboard/project-templates";
import { CollaborationPanel } from "@/components/dashboard/collaboration-panel";
import { AnalyticsPanel } from "@/components/dashboard/analytics-panel";
import { CommandTerminal } from "@/components/dashboard/command-terminal";

export default function Dashboard() {
  const handleNewProject = () => {
    // TODO: Implement new project creation
    console.log("Creating new project...");
  };

  return (
    <div className="space-y-8">
      <Header 
        title="AI Orchestration Dashboard"
        description="Monitor and manage your AI swarm coordination"
        onNewProject={handleNewProject}
      />
      
      <div className="p-8 space-y-8">
        <SystemStatus />
        <SwarmVisualization />
        <ProjectTemplates />
        
        <section className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <CollaborationPanel />
          <AnalyticsPanel />
        </section>
        
        <CommandTerminal />
      </div>
    </div>
  );
}
