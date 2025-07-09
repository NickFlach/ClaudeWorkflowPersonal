import { Link, useLocation } from "wouter";
import { cn } from "@/lib/utils";

const navigation = [
  {
    name: "Dashboard",
    href: "/",
    icon: "fas fa-th-large",
    section: "dashboard"
  },
  {
    name: "Swarm Coordination",
    href: "/swarm",
    icon: "fas fa-project-diagram",
    section: "swarm"
  },
  {
    name: "AI Agents",
    href: "/agents",
    icon: "fas fa-robot",
    section: "agents"
  },
  {
    name: "Memory Systems",
    href: "/memory",
    icon: "fas fa-database",
    section: "memory"
  },
  {
    name: "Workflows",
    href: "/workflows",
    icon: "fas fa-cogs",
    section: "workflows"
  },
  {
    name: "Project Templates",
    href: "/templates",
    icon: "fas fa-layer-group",
    section: "templates"
  },
  {
    name: "Collaboration",
    href: "/collaboration",
    icon: "fas fa-users",
    section: "collaboration"
  },
  {
    name: "Analytics",
    href: "/analytics",
    icon: "fas fa-chart-line",
    section: "analytics"
  },
];

export function Sidebar() {
  const [location] = useLocation();

  return (
    <aside className="fixed left-0 top-0 z-40 w-72 h-screen bg-gray-900/95 backdrop-blur-lg border-r border-gray-700/50">
      {/* Logo */}
      <div className="flex items-center gap-3 p-6 border-b border-gray-700/50">
        <div className="w-10 h-10 rounded-xl bg-gradient-to-r from-cyan-400 to-purple-500 flex items-center justify-center">
          <i className="fas fa-brain text-white text-lg"></i>
        </div>
        <div>
          <h1 className="text-xl font-bold bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent">
            Claude Flow
          </h1>
          <p className="text-sm text-gray-400">v2.0.0-alpha</p>
        </div>
      </div>
      
      {/* Navigation */}
      <nav className="p-4 space-y-2">
        {navigation.map((item) => {
          const isActive = location === item.href;
          return (
            <Link key={item.name} href={item.href}>
              <a className={cn(
                "flex items-center gap-3 px-4 py-3 rounded-lg transition-colors",
                isActive 
                  ? "bg-cyan-500/20 text-cyan-400 border border-cyan-500/30" 
                  : "hover:bg-gray-800/50 text-gray-300 hover:text-white"
              )}>
                <i className={item.icon}></i>
                <span>{item.name}</span>
              </a>
            </Link>
          );
        })}
      </nav>

      {/* User Profile */}
      <div className="absolute bottom-6 left-4 right-4">
        <div className="bg-gray-800/30 backdrop-blur-sm rounded-lg p-4 border border-gray-700/50">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-8 h-8 rounded-full bg-green-500 flex items-center justify-center">
              <i className="fas fa-user text-white text-sm"></i>
            </div>
            <div>
              <p className="font-medium text-sm">Alex Developer</p>
              <p className="text-xs text-gray-400">Premium Plan</p>
            </div>
          </div>
          <button className="w-full px-3 py-2 bg-gray-800 hover:bg-gray-700 rounded-lg text-sm transition-colors">
            <i className="fas fa-sign-out-alt mr-2"></i>
            Sign Out
          </button>
        </div>
      </div>
    </aside>
  );
}
