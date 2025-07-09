import { 
  users, agents, swarms, tasks, projects, memories, neuralModels, collaborations,
  type User, type InsertUser, type Agent, type InsertAgent, 
  type Swarm, type InsertSwarm, type Task, type InsertTask,
  type Project, type InsertProject, type Memory, type InsertMemory,
  type NeuralModel, type InsertNeuralModel, type Collaboration, type InsertCollaboration
} from "@shared/schema";

export interface IStorage {
  // User management
  getUser(id: number): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  getUserByEmail(email: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  updateUser(id: number, updates: Partial<User>): Promise<User | undefined>;

  // Agent management
  getAgent(id: number): Promise<Agent | undefined>;
  getAgentsByUser(userId: number): Promise<Agent[]>;
  getAgentsByType(type: string): Promise<Agent[]>;
  createAgent(agent: InsertAgent): Promise<Agent>;
  updateAgent(id: number, updates: Partial<Agent>): Promise<Agent | undefined>;
  deleteAgent(id: number): Promise<boolean>;

  // Swarm management
  getSwarm(id: number): Promise<Swarm | undefined>;
  getSwarmsByUser(userId: number): Promise<Swarm[]>;
  createSwarm(swarm: InsertSwarm): Promise<Swarm>;
  updateSwarm(id: number, updates: Partial<Swarm>): Promise<Swarm | undefined>;
  deleteSwarm(id: number): Promise<boolean>;

  // Task management
  getTask(id: number): Promise<Task | undefined>;
  getTasksByUser(userId: number): Promise<Task[]>;
  getTasksByAgent(agentId: number): Promise<Task[]>;
  getTasksBySwarm(swarmId: number): Promise<Task[]>;
  createTask(task: InsertTask): Promise<Task>;
  updateTask(id: number, updates: Partial<Task>): Promise<Task | undefined>;
  deleteTask(id: number): Promise<boolean>;

  // Project management
  getProject(id: number): Promise<Project | undefined>;
  getProjectsByUser(userId: number): Promise<Project[]>;
  createProject(project: InsertProject): Promise<Project>;
  updateProject(id: number, updates: Partial<Project>): Promise<Project | undefined>;
  deleteProject(id: number): Promise<boolean>;

  // Memory management
  getMemory(key: string, namespace: string, userId: number): Promise<Memory | undefined>;
  getMemoriesByNamespace(namespace: string, userId: number): Promise<Memory[]>;
  getMemoriesByUser(userId: number): Promise<Memory[]>;
  createMemory(memory: InsertMemory): Promise<Memory>;
  updateMemory(id: number, updates: Partial<Memory>): Promise<Memory | undefined>;
  deleteMemory(id: number): Promise<boolean>;

  // Neural model management
  getNeuralModel(id: number): Promise<NeuralModel | undefined>;
  getNeuralModelsByUser(userId: number): Promise<NeuralModel[]>;
  createNeuralModel(model: InsertNeuralModel): Promise<NeuralModel>;
  updateNeuralModel(id: number, updates: Partial<NeuralModel>): Promise<NeuralModel | undefined>;
  deleteNeuralModel(id: number): Promise<boolean>;

  // Collaboration management
  getCollaborationsByProject(projectId: number): Promise<Collaboration[]>;
  getCollaborationsByUser(userId: number): Promise<Collaboration[]>;
  createCollaboration(collaboration: InsertCollaboration): Promise<Collaboration>;
  updateCollaboration(id: number, updates: Partial<Collaboration>): Promise<Collaboration | undefined>;
  deleteCollaboration(id: number): Promise<boolean>;
}

export class MemStorage implements IStorage {
  private users: Map<number, User> = new Map();
  private agents: Map<number, Agent> = new Map();
  private swarms: Map<number, Swarm> = new Map();
  private tasks: Map<number, Task> = new Map();
  private projects: Map<number, Project> = new Map();
  private memories: Map<number, Memory> = new Map();
  private neuralModels: Map<number, NeuralModel> = new Map();
  private collaborations: Map<number, Collaboration> = new Map();
  
  private currentUserId = 1;
  private currentAgentId = 1;
  private currentSwarmId = 1;
  private currentTaskId = 1;
  private currentProjectId = 1;
  private currentMemoryId = 1;
  private currentNeuralModelId = 1;
  private currentCollaborationId = 1;

  constructor() {
    this.seedData();
  }

