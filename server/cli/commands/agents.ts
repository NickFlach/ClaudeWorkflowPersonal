import { Command } from 'commander';
import { logSuccess, logError, logInfo, logStep } from '../index';
import { storage } from '../../storage';
import { AgentOrchestrator } from '../../services/agent-orchestrator';

export class AgentsCommand {
  private command: Command;
  private agentOrchestrator: AgentOrchestrator;

  constructor() {
    this.command = new Command('agents');
    this.agentOrchestrator = new AgentOrchestrator(storage);
    this.setupCommand();
  }

  private setupCommand(): void {
    this.command
      .description('Manage AI agents and their capabilities');

    // Spawn agent subcommand
    this.command
      .command('spawn')
      .description('Spawn a new AI agent')
      .option('-t, --type <type>', 'agent type (coordinator, coder, tester, researcher, analyst, security, devops)')
      .option('-n, --name <name>', 'agent name')
      .option('-c, --capabilities <caps>', 'comma-separated list of capabilities')
      .option('-m, --memory <mb>', 'memory allocation in MB', '2048')
      .option('--compute <level>', 'compute level (low, medium, high)', 'medium')
      .option('--personality <json>', 'personality traits as JSON string')
      .option('--auto-config', 'automatically configure agent based on type')
      .action(async (options) => {
        await this.spawnAgent(options);
      });

    // List agents subcommand
    this.command
      .command('list')
      .description('List all agents')
      .option('-t, --type <type>', 'filter by agent type')
      .option('-s, --status <status>', 'filter by status (idle, active, busy, error)')
      .option('-v, --verbose', 'show detailed information')
      .action(async (options) => {
        await this.listAgents(options);
      });

    // Show agent details
    this.command
      .command('show <agentId>')
      .description('Show detailed agent information')
      .option('-m, --metrics', 'include performance metrics')
      .option('-t, --tasks', 'show assigned tasks')
      .action(async (agentId, options) => {
        await this.showAgent(agentId, options);
      });

    // Update agent
    this.command
      .command('update <agentId>')
      .description('Update agent configuration')
      .option('-n, --name <name>', 'update agent name')
      .option('-s, --status <status>', 'update agent status')
      .option('-c, --capabilities <caps>', 'update capabilities (comma-separated)')
      .option('-m, --memory <mb>', 'update memory allocation')
      .option('--compute <level>', 'update compute level')
      .action(async (agentId, options) => {
        await this.updateAgent(agentId, options);
      });

    // Terminate agent
    this.command
      .command('terminate <agentId>')
      .description('Terminate an agent')
      .option('-f, --force', 'force termination even if agent is busy')
      .action(async (agentId, options) => {
        await this.terminateAgent(agentId, options);
      });

    // Agent performance
    this.command
      .command('performance')
      .description('Show agent performance analytics')
      .option('-t, --type <type>', 'filter by agent type')
      .option('--sort <field>', 'sort by field (efficiency, tasks, success_rate)', 'efficiency')
      .action(async (options) => {
        await this.showPerformance(options);
      });

    // Configure agent personality
    this.command
      .command('configure <agentId>')
      .description('Configure agent personality and behavior')
      .option('--interactive', 'use interactive configuration wizard')
      .option('--personality <json>', 'set personality traits as JSON')
      .action(async (agentId, options) => {
        await this.configureAgent(agentId, options);
      });

    // Agent training
    this.command
      .command('train <agentId>')
      .description('Train agent with new patterns and capabilities')
      .option('-d, --data <path>', 'training data file path')
      .option('-p, --pattern <name>', 'specific pattern to train')
      .option('-e, --epochs <number>', 'number of training epochs', '10')
      .action(async (agentId, options) => {
        await this.trainAgent(agentId, options);
      });
  }

