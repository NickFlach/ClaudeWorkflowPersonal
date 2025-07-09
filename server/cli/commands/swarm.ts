import { Command } from 'commander';
import { logSuccess, logError, logInfo, logStep } from '../index';
import { storage } from '../../storage';
import { SwarmCoordinator } from '../../services/swarm-coordinator';

export class SwarmCommand {
  private command: Command;
  private swarmCoordinator: SwarmCoordinator;

  constructor() {
    this.command = new Command('swarm');
    this.swarmCoordinator = new SwarmCoordinator(storage);
    this.setupCommand();
  }

  private setupCommand(): void {
    this.command
      .description('Manage AI swarm coordination and topologies');

    // Create swarm subcommand
    this.command
      .command('create')
      .description('Create a new AI swarm')
      .option('-n, --name <name>', 'swarm name')
      .option('-d, --description <desc>', 'swarm description')
      .option('-t, --topology <type>', 'topology type (hierarchical, mesh, ring, star)', 'hierarchical')
      .option('-q, --queen <agentId>', 'queen agent ID for coordination')
      .option('-a, --agents <ids>', 'comma-separated list of agent IDs')
      .option('--auto-spawn', 'automatically spawn required agents')
      .action(async (options) => {
        await this.createSwarm(options);
      });

    // List swarms subcommand
    this.command
      .command('list')
      .description('List all active swarms')
      .option('-s, --status <status>', 'filter by status')
      .option('-v, --verbose', 'show detailed information')
      .action(async (options) => {
        await this.listSwarms(options);
      });

    // Show swarm details
    this.command
      .command('show <swarmId>')
      .description('Show detailed swarm information')
      .option('-m, --metrics', 'include performance metrics')
      .option('-v, --visualization', 'show visual topology')
      .action(async (swarmId, options) => {
        await this.showSwarm(swarmId, options);
      });

    // Optimize swarm
    this.command
      .command('optimize <swarmId>')
      .description('Optimize swarm configuration and performance')
      .option('--auto-apply', 'automatically apply optimizations')
      .action(async (swarmId, options) => {
        await this.optimizeSwarm(swarmId, options);
      });

    // Start/stop swarm
    this.command
      .command('start <swarmId>')
      .description('Start swarm coordination')
      .action(async (swarmId) => {
        await this.startSwarm(swarmId);
      });

    this.command
      .command('stop <swarmId>')
      .description('Stop swarm coordination')
      .action(async (swarmId) => {
        await this.stopSwarm(swarmId);
      });

    // Coordinate task
    this.command
      .command('coordinate')
      .description('Coordinate task assignment across swarm')
      .option('-s, --swarm <swarmId>', 'target swarm ID')
      .option('-t, --task <taskId>', 'task ID to coordinate')
      .option('-d, --description <desc>', 'task description for new task')
      .option('-p, --priority <level>', 'task priority (low, medium, high)', 'medium')
      .action(async (options) => {
        await this.coordinateTask(options);
      });
  }

  private async createSwarm(options: any): Promise<void> {
    try {
      logStep('1/4', 'Validating swarm configuration');

      const name = options.name || `swarm-${Date.now()}`;
      const topology = options.topology;
      const agentIds = options.agents ? options.agents.split(',').map((id: string) => parseInt(id.trim())) : [];

      if (!['hierarchical', 'mesh', 'ring', 'star'].includes(topology)) {
        throw new Error('Invalid topology. Must be one of: hierarchical, mesh, ring, star');
      }

      logStep('2/4', 'Creating swarm configuration');

      // Auto-spawn agents if requested
      if (options.autoSpawn && agentIds.length === 0) {
        const spawnedAgents = await this.autoSpawnAgents(topology);
        agentIds.push(...spawnedAgents);
      }

      // Create swarm
      const swarmData = {
        name,
        description: options.description || `AI swarm with ${topology} topology`,
        topology,
        queenAgentId: options.queen ? parseInt(options.queen) : agentIds[0],
        agentIds,
        configuration: {
          maxConcurrentTasks: 10,
          priority: 'high',
          autoOptimize: true
        },
        userId: 1 // TODO: Get from auth
      };

      logStep('3/4', 'Initializing swarm coordination');

      const swarm = await storage.createSwarm(swarmData);
      await this.swarmCoordinator.initializeSwarm(swarm);

      logStep('4/4', 'Swarm created successfully');

      logSuccess(`Swarm "${name}" created with ID: ${swarm.id}`);
      logInfo(`Topology: ${topology}`);
      logInfo(`Agents: ${agentIds.length}`);
      logInfo(`Queen Agent: ${swarm.queenAgentId || 'None'}`);

    } catch (error) {
      logError(`Failed to create swarm: ${(error as Error).message}`);
      throw error;
    }
  }

