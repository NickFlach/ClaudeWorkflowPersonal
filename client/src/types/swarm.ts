import { Agent } from "./agent";

export interface Swarm {
  id: number;
  name: string;
  description?: string;
  topology: SwarmTopology;
  status: SwarmStatus;
  queenAgentId?: number;
  agentIds: number[];
  configuration: Record<string, any>;
  userId: number;
  createdAt: Date;
  updatedAt: Date;
}

export type SwarmTopology = 
  | "hierarchical" 
  | "mesh" 
  | "ring" 
  | "star";

export type SwarmStatus = 
  | "inactive" 
  | "active" 
  | "completed" 
  | "error";

export interface SwarmVisualizationData {
  swarm: Swarm;
  agents: Agent[];
  connections: SwarmConnection[];
  metrics: SwarmMetrics;
}

export interface SwarmConnection {
  from: number;
  to: number;
  type: "coordination" | "data" | "task";
  status: "active" | "idle";
}

export interface SwarmMetrics {
  totalAgents: number;
  activeAgents: number;
  tasksInProgress: number;
  efficiency: number;
  coordination: number;
}

export interface CreateSwarmRequest {
  name: string;
  description?: string;
  topology: SwarmTopology;
  agentIds: number[];
  configuration?: Record<string, any>;
}