  private seedData() {
    // Create demo user
    const demoUser: User = {
      id: 1,
      username: "alex_developer",
      email: "alex@example.com",
      password: "hashed_password",
      plan: "premium",
      createdAt: new Date(),
    };
    this.users.set(1, demoUser);
    this.currentUserId = 2;

    // Create demo agents
    const queenAgent: Agent = {
      id: 1,
      name: "Queen-Coordinator",
      type: "coordinator",
      status: "active",
      capabilities: ["task-orchestration", "resource-allocation", "decision-making"],
      personality: { leadership: "high", communication: "excellent", adaptability: "high" },
      resources: { memory: 4096, compute: "high" },
      userId: 1,
      createdAt: new Date(),
      updatedAt: new Date(),
    };

    const coderAgent: Agent = {
      id: 2,
      name: "Claude-Coder-01",
      type: "coder",
      status: "busy",
      capabilities: ["frontend-development", "backend-development", "api-design"],
      personality: { precision: "high", creativity: "medium", efficiency: "high" },
      resources: { memory: 2048, compute: "medium" },
      userId: 1,
      createdAt: new Date(),
      updatedAt: new Date(),
    };

    const testerAgent: Agent = {
      id: 3,
      name: "Test-Expert-02",
      type: "tester",
      status: "active",
      capabilities: ["unit-testing", "integration-testing", "qa-automation"],
      personality: { attention_to_detail: "very_high", thoroughness: "high" },
      resources: { memory: 1024, compute: "medium" },
      userId: 1,
      createdAt: new Date(),
      updatedAt: new Date(),
    };

    this.agents.set(1, queenAgent);
    this.agents.set(2, coderAgent);
    this.agents.set(3, testerAgent);
    this.currentAgentId = 4;

    // Create demo swarm
    const demoSwarm: Swarm = {
      id: 1,
      name: "Development Swarm",
      description: "Full-stack development coordination",
      topology: "hierarchical",
      status: "active",
      queenAgentId: 1,
      agentIds: [1, 2, 3],
      configuration: { maxConcurrentTasks: 5, priority: "high" },
      userId: 1,
      createdAt: new Date(),
      updatedAt: new Date(),
    };
    this.swarms.set(1, demoSwarm);
    this.currentSwarmId = 2;

    // Create demo tasks
    const tasks = [
      {
        id: 1,
        title: "Build REST API",
        description: "Create RESTful API endpoints for user management",
        type: "coding",
        status: "in_progress",
        priority: "high",
        progress: 65,
        assignedAgentId: 2,
        swarmId: 1,
        requirements: ["Express.js", "TypeScript", "Authentication"],
        results: {},
        userId: 1,
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        id: 2,
        title: "Unit Tests",
        description: "Write comprehensive unit tests for API endpoints",
        type: "testing",
        status: "in_progress",
        priority: "medium",
        progress: 90,
        assignedAgentId: 3,
        swarmId: 1,
        requirements: ["Jest", "Supertest", "Coverage"],
        results: {},
        userId: 1,
        createdAt: new Date(),
        updatedAt: new Date(),
      }
    ];

    tasks.forEach(task => this.tasks.set(task.id, task as Task));
    this.currentTaskId = 3;
  }

  // User methods
  async getUser(id: number): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(user => user.username === username);
  }

  async getUserByEmail(email: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(user => user.email === email);
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const id = this.currentUserId++;
    const user: User = { 
      ...insertUser,
      plan: insertUser.plan || 'free',
      id, 
      createdAt: new Date() 
    };
    this.users.set(id, user);
    return user;
  }

  async updateUser(id: number, updates: Partial<User>): Promise<User | undefined> {
    const user = this.users.get(id);
    if (!user) return undefined;
    const updatedUser = { ...user, ...updates };
    this.users.set(id, updatedUser);
    return updatedUser;
  }

  // Agent methods
  async getAgent(id: number): Promise<Agent | undefined> {
    return this.agents.get(id);
  }

  async getAgentsByUser(userId: number): Promise<Agent[]> {
    return Array.from(this.agents.values()).filter(agent => agent.userId === userId);
  }

  async getAgentsByType(type: string): Promise<Agent[]> {
    return Array.from(this.agents.values()).filter(agent => agent.type === type);
  }

  async createAgent(insertAgent: InsertAgent): Promise<Agent> {
    const id = this.currentAgentId++;
    const agent: Agent = {
      ...insertAgent,
      status: insertAgent.status || 'idle',
      capabilities: insertAgent.capabilities || [],
      personality: insertAgent.personality || {},
      resources: insertAgent.resources || { memory: 0, compute: 'low' },
      id,
      createdAt: new Date(),
      updatedAt: new Date(),
    };
    this.agents.set(id, agent);
    return agent;
  }