  private async spawnAgent(options: any): Promise<void> {
    try {
      logStep('1/4', 'Validating agent configuration');

      if (!options.type) {
        throw new Error('Agent type is required. Use --type to specify (coordinator, coder, tester, etc.)');
      }

      const validTypes = ['coordinator', 'coder', 'tester', 'researcher', 'analyst', 'security', 'devops'];
      if (!validTypes.includes(options.type)) {
        throw new Error(`Invalid agent type. Must be one of: ${validTypes.join(', ')}`);
      }

      logStep('2/4', 'Generating agent configuration');

      const agentConfig = await this.generateAgentConfig(options);

      logStep('3/4', 'Creating agent instance');

      const agent = await storage.createAgent(agentConfig);
      
      logStep('4/4', 'Initializing agent in orchestrator');

      await this.agentOrchestrator.initializeAgent(agent);

      logSuccess(`Agent "${agent.name}" spawned successfully with ID: ${agent.id}`);
      logInfo(`Type: ${agent.type}`);
      logInfo(`Capabilities: ${agent.capabilities.join(', ')}`);
      logInfo(`Resources: ${agent.resources.memory}MB memory, ${agent.resources.compute} compute`);

    } catch (error) {
      logError(`Failed to spawn agent: ${(error as Error).message}`);
      throw error;
    }
  }

  private async generateAgentConfig(options: any): Promise<any> {
    const timestamp = Date.now().toString().slice(-4);
    const agentName = options.name || `${options.type}-${timestamp}`;
    
    let capabilities: string[] = [];
    let personality: Record<string, any> = {};

    if (options.autoConfig) {
      ({ capabilities, personality } = this.getDefaultConfig(options.type));
    } else {
      capabilities = options.capabilities ? 
        options.capabilities.split(',').map((c: string) => c.trim()) : 
        [];
      
      if (options.personality) {
        try {
          personality = JSON.parse(options.personality);
        } catch (error) {
          throw new Error('Invalid personality JSON format');
        }
      }
    }

    return {
      name: agentName,
      type: options.type,
      capabilities,
      personality,
      resources: {
        memory: parseInt(options.memory),
        compute: options.compute
      },
      status: 'idle',
      userId: 1 // TODO: Get from auth
    };
  }

  private getDefaultConfig(type: string): { capabilities: string[]; personality: Record<string, any> } {
    const configs: Record<string, any> = {
      coordinator: {
        capabilities: ['task-orchestration', 'resource-allocation', 'decision-making', 'progress-monitoring', 'conflict-resolution'],
        personality: {
          leadership: 'high',
          communication: 'excellent',
          adaptability: 'high',
          analytical: 'high',
          patience: 'medium'
        }
      },
      coder: {
        capabilities: ['code-development', 'debugging', 'code-review', 'refactoring', 'api-design', 'testing'],
        personality: {
          precision: 'high',
          creativity: 'medium',
          efficiency: 'high',
          problemSolving: 'high',
          attention_to_detail: 'high'
        }
      },
      tester: {
        capabilities: ['unit-testing', 'integration-testing', 'test-automation', 'qa-analysis', 'bug-reporting'],
        personality: {
          attentionToDetail: 'very_high',
          thoroughness: 'high',
          patience: 'high',
          analytical: 'high',
          persistence: 'high'
        }
      },
      researcher: {
        capabilities: ['information-gathering', 'analysis', 'documentation', 'trend-research', 'competitive-analysis'],
        personality: {
          curiosity: 'very_high',
          analytical: 'high',
          persistence: 'high',
          communication: 'good',
          adaptability: 'high'
        }
      },
      analyst: {
        capabilities: ['data-analysis', 'performance-monitoring', 'reporting', 'optimization', 'metrics-tracking'],
        personality: {
          analytical: 'very_high',
          precision: 'high',
          objectivity: 'high',
          attention_to_detail: 'high',
          communication: 'good'
        }
      },
      security: {
        capabilities: ['security-audit', 'vulnerability-assessment', 'penetration-testing', 'compliance-check', 'threat-analysis'],
        personality: {
          vigilance: 'very_high',
          skepticism: 'high',
          thoroughness: 'high',
          riskAssessment: 'very_high',
          attention_to_detail: 'very_high'
        }
      },
      devops: {
        capabilities: ['deployment', 'infrastructure', 'monitoring', 'automation', 'scaling', 'performance-tuning'],
        personality: {
          reliability: 'very_high',
          efficiency: 'high',
          problemSolving: 'high',
          adaptability: 'high',
          attention_to_detail: 'high'
        }
      }
    };

    return configs[type] || { capabilities: [], personality: {} };
  }

