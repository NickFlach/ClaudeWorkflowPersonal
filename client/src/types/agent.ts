export interface Agent {
  id: number;
  name: string;
  type: AgentType;
  status: AgentStatus;
  capabilities: string[];
  personality: Record<string, any>;
  resources: {
    memory: number;
    compute: string;
  };
  userId: number;
  createdAt: Date;
  updatedAt: Date;
}

export type AgentType = 
  | "coordinator" 
  | "coder" 
  | "researcher" 
  | "tester" 
  | "analyst" 
  | "security" 
  | "devops";

export type AgentStatus = 
  | "idle" 
  | "active" 
  | "busy" 
  | "error";

export interface AgentMetrics {
  tasksCompleted: number;
  successRate: number;
  averageTime: number;
  efficiency: number;
}

export interface CreateAgentRequest {
  name: string;
  type: AgentType;
  capabilities: string[];
  personality?: Record<string, any>;
  resources?: {
    memory: number;
    compute: string;
  };
}