  async updateAgent(id: number, updates: Partial<Agent>): Promise<Agent | undefined> {
    const agent = this.agents.get(id);
    if (!agent) return undefined;
    const updatedAgent = { ...agent, ...updates, updatedAt: new Date() };
    this.agents.set(id, updatedAgent);
    return updatedAgent;
  }

  async deleteAgent(id: number): Promise<boolean> {
    return this.agents.delete(id);
  }

  // Swarm methods
  async getSwarm(id: number): Promise<Swarm | undefined> {
    return this.swarms.get(id);
  }

  async getSwarmsByUser(userId: number): Promise<Swarm[]> {
    return Array.from(this.swarms.values()).filter(swarm => swarm.userId === userId);
  }

  async createSwarm(insertSwarm: InsertSwarm): Promise<Swarm> {
    const id = this.currentSwarmId++;
    const swarm: Swarm = {
      ...insertSwarm,
      description: insertSwarm.description ?? null,
      status: insertSwarm.status || 'idle',
      topology: insertSwarm.topology || 'hierarchical',
      queenAgentId: insertSwarm.queenAgentId ?? null,
      agentIds: insertSwarm.agentIds || [],
      configuration: insertSwarm.configuration || {},
      id,
      createdAt: new Date(),
      updatedAt: new Date(),
    };
    this.swarms.set(id, swarm);
    return swarm;
  }

  async updateSwarm(id: number, updates: Partial<Swarm>): Promise<Swarm | undefined> {
    const swarm = this.swarms.get(id);
    if (!swarm) return undefined;
    const updatedSwarm = { ...swarm, ...updates, updatedAt: new Date() };
    this.swarms.set(id, updatedSwarm);
    return updatedSwarm;
  }

  async deleteSwarm(id: number): Promise<boolean> {
    return this.swarms.delete(id);
  }

  // Task methods
  async getTask(id: number): Promise<Task | undefined> {
    return this.tasks.get(id);
  }

  async getTasksByUser(userId: number): Promise<Task[]> {
    return Array.from(this.tasks.values()).filter(task => task.userId === userId);
  }

  async getTasksByAgent(agentId: number): Promise<Task[]> {
    return Array.from(this.tasks.values()).filter(task => task.assignedAgentId === agentId);
  }

  async getTasksBySwarm(swarmId: number): Promise<Task[]> {
    return Array.from(this.tasks.values()).filter(task => task.swarmId === swarmId);
  }

  async createTask(insertTask: InsertTask): Promise<Task> {
    const id = this.currentTaskId++;
    const task: Task = {
      ...insertTask,
      description: insertTask.description ?? null,
      status: insertTask.status || 'pending',
      priority: insertTask.priority || 'medium',
      progress: insertTask.progress || 0,
      assignedAgentId: insertTask.assignedAgentId ?? null,
      swarmId: insertTask.swarmId ?? null,
      requirements: insertTask.requirements || [],
      results: insertTask.results || {},
      id,
      createdAt: new Date(),
      updatedAt: new Date(),
    };
    this.tasks.set(id, task);
    return task;
  }

  async updateTask(id: number, updates: Partial<Task>): Promise<Task | undefined> {
    const task = this.tasks.get(id);
    if (!task) return undefined;
    const updatedTask = { ...task, ...updates, updatedAt: new Date() };
    this.tasks.set(id, updatedTask);
    return updatedTask;
  }

  async deleteTask(id: number): Promise<boolean> {
    return this.tasks.delete(id);
  }

  // Project methods
  async getProject(id: number): Promise<Project | undefined> {
    return this.projects.get(id);
  }

  async getProjectsByUser(userId: number): Promise<Project[]> {
    return Array.from(this.projects.values()).filter(project => project.userId === userId);
  }

  async createProject(insertProject: InsertProject): Promise<Project> {
    const id = this.currentProjectId++;
    const project: Project = {
      ...insertProject,
      template: insertProject.template ?? null,
      description: insertProject.description ?? null,
      status: insertProject.status || 'planning',
      configuration: insertProject.configuration || {},
      swarmId: insertProject.swarmId ?? null,
      repository: insertProject.repository ?? null,
      id,
      createdAt: new Date(),
      updatedAt: new Date(),
    };
    this.projects.set(id, project);
    return project;
  }

