import { Header } from "@/components/layout/header";
import { useAgents, useCreateAgent } from "@/hooks/use-agents";
import { Button } from "@/components/ui/button";
import { GradientCard, GradientCardContent } from "@/components/ui/gradient-card";
import { Badge } from "@/components/ui/badge";

export default function Agents() {
  const { data: agents, isLoading } = useAgents();
  const createAgent = useCreateAgent();

  const agentTypeColors = {
    coordinator: "amber",
    coder: "cyan",
    researcher: "purple",
    tester: "green",
    analyst: "blue",
    security: "red",
    devops: "orange"
  };

  const agentTypeIcons = {
    coordinator: "fas fa-crown",
    coder: "fas fa-code",
    researcher: "fas fa-search",
    tester: "fas fa-vial",
    analyst: "fas fa-chart-line",
    security: "fas fa-shield-alt",
    devops: "fas fa-server"
  };

  const handleCreateAgent = () => {
    // TODO: Open agent creation modal/form
    console.log("Creating new agent...");
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-cyan-400"></div>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <Header 
        title="AI Agents"
        description="Manage your specialized AI agent workforce"
        onNewProject={handleCreateAgent}
      />
      
      <div className="p-8 space-y-6">
        {/* Agent Overview */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <div className="bg-gray-800/30 backdrop-blur-sm rounded-xl p-6 border border-gray-700/50 text-center">
            <div className="w-12 h-12 bg-cyan-500/20 rounded-xl flex items-center justify-center mx-auto mb-4">
              <i className="fas fa-robot text-cyan-400 text-xl"></i>
            </div>
            <p className="text-2xl font-bold text-cyan-400">{agents?.length || 0}</p>
            <p className="text-sm text-gray-400">Total Agents</p>
          </div>
          
          <div className="bg-gray-800/30 backdrop-blur-sm rounded-xl p-6 border border-gray-700/50 text-center">
            <div className="w-12 h-12 bg-green-500/20 rounded-xl flex items-center justify-center mx-auto mb-4">
              <i className="fas fa-play text-green-400 text-xl"></i>
            </div>
            <p className="text-2xl font-bold text-green-400">
              {agents?.filter(a => a.status === 'active' || a.status === 'busy').length || 0}
            </p>
            <p className="text-sm text-gray-400">Active Agents</p>
          </div>
          
          <div className="bg-gray-800/30 backdrop-blur-sm rounded-xl p-6 border border-gray-700/50 text-center">
            <div className="w-12 h-12 bg-amber-500/20 rounded-xl flex items-center justify-center mx-auto mb-4">
              <i className="fas fa-tasks text-amber-400 text-xl"></i>
            </div>
            <p className="text-2xl font-bold text-amber-400">24</p>
            <p className="text-sm text-gray-400">Tasks Running</p>
          </div>
          
          <div className="bg-gray-800/30 backdrop-blur-sm rounded-xl p-6 border border-gray-700/50 text-center">
            <div className="w-12 h-12 bg-purple-500/20 rounded-xl flex items-center justify-center mx-auto mb-4">
              <i className="fas fa-chart-bar text-purple-400 text-xl"></i>
            </div>
            <p className="text-2xl font-bold text-purple-400">94.2%</p>
            <p className="text-sm text-gray-400">Efficiency</p>
          </div>
        </div>

        {/* Agent List */}
        <div>
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-xl font-semibold text-white">Agent Fleet</h3>
            <Button 
              onClick={handleCreateAgent}
              className="bg-cyan-500 hover:bg-cyan-600 text-white"
            >
              <i className="fas fa-plus mr-2"></i>
              Create Agent
            </Button>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {agents?.map((agent) => (
              <GradientCard key={agent.id} variant={agentTypeColors[agent.type as keyof typeof agentTypeColors] as any}>
                <GradientCardContent>
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-3">
                      <div className={`w-10 h-10 rounded-lg bg-${agentTypeColors[agent.type as keyof typeof agentTypeColors]}-500/20 flex items-center justify-center`}>
                        <i className={`${agentTypeIcons[agent.type as keyof typeof agentTypeIcons]} text-${agentTypeColors[agent.type as keyof typeof agentTypeColors]}-400`}></i>
                      </div>
                      <div>
                        <h4 className="font-semibold text-white">{agent.name}</h4>
                        <p className="text-sm text-gray-400 capitalize">{agent.type}</p>
                      </div>
                    </div>
                    <Badge 
                      variant={agent.status === 'active' || agent.status === 'busy' ? 'default' : 'secondary'}
                      className={`
                        ${agent.status === 'active' ? 'bg-green-500/20 text-green-400' : ''}
                        ${agent.status === 'busy' ? 'bg-amber-500/20 text-amber-400' : ''}
                        ${agent.status === 'idle' ? 'bg-gray-500/20 text-gray-400' : ''}
                        ${agent.status === 'error' ? 'bg-red-500/20 text-red-400' : ''}
                      `}
                    >
                      {agent.status}
                    </Badge>
                  </div>
                  
                  <div className="space-y-2 mb-4">
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-400">Memory:</span>
                      <span className="text-white">{agent.resources.memory}MB</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-400">Compute:</span>
                      <span className="text-white capitalize">{agent.resources.compute}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-400">Capabilities:</span>
                      <span className="text-white">{agent.capabilities.length}</span>
                    </div>
                  </div>
                  
                  <div className="flex flex-wrap gap-1 mb-4">
                    {agent.capabilities.slice(0, 3).map((capability, index) => (
                      <span 
                        key={index}
                        className="px-2 py-1 bg-gray-700/50 text-gray-300 rounded text-xs"
                      >
                        {capability}
                      </span>
                    ))}
                    {agent.capabilities.length > 3 && (
                      <span className="px-2 py-1 bg-gray-700/50 text-gray-300 rounded text-xs">
                        +{agent.capabilities.length - 3}
                      </span>
                    )}
                  </div>
                  
                  <div className="flex gap-2">
                    <Button 
                      size="sm" 
                      className="flex-1 bg-gray-800 hover:bg-gray-700 text-white"
                    >
                      <i className="fas fa-eye mr-1"></i>
                      Monitor
                    </Button>
                    <Button 
                      size="sm" 
                      className="flex-1 bg-gray-800 hover:bg-gray-700 text-white"
                    >
                      <i className="fas fa-cog mr-1"></i>
                      Configure
                    </Button>
                  </div>
                </GradientCardContent>
              </GradientCard>
            ))}
            
            {/* Create New Agent Card */}
            <GradientCard variant="default">
              <GradientCardContent className="border-2 border-dashed border-gray-600 bg-gray-800/50">
                <div className="text-center py-8">
                  <i className="fas fa-plus text-4xl text-gray-500 mb-4"></i>
                  <h4 className="font-semibold text-gray-400 mb-2">Create New Agent</h4>
                  <p className="text-sm text-gray-500 mb-4">Deploy a specialized AI agent</p>
                  <Button 
                    onClick={handleCreateAgent}
                    className="bg-cyan-500 hover:bg-cyan-600 text-white"
                  >
                    <i className="fas fa-robot mr-2"></i>
                    Create Agent
                  </Button>
                </div>
              </GradientCardContent>
            </GradientCard>
          </div>
        </div>
      </div>
    </div>
  );
}
