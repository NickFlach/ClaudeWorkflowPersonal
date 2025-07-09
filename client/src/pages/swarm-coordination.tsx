import { Header } from "@/components/layout/header";
import { useQuery } from "@tanstack/react-query";
import { GradientCard, GradientCardContent } from "@/components/ui/gradient-card";
import { Button } from "@/components/ui/button";

export default function SwarmCoordination() {
  const { data: swarms } = useQuery({
    queryKey: ["/api/swarms"],
  });

  return (
    <div className="space-y-8">
      <Header 
        title="Swarm Coordination"
        description="Manage AI swarm topologies and agent coordination"
      />
      
      <div className="p-8 space-y-6">
        {/* Quick Actions */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <Button className="h-20 bg-cyan-500/20 hover:bg-cyan-500/30 border border-cyan-500/30 text-cyan-400">
            <div className="text-center">
              <i className="fas fa-plus mb-2 block text-xl"></i>
              <span>Create Swarm</span>
            </div>
          </Button>
          
          <Button className="h-20 bg-purple-500/20 hover:bg-purple-500/30 border border-purple-500/30 text-purple-400">
            <div className="text-center">
              <i className="fas fa-eye mb-2 block text-xl"></i>
              <span>Monitor All</span>
            </div>
          </Button>
          
          <Button className="h-20 bg-amber-500/20 hover:bg-amber-500/30 border border-amber-500/30 text-amber-400">
            <div className="text-center">
              <i className="fas fa-cog mb-2 block text-xl"></i>
              <span>Optimize</span>
            </div>
          </Button>
          
          <Button className="h-20 bg-green-500/20 hover:bg-green-500/30 border border-green-500/30 text-green-400">
            <div className="text-center">
              <i className="fas fa-chart-line mb-2 block text-xl"></i>
              <span>Analytics</span>
            </div>
          </Button>
        </div>

        {/* Active Swarms */}
        <div>
          <h3 className="text-xl font-semibold text-white mb-4">Active Swarms</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <GradientCard variant="cyan">
              <GradientCardContent>
                <div className="flex items-center justify-between mb-4">
                  <h4 className="font-semibold text-white">Development Swarm</h4>
                  <span className="px-2 py-1 bg-green-500/20 text-green-400 rounded-full text-xs">Active</span>
                </div>
                <div className="space-y-2 mb-4">
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-400">Topology:</span>
                    <span className="text-white">Hierarchical</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-400">Agents:</span>
                    <span className="text-white">5 Active</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-400">Efficiency:</span>
                    <span className="text-green-400">94%</span>
                  </div>
                </div>
                <Button className="w-full bg-gray-800 hover:bg-gray-700 text-white">
                  <i className="fas fa-eye mr-2"></i>
                  Monitor
                </Button>
              </GradientCardContent>
            </GradientCard>

            <GradientCard variant="purple">
              <GradientCardContent>
                <div className="flex items-center justify-between mb-4">
                  <h4 className="font-semibold text-white">Testing Swarm</h4>
                  <span className="px-2 py-1 bg-green-500/20 text-green-400 rounded-full text-xs">Active</span>
                </div>
                <div className="space-y-2 mb-4">
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-400">Topology:</span>
                    <span className="text-white">Mesh</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-400">Agents:</span>
                    <span className="text-white">3 Active</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-400">Efficiency:</span>
                    <span className="text-green-400">87%</span>
                  </div>
                </div>
                <Button className="w-full bg-gray-800 hover:bg-gray-700 text-white">
                  <i className="fas fa-eye mr-2"></i>
                  Monitor
                </Button>
              </GradientCardContent>
            </GradientCard>

            <GradientCard variant="amber">
              <GradientCardContent className="border-2 border-dashed border-gray-600 bg-gray-800/50">
                <div className="text-center py-8">
                  <i className="fas fa-plus text-4xl text-gray-500 mb-4"></i>
                  <h4 className="font-semibold text-gray-400 mb-2">Create New Swarm</h4>
                  <p className="text-sm text-gray-500 mb-4">Deploy a new agent coordination system</p>
                  <Button className="bg-amber-500 hover:bg-amber-600 text-black">
                    <i className="fas fa-rocket mr-2"></i>
                    Create Swarm
                  </Button>
                </div>
              </GradientCardContent>
            </GradientCard>
          </div>
        </div>

        {/* Swarm Metrics */}
        <div className="bg-gray-800/30 backdrop-blur-sm rounded-xl p-6 border border-gray-700/50">
          <h3 className="text-xl font-semibold text-white mb-6">Coordination Metrics</h3>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <div className="text-center">
              <div className="w-16 h-16 bg-cyan-500/20 rounded-full flex items-center justify-center mx-auto mb-3">
                <i className="fas fa-network-wired text-cyan-400 text-xl"></i>
              </div>
              <p className="text-2xl font-bold text-cyan-400">8</p>
              <p className="text-sm text-gray-400">Active Swarms</p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-purple-500/20 rounded-full flex items-center justify-center mx-auto mb-3">
                <i className="fas fa-sync text-purple-400 text-xl"></i>
              </div>
              <p className="text-2xl font-bold text-purple-400">156</p>
              <p className="text-sm text-gray-400">Coordinations/min</p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-green-500/20 rounded-full flex items-center justify-center mx-auto mb-3">
                <i className="fas fa-check-circle text-green-400 text-xl"></i>
              </div>
              <p className="text-2xl font-bold text-green-400">92.3%</p>
              <p className="text-sm text-gray-400">Success Rate</p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-amber-500/20 rounded-full flex items-center justify-center mx-auto mb-3">
                <i className="fas fa-bolt text-amber-400 text-xl"></i>
              </div>
              <p className="text-2xl font-bold text-amber-400">2.1s</p>
              <p className="text-sm text-gray-400">Avg Response</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
