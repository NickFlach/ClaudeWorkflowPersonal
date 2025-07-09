import { useQuery } from "@tanstack/react-query";

export function CollaborationPanel() {
  const { data: collaborators } = useQuery({
    queryKey: ["/api/collaboration/active"],
    refetchInterval: 10000,
  });

  const users = collaborators || [
    {
      id: 1,
      name: "Sarah Chen",
      activity: "Editing components/dashboard.tsx",
      status: "online",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=40&h=40&fit=crop&crop=face",
      borderColor: "cyan"
    },
    {
      id: 2,
      name: "Marcus Rodriguez",
      activity: "Running tests via Test-Agent",
      status: "online",
      avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=40&h=40&fit=crop&crop=face",
      borderColor: "purple"
    },
    {
      id: 3,
      name: "Emma Thompson",
      activity: "Last seen 2 hours ago",
      status: "offline",
      avatar: "https://images.unsplash.com/photo-1494790108755-2616b612b8bd?w=40&h=40&fit=crop&crop=face",
      borderColor: "gray"
    }
  ];

  const recentActivity = [
    { user: "Sarah", action: "completed API integration", color: "cyan" },
    { user: "Marcus", action: "deployed to staging", color: "purple" },
    { user: "AI-Agent", action: "optimized database queries", color: "amber" }
  ];

  return (
    <div className="bg-gray-800/30 backdrop-blur-sm rounded-xl p-6 border border-gray-700/50">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-xl font-semibold text-white">Real-time Collaboration</h3>
        <span className="px-3 py-1 bg-green-500/20 text-green-400 rounded-full text-sm">
          <i className="fas fa-circle text-green-400 text-xs mr-1"></i>
          Live
        </span>
      </div>
      
      <div className="space-y-4">
        {users.map((user) => (
          <div key={user.id} className="flex items-center gap-4 p-4 bg-gray-900/30 rounded-lg border border-gray-700/50">
            <div className="relative">
              <img 
                src={user.avatar} 
                alt={`${user.name} avatar`} 
                className={`w-10 h-10 rounded-full border-2 border-${user.borderColor}-500`}
              />
              <div className={`absolute -bottom-1 -right-1 w-4 h-4 ${user.status === 'online' ? 'bg-green-500' : 'bg-gray-500'} rounded-full border-2 border-gray-900`}></div>
            </div>
            <div className="flex-1">
              <h4 className="font-medium text-sm text-white">{user.name}</h4>
              <p className="text-xs text-gray-400">{user.activity}</p>
            </div>
            <span className={`text-xs ${user.status === 'online' ? 'text-green-400' : 'text-gray-500'} capitalize`}>
              {user.status}
            </span>
          </div>
        ))}
      </div>

      <div className="mt-6 p-4 bg-gradient-to-r from-cyan-500/10 to-purple-500/10 rounded-lg border border-cyan-500/20">
        <h4 className="font-medium text-sm mb-2 text-white">Recent Activity</h4>
        <div className="space-y-2 text-sm text-gray-300">
          {recentActivity.map((activity, index) => (
            <p key={index}>
              <span className={`text-${activity.color}-400`}>{activity.user}</span> {activity.action}
            </p>
          ))}
        </div>
      </div>
    </div>
  );
}
