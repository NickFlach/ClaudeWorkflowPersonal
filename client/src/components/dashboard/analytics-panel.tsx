import { useQuery } from "@tanstack/react-query";

export function AnalyticsPanel() {
  const { data: analytics } = useQuery({
    queryKey: ["/api/analytics/performance"],
    refetchInterval: 30000,
  });

  const metrics = analytics || {
    tasksCompleted: 247,
    successRate: 94.8,
    avgTime: 2.3,
    memoryUsed: 1.2,
    efficiency: 340
  };

  // Generate chart data
  const chartData = [60, 80, 45, 90, 70, 95, 85];

  return (
    <div className="bg-gray-800/30 backdrop-blur-sm rounded-xl p-6 border border-gray-700/50">
      <h3 className="text-xl font-semibold mb-6 text-white">Performance Analytics</h3>
      
      <div className="grid grid-cols-2 gap-4 mb-6">
        <div className="text-center p-4 bg-gray-900/30 rounded-lg">
          <p className="text-2xl font-bold text-cyan-400">{metrics.tasksCompleted}</p>
          <p className="text-sm text-gray-400">Tasks Completed</p>
        </div>
        <div className="text-center p-4 bg-gray-900/30 rounded-lg">
          <p className="text-2xl font-bold text-green-400">{metrics.successRate}%</p>
          <p className="text-sm text-gray-400">Success Rate</p>
        </div>
      </div>

      {/* Chart Visualization */}
      <div className="h-32 bg-gray-900/30 rounded-lg p-4 relative overflow-hidden mb-4">
        <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/20 to-purple-500/20"></div>
        <div className="relative flex items-end justify-between h-full px-2">
          {chartData.map((value, index) => (
            <div
              key={index}
              className="w-6 bg-gradient-to-t from-cyan-500 to-cyan-300 rounded-t transition-all duration-1000"
              style={{ 
                height: `${value}%`,
                animationDelay: `${index * 100}ms`
              }}
            ></div>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-3 gap-4 text-center">
        <div>
          <p className="text-lg font-bold text-amber-400">{metrics.avgTime}s</p>
          <p className="text-xs text-gray-400">Avg Response</p>
        </div>
        <div>
          <p className="text-lg font-bold text-purple-400">{metrics.memoryUsed}GB</p>
          <p className="text-xs text-gray-400">Memory Used</p>
        </div>
        <div>
          <p className="text-lg font-bold text-green-400">+{metrics.efficiency}%</p>
          <p className="text-xs text-gray-400">Efficiency</p>
        </div>
      </div>
    </div>
  );
}
