import { useState, useRef, useEffect } from "react";
import { useWebSocket } from "@/hooks/use-websocket";

export function CommandTerminal() {
  const [command, setCommand] = useState("");
  const [history, setHistory] = useState<Array<{type: string, message: string}>>([
    { type: "info", message: "Initializing Claude Flow v2.0.0-alpha..." },
    { type: "info", message: "Loading neural models (27/27)..." },
    { type: "success", message: "Hive-mind coordination active" },
    { type: "info", message: "Spawning specialized agents..." },
    { type: "agent", message: "Queen-01: Analyzing project requirements" },
    { type: "agent", message: "Coder-02: Setting up React environment" },
    { type: "agent", message: "Designer-03: Creating component structure" },
    { type: "success", message: "Dashboard framework initialized" },
    { type: "info", message: "Ready for commands..." }
  ]);
  const [isExecuting, setIsExecuting] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const { sendMessage, subscribe, isConnected } = useWebSocket();

  useEffect(() => {
    const unsubscribe = subscribe("command_result", (data: any) => {
      setHistory(prev => [...prev, { type: data.type || "info", message: data.message }]);
      setIsExecuting(false);
    });

    return unsubscribe;
  }, [subscribe]);

  const executeCommand = () => {
    if (!command.trim() || isExecuting) return;

    setHistory(prev => [...prev, { type: "user", message: `$ ${command}` }]);
    setIsExecuting(true);

    if (isConnected) {
      sendMessage("execute_command", { command });
    } else {
      // Simulate command execution when not connected
      setTimeout(() => {
        const mockResponses = [
          { type: "info", message: "Command received and processing..." },
          { type: "success", message: "Operation completed successfully" }
        ];
        
        mockResponses.forEach((response, index) => {
          setTimeout(() => {
            setHistory(prev => [...prev, response]);
          }, (index + 1) * 1000);
        });

        setTimeout(() => setIsExecuting(false), 2000);
      }, 500);
    }

    setCommand("");
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") {
      executeCommand();
    }
  };

  const clearTerminal = () => {
    setHistory([{ type: "info", message: "Terminal cleared. Ready for commands..." }]);
  };

  const getMessageStyle = (type: string) => {
    switch (type) {
      case "success": return "text-green-400";
      case "error": return "text-red-400";
      case "agent": return "text-amber-400";
      case "user": return "text-cyan-400";
      default: return "text-gray-300";
    }
  };

  const getPrefix = (type: string) => {
    switch (type) {
      case "success": return "[SUCCESS]";
      case "error": return "[ERROR]";
      case "agent": return "[AGENT]";
      case "user": return "";
      default: return "[INFO]";
    }
  };

  return (
    <section className="bg-gray-800/30 backdrop-blur-sm rounded-xl p-6 border border-gray-700/50">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-xl font-semibold text-white">Command Terminal</h3>
        <div className="flex items-center gap-2">
          <div className={`w-2 h-2 rounded-full ${isConnected ? 'bg-green-400' : 'bg-red-400'}`}></div>
          <span className="text-xs text-gray-400">
            {isConnected ? "Connected" : "Disconnected"}
          </span>
          <button 
            onClick={executeCommand}
            disabled={isExecuting || !command.trim()}
            className="px-3 py-1 bg-green-500/20 text-green-400 rounded text-sm hover:bg-green-500/30 transition-colors disabled:opacity-50"
          >
            <i className="fas fa-play mr-1"></i>
            Run
          </button>
          <button 
            onClick={clearTerminal}
            className="px-3 py-1 bg-gray-700 text-gray-300 rounded text-sm hover:bg-gray-600 transition-colors"
          >
            <i className="fas fa-broom mr-1"></i>
            Clear
          </button>
        </div>
      </div>
      
      <div className="bg-gray-900 rounded-lg p-4 font-mono text-sm">
        <div className="flex items-center gap-2 text-green-400 mb-2">
          <span>$</span>
          <input 
            ref={inputRef}
            type="text" 
            value={command}
            onChange={(e) => setCommand(e.target.value)}
            onKeyPress={handleKeyPress}
            placeholder="npx claude-flow@alpha swarm 'Build a React dashboard' --claude" 
            className="bg-transparent border-none outline-none flex-1 text-white placeholder-gray-500"
            disabled={isExecuting}
          />
          {isExecuting && (
            <div className="flex items-center gap-1">
              <div className="w-1 h-1 bg-cyan-400 rounded-full animate-pulse"></div>
              <div className="w-1 h-1 bg-cyan-400 rounded-full animate-pulse" style={{ animationDelay: "0.2s" }}></div>
              <div className="w-1 h-1 bg-cyan-400 rounded-full animate-pulse" style={{ animationDelay: "0.4s" }}></div>
            </div>
          )}
        </div>
        
        <div className="space-y-1 max-h-48 overflow-y-auto">
          {history.map((item, index) => (
            <p key={index} className={getMessageStyle(item.type)}>
              {getPrefix(item.type) && <span className="mr-1">{getPrefix(item.type)}</span>}
              {item.message}
            </p>
          ))}
        </div>
      </div>
    </section>
  );
}
