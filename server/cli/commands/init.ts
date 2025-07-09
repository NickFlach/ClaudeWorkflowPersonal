import { Command } from 'commander';
import fs from 'fs-extra';
import path from 'path';
import inquirer from 'inquirer';
import { logSuccess, logError, logInfo, logStep, displayBanner, type CLIConfig } from '../index';

export class InitCommand {
  private command: Command;

  constructor() {
    this.command = new Command('init');
    this.setupCommand();
  }

  private setupCommand(): void {
    this.command
      .description('Initialize a new Claude Flow project')
      .option('-f, --force', 'force initialization even if project exists')
      .option('-w, --wizard', 'run interactive setup wizard')
      .option('-t, --template <name>', 'use predefined template')
      .option('--skip-mcp', 'skip MCP server configuration')
      .option('--skip-hooks', 'skip hooks setup')
      .action(async (options) => {
        await this.execute(options);
      });
  }

  private async execute(options: any): Promise<void> {
    try {
      displayBanner();
      logInfo('Initializing Claude Flow project...');

      const config = await this.gatherConfiguration(options);
      
      await this.createProjectStructure(config);
      await this.setupMCPConfiguration(config);
      await this.setupHooks(config);
      await this.createDefaultAgents(config);
      await this.setupGitIgnore(config);

      logSuccess('Claude Flow project initialized successfully!');
      this.displayNextSteps(config);

    } catch (error) {
      logError(`Initialization failed: ${(error as Error).message}`);
      throw error;
    }
  }

  private async gatherConfiguration(options: any): Promise<ProjectConfig> {
    if (options.wizard) {
      return await this.runWizard();
    }

    return {
      projectName: path.basename(process.cwd()),
      template: options.template || 'basic',
      enableMCP: !options.skipMcp,
      enableHooks: !options.skipHooks,
      workspace: process.cwd(),
      force: options.force || false
    };
  }

  private async runWizard(): Promise<ProjectConfig> {
    logInfo('Starting interactive setup wizard...');

    const answers = await inquirer.prompt([
      {
        type: 'input',
        name: 'projectName',
        message: 'Project name:',
        default: path.basename(process.cwd()),
        validate: (input: string) => input.length > 0 || 'Project name is required'
      },
      {
        type: 'list',
        name: 'template',
        message: 'Choose a project template:',
        choices: [
          { name: 'Basic - Simple agent setup', value: 'basic' },
          { name: 'Full-Stack Web - React + Node.js', value: 'fullstack-web' },
          { name: 'Microservices - Distributed architecture', value: 'microservices' },
          { name: 'AI/ML Pipeline - Machine learning workflow', value: 'ai-ml' },
          { name: 'Custom - Empty project structure', value: 'custom' }
        ]
      },
      {
        type: 'confirm',
        name: 'enableMCP',
        message: 'Enable MCP (Model Context Protocol) integration?',
        default: true
      },
      {
        type: 'confirm',
        name: 'enableHooks',
        message: 'Setup automated workflow hooks?',
        default: true
      },
      {
        type: 'checkbox',
        name: 'initialAgents',
        message: 'Select initial agents to create:',
        choices: [
          { name: 'Queen Coordinator', value: 'coordinator', checked: true },
          { name: 'Code Developer', value: 'coder', checked: true },
          { name: 'Quality Tester', value: 'tester', checked: false },
          { name: 'Security Auditor', value: 'security', checked: false },
          { name: 'Research Analyst', value: 'researcher', checked: false }
        ]
      }
    ]);

    return {
      projectName: answers.projectName,
      template: answers.template,
      enableMCP: answers.enableMCP,
      enableHooks: answers.enableHooks,
      initialAgents: answers.initialAgents || [],
      workspace: process.cwd(),
      force: false
    };
  }

  private async createProjectStructure(config: ProjectConfig): Promise<void> {
    logStep('1/6', 'Creating project structure');

    const claudeDir = path.join(config.workspace, '.claude');
    
    if (await fs.pathExists(claudeDir) && !config.force) {
      throw new Error('Claude Flow project already exists. Use --force to overwrite.');
    }

    // Create directory structure
    const directories = [
      '.claude',
      '.claude/agents',
      '.claude/swarms',
      '.claude/workflows',
      '.claude/templates',
      '.claude/memory',
      '.claude/hooks',
      '.claude/logs',
      'neural',
      'neural/models',
      'neural/patterns',
      'swarms',
      'swarms/development',
      'swarms/testing',
      'swarms/production'
    ];

    for (const dir of directories) {
      await fs.ensureDir(path.join(config.workspace, dir));
    }

    // Create main configuration file
    const mainConfig = {
      version: '2.0.0',
      projectName: config.projectName,
      template: config.template,
      createdAt: new Date().toISOString(),
      workspace: config.workspace,
      features: {
        mcp: config.enableMCP,
        hooks: config.enableHooks,
        neural: true,
        swarm: true
      }
    };

    await fs.writeJSON(path.join(claudeDir, 'config.json'), mainConfig, { spaces: 2 });
    logInfo(`Project structure created in ${claudeDir}`);
  }

