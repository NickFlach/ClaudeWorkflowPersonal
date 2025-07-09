import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { Sidebar } from "@/components/layout/sidebar";
import Dashboard from "@/pages/dashboard";
import SwarmCoordination from "@/pages/swarm-coordination";
import Agents from "@/pages/agents";
import MemorySystems from "@/pages/memory-systems";
import Workflows from "@/pages/workflows";
import Templates from "@/pages/templates";
import Collaboration from "@/pages/collaboration";
import Analytics from "@/pages/analytics";
import NotFound from "@/pages/not-found";

function Router() {
  return (
    <div className="min-h-screen bg-gray-900 text-white font-inter">
      {/* Background Effects */}
      <div className="fixed inset-0 bg-gradient-to-br from-primary-900 via-gray-900 to-purple-900 opacity-90"></div>
      <div className="fixed inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(0,212,255,0.1),transparent_50%)]"></div>
      
      <Sidebar />
      
      <main className="ml-72 min-h-screen relative z-10">
        <Switch>
          <Route path="/" component={Dashboard} />
          <Route path="/swarm" component={SwarmCoordination} />
          <Route path="/agents" component={Agents} />
          <Route path="/memory" component={MemorySystems} />
          <Route path="/workflows" component={Workflows} />
          <Route path="/templates" component={Templates} />
          <Route path="/collaboration" component={Collaboration} />
          <Route path="/analytics" component={Analytics} />
          <Route component={NotFound} />
        </Switch>
      </main>
    </div>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Router />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