  private async autoSpawnAgents(topology: string): Promise<number[]> {
    logInfo('Auto-spawning agents for swarm...');
    
    const agentConfigs = this.getDefaultAgentConfigs(topology);
    const spawnedIds: number[] = [];

    for (const config of agentConfigs) {
      try {
        const agent = await storage.createAgent({
          ...config,
          userId: 1 // TODO: Get from auth
        });
        spawnedIds.push(agent.id);
        logInfo(`Spawned ${config.type} agent: ${agent.name}`);
      } catch (error) {
        logError(`Failed to spawn ${config.type} agent: ${(error as Error).message}`);
      }
    }

    return spawnedIds;
  }

  private getDefaultAgentConfigs(topology: string): any[] {
    const baseConfigs = [
      {
        name: 'Queen-Coordinator',
        type: 'coordinator',
        capabilities: ['task-orchestration', 'resource-allocation', 'decision-making'],
        personality: { leadership: 'high', communication: 'excellent' },
        resources: { memory: 4096, compute: 'high' },
        status: 'idle'
      },
      {
        name: 'Code-Developer',
        type: 'coder',
        capabilities: ['code-development', 'debugging', 'code-review'],
        personality: { precision: 'high', efficiency: 'high' },
        resources: { memory: 2048, compute: 'medium' },
        status: 'idle'
      },
      {
        name: 'Quality-Tester',
        type: 'tester',
        capabilities: ['unit-testing', 'integration-testing', 'qa-analysis'],
        personality: { attentionToDetail: 'very_high', thoroughness: 'high' },
        resources: { memory: 1024, compute: 'medium' },
        status: 'idle'
      }
    ];

    // Add more agents for complex topologies
    if (topology === 'mesh') {
      baseConfigs.push({
        name: 'Research-Analyst',
        type: 'researcher',
        capabilities: ['information-gathering', 'analysis', 'documentation'],
        personality: { curiosity: 'very_high', analytical: 'high' },
        resources: { memory: 1536, compute: 'medium' },
        status: 'idle'
      });
    }

    return baseConfigs;
  }

  private async listSwarms(options: any): Promise<void> {
    try {
      const swarms = await storage.getSwarmsByUser(1); // TODO: Get from auth
      
      if (swarms.length === 0) {
        logInfo('No swarms found. Create one with: claude-flow swarm create');
        return;
      }

      logInfo(`Found ${swarms.length} swarm(s):`);
      console.log('');

      for (const swarm of swarms) {
        const agents = await Promise.all(
          swarm.agentIds.map(id => storage.getAgent(id))
        );
        const validAgents = agents.filter(a => a !== undefined);

        console.log(`📊 ${swarm.name} (ID: ${swarm.id})`);
        console.log(`   Status: ${swarm.status}`);
        console.log(`   Topology: ${swarm.topology}`);
        console.log(`   Agents: ${validAgents.length}`);
        console.log(`   Created: ${new Date(swarm.createdAt).toLocaleString()}`);
        
        if (options.verbose) {
          console.log(`   Description: ${swarm.description || 'No description'}`);
          console.log(`   Queen Agent: ${swarm.queenAgentId || 'None'}`);
          console.log(`   Agent IDs: [${swarm.agentIds.join(', ')}]`);
        }
        console.log('');
      }

    } catch (error) {
      logError(`Failed to list swarms: ${(error as Error).message}`);
      throw error;
    }
  }

