import { Header } from "@/components/layout/header";
import { useQuery } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

export default function Analytics() {
  const { data: performanceAnalytics } = useQuery({
    queryKey: ["/api/analytics/performance"],
    refetchInterval: 30000,
  });

  const { data: systemMetrics } = useQuery({
    queryKey: ["/api/system/metrics"],
    refetchInterval: 10000,
  });

  const analytics = performanceAnalytics || {
    tasksCompleted: 1247,
    successRate: 94.8,
    averageResponseTime: 2.3,
    efficiency: 340,
    agentUtilization: 87.5,
    errorRate: 2.1
  };

  const chartData = {
    performance: [85, 92, 78, 96, 89, 94, 87, 91, 95, 88, 93, 90],
    tasks: [45, 52, 38, 67, 49, 58, 44, 61, 55, 48, 63, 59],
    efficiency: [78, 82, 85, 88, 91, 89, 93, 87, 90, 94, 92, 95]
  };

  const topPerformingAgents = [
    {
      id: 1,
      name: "Claude-Coder-01",
      type: "coder",
      tasksCompleted: 245,
      successRate: 97.2,
      avgResponseTime: 1.8,
      efficiency: 95.4
    },
    {
      id: 2,
      name: "Queen-Coordinator",
      type: "coordinator",
      tasksCompleted: 189,
      successRate: 99.1,
      avgResponseTime: 0.9,
      efficiency: 98.7
    },
    {
      id: 3,
      name: "Test-Expert-02",
      type: "tester",
      tasksCompleted: 156,
      successRate: 94.8,
      avgResponseTime: 2.1,
      efficiency: 91.2
    },
    {
      id: 4,
      name: "Security-Guardian",
      type: "security",
      tasksCompleted: 98,
      successRate: 96.3,
      avgResponseTime: 3.2,
      efficiency: 88.9
    }
  ];

  const systemInsights = [
    {
      title: "Peak Performance Time",
      value: "2:00 PM - 4:00 PM",
      description: "Highest agent efficiency observed during afternoon hours",
      icon: "fas fa-clock",
      color: "cyan"
    },
    {
      title: "Resource Optimization",
      value: "23% Improvement",
      description: "Memory usage optimized through neural pattern learning",
      icon: "fas fa-memory",
      color: "green"
    },
    {
      title: "Coordination Efficiency",
      value: "4.2x Faster",
      description: "Swarm coordination improved with hive-mind architecture",
      icon: "fas fa-network-wired",
      color: "purple"
    },
    {
      title: "Error Reduction",
      value: "67% Decrease",
      description: "Fewer errors through improved agent training",
      icon: "fas fa-shield-alt",
      color: "amber"
    }
  ];

  const getAgentTypeColor = (type: string) => {
    switch (type) {
      case "coordinator": return "amber";
      case "coder": return "cyan";
      case "tester": return "green";
      case "security": return "red";
      case "researcher": return "purple";
      default: return "gray";
    }
  };

  return (
    <div className="space-y-8">
      <Header 
        title="Performance Analytics"
        description="Monitor system performance, agent efficiency, and optimization insights"
      />
      
      <div className="p-8 space-y-6">
        {/* Key Metrics Overview */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <Card className="bg-gray-800/30 border-gray-700/50">
            <CardContent className="p-6 text-center">
              <div className="w-12 h-12 bg-cyan-500/20 rounded-xl flex items-center justify-center mx-auto mb-4">
                <i className="fas fa-tasks text-cyan-400 text-xl"></i>
              </div>
              <p className="text-2xl font-bold text-cyan-400">{analytics.tasksCompleted}</p>
              <p className="text-sm text-gray-400">Tasks Completed</p>
              <div className="flex items-center justify-center gap-1 mt-2">
                <i className="fas fa-arrow-up text-green-400 text-xs"></i>
                <span className="text-xs text-green-400">+12.3%</span>
              </div>
            </CardContent>
          </Card>
          
          <Card className="bg-gray-800/30 border-gray-700/50">
            <CardContent className="p-6 text-center">
              <div className="w-12 h-12 bg-green-500/20 rounded-xl flex items-center justify-center mx-auto mb-4">
                <i className="fas fa-check-circle text-green-400 text-xl"></i>
              </div>
              <p className="text-2xl font-bold text-green-400">{analytics.successRate}%</p>
              <p className="text-sm text-gray-400">Success Rate</p>
              <div className="flex items-center justify-center gap-1 mt-2">
                <i className="fas fa-arrow-up text-green-400 text-xs"></i>
                <span className="text-xs text-green-400">+2.1%</span>
              </div>
            </CardContent>
          </Card>
          
          <Card className="bg-gray-800/30 border-gray-700/50">
            <CardContent className="p-6 text-center">
              <div className="w-12 h-12 bg-purple-500/20 rounded-xl flex items-center justify-center mx-auto mb-4">
                <i className="fas fa-bolt text-purple-400 text-xl"></i>
              </div>
              <p className="text-2xl font-bold text-purple-400">{analytics.averageResponseTime}s</p>
              <p className="text-sm text-gray-400">Avg Response Time</p>
              <div className="flex items-center justify-center gap-1 mt-2">
                <i className="fas fa-arrow-down text-green-400 text-xs"></i>
                <span className="text-xs text-green-400">-0.4s</span>
              </div>
            </CardContent>
          </Card>
          
          <Card className="bg-gray-800/30 border-gray-700/50">
            <CardContent className="p-6 text-center">
              <div className="w-12 h-12 bg-amber-500/20 rounded-xl flex items-center justify-center mx-auto mb-4">
                <i className="fas fa-chart-line text-amber-400 text-xl"></i>
              </div>
              <p className="text-2xl font-bold text-amber-400">+{analytics.efficiency}%</p>
              <p className="text-sm text-gray-400">Efficiency Gain</p>
              <div className="flex items-center justify-center gap-1 mt-2">
                <i className="fas fa-arrow-up text-green-400 text-xs"></i>
                <span className="text-xs text-green-400">+15.2%</span>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Performance Charts */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <Card className="bg-gray-800/30 border-gray-700/50">
            <CardHeader>
              <CardTitle className="text-white">Performance Trends</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="h-64 bg-gray-900/30 rounded-lg p-4 mb-4">
                <div className="flex items-end justify-between h-full px-2">
                  {chartData.performance.map((value, index) => (
                    <div key={index} className="flex flex-col items-center gap-2">
                      <div
                        className="w-4 bg-gradient-to-t from-cyan-600 to-cyan-400 rounded-t transition-all duration-1000"
                        style={{ 
                          height: `${(value / 100) * 200}px`,
                          animationDelay: `${index * 100}ms`
                        }}
                      ></div>
                      <span className="text-xs text-gray-400">
                        {index % 2 === 0 ? `${index + 1}` : ''}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
              <div className="grid grid-cols-3 gap-4 text-center text-sm">
                <div>
                  <p className="text-cyan-400 font-bold">92.3%</p>
                  <p className="text-gray-400">Avg Performance</p>
                </div>
                <div>
                  <p className="text-green-400 font-bold">96%</p>
                  <p className="text-gray-400">Peak Performance</p>
                </div>
                <div>
                  <p className="text-red-400 font-bold">78%</p>
                  <p className="text-gray-400">Min Performance</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-gray-800/30 border-gray-700/50">
            <CardHeader>
              <CardTitle className="text-white">Task Completion Rate</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="h-64 bg-gray-900/30 rounded-lg p-4 mb-4">
                <div className="flex items-end justify-between h-full px-2">
                  {chartData.tasks.map((value, index) => (
                    <div key={index} className="flex flex-col items-center gap-2">
                      <div
                        className="w-4 bg-gradient-to-t from-purple-600 to-purple-400 rounded-t transition-all duration-1000"
                        style={{ 
                          height: `${(value / 70) * 200}px`,
                          animationDelay: `${index * 100}ms`
                        }}
                      ></div>
                      <span className="text-xs text-gray-400">
                        {index % 2 === 0 ? `${index + 1}` : ''}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
              <div className="grid grid-cols-3 gap-4 text-center text-sm">
                <div>
                  <p className="text-purple-400 font-bold">54.2</p>
                  <p className="text-gray-400">Avg Tasks/Day</p>
                </div>
                <div>
                  <p className="text-green-400 font-bold">67</p>
                  <p className="text-gray-400">Peak Tasks/Day</p>
                </div>
                <div>
                  <p className="text-amber-400 font-bold">+18%</p>
                  <p className="text-gray-400">Growth</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Top Performing Agents */}
        <Card className="bg-gray-800/30 border-gray-700/50">
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle className="text-white">Top Performing Agents</CardTitle>
              <Button size="sm" className="bg-gray-700 hover:bg-gray-600 text-white">
                <i className="fas fa-trophy mr-2"></i>
                View All
              </Button>
            </div>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {topPerformingAgents.map((agent, index) => (
                <div key={agent.id} className="bg-gray-900/30 rounded-lg p-4 border border-gray-700/50">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="flex items-center gap-2">
                      <div className={`w-8 h-8 rounded-lg bg-${getAgentTypeColor(agent.type)}-500/20 flex items-center justify-center`}>
                        <span className="text-xs font-bold text-white">#{index + 1}</span>
                      </div>
                      <div>
                        <h4 className="font-semibold text-white">{agent.name}</h4>
                        <Badge className={`bg-${getAgentTypeColor(agent.type)}-500/20 text-${getAgentTypeColor(agent.type)}-400`}>
                          {agent.type}
                        </Badge>
                      </div>
                    </div>
                  </div>
                  
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div className="space-y-2">
                      <div className="flex justify-between">
                        <span className="text-gray-400">Tasks:</span>
                        <span className="text-white font-medium">{agent.tasksCompleted}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-400">Success Rate:</span>
                        <span className="text-green-400 font-medium">{agent.successRate}%</span>
                      </div>
                    </div>
                    <div className="space-y-2">
                      <div className="flex justify-between">
                        <span className="text-gray-400">Avg Time:</span>
                        <span className="text-white font-medium">{agent.avgResponseTime}s</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-400">Efficiency:</span>
                        <span className="text-cyan-400 font-medium">{agent.efficiency}%</span>
                      </div>
                    </div>
                  </div>
                  
                  <div className="mt-3">
                    <div className="w-full bg-gray-700 rounded-full h-2">
                      <div 
                        className={`bg-${getAgentTypeColor(agent.type)}-400 h-2 rounded-full transition-all duration-300`}
                        style={{ width: `${agent.efficiency}%` }}
                      ></div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* System Insights */}
        <Card className="bg-gray-800/30 border-gray-700/50">
          <CardHeader>
            <CardTitle className="text-white">System Insights</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {systemInsights.map((insight, index) => (
                <div key={index} className={`bg-${insight.color}-500/10 border border-${insight.color}-500/20 rounded-lg p-4`}>
                  <div className={`w-12 h-12 bg-${insight.color}-500/20 rounded-xl flex items-center justify-center mb-4`}>
                    <i className={`${insight.icon} text-${insight.color}-400 text-xl`}></i>
                  </div>
                  <h4 className="font-semibold text-white mb-2">{insight.title}</h4>
                  <p className={`text-xl font-bold text-${insight.color}-400 mb-2`}>{insight.value}</p>
                  <p className="text-sm text-gray-400">{insight.description}</p>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* System Health Monitor */}
        <Card className="bg-gray-800/30 border-gray-700/50">
          <CardHeader>
            <CardTitle className="text-white">System Health Monitor</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="space-y-4">
                <h5 className="font-medium text-white">CPU Usage</h5>
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-400">Current:</span>
                    <span className="text-cyan-400">67%</span>
                  </div>
                  <div className="w-full bg-gray-700 rounded-full h-2">
                    <div className="bg-cyan-400 h-2 rounded-full" style={{ width: '67%' }}></div>
                  </div>
                </div>
              </div>
              
              <div className="space-y-4">
                <h5 className="font-medium text-white">Memory Usage</h5>
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-400">Current:</span>
                    <span className="text-green-400">43%</span>
                  </div>
                  <div className="w-full bg-gray-700 rounded-full h-2">
                    <div className="bg-green-400 h-2 rounded-full" style={{ width: '43%' }}></div>
                  </div>
                </div>
              </div>
              
              <div className="space-y-4">
                <h5 className="font-medium text-white">Network I/O</h5>
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-400">Current:</span>
                    <span className="text-purple-400">28%</span>
                  </div>
                  <div className="w-full bg-gray-700 rounded-full h-2">
                    <div className="bg-purple-400 h-2 rounded-full" style={{ width: '28%' }}></div>
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