  private async setupMCPConfiguration(config: ProjectConfig): Promise<void> {
    if (!config.enableMCP) {
      logInfo('Skipping MCP configuration');
      return;
    }

    logStep('2/6', 'Setting up MCP (Model Context Protocol) configuration');

    const mcpConfig = {
      servers: {
        "claude-flow": {
          command: "npx",
          args: ["claude-flow", "mcp", "server"],
          env: {
            WORKSPACE: config.workspace
          }
        },
        "ruv-swarm": {
          command: "npx",
          args: ["ruv-swarm", "mcp", "server"],
          env: {
            SWARM_MODE: "coordination"
          }
        }
      },
      tools: {
        enabled: [
          "agent-spawn",
          "swarm-coordinate",
          "memory-store",
          "memory-query",
          "workflow-execute",
          "neural-train",
          "github-analyze"
        ]
      }
    };

    const claudeDesktopConfig = {
      mcpServers: mcpConfig.servers
    };

    await fs.writeJSON(
      path.join(config.workspace, '.claude', 'mcp-config.json'),
      mcpConfig,
      { spaces: 2 }
    );

    await fs.writeJSON(
      path.join(config.workspace, '.claude', 'claude-desktop-config.json'),
      claudeDesktopConfig,
      { spaces: 2 }
    );

    logInfo('MCP configuration files created');
  }

  private async setupHooks(config: ProjectConfig): Promise<void> {
    if (!config.enableHooks) {
      logInfo('Skipping hooks setup');
      return;
    }

    logStep('3/6', 'Setting up automated workflow hooks');

    const hooksConfig = {
      version: "1.0",
      hooks: {
        preTaskHook: {
          command: "npx",
          args: ["claude-flow", "hooks", "pre-task", "--auto-assign", "--analyze-complexity"],
          alwaysRun: false
        },
        postTaskHook: {
          command: "npx",
          args: ["claude-flow", "hooks", "post-task", "--update-metrics", "--train-neural"],
          alwaysRun: true
        },
        preEditHook: {
          command: "npx",
          args: ["claude-flow", "hooks", "pre-edit", "--backup", "--validate"],
          alwaysRun: false
        },
        postEditHook: {
          command: "npx",
          args: ["claude-flow", "hooks", "post-edit", "--format", "--update-memory"],
          alwaysRun: true
        },
        sessionStartHook: {
          command: "npx",
          args: ["claude-flow", "hooks", "session-start", "--restore-context"],
          alwaysRun: true
        },
        sessionEndHook: {
          command: "npx",
          args: ["claude-flow", "hooks", "session-end", "--persist-state", "--generate-summary"],
          alwaysRun: true
        }
      }
    };

    await fs.writeJSON(
      path.join(config.workspace, '.claude', 'hooks.json'),
      hooksConfig,
      { spaces: 2 }
    );

    // Create sample hook scripts
    const hookTemplates = {
      'pre-task.js': this.getPreTaskHookTemplate(),
      'post-task.js': this.getPostTaskHookTemplate(),
      'session-start.js': this.getSessionStartHookTemplate()
    };

    for (const [filename, content] of Object.entries(hookTemplates)) {
      await fs.writeFile(
        path.join(config.workspace, '.claude', 'hooks', filename),
        content
      );
    }

    logInfo('Hooks configuration and templates created');
  }

  private async createDefaultAgents(config: ProjectConfig): Promise<void> {
    logStep('4/6', 'Creating default agents');

    const defaultAgents = config.initialAgents || ['coordinator', 'coder'];
    
    for (const agentType of defaultAgents) {
      const agentConfig = this.getAgentTemplate(agentType, config.projectName);
      await fs.writeJSON(
        path.join(config.workspace, '.claude', 'agents', `${agentType}.json`),
        agentConfig,
        { spaces: 2 }
      );
    }

    logInfo(`Created ${defaultAgents.length} default agent configurations`);
  }

  private async setupGitIgnore(config: ProjectConfig): Promise<void> {
    logStep('5/6', 'Setting up .gitignore');

    const gitignoreContent = `
# Claude Flow
.claude/logs/
.claude/memory/cache/
.claude/temp/
neural/models/*.bin
neural/patterns/temp/

# API Keys and Secrets
.env
.env.local
*.key
*.pem

# Temporary files
*.tmp
*.log
.DS_Store
Thumbs.db
`;

    const gitignorePath = path.join(config.workspace, '.gitignore');
    
    if (await fs.pathExists(gitignorePath)) {
      const existingContent = await fs.readFile(gitignorePath, 'utf8');
      if (!existingContent.includes('# Claude Flow')) {
        await fs.appendFile(gitignorePath, gitignoreContent);
      }
    } else {
      await fs.writeFile(gitignorePath, gitignoreContent.trim());
    }

    logInfo('.gitignore updated with Claude Flow entries');
  }

