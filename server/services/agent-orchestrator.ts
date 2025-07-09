import { storage, type IStorage } from "../storage";
import type { Agent, Task, InsertTask } from "@shared/schema";

export class AgentOrchestrator {
  private storage: IStorage;
  private activeAgents: Map<number, Agent> = new Map();
  private taskQueue: Task[] = [];

  constructor(storage: IStorage) {
    this.storage = storage;
  }

  async initializeAgent(agent: Agent): Promise<void> {
    this.activeAgents.set(agent.id, agent);
    console.log(`Agent ${agent.name} (${agent.type}) initialized`);
  }

  async assignTask(task: Task): Promise<void> {
    // Find the best agent for this task based on type and capabilities
    const suitableAgents = Array.from(this.activeAgents.values()).filter(agent => {
      return agent.status === 'idle' && this.isAgentSuitableForTask(agent, task);
    });

    if (suitableAgents.length > 0) {
      // Select the most suitable agent (simple scoring for now)
      const bestAgent = this.selectBestAgent(suitableAgents, task);
      
      // Assign the task
      await this.storage.updateTask(task.id, {
        assignedAgentId: bestAgent.id,
        status: 'in_progress'
      });

      // Update agent status
      await this.storage.updateAgent(bestAgent.id, {
        status: 'busy'
      });

      console.log(`Task ${task.id} assigned to agent ${bestAgent.name}`);
    } else {
      // Add to queue if no agents available
      this.taskQueue.push(task);
      console.log(`Task ${task.id} queued - no suitable agents available`);
    }
  }

  private isAgentSuitableForTask(agent: Agent, task: Task): boolean {
    // Match agent type to task type
    const typeCompatibility = {
      'coding': ['coder', 'coordinator'],
      'testing': ['tester', 'coordinator'],
      'research': ['researcher', 'analyst', 'coordinator'],
      'analysis': ['analyst', 'researcher', 'coordinator'],
      'security': ['security', 'coordinator'],
      'deployment': ['devops', 'coordinator']
    };

    const compatibleTypes = typeCompatibility[task.type as keyof typeof typeCompatibility] || ['coordinator'];
    return compatibleTypes.includes(agent.type);
  }

  private selectBestAgent(agents: Agent[], task: Task): Agent {
    // Simple scoring based on capabilities match and resource availability
    return agents.reduce((best, current) => {
      const currentScore = this.calculateAgentScore(current, task);
      const bestScore = this.calculateAgentScore(best, task);
      return currentScore > bestScore ? current : best;
    });
  }

  private calculateAgentScore(agent: Agent, task: Task): number {
    let score = 0;
    
    // Base score for agent type match
    if (agent.type === task.type) score += 10;
    
    // Score for capability matches
    const taskRequirements = task.requirements || [];
    const matchingCapabilities = agent.capabilities.filter(cap => 
      taskRequirements.some(req => req.toLowerCase().includes(cap.toLowerCase()))
    );
    score += matchingCapabilities.length * 5;
    
    // Resource availability score
    if (agent.resources.compute === 'high') score += 3;
    if (agent.resources.memory > 2048) score += 2;
    
    return score;
  }

  async getSystemMetrics() {
    const allAgents = await this.storage.getAgentsByUser(1); // TODO: Get from auth
    const allTasks = await this.storage.getTasksByUser(1);
    
    const activeAgents = allAgents.filter(a => a.status === 'active' || a.status === 'busy');
    const completedTasks = allTasks.filter(t => t.status === 'completed');
    const runningTasks = allTasks.filter(t => t.status === 'in_progress');

    return {
      totalAgents: allAgents.length,
      activeAgents: activeAgents.length,
      uptime: "99.9%", // Mock for now
      performance: "4.4x", // Mock performance improvement
      tasksCompleted: completedTasks.length,
      tasksRunning: runningTasks.length,
      neuralModels: 27 // Mock for now
    };
  }

  async getPerformanceAnalytics(userId: number) {
    const tasks = await this.storage.getTasksByUser(userId);
    const agents = await this.storage.getAgentsByUser(userId);

    const completedTasks = tasks.filter(t => t.status === 'completed');
    const failedTasks = tasks.filter(t => t.status === 'failed');
    const totalTasks = tasks.length;

    const successRate = totalTasks > 0 ? (completedTasks.length / totalTasks) * 100 : 0;
    
    return {
      tasksCompleted: completedTasks.length,
      successRate: Math.round(successRate * 10) / 10,
      avgTime: 2.3, // Mock average time
      memoryUsed: 1.2, // Mock memory usage
      efficiency: 340, // Mock efficiency percentage
      agentUtilization: 87.5,
      errorRate: Math.round(((failedTasks.length / totalTasks) * 100) * 10) / 10
    };
  }

  async processTaskQueue(): Promise<void> {
    while (this.taskQueue.length > 0) {
      const task = this.taskQueue.shift();
      if (task) {
        await this.assignTask(task);
      }
    }
  }

  async updateAgentStatus(agentId: number, status: Agent['status']): Promise<void> {
    await this.storage.updateAgent(agentId, { status });
    
    // If agent becomes idle, process queue
    if (status === 'idle') {
      await this.processTaskQueue();
    }
  }
}