  async updateProject(id: number, updates: Partial<Project>): Promise<Project | undefined> {
    const project = this.projects.get(id);
    if (!project) return undefined;
    const updatedProject = { ...project, ...updates, updatedAt: new Date() };
    this.projects.set(id, updatedProject);
    return updatedProject;
  }

  async deleteProject(id: number): Promise<boolean> {
    return this.projects.delete(id);
  }

  // Memory methods
  async getMemory(key: string, namespace: string, userId: number): Promise<Memory | undefined> {
    return Array.from(this.memories.values()).find(
      memory => memory.key === key && memory.namespace === namespace && memory.userId === userId
    );
  }

  async getMemoriesByNamespace(namespace: string, userId: number): Promise<Memory[]> {
    return Array.from(this.memories.values()).filter(
      memory => memory.namespace === namespace && memory.userId === userId
    );
  }

  async getMemoriesByUser(userId: number): Promise<Memory[]> {
    return Array.from(this.memories.values()).filter(memory => memory.userId === userId);
  }

  async createMemory(insertMemory: InsertMemory): Promise<Memory> {
    const id = this.currentMemoryId++;
    const memory: Memory = {
      ...insertMemory,
      type: insertMemory.type || 'data',
      namespace: insertMemory.namespace || 'default',
      expiry: insertMemory.expiry ?? null,
      id,
      createdAt: new Date(),
      updatedAt: new Date(),
    };
    this.memories.set(id, memory);
    return memory;
  }

  async updateMemory(id: number, updates: Partial<Memory>): Promise<Memory | undefined> {
    const memory = this.memories.get(id);
    if (!memory) return undefined;
    const updatedMemory = { ...memory, ...updates, updatedAt: new Date() };
    this.memories.set(id, updatedMemory);
    return updatedMemory;
  }

  async deleteMemory(id: number): Promise<boolean> {
    return this.memories.delete(id);
  }

  // Neural model methods
  async getNeuralModel(id: number): Promise<NeuralModel | undefined> {
    return this.neuralModels.get(id);
  }

  async getNeuralModelsByUser(userId: number): Promise<NeuralModel[]> {
    return Array.from(this.neuralModels.values()).filter(model => model.userId === userId);
  }

  async createNeuralModel(insertModel: InsertNeuralModel): Promise<NeuralModel> {
    const id = this.currentNeuralModelId++;
    const model: NeuralModel = {
      ...insertModel,
      accuracy: insertModel.accuracy || 0.0,
      trainingEpochs: insertModel.trainingEpochs || 0,
      isActive: insertModel.isActive || false,
      id,
      createdAt: new Date(),
      updatedAt: new Date(),
    };
    this.neuralModels.set(id, model);
    return model;
  }

  async updateNeuralModel(id: number, updates: Partial<NeuralModel>): Promise<NeuralModel | undefined> {
    const model = this.neuralModels.get(id);
    if (!model) return undefined;
    const updatedModel = { ...model, ...updates, updatedAt: new Date() };
    this.neuralModels.set(id, updatedModel);
    return updatedModel;
  }

  async deleteNeuralModel(id: number): Promise<boolean> {
    return this.neuralModels.delete(id);
  }

  // Collaboration methods
  async getCollaborationsByProject(projectId: number): Promise<Collaboration[]> {
    return Array.from(this.collaborations.values()).filter(collab => collab.projectId === projectId);
  }

  async getCollaborationsByUser(userId: number): Promise<Collaboration[]> {
    return Array.from(this.collaborations.values()).filter(collab => collab.userId === userId);
  }

  async createCollaboration(insertCollaboration: InsertCollaboration): Promise<Collaboration> {
    const id = this.currentCollaborationId++;
    const collaboration: Collaboration = {
      ...insertCollaboration,
      role: insertCollaboration.role || 'member',
      isActive: insertCollaboration.isActive || true,
      lastActivity: insertCollaboration.lastActivity || new Date(),
      id,
      createdAt: new Date(),
    };
    this.collaborations.set(id, collaboration);
    return collaboration;
  }

  async updateCollaboration(id: number, updates: Partial<Collaboration>): Promise<Collaboration | undefined> {
    const collaboration = this.collaborations.get(id);
    if (!collaboration) return undefined;
    const updatedCollaboration = { ...collaboration, ...updates };
    this.collaborations.set(id, updatedCollaboration);
    return updatedCollaboration;
  }

  async deleteCollaboration(id: number): Promise<boolean> {
    return this.collaborations.delete(id);
  }
}

export const storage = new MemStorage();
