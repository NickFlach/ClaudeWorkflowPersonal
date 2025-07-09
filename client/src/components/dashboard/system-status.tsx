import { useQuery } from "@tanstack/react-query";

export function SystemStatus() {
  const { data: systemMetrics } = useQuery({
    queryKey: ["/api/system/metrics"],
    refetchInterval: 5000,
  });

  const metrics = systemMetrics || {
    uptime: "99.9%",
    activeAgents: 12,
    neuralModels: 27,
    performance: "4.4x"
  };

  return (
    <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      <div className="bg-gray-800/30 backdrop-blur-sm rounded-xl p-6 border border-gray-700/50 hover:scale-105 transition-transform">
        <div className="flex items-center justify-between mb-4">
          <div className="w-12 h-12 rounded-xl bg-green-500/20 flex items-center justify-center">
            <i className="fas fa-check-circle text-green-400 text-xl"></i>
          </div>
          <span className="px-2 py-1 bg-green-500/20 text-green-400 rounded-full text-xs font-medium">Online</span>
        </div>
        <h3 className="text-lg font-semibold mb-1 text-white">System Status</h3>
        <p className="text-3xl font-bold text-green-400">{metrics.uptime}</p>
        <p className="text-sm text-gray-400">Uptime</p>
      </div>

      <div className="bg-gray-800/30 backdrop-blur-sm rounded-xl p-6 border border-gray-700/50 hover:scale-105 transition-transform">
        <div className="flex items-center justify-between mb-4">
          <div className="w-12 h-12 rounded-xl bg-cyan-500/20 flex items-center justify-center">
            <i className="fas fa-robot text-cyan-400 text-xl"></i>
          </div>
          <span className="px-2 py-1 bg-cyan-500/20 text-cyan-400 rounded-full text-xs font-medium">Active</span>
        </div>
        <h3 className="text-lg font-semibold mb-1 text-white">Active Agents</h3>
        <p className="text-3xl font-bold text-cyan-400">{metrics.activeAgents}</p>
        <p className="text-sm text-gray-400">Running tasks</p>
      </div>

      <div className="bg-gray-800/30 backdrop-blur-sm rounded-xl p-6 border border-gray-700/50 hover:scale-105 transition-transform">
        <div className="flex items-center justify-between mb-4">
          <div className="w-12 h-12 rounded-xl bg-purple-500/20 flex items-center justify-center">
            <i className="fas fa-brain text-purple-400 text-xl"></i>
          </div>
          <span className="px-2 py-1 bg-purple-500/20 text-purple-400 rounded-full text-xs font-medium">Learning</span>
        </div>
        <h3 className="text-lg font-semibold mb-1 text-white">Neural Models</h3>
        <p className="text-3xl font-bold text-purple-400">{metrics.neuralModels}</p>
        <p className="text-sm text-gray-400">Trained models</p>
      </div>

      <div className="bg-gray-800/30 backdrop-blur-sm rounded-xl p-6 border border-gray-700/50 hover:scale-105 transition-transform">
        <div className="flex items-center justify-between mb-4">
          <div className="w-12 h-12 rounded-xl bg-amber-500/20 flex items-center justify-center">
            <i className="fas fa-bolt text-amber-400 text-xl"></i>
          </div>
          <span className="px-2 py-1 bg-amber-500/20 text-amber-400 rounded-full text-xs font-medium">Optimized</span>
        </div>
        <h3 className="text-lg font-semibold mb-1 text-white">Performance</h3>
        <p className="text-3xl font-bold text-amber-400">{metrics.performance}</p>
        <p className="text-sm text-gray-400">Speed boost</p>
      </div>
    </section>
  );
}
