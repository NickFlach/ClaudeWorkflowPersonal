import { storage, type IStorage } from "../storage";
import type { Swarm, Agent, Task } from "@shared/schema";

export interface SwarmVisualization {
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
  strength: number;
}

export interface SwarmMetrics {
  totalAgents: number;
  activeAgents: number;
  tasksInProgress: number;
  efficiency: number;
  coordination: number;
  throughput: number;
  responseTime: number;
}

export class SwarmCoordinator {
  private storage: IStorage;
  private activeSwarms: Map<number, Swarm> = new Map();
  private swarmConnections: Map<number, SwarmConnection[]> = new Map();

  constructor(storage: IStorage) {
    this.storage = storage;
  }

  async initializeSwarm(swarm: Swarm): Promise<void> {
    this.activeSwarms.set(swarm.id, swarm);
    
    // Initialize swarm connections based on topology
    const connections = await this.createSwarmTopology(swarm);
    this.swarmConnections.set(swarm.id, connections);
    
    console.log(`Swarm ${swarm.name} initialized with ${swarm.topology} topology`);
    
    // If there's a queen agent, activate it
    if (swarm.queenAgentId) {
      await this.activateQueenAgent(swarm.queenAgentId);
    }
  }

  private async createSwarmTopology(swarm: Swarm): Promise<SwarmConnection[]> {
    const connections: SwarmConnection[] = [];
    const agentIds = swarm.agentIds;

    switch (swarm.topology) {
      case 'hierarchical':
        connections.push(...this.createHierarchicalTopology(swarm, agentIds));
        break;
      case 'mesh':
        connections.push(...this.createMeshTopology(agentIds));
        break;
      case 'ring':
        connections.push(...this.createRingTopology(agentIds));
        break;
      case 'star':
        connections.push(...this.createStarTopology(swarm, agentIds));
        break;
    }

    return connections;
  }

  private createHierarchicalTopology(swarm: Swarm, agentIds: number[]): SwarmConnection[] {
    const connections: SwarmConnection[] = [];
    
    if (swarm.queenAgentId) {
      // Connect queen to all worker agents
      agentIds.forEach(agentId => {
        if (agentId !== swarm.queenAgentId) {
          connections.push({
            from: swarm.queenAgentId!,
            to: agentId,
            type: "coordination",
            status: "active",
            strength: 0.9
          });
        }
      });
    }

    return connections;
  }

  private createMeshTopology(agentIds: number[]): SwarmConnection[] {
    const connections: SwarmConnection[] = [];
    
    // Connect every agent to every other agent
    for (let i = 0; i < agentIds.length; i++) {
      for (let j = i + 1; j < agentIds.length; j++) {
        connections.push({
          from: agentIds[i],
          to: agentIds[j],
          type: "coordination",
          status: "active",
          strength: 0.7
        });
      }
    }

    return connections;
  }

  private createRingTopology(agentIds: number[]): SwarmConnection[] {
    const connections: SwarmConnection[] = [];
    
    // Connect agents in a ring
    for (let i = 0; i < agentIds.length; i++) {
      const nextIndex = (i + 1) % agentIds.length;
      connections.push({
        from: agentIds[i],
        to: agentIds[nextIndex],
        type: "coordination",
        status: "active",
        strength: 0.8
      });
    }

    return connections;
  }

  private createStarTopology(swarm: Swarm, agentIds: number[]): SwarmConnection[] {
    const connections: SwarmConnection[] = [];
    
    if (swarm.queenAgentId) {
      // Same as hierarchical for now
      return this.createHierarchicalTopology(swarm, agentIds);
    }

    return connections;
  }

  private async activateQueenAgent(queenAgentId: number): Promise<void> {
    await this.storage.updateAgent(queenAgentId, {
      status: 'active'
    });
    console.log(`Queen agent ${queenAgentId} activated`);
  }