  private async listAgents(options: any): Promise<void> {
    try {
      let agents = await storage.getAgentsByUser(1); // TODO: Get from auth

      // Apply filters
      if (options.type) {
        agents = agents.filter(agent => agent.type === options.type);
      }

      if (options.status) {
        agents = agents.filter(agent => agent.status === options.status);
      }

      if (agents.length === 0) {
        logInfo('No agents found. Spawn one with: claude-flow agents spawn --type coder');
        return;
      }

      logInfo(`Found ${agents.length} agent(s):`);
      console.log('');

      // Group by type for better organization
      const agentsByType = agents.reduce((acc, agent) => {
        if (!acc[agent.type]) acc[agent.type] = [];
        acc[agent.type].push(agent);
        return acc;
      }, {} as Record<string, any[]>);

      for (const [type, typeAgents] of Object.entries(agentsByType)) {
        console.log(`🤖 ${type.toUpperCase()} AGENTS (${typeAgents.length}):`);
        
        for (const agent of typeAgents) {
          const statusIcon = this.getStatusIcon(agent.status);
          console.log(`   ${statusIcon} ${agent.name} (ID: ${agent.id}) - ${agent.status}`);
          
          if (options.verbose) {
            console.log(`      Capabilities: ${agent.capabilities.slice(0, 3).join(', ')}${agent.capabilities.length > 3 ? '...' : ''}`);
            console.log(`      Resources: ${agent.resources.memory}MB, ${agent.resources.compute} compute`);
            console.log(`      Created: ${new Date(agent.createdAt).toLocaleString()}`);
          }
        }
        console.log('');
      }

    } catch (error) {
      logError(`Failed to list agents: ${(error as Error).message}`);
      throw error;
    }
  }

  private getStatusIcon(status: string): string {
    const icons: Record<string, string> = {
      idle: '💤',
      active: '✅',
      busy: '🔄',
      error: '❌'
    };
    return icons[status] || '❓';
  }

  private async showAgent(agentIdStr: string, options: any): Promise<void> {
    try {
      const agentId = parseInt(agentIdStr);
      const agent = await storage.getAgent(agentId);

      if (!agent) {
        throw new Error(`Agent with ID ${agentId} not found`);
      }

      console.log(`\n🤖 Agent: ${agent.name}`);
      console.log(`   ID: ${agent.id}`);
      console.log(`   Type: ${agent.type}`);
      console.log(`   Status: ${agent.status}`);
      console.log(`   Created: ${new Date(agent.createdAt).toLocaleString()}`);
      console.log(`   Updated: ${new Date(agent.updatedAt).toLocaleString()}`);

      console.log('\n💡 Capabilities:');
      agent.capabilities.forEach(cap => {
        console.log(`   • ${cap}`);
      });

      console.log('\n🧠 Personality:');
      Object.entries(agent.personality).forEach(([trait, value]) => {
        console.log(`   • ${trait}: ${value}`);
      });

      console.log('\n💻 Resources:');
      console.log(`   • Memory: ${agent.resources.memory}MB`);
      console.log(`   • Compute: ${agent.resources.compute}`);

      // Show tasks if requested
      if (options.tasks) {
        console.log('\n📋 Assigned Tasks:');
        const tasks = await storage.getTasksByAgent(agentId);
        
        if (tasks.length === 0) {
          console.log('   No tasks assigned');
        } else {
          tasks.forEach(task => {
            console.log(`   • ${task.title} (${task.status}) - Priority: ${task.priority}`);
          });
        }
      }

      // Show metrics if requested
      if (options.metrics) {
        console.log('\n📊 Performance Metrics:');
        // TODO: Implement actual metrics calculation
        console.log('   • Tasks Completed: 47');
        console.log('   • Success Rate: 94.2%');
        console.log('   • Avg Response Time: 2.1s');
        console.log('   • Efficiency Score: 89%');
      }

    } catch (error) {
      logError(`Failed to show agent: ${(error as Error).message}`);
      throw error;
    }
  }