  private displayNextSteps(config: ProjectConfig): void {
    logStep('6/6', 'Project initialization complete');

    console.log('\n🎉 Next steps:');
    console.log(`
1. Configure your API keys:
   export OPENAI_API_KEY="your-openai-key"
   export GITHUB_TOKEN="your-github-token"

2. Start your first swarm:
   claude-flow swarm create --name "${config.projectName}-dev" --topology hierarchical

3. Spawn your first agent:
   claude-flow agents spawn --type coordinator --name "ProjectManager"

4. Store project context:
   claude-flow memory store "project-description" "Your project details" --namespace ${config.projectName}

5. Launch the dashboard:
   npm run dev

📖 Documentation: https://github.com/ruvnet/claude-flow/docs
💬 Discord: https://discord.agentics.org/
    `);
  }

  private getPreTaskHookTemplate(): string {
    return `#!/usr/bin/env node
// Pre-task hook - executed before task assignment
const { hookUtils } = require('../utils/hook-utils');

async function preTask(taskData) {
  console.log('🔄 Pre-task hook executing...');
  
  // Analyze task complexity
  const complexity = await hookUtils.analyzeComplexity(taskData);
  
  // Auto-assign appropriate agents
  if (taskData.autoAssign) {
    await hookUtils.assignOptimalAgents(taskData, complexity);
  }
  
  console.log('✅ Pre-task hook completed');
}

module.exports = { preTask };
`;
  }

  private getPostTaskHookTemplate(): string {
    return `#!/usr/bin/env node
// Post-task hook - executed after task completion
const { hookUtils } = require('../utils/hook-utils');

async function postTask(taskData, result) {
  console.log('🔄 Post-task hook executing...');
  
  // Update performance metrics
  await hookUtils.updateMetrics(taskData, result);
  
  // Train neural patterns from successful completion
  if (result.success) {
    await hookUtils.trainNeuralPatterns(taskData, result);
  }
  
  console.log('✅ Post-task hook completed');
}

module.exports = { postTask };
`;
  }

  private getSessionStartHookTemplate(): string {
    return `#!/usr/bin/env node
// Session start hook - executed when starting a new session
const { hookUtils } = require('../utils/hook-utils');

async function sessionStart() {
  console.log('🔄 Session start hook executing...');
  
  // Restore previous context
  await hookUtils.restoreContext();
  
  // Load active agents
  await hookUtils.loadActiveAgents();
  
  console.log('✅ Session start hook completed');
}

module.exports = { sessionStart };
`;
  }

  private getAgentTemplate(type: string, projectName: string): any {
    const baseConfig = {
      name: `${projectName}-${type}`,
      type,
      version: "1.0",
      createdAt: new Date().toISOString(),
      status: "idle",
      resources: {
        memory: 2048,
        compute: "medium"
      }
    };

    const typeConfigs: Record<string, any> = {
      coordinator: {
        ...baseConfig,
        capabilities: ["task-orchestration", "resource-allocation", "decision-making", "progress-monitoring"],
        personality: {
          leadership: "high",
          communication: "excellent",
          adaptability: "high",
          analytical: "high"
        },
        resources: { memory: 4096, compute: "high" }
      },
      coder: {
        ...baseConfig,
        capabilities: ["code-development", "debugging", "code-review", "refactoring", "api-design"],
        personality: {
          precision: "high",
          creativity: "medium",
          efficiency: "high",
          problemSolving: "high"
        }
      },
      tester: {
        ...baseConfig,
        capabilities: ["unit-testing", "integration-testing", "test-automation", "qa-analysis"],
        personality: {
          attentionToDetail: "very_high",
          thoroughness: "high",
          patience: "high",
          analytical: "high"
        }
      },
      security: {
        ...baseConfig,
        capabilities: ["security-audit", "vulnerability-assessment", "penetration-testing", "compliance-check"],
        personality: {
          vigilance: "very_high",
          skepticism: "high",
          thoroughness: "high",
          riskAssessment: "high"
        }
      },
      researcher: {
        ...baseConfig,
        capabilities: ["information-gathering", "analysis", "documentation", "trend-research"],
        personality: {
          curiosity: "very_high",
          analytical: "high",
          persistence: "high",
          communication: "good"
        }
      }
    };

    return typeConfigs[type] || baseConfig;
  }

  getCommand(): Command {
    return this.command;
  }
}

interface ProjectConfig {
  projectName: string;
  template: string;
  enableMCP: boolean;
  enableHooks: boolean;
  initialAgents?: string[];
  workspace: string;
  force: boolean;
}