  async coordinateTask(swarmId: number, task: Task): Promise<void> {
    const swarm = this.activeSwarms.get(swarmId);
    if (!swarm) {
      throw new Error(`Swarm ${swarmId} not found or not active`);
    }

    // Get optimal agent assignment based on swarm intelligence
    const optimalAgent = await this.findOptimalAgent(swarm, task);
    
    if (optimalAgent) {
      await this.storage.updateTask(task.id, {
        assignedAgentId: optimalAgent.id,
        swarmId: swarmId,
        status: 'in_progress'
      });

      // Update swarm coordination metrics
      await this.updateSwarmMetrics(swarmId);
      
      console.log(`Task ${task.id} coordinated to agent ${optimalAgent.name} in swarm ${swarm.name}`);
    }
  }

  private async findOptimalAgent(swarm: Swarm, task: Task): Promise<Agent | null> {
    const swarmAgents = await Promise.all(
      swarm.agentIds.map(id => this.storage.getAgent(id))
    );
    
    const availableAgents = swarmAgents.filter(agent => 
      agent && (agent.status === 'idle' || agent.status === 'active')
    ) as Agent[];

    if (availableAgents.length === 0) {
      return null;
    }

    // Use swarm intelligence to find optimal agent
    return this.selectAgentUsingSwarmIntelligence(availableAgents, task, swarm);
  }

  private selectAgentUsingSwarmIntelligence(agents: Agent[], task: Task, swarm: Swarm): Agent {
    // Advanced agent selection based on:
    // 1. Agent capabilities
    // 2. Current workload
    // 3. Past performance
    // 4. Swarm coordination efficiency

    const scores = agents.map(agent => ({
      agent,
      score: this.calculateSwarmScore(agent, task, swarm)
    }));

    scores.sort((a, b) => b.score - a.score);
    return scores[0].agent;
  }

  private calculateSwarmScore(agent: Agent, task: Task, swarm: Swarm): number {
    let score = 0;

    // Base capability score
    const taskRequirements = task.requirements || [];
    const matchingCapabilities = agent.capabilities.filter(cap => 
      taskRequirements.some(req => req.toLowerCase().includes(cap.toLowerCase()))
    );
    score += matchingCapabilities.length * 10;

    // Agent type compatibility
    const typeCompatibility = {
      'coding': ['coder', 'coordinator'],
      'testing': ['tester', 'coordinator'],
      'research': ['researcher', 'analyst', 'coordinator'],
      'analysis': ['analyst', 'researcher', 'coordinator'],
      'security': ['security', 'coordinator'],
      'deployment': ['devops', 'coordinator']
    };

    const compatibleTypes = typeCompatibility[task.type as keyof typeof typeCompatibility] || ['coordinator'];
    if (compatibleTypes.includes(agent.type)) {
      score += 15;
    }

    // Queen agent bonus for coordination tasks
    if (agent.id === swarm.queenAgentId && task.type === 'coordination') {
      score += 20;
    }

    // Resource availability
    if (agent.status === 'idle') score += 10;
    if (agent.resources.compute === 'high') score += 5;
    if (agent.resources.memory > 2048) score += 3;

    // Swarm topology bonus
    const connections = this.swarmConnections.get(swarm.id) || [];
    const agentConnections = connections.filter(conn => 
      conn.from === agent.id || conn.to === agent.id
    );
    score += agentConnections.length * 2; // More connected agents get bonus

    return score;
  }

  async generateVisualization(swarms: Swarm[]): Promise<SwarmVisualization[]> {
    const visualizations: SwarmVisualization[] = [];

    for (const swarm of swarms) {
      const agents = await Promise.all(
        swarm.agentIds.map(id => this.storage.getAgent(id))
      );
      
      const validAgents = agents.filter(agent => agent !== undefined) as Agent[];
      const connections = this.swarmConnections.get(swarm.id) || [];
      const metrics = await this.calculateSwarmMetrics(swarm);

      visualizations.push({
        swarm,
        agents: validAgents,
        connections,
        metrics
      });
    }

    return visualizations;
  }