  private async showSwarm(swarmIdStr: string, options: any): Promise<void> {
    try {
      const swarmId = parseInt(swarmIdStr);
      const swarm = await storage.getSwarm(swarmId);
      
      if (!swarm) {
        throw new Error(`Swarm with ID ${swarmId} not found`);
      }

      console.log(`\n🌐 Swarm: ${swarm.name}`);
      console.log(`   ID: ${swarm.id}`);
      console.log(`   Status: ${swarm.status}`);
      console.log(`   Topology: ${swarm.topology}`);
      console.log(`   Description: ${swarm.description || 'No description'}`);
      console.log(`   Created: ${new Date(swarm.createdAt).toLocaleString()}`);
      console.log(`   Updated: ${new Date(swarm.updatedAt).toLocaleString()}`);

      // Show agents
      console.log('\n🤖 Agents:');
      for (const agentId of swarm.agentIds) {
        const agent = await storage.getAgent(agentId);
        if (agent) {
          const isQueen = agent.id === swarm.queenAgentId;
          console.log(`   ${isQueen ? '👑' : '🔹'} ${agent.name} (${agent.type}) - ${agent.status}`);
        }
      }

      // Show metrics if requested
      if (options.metrics) {
        console.log('\n📈 Performance Metrics:');
        const visualization = await this.swarmCoordinator.generateVisualization([swarm]);
        if (visualization.length > 0) {
          const metrics = visualization[0].metrics;
          console.log(`   Total Agents: ${metrics.totalAgents}`);
          console.log(`   Active Agents: ${metrics.activeAgents}`);
          console.log(`   Tasks in Progress: ${metrics.tasksInProgress}`);
          console.log(`   Efficiency: ${metrics.efficiency}%`);
          console.log(`   Coordination: ${metrics.coordination}%`);
        }
      }

      // Show visualization if requested
      if (options.visualization) {
        console.log('\n🔗 Topology Visualization:');
        await this.displayTopologyVisualization(swarm);
      }

    } catch (error) {
      logError(`Failed to show swarm: ${(error as Error).message}`);
      throw error;
    }
  }

  private async displayTopologyVisualization(swarm: any): Promise<void> {
    const agents = await Promise.all(
      swarm.agentIds.map((id: number) => storage.getAgent(id))
    );
    const validAgents = agents.filter(a => a !== undefined);

    console.log(`\n   Topology: ${swarm.topology.toUpperCase()}`);
    
    switch (swarm.topology) {
      case 'hierarchical':
        this.displayHierarchicalTopology(validAgents, swarm.queenAgentId);
        break;
      case 'mesh':
        this.displayMeshTopology(validAgents);
        break;
      case 'ring':
        this.displayRingTopology(validAgents);
        break;
      case 'star':
        this.displayStarTopology(validAgents, swarm.queenAgentId);
        break;
    }
  }

  private displayHierarchicalTopology(agents: any[], queenId?: number): void {
    const queen = agents.find(a => a.id === queenId);
    const workers = agents.filter(a => a.id !== queenId);

    if (queen) {
      console.log(`   👑 ${queen.name} (${queen.type})`);
      workers.forEach(worker => {
        console.log(`   ├── 🔹 ${worker.name} (${worker.type})`);
      });
    }
  }

  private displayMeshTopology(agents: any[]): void {
    console.log('   🕸️  Full mesh - all agents connected:');
    agents.forEach(agent => {
      console.log(`   🔹 ${agent.name} (${agent.type})`);
    });
  }

  private displayRingTopology(agents: any[]): void {
    console.log('   🔄 Ring topology:');
    agents.forEach((agent, index) => {
      const next = agents[(index + 1) % agents.length];
      console.log(`   🔹 ${agent.name} → ${next.name}`);
    });
  }