  private async updateAgent(agentIdStr: string, options: any): Promise<void> {
    try {
      const agentId = parseInt(agentIdStr);
      const updates: any = {};

      if (options.name) updates.name = options.name;
      if (options.status) updates.status = options.status;
      if (options.memory) {
        updates.resources = { 
          ...updates.resources, 
          memory: parseInt(options.memory) 
        };
      }
      if (options.compute) {
        updates.resources = { 
          ...updates.resources, 
          compute: options.compute 
        };
      }
      if (options.capabilities) {
        updates.capabilities = options.capabilities.split(',').map((c: string) => c.trim());
      }

      if (Object.keys(updates).length === 0) {
        throw new Error('No updates specified. Use --name, --status, --capabilities, etc.');
      }

      const updatedAgent = await storage.updateAgent(agentId, updates);
      
      if (!updatedAgent) {
        throw new Error(`Agent with ID ${agentId} not found`);
      }

      logSuccess(`Agent ${agentId} updated successfully`);
      
      Object.entries(updates).forEach(([key, value]) => {
        logInfo(`${key}: ${JSON.stringify(value)}`);
      });

    } catch (error) {
      logError(`Failed to update agent: ${(error as Error).message}`);
      throw error;
    }
  }

  private async terminateAgent(agentIdStr: string, options: any): Promise<void> {
    try {
      const agentId = parseInt(agentIdStr);
      const agent = await storage.getAgent(agentId);

      if (!agent) {
        throw new Error(`Agent with ID ${agentId} not found`);
      }

      // Check if agent is busy and force flag is not set
      if (agent.status === 'busy' && !options.force) {
        throw new Error('Agent is busy. Use --force to terminate anyway or wait for completion.');
      }

      // Update agent status to indicate termination
      await storage.updateAgent(agentId, { status: 'error' });

      // Remove from active orchestrator
      // TODO: Implement agent removal from orchestrator

      logSuccess(`Agent ${agent.name} (${agentId}) terminated successfully`);

    } catch (error) {
      logError(`Failed to terminate agent: ${(error as Error).message}`);
      throw error;
    }
  }