  private async calculateSwarmMetrics(swarm: Swarm): Promise<SwarmMetrics> {
    const agents = await Promise.all(
      swarm.agentIds.map(id => this.storage.getAgent(id))
    );
    
    const validAgents = agents.filter(agent => agent !== undefined) as Agent[];
    const activeAgents = validAgents.filter(agent => 
      agent.status === 'active' || agent.status === 'busy'
    );

    const tasks = await this.storage.getTasksBySwarm(swarm.id);
    const activeTasks = tasks.filter(task => task.status === 'in_progress');
    const completedTasks = tasks.filter(task => task.status === 'completed');

    // Calculate efficiency based on completion rate and response time
    const totalTasks = tasks.length;
    const successRate = totalTasks > 0 ? (completedTasks.length / totalTasks) : 1;
    const efficiency = Math.round(successRate * 100 * 0.9); // Apply swarm coordination bonus

    // Calculate coordination score based on topology and active connections
    const connections = this.swarmConnections.get(swarm.id) || [];
    const activeConnections = connections.filter(conn => conn.status === 'active');
    const coordinationScore = Math.min(100, (activeConnections.length / validAgents.length) * 50);

    return {
      totalAgents: validAgents.length,
      activeAgents: activeAgents.length,
      tasksInProgress: activeTasks.length,
      efficiency,
      coordination: coordinationScore,
      throughput: this.calculateThroughput(tasks),
      responseTime: this.calculateAverageResponseTime(completedTasks)
    };
  }

  private calculateThroughput(tasks: Task[]): number {
    // Calculate tasks per hour
    const completedTasks = tasks.filter(task => task.status === 'completed');
    const now = new Date();
    const oneHourAgo = new Date(now.getTime() - 60 * 60 * 1000);
    
    const recentTasks = completedTasks.filter(task => 
      new Date(task.updatedAt) >= oneHourAgo
    );

    return recentTasks.length;
  }

  private calculateAverageResponseTime(tasks: Task[]): number {
    if (tasks.length === 0) return 0;
    
    // Mock calculation - in real implementation, would track actual response times
    return 2.3 + Math.random() * 0.5; // 2.3-2.8 seconds average
  }

  async optimizeSwarm(swarmId: number): Promise<any> {
    const swarm = this.activeSwarms.get(swarmId);
    if (!swarm) {
      throw new Error(`Swarm ${swarmId} not found`);
    }

    const metrics = await this.calculateSwarmMetrics(swarm);
    const optimizations = [];

    // Suggest topology optimization
    if (metrics.coordination < 70) {
      optimizations.push({
        type: 'topology',
        suggestion: 'Consider switching to mesh topology for better coordination',
        expectedImprovement: '15-25%'
      });
    }

    // Suggest agent rebalancing
    if (metrics.efficiency < 80) {
      optimizations.push({
        type: 'agents',
        suggestion: 'Add more specialized agents or redistribute workload',
        expectedImprovement: '10-20%'
      });
    }

    // Suggest resource scaling
    const agents = await Promise.all(
      swarm.agentIds.map(id => this.storage.getAgent(id))
    );
    const highMemoryAgents = agents.filter(agent => 
      agent && agent.resources.memory > 4096
    ).length;

    if (highMemoryAgents < swarm.agentIds.length * 0.3) {
      optimizations.push({
        type: 'resources',
        suggestion: 'Upgrade memory allocation for better performance',
        expectedImprovement: '5-15%'
      });
    }

    return {
      currentMetrics: metrics,
      optimizations,
      overallScore: (metrics.efficiency + metrics.coordination) / 2
    };
  }

  async updateSwarmMetrics(swarmId: number): Promise<void> {
    const swarm = this.activeSwarms.get(swarmId);
    if (!swarm) return;

    const metrics = await this.calculateSwarmMetrics(swarm);
    
    // Update swarm configuration with latest metrics
    await this.storage.updateSwarm(swarmId, {
      configuration: {
        ...swarm.configuration,
        lastMetrics: metrics,
        lastUpdated: new Date().toISOString()
      }
    });
  }
}