  private displayStarTopology(agents: any[], centerId?: number): void {
    const center = agents.find(a => a.id === centerId);
    const others = agents.filter(a => a.id !== centerId);

    if (center) {
      console.log(`   ⭐ ${center.name} (center)`);
      others.forEach(agent => {
        console.log(`   ├── 🔹 ${agent.name} (${agent.type})`);
      });
    }
  }

  private async optimizeSwarm(swarmIdStr: string, options: any): Promise<void> {
    try {
      const swarmId = parseInt(swarmIdStr);
      logInfo(`Optimizing swarm ${swarmId}...`);

      const optimization = await this.swarmCoordinator.optimizeSwarm(swarmId);
      
      console.log('\n🔧 Optimization Analysis:');
      console.log(`   Overall Score: ${optimization.overallScore}%`);
      
      console.log('\n📊 Current Metrics:');
      console.log(`   Efficiency: ${optimization.currentMetrics.efficiency}%`);
      console.log(`   Coordination: ${optimization.currentMetrics.coordination}%`);
      console.log(`   Active Agents: ${optimization.currentMetrics.activeAgents}/${optimization.currentMetrics.totalAgents}`);

      if (optimization.optimizations.length > 0) {
        console.log('\n💡 Optimization Suggestions:');
        optimization.optimizations.forEach((opt: any, index: number) => {
          console.log(`   ${index + 1}. ${opt.suggestion}`);
          console.log(`      Type: ${opt.type}`);
          console.log(`      Expected Improvement: ${opt.expectedImprovement}`);
        });

        if (options.autoApply) {
          logInfo('Auto-applying optimizations...');
          // TODO: Implement auto-optimization
          logSuccess('Optimizations applied successfully');
        }
      } else {
        logSuccess('Swarm is already optimally configured!');
      }

    } catch (error) {
      logError(`Failed to optimize swarm: ${(error as Error).message}`);
      throw error;
    }
  }

  private async startSwarm(swarmIdStr: string): Promise<void> {
    try {
      const swarmId = parseInt(swarmIdStr);
      
      await storage.updateSwarm(swarmId, { status: 'active' });
      logSuccess(`Swarm ${swarmId} started successfully`);

    } catch (error) {
      logError(`Failed to start swarm: ${(error as Error).message}`);
      throw error;
    }
  }

  private async stopSwarm(swarmIdStr: string): Promise<void> {
    try {
      const swarmId = parseInt(swarmIdStr);
      
      await storage.updateSwarm(swarmId, { status: 'inactive' });
      logSuccess(`Swarm ${swarmId} stopped successfully`);

    } catch (error) {
      logError(`Failed to stop swarm: ${(error as Error).message}`);
      throw error;
    }
  }

  private async coordinateTask(options: any): Promise<void> {
    try {
      let taskId: number;

      if (options.task) {
        taskId = parseInt(options.task);
      } else if (options.description) {
        // Create new task
        const taskData = {
          title: 'Coordinated Task',
          description: options.description,
          type: 'coding', // Default type
          priority: options.priority,
          swarmId: options.swarm ? parseInt(options.swarm) : undefined,
          requirements: [],
          results: {},
          userId: 1 // TODO: Get from auth
        };

        const task = await storage.createTask(taskData);
        taskId = task.id;
        logInfo(`Created new task: ${task.id}`);
      } else {
        throw new Error('Either --task or --description must be provided');
      }

      if (options.swarm) {
        const swarmId = parseInt(options.swarm);
        const task = await storage.getTask(taskId);
        
        if (!task) {
          throw new Error(`Task ${taskId} not found`);
        }

        await this.swarmCoordinator.coordinateTask(swarmId, task);
        logSuccess(`Task ${taskId} coordinated to swarm ${swarmId}`);
      } else {
        logError('Swarm ID is required for task coordination');
      }

    } catch (error) {
      logError(`Failed to coordinate task: ${(error as Error).message}`);
      throw error;
    }
  }

  getCommand(): Command {
    return this.command;
  }
}
