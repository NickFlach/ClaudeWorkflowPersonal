import { useQuery } from "@tanstack/react-query";
import { useEffect, useRef } from "react";

export function SwarmVisualization() {
  const svgRef = useRef<SVGSVGElement>(null);
  
  const { data: swarmData } = useQuery({
    queryKey: ["/api/swarms", "visualization"],
    refetchInterval: 3000,
  });

  const { data: activeTasks } = useQuery({
    queryKey: ["/api/tasks", "active"],
    refetchInterval: 2000,
  });

  const tasks = activeTasks || [
    {
      id: 1,
      name: "Build REST API",
      agent: "Claude-Coder-01",
      progress: 65,
      type: "coding",
      icon: "fas fa-code",
      color: "cyan"
    },
    {
      id: 2,
      name: "Unit Tests",
      agent: "Test-Expert-02",
      progress: 90,
      type: "testing",
      icon: "fas fa-vial",
      color: "green"
    },
    {
      id: 3,
      name: "Database Schema",
      agent: "DB-Architect-03",
      progress: 45,
      type: "design",
      icon: "fas fa-database",
      color: "purple"
    }
  ];

  useEffect(() => {
    if (!svgRef.current) return;

    // Animate connection lines
    const lines = svgRef.current.querySelectorAll('line');
    lines.forEach((line, index) => {
      line.style.animationDelay = `${index * 0.5}s`;
    });
  }, []);

  return (
    <section className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      {/* Swarm Visualization */}
      <div className="bg-gray-800/30 backdrop-blur-sm rounded-xl p-6 border border-gray-700/50">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-xl font-semibold text-white">Swarm Coordination</h3>
          <button className="px-4 py-2 bg-cyan-500/20 text-cyan-400 rounded-lg hover:bg-cyan-500/30 transition-colors">
            <i className="fas fa-eye mr-2"></i>
            View All
          </button>
        </div>
        
        {/* Hive-Mind Visualization */}
        <div className="relative h-64 bg-gray-900/30 rounded-lg p-4 overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/5 to-purple-500/5"></div>
          
          {/* Queen Agent (Center) */}
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
            <div className="w-16 h-16 rounded-full bg-gradient-to-r from-amber-400 to-orange-500 flex items-center justify-center animate-pulse shadow-lg shadow-amber-500/30">
              <i className="fas fa-crown text-white text-lg"></i>
            </div>
            <p className="text-xs text-center mt-2 text-amber-400 font-medium">Queen</p>
          </div>

          {/* Worker Agents (Orbiting) */}
          <div className="absolute top-8 left-8 animate-bounce" style={{ animationDelay: "0s", animationDuration: "6s" }}>
            <div className="w-10 h-10 rounded-full bg-cyan-500 flex items-center justify-center shadow-lg shadow-cyan-500/30">
              <i className="fas fa-code text-white text-sm"></i>
            </div>
            <p className="text-xs text-center mt-1 text-cyan-400">Coder</p>
          </div>
          
          <div className="absolute top-8 right-8 animate-bounce" style={{ animationDelay: "1s", animationDuration: "6s" }}>
            <div className="w-10 h-10 rounded-full bg-green-500 flex items-center justify-center shadow-lg shadow-green-500/30">
              <i className="fas fa-vial text-white text-sm"></i>
            </div>
            <p className="text-xs text-center mt-1 text-green-400">Tester</p>
          </div>
          
          <div className="absolute bottom-8 left-8 animate-bounce" style={{ animationDelay: "2s", animationDuration: "6s" }}>
            <div className="w-10 h-10 rounded-full bg-purple-500 flex items-center justify-center shadow-lg shadow-purple-500/30">
              <i className="fas fa-search text-white text-sm"></i>
            </div>
            <p className="text-xs text-center mt-1 text-purple-400">Research</p>
          </div>
          
          <div className="absolute bottom-8 right-8 animate-bounce" style={{ animationDelay: "3s", animationDuration: "6s" }}>
            <div className="w-10 h-10 rounded-full bg-blue-500 flex items-center justify-center shadow-lg shadow-blue-500/30">
              <i className="fas fa-shield-alt text-white text-sm"></i>
            </div>
            <p className="text-xs text-center mt-1 text-blue-400">Security</p>
          </div>

          {/* Connection Lines */}
          <svg ref={svgRef} className="absolute inset-0 w-full h-full pointer-events-none opacity-40">
            <defs>
              <linearGradient id="gradient1" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#00d4ff"/>
                <stop offset="100%" stopColor="#a855f7"/>
              </linearGradient>
            </defs>
            <line x1="50%" y1="50%" x2="20%" y2="20%" stroke="url(#gradient1)" strokeWidth="2" strokeDasharray="5,5" className="animate-pulse"/>
            <line x1="50%" y1="50%" x2="80%" y2="20%" stroke="url(#gradient1)" strokeWidth="2" strokeDasharray="5,5" className="animate-pulse"/>
            <line x1="50%" y1="50%" x2="20%" y2="80%" stroke="url(#gradient1)" strokeWidth="2" strokeDasharray="5,5" className="animate-pulse"/>
            <line x1="50%" y1="50%" x2="80%" y2="80%" stroke="url(#gradient1)" strokeWidth="2" strokeDasharray="5,5" className="animate-pulse"/>
          </svg>
        </div>
      </div>

      {/* Active Tasks */}
      <div className="bg-gray-800/30 backdrop-blur-sm rounded-xl p-6 border border-gray-700/50">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-xl font-semibold text-white">Active Tasks</h3>
          <span className="px-3 py-1 bg-green-500/20 text-green-400 rounded-full text-sm">
            {tasks.length} Running
          </span>
        </div>
        
        <div className="space-y-4">
          {tasks.map((task) => (
            <div key={task.id} className="flex items-center gap-4 p-4 bg-gray-900/30 rounded-lg border border-gray-700/50">
              <div className={`w-10 h-10 rounded-lg bg-${task.color}-500/20 flex items-center justify-center`}>
                <i className={`${task.icon} text-${task.color}-400`}></i>
              </div>
              <div className="flex-1">
                <h4 className="font-medium text-sm text-white">{task.name}</h4>
                <p className="text-xs text-gray-400">Agent: {task.agent}</p>
                <div className="w-full bg-gray-700 rounded-full h-2 mt-2">
                  <div 
                    className={`bg-${task.color}-400 h-2 rounded-full transition-all duration-300`}
                    style={{ width: `${task.progress}%` }}
                  ></div>
                </div>
              </div>
              <span className="text-xs text-green-400 font-medium">{task.progress}%</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
