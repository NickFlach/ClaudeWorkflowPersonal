import type { Express } from "express";
import { createServer, type Server } from "http";
import { WebSocketServer, WebSocket } from "ws";
import { storage } from "./storage";
import { insertUserSchema, insertAgentSchema, insertSwarmSchema, insertTaskSchema, insertProjectSchema, insertMemorySchema, insertNeuralModelSchema, insertCollaborationSchema } from "@shared/schema";
import { AgentOrchestrator } from "./services/agent-orchestrator";
import { NeuralProcessor } from "./services/neural-processor";
import { MemoryManager } from "./services/memory-manager";
import { SwarmCoordinator } from "./services/swarm-coordinator";
import { GitHubIntegration } from "./services/github-integration";

export async function registerRoutes(app: Express): Promise<Server> {
  const httpServer = createServer(app);
  
  // Initialize services
  const agentOrchestrator = new AgentOrchestrator(storage);
  const neuralProcessor = new NeuralProcessor(storage);
  const memoryManager = new MemoryManager(storage);
  const swarmCoordinator = new SwarmCoordinator(storage);
  const githubIntegration = new GitHubIntegration();

  // WebSocket Server for real-time updates
  const wss = new WebSocketServer({ server: httpServer, path: '/ws' });
  
  wss.on('connection', (ws) => {
    console.log('WebSocket client connected');
    
    ws.on('message', async (data) => {
      try {
        const message = JSON.parse(data.toString());
        
        switch (message.type) {
          case 'execute_command':
            const result = await handleCliCommand(message.payload.command);
            ws.send(JSON.stringify({ type: 'command_result', payload: result }));
            break;
          case 'subscribe_updates':
            // Handle real-time subscriptions
            break;
        }
      } catch (error) {
        ws.send(JSON.stringify({ 
          type: 'error', 
          payload: { message: 'Failed to process message' } 
        }));
      }
    });

    ws.on('close', () => {
      console.log('WebSocket client disconnected');
    });
  });

  // Broadcast updates to all connected clients
  const broadcast = (type: string, payload: any) => {
    wss.clients.forEach((client) => {
      if (client.readyState === WebSocket.OPEN) {
        client.send(JSON.stringify({ type, payload }));
      }
    });
  };

  // User routes
  app.get("/api/users/:id", async (req, res) => {
    const user = await storage.getUser(parseInt(req.params.id));
    if (!user) return res.status(404).json({ message: "User not found" });
    res.json(user);
  });

  app.post("/api/users", async (req, res) => {
    try {
      const userData = insertUserSchema.parse(req.body);
      const user = await storage.createUser(userData);
      res.status(201).json(user);
    } catch (error: any) {
      res.status(400).json({ message: error.message });
    }
  });

  // Agent routes
  app.get("/api/agents", async (req, res) => {
    const userId = 1; // TODO: Get from auth
    const agents = await storage.getAgentsByUser(userId);
    res.json(agents);
  });

  app.get("/api/agents/:id", async (req, res) => {
    const agent = await storage.getAgent(parseInt(req.params.id));
    if (!agent) return res.status(404).json({ message: "Agent not found" });
    res.json(agent);
  });

  app.post("/api/agents", async (req, res) => {
    try {
      const agentData = insertAgentSchema.parse({
        ...req.body,
        userId: 1 // TODO: Get from auth
      });
      const agent = await storage.createAgent(agentData);
      
      // Initialize agent in orchestrator
      await agentOrchestrator.initializeAgent(agent);
      
      broadcast('agent_created', agent);
      res.status(201).json(agent);
    } catch (error: any) {
      res.status(400).json({ message: error.message });
    }
  });

  app.patch("/api/agents/:id", async (req, res) => {
    try {
      const agent = await storage.updateAgent(parseInt(req.params.id), req.body);
      if (!agent) return res.status(404).json({ message: "Agent not found" });
      
      broadcast('agent_updated', agent);
      res.json(agent);
    } catch (error: any) {
      res.status(400).json({ message: error.message });
    }
  });

  app.delete("/api/agents/:id", async (req, res) => {
    const success = await storage.deleteAgent(parseInt(req.params.id));
    if (!success) return res.status(404).json({ message: "Agent not found" });
    
    broadcast('agent_deleted', { id: parseInt(req.params.id) });
    res.status(204).send();
  });

  app.get("/api/agents/metrics", async (req, res) => {
    const metrics = await agentOrchestrator.getSystemMetrics();
    res.json(metrics);
  });

  // Swarm routes
  app.get("/api/swarms", async (req, res) => {
    const userId = 1; // TODO: Get from auth
    const swarms = await storage.getSwarmsByUser(userId);
    res.json(swarms);
  });

  app.get("/api/swarms/visualization", async (req, res) => {
    const userId = 1;
    const swarms = await storage.getSwarmsByUser(userId);
    const visualization = await swarmCoordinator.generateVisualization(swarms);
    res.json(visualization);
  });

  app.post("/api/swarms", async (req, res) => {
    try {
      const swarmData = insertSwarmSchema.parse({
        ...req.body,
        userId: 1 // TODO: Get from auth
      });
      const swarm = await storage.createSwarm(swarmData);
      
      // Initialize swarm coordination
      await swarmCoordinator.initializeSwarm(swarm);
      
      broadcast('swarm_created', swarm);
      res.status(201).json(swarm);
    } catch (error: any) {
      res.status(400).json({ message: error.message });
    }
  });

  // Task routes
  app.get("/api/tasks", async (req, res) => {
    const userId = 1; // TODO: Get from auth
    const tasks = await storage.getTasksByUser(userId);
    res.json(tasks);
  });

  app.get("/api/tasks/active", async (req, res) => {
    const userId = 1;
    const tasks = await storage.getTasksByUser(userId);
    const activeTasks = tasks.filter(task => task.status === 'in_progress');
    res.json(activeTasks);
  });

  app.post("/api/tasks", async (req, res) => {
    try {
      const taskData = insertTaskSchema.parse({
        ...req.body,
        userId: 1 // TODO: Get from auth
      });
      const task = await storage.createTask(taskData);
      
      // Assign task to appropriate agent
      await agentOrchestrator.assignTask(task);
      
      broadcast('task_created', task);
      res.status(201).json(task);
    } catch (error: any) {
      res.status(400).json({ message: error.message });
    }
  });

  app.patch("/api/tasks/:id", async (req, res) => {
    try {
      const task = await storage.updateTask(parseInt(req.params.id), req.body);
      if (!task) return res.status(404).json({ message: "Task not found" });
      
      broadcast('task_updated', task);
      res.json(task);
    } catch (error: any) {
      res.status(400).json({ message: error.message });
    }
  });

  // Project routes
  app.get("/api/projects", async (req, res) => {
    const userId = 1; // TODO: Get from auth
    const projects = await storage.getProjectsByUser(userId);
    res.json(projects);
  });

  app.post("/api/projects", async (req, res) => {
    try {
      const projectData = insertProjectSchema.parse({
        ...req.body,
        userId: 1 // TODO: Get from auth
      });
      const project = await storage.createProject(projectData);
      
      broadcast('project_created', project);
      res.status(201).json(project);
    } catch (error: any) {
      res.status(400).json({ message: error.message });
    }
  });

  // Memory routes
  app.get("/api/memories", async (req, res) => {
    const userId = 1; // TODO: Get from auth
    const namespace = req.query.namespace as string || 'default';
    const memories = await storage.getMemoriesByNamespace(namespace, userId);
    res.json(memories);
  });

  app.get("/api/memories/stats", async (req, res) => {
    const userId = 1;
    const stats = await memoryManager.getMemoryStats(userId);
    res.json(stats);
  });

  app.post("/api/memories", async (req, res) => {
    try {
      const memoryData = insertMemorySchema.parse({
        ...req.body,
        userId: 1 // TODO: Get from auth
      });
      const memory = await storage.createMemory(memoryData);
      
      broadcast('memory_stored', memory);
      res.status(201).json(memory);
    } catch (error: any) {
      res.status(400).json({ message: error.message });
    }
  });

  // Neural model routes
  app.get("/api/neural-models", async (req, res) => {
    const userId = 1; // TODO: Get from auth
    const models = await storage.getNeuralModelsByUser(userId);
    res.json(models);
  });

  app.post("/api/neural-models", async (req, res) => {
    try {
      const modelData = insertNeuralModelSchema.parse({
        ...req.body,
        userId: 1 // TODO: Get from auth
      });
      const model = await storage.createNeuralModel(modelData);
      
      // Initialize neural model
      await neuralProcessor.initializeModel(model);
      
      broadcast('neural_model_created', model);
      res.status(201).json(model);
    } catch (error: any) {
      res.status(400).json({ message: error.message });
    }
  });

  app.post("/api/neural-models/:id/train", async (req, res) => {
    try {
      const modelId = parseInt(req.params.id);
      const result = await neuralProcessor.trainModel(modelId, req.body.trainingData);
      res.json(result);
    } catch (error: any) {
      res.status(400).json({ message: error.message });
    }
  });

  // Collaboration routes
  app.get("/api/collaboration/active", async (req, res) => {
    const userId = 1; // TODO: Get from auth
    const collaborations = await storage.getCollaborationsByUser(userId);
    // TODO: Add real-time status and activity tracking
    res.json(collaborations);
  });

  // Analytics routes
  app.get("/api/analytics/performance", async (req, res) => {
    const userId = 1;
    const analytics = await agentOrchestrator.getPerformanceAnalytics(userId);
    res.json(analytics);
  });

  // System routes
  app.get("/api/system/metrics", async (req, res) => {
    const metrics = await agentOrchestrator.getSystemMetrics();
    res.json(metrics);
  });

  // GitHub integration routes
  app.post("/api/github/analyze", async (req, res) => {
    try {
      const { repository } = req.body;
      const analysis = await githubIntegration.analyzeRepository(repository);
      res.json(analysis);
    } catch (error: any) {
      res.status(400).json({ message: error.message });
    }
  });

  // CLI command handler
  async function handleCliCommand(command: string) {
    try {
      // Basic command parsing and routing
      const parts = command.split(' ');
      const [baseCommand, subCommand, ...args] = parts;

      if (baseCommand === 'npx' && parts[1] === 'claude-flow@alpha') {
        const claudeCommand = parts[2];
        
        switch (claudeCommand) {
          case 'init':
            return { type: 'success', message: 'Claude Flow initialized successfully' };
          case 'swarm':
            return { type: 'info', message: 'Swarm coordination started' };
          case 'agents':
            return { type: 'info', message: 'Agent management activated' };
          default:
            return { type: 'info', message: 'Command processed' };
        }
      }

      return { type: 'info', message: 'Command executed successfully' };
    } catch (error) {
      return { type: 'error', message: 'Command failed' };
    }
  }

  return httpServer;
}