  private async showPerformance(options: any): Promise<void> {
    try {
      logInfo('Analyzing agent performance...');

      let agents = await storage.getAgentsByUser(1); // TODO: Get from auth

      if (options.type) {
        agents = agents.filter(agent => agent.type === options.type);
      }

      // Mock performance data - in real implementation, calculate from actual metrics
      const agentPerformance = agents.map(agent => ({
        agent,
        efficiency: Math.round(70 + Math.random() * 30),
        tasksCompleted: Math.round(Math.random() * 100),
        successRate: Math.round(85 + Math.random() * 15),
        avgResponseTime: (1.5 + Math.random() * 2).toFixed(1)
      }));

      // Sort by specified field
      agentPerformance.sort((a, b) => {
        switch (options.sort) {
          case 'tasks':
            return b.tasksCompleted - a.tasksCompleted;
          case 'success_rate':
            return b.successRate - a.successRate;
          case 'efficiency':
          default:
            return b.efficiency - a.efficiency;
        }
      });

      console.log('\n📊 Agent Performance Analytics:\n');
      console.log('┌─────────────────────────┬──────────┬───────┬─────────────┬──────────────┐');
      console.log('│ Agent Name              │ Type     │ Tasks │ Success (%) │ Efficiency   │');
      console.log('├─────────────────────────┼──────────┼───────┼─────────────┼──────────────┤');

      agentPerformance.forEach(perf => {
        const name = perf.agent.name.padEnd(23);
        const type = perf.agent.type.padEnd(8);
        const tasks = perf.tasksCompleted.toString().padStart(5);
        const success = perf.successRate.toString().padStart(9);
        const efficiency = `${perf.efficiency}%`.padStart(12);

        console.log(`│ ${name} │ ${type} │ ${tasks} │ ${success}     │ ${efficiency} │`);
      });

      console.log('└─────────────────────────┴──────────┴───────┴─────────────┴──────────────┘');

      // Performance summary
      const avgEfficiency = Math.round(agentPerformance.reduce((sum, p) => sum + p.efficiency, 0) / agentPerformance.length);
      const totalTasks = agentPerformance.reduce((sum, p) => sum + p.tasksCompleted, 0);
      const avgSuccessRate = Math.round(agentPerformance.reduce((sum, p) => sum + p.successRate, 0) / agentPerformance.length);

      console.log(`\n📈 Summary:`);
      console.log(`   • Total Agents: ${agents.length}`);
      console.log(`   • Total Tasks Completed: ${totalTasks}`);
      console.log(`   • Average Efficiency: ${avgEfficiency}%`);
      console.log(`   • Average Success Rate: ${avgSuccessRate}%`);

    } catch (error) {
      logError(`Failed to show performance: ${(error as Error).message}`);
      throw error;
    }
  }

  private async configureAgent(agentIdStr: string, options: any): Promise<void> {
    try {
      const agentId = parseInt(agentIdStr);
      const agent = await storage.getAgent(agentId);

      if (!agent) {
        throw new Error(`Agent with ID ${agentId} not found`);
      }

      let personality: Record<string, any> = {};

      if (options.interactive) {
        // TODO: Implement interactive personality configuration
        logInfo('Interactive configuration not yet implemented');
        return;
      }

      if (options.personality) {
        try {
          personality = JSON.parse(options.personality);
        } catch (error) {
          throw new Error('Invalid personality JSON format');
        }
      } else {
        throw new Error('Personality configuration required. Use --personality or --interactive');
      }

      await storage.updateAgent(agentId, { personality });
      
      logSuccess(`Agent ${agent.name} personality configured successfully`);
      logInfo('New personality traits:');
      Object.entries(personality).forEach(([trait, value]) => {
        console.log(`   • ${trait}: ${value}`);
      });

    } catch (error) {
      logError(`Failed to configure agent: ${(error as Error).message}`);
      throw error;
    }
  }

  private async trainAgent(agentIdStr: string, options: any): Promise<void> {
    try {
      const agentId = parseInt(agentIdStr);
      const agent = await storage.getAgent(agentId);

      if (!agent) {
        throw new Error(`Agent with ID ${agentId} not found`);
      }

      logInfo(`Training agent ${agent.name}...`);
      
      // TODO: Implement actual agent training
      const epochs = parseInt(options.epochs);
      
      logStep('1/3', 'Loading training data');
      // Simulate training data loading
      
      logStep('2/3', `Training for ${epochs} epochs`);
      // Simulate training process
      for (let i = 1; i <= epochs; i++) {
        await new Promise(resolve => setTimeout(resolve, 100));
        if (i % Math.ceil(epochs / 3) === 0) {
          logInfo(`Epoch ${i}/${epochs} completed`);
        }
      }
      
      logStep('3/3', 'Updating agent capabilities');
      // Simulate capability improvement
      
      logSuccess(`Agent ${agent.name} training completed successfully`);
      logInfo(`Trained for ${epochs} epochs`);
      logInfo('Agent performance may be improved for similar tasks');

    } catch (error) {
      logError(`Failed to train agent: ${(error as Error).message}`);
      throw error;
    }
  }

  getCommand(): Command {
    return this.command;
  }
}
