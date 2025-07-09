import { Command } from 'commander';
import { InitCommand } from './commands/init';
import { SwarmCommand } from './commands/swarm';
import { AgentsCommand } from './commands/agents';
import { MemoryCommand } from './commands/memory';

export class ClaudeFlowCLI {
  private program: Command;

  constructor() {
    this.program = new Command();
    this.setupProgram();
  }

  private setupProgram(): void {
    this.program
      .name('claude-flow')
      .description('Claude Flow v2.0.0 - AI Agent Orchestration Platform')
      .version('2.0.0-alpha.33');

    // Register commands
    this.program.addCommand(new InitCommand().getCommand());
    this.program.addCommand(new SwarmCommand().getCommand());
    this.program.addCommand(new AgentsCommand().getCommand());
    this.program.addCommand(new MemoryCommand().getCommand());

    // Global options
    this.program
      .option('--verbose', 'enable verbose output')
      .option('--config <path>', 'path to configuration file')
      .option('--workspace <path>', 'workspace directory');

    // Help and error handling
    this.program.on('--help', () => {
      console.log('');
      console.log('Examples:');
      console.log('  $ claude-flow init --wizard');
      console.log('  $ claude-flow swarm create --name "dev-team" --topology hierarchical');
      console.log('  $ claude-flow agents spawn --type coder --name "Frontend-Dev"');
      console.log('  $ claude-flow memory store "key" "value" --namespace project');
      console.log('');
      console.log('For more information, visit: https://github.com/ruvnet/claude-flow');
    });
  }

  async run(args: string[]): Promise<void> {
    try {
      await this.program.parseAsync(args);
    } catch (error) {
      console.error('Error:', (error as Error).message);
      process.exit(1);
    }
  }

  getProgram(): Command {
    return this.program;
  }
}

// CLI entry point
export function createCLI(): ClaudeFlowCLI {
  return new ClaudeFlowCLI();
}

// Utility functions for CLI commands
export function logSuccess(message: string): void {
  console.log(`✅ ${message}`);
}

export function logError(message: string): void {
  console.error(`❌ ${message}`);
}

export function logWarning(message: string): void {
  console.warn(`⚠️  ${message}`);
}

export function logInfo(message: string): void {
  console.log(`ℹ️  ${message}`);
}

export function logStep(step: string, description: string): void {
  console.log(`🔄 ${step}: ${description}`);
}

export function displayBanner(): void {
  console.log(`
╔═══════════════════════════════════════════╗
║           Claude Flow v2.0.0              ║
║    AI Agent Orchestration Platform        ║
╚═══════════════════════════════════════════╝
  `);
}

export interface CLIConfig {
  workspace?: string;
  verbose?: boolean;
  apiKey?: string;
  serverUrl?: string;
}

export function loadConfig(configPath?: string): CLIConfig {
  // Load configuration from file or environment
  const config: CLIConfig = {
    workspace: process.env.CLAUDE_FLOW_WORKSPACE || process.cwd(),
    verbose: process.env.CLAUDE_FLOW_VERBOSE === 'true',
    apiKey: process.env.OPENAI_API_KEY || process.env.CLAUDE_API_KEY,
    serverUrl: process.env.CLAUDE_FLOW_SERVER_URL || 'http://localhost:5000'
  };

  return config;
}
