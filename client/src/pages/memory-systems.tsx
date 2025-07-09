import { Header } from "@/components/layout/header";
import { useQuery } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function MemorySystems() {
  const { data: memories } = useQuery({
    queryKey: ["/api/memories"],
  });

  const { data: memoryStats } = useQuery({
    queryKey: ["/api/memories/stats"],
  });

  const stats = memoryStats || {
    totalMemories: 1247,
    namespaces: 8,
    memoryUsage: 2.3,
    efficiency: 97.2
  };

  const namespaces = [
    { name: "default", count: 423, type: "General", color: "gray" },
    { name: "sparc", count: 189, type: "Methodology", color: "cyan" },
    { name: "project-context", count: 156, type: "Projects", color: "purple" },
    { name: "neural-patterns", count: 134, type: "Learning", color: "amber" },
    { name: "agent-knowledge", count: 98, type: "Agent Data", color: "green" },
    { name: "user-preferences", count: 67, type: "Settings", color: "blue" },
    { name: "workflow-history", count: 89, type: "History", color: "pink" },
    { name: "optimization", count: 91, type: "Performance", color: "orange" }
  ];

  return (
    <div className="space-y-8">
      <Header 
        title="Memory Systems"
        description="Manage distributed memory and cross-session persistence"
      />
      
      <div className="p-8 space-y-6">
        {/* Memory Overview */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <Card className="bg-gray-800/30 border-gray-700/50">
            <CardContent className="p-6 text-center">
              <div className="w-12 h-12 bg-cyan-500/20 rounded-xl flex items-center justify-center mx-auto mb-4">
                <i className="fas fa-database text-cyan-400 text-xl"></i>
              </div>
              <p className="text-2xl font-bold text-cyan-400">{stats.totalMemories}</p>
              <p className="text-sm text-gray-400">Total Memories</p>
            </CardContent>
          </Card>
          
          <Card className="bg-gray-800/30 border-gray-700/50">
            <CardContent className="p-6 text-center">
              <div className="w-12 h-12 bg-purple-500/20 rounded-xl flex items-center justify-center mx-auto mb-4">
                <i className="fas fa-layer-group text-purple-400 text-xl"></i>
              </div>
              <p className="text-2xl font-bold text-purple-400">{stats.namespaces}</p>
              <p className="text-sm text-gray-400">Namespaces</p>
            </CardContent>
          </Card>
          
          <Card className="bg-gray-800/30 border-gray-700/50">
            <CardContent className="p-6 text-center">
              <div className="w-12 h-12 bg-amber-500/20 rounded-xl flex items-center justify-center mx-auto mb-4">
                <i className="fas fa-memory text-amber-400 text-xl"></i>
              </div>
              <p className="text-2xl font-bold text-amber-400">{stats.memoryUsage}GB</p>
              <p className="text-sm text-gray-400">Usage</p>
            </CardContent>
          </Card>
          
          <Card className="bg-gray-800/30 border-gray-700/50">
            <CardContent className="p-6 text-center">
              <div className="w-12 h-12 bg-green-500/20 rounded-xl flex items-center justify-center mx-auto mb-4">
                <i className="fas fa-tachometer-alt text-green-400 text-xl"></i>
              </div>
              <p className="text-2xl font-bold text-green-400">{stats.efficiency}%</p>
              <p className="text-sm text-gray-400">Efficiency</p>
            </CardContent>
          </Card>
        </div>

        {/* Memory Operations */}
        <Card className="bg-gray-800/30 border-gray-700/50">
          <CardHeader>
            <CardTitle className="text-white">Memory Operations</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <Button className="h-16 bg-cyan-500/20 hover:bg-cyan-500/30 border border-cyan-500/30 text-cyan-400">
                <div className="text-center">
                  <i className="fas fa-plus mb-2 block text-xl"></i>
                  <span>Store Memory</span>
                </div>
              </Button>
              
              <Button className="h-16 bg-purple-500/20 hover:bg-purple-500/30 border border-purple-500/30 text-purple-400">
                <div className="text-center">
                  <i className="fas fa-search mb-2 block text-xl"></i>
                  <span>Query Memory</span>
                </div>
              </Button>
              
              <Button className="h-16 bg-amber-500/20 hover:bg-amber-500/30 border border-amber-500/30 text-amber-400">
                <div className="text-center">
                  <i className="fas fa-download mb-2 block text-xl"></i>
                  <span>Export</span>
                </div>
              </Button>
              
              <Button className="h-16 bg-green-500/20 hover:bg-green-500/30 border border-green-500/30 text-green-400">
                <div className="text-center">
                  <i className="fas fa-upload mb-2 block text-xl"></i>
                  <span>Import</span>
                </div>
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Namespace Management */}
        <Card className="bg-gray-800/30 border-gray-700/50">
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle className="text-white">Memory Namespaces</CardTitle>
              <Button className="bg-cyan-500 hover:bg-cyan-600 text-white">
                <i className="fas fa-plus mr-2"></i>
                Create Namespace
              </Button>
            </div>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              {namespaces.map((namespace) => (
                <div 
                  key={namespace.name}
                  className="bg-gray-900/30 rounded-lg p-4 border border-gray-700/50 hover:border-gray-600/50 transition-colors"
                >
                  <div className="flex items-center justify-between mb-3">
                    <div className={`w-8 h-8 rounded-lg bg-${namespace.color}-500/20 flex items-center justify-center`}>
                      <i className={`fas fa-folder text-${namespace.color}-400`}></i>
                    </div>
                    <span className={`px-2 py-1 bg-${namespace.color}-500/20 text-${namespace.color}-400 rounded-full text-xs`}>
                      {namespace.type}
                    </span>
                  </div>
                  
                  <h4 className="font-medium text-white mb-1">{namespace.name}</h4>
                  <p className="text-2xl font-bold text-gray-300 mb-1">{namespace.count}</p>
                  <p className="text-xs text-gray-400">memories stored</p>
                  
                  <div className="flex gap-2 mt-3">
                    <Button size="sm" className="flex-1 bg-gray-800 hover:bg-gray-700 text-white text-xs">
                      <i className="fas fa-eye mr-1"></i>
                      View
                    </Button>
                    <Button size="sm" className="flex-1 bg-gray-800 hover:bg-gray-700 text-white text-xs">
                      <i className="fas fa-edit mr-1"></i>
                      Edit
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Recent Memory Activity */}
        <Card className="bg-gray-800/30 border-gray-700/50">
          <CardHeader>
            <CardTitle className="text-white">Recent Activity</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {[
                { action: "Stored", key: "project-requirements", namespace: "project-context", time: "2 minutes ago", icon: "fas fa-plus", color: "green" },
                { action: "Queried", key: "authentication-patterns", namespace: "sparc", time: "5 minutes ago", icon: "fas fa-search", color: "blue" },
                { action: "Updated", key: "neural-model-v3", namespace: "neural-patterns", time: "12 minutes ago", icon: "fas fa-edit", color: "amber" },
                { action: "Exported", key: "backup-data", namespace: "default", time: "1 hour ago", icon: "fas fa-download", color: "purple" },
                { action: "Imported", key: "workflow-templates", namespace: "workflow-history", time: "3 hours ago", icon: "fas fa-upload", color: "cyan" }
              ].map((activity, index) => (
                <div key={index} className="flex items-center gap-4 p-3 bg-gray-900/30 rounded-lg">
                  <div className={`w-8 h-8 rounded-lg bg-${activity.color}-500/20 flex items-center justify-center`}>
                    <i className={`${activity.icon} text-${activity.color}-400 text-sm`}></i>
                  </div>
                  <div className="flex-1">
                    <p className="text-sm text-white">
                      <span className={`text-${activity.color}-400`}>{activity.action}</span> {activity.key}
                    </p>
                    <p className="text-xs text-gray-400">
                      in namespace: <span className="text-gray-300">{activity.namespace}</span>
                    </p>
                  </div>
                  <span className="text-xs text-gray-500">{activity.time}</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
