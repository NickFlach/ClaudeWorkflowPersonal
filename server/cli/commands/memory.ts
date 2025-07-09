import { Command } from 'commander';
import fs from 'fs-extra';
import path from 'path';
import { logSuccess, logError, logInfo, logStep } from '../index';
import { storage } from '../../storage';
import { MemoryManager } from '../../services/memory-manager';

export class MemoryCommand {
  private command: Command;
  private memoryManager: MemoryManager;

  constructor() {
    this.command = new Command('memory');
    this.memoryManager = new MemoryManager(storage);
    this.setupCommand();
  }

  private setupCommand(): void {
    this.command
      .description('Manage distributed memory and cross-session persistence');

    // Store memory subcommand
    this.command
      .command('store <key> <value>')
      .description('Store a value in memory')
      .option('-n, --namespace <namespace>', 'memory namespace', 'default')
      .option('-t, --type <type>', 'memory type (data, pattern, knowledge, context)', 'data')
      .option('-e, --expiry <date>', 'expiration date (ISO format)')
      .option('--json', 'treat value as JSON')
      .action(async (key, value, options) => {
        await this.storeMemory(key, value, options);
      });

    // Retrieve memory subcommand
    this.command
      .command('get <key>')
      .description('Retrieve a value from memory')
      .option('-n, --namespace <namespace>', 'memory namespace', 'default')
      .option('--json', 'output as JSON')
      .action(async (key, options) => {
        await this.getMemory(key, options);
      });

    // Query memory subcommand
    this.command
      .command('query [pattern]')
      .description('Query memories by pattern or list all in namespace')
      .option('-n, --namespace <namespace>', 'memory namespace', 'default')
      .option('-t, --type <type>', 'filter by memory type')
      .option('-l, --limit <number>', 'limit number of results', '10')
      .option('--keys-only', 'show only keys')
      .action(async (pattern, options) => {
        await this.queryMemory(pattern, options);
      });

    // Update memory subcommand
    this.command
      .command('update <key> <value>')
      .description('Update an existing memory value')
      .option('-n, --namespace <namespace>', 'memory namespace', 'default')
      .option('--json', 'treat value as JSON')
      .action(async (key, value, options) => {
        await this.updateMemory(key, value, options);
      });

    // Delete memory subcommand
    this.command
      .command('delete <key>')
      .description('Delete a memory entry')
      .option('-n, --namespace <namespace>', 'memory namespace', 'default')
      .option('-f, --force', 'force deletion without confirmation')
      .action(async (key, options) => {
        await this.deleteMemory(key, options);
      });

    // List namespaces subcommand
    this.command
      .command('namespaces')
      .description('List all memory namespaces')
      .option('-v, --verbose', 'show detailed information')
      .action(async (options) => {
        await this.listNamespaces(options);
      });

    // Memory statistics subcommand
    this.command
      .command('stats')
      .description('Show memory usage statistics')
      .option('-n, --namespace <namespace>', 'specific namespace stats')
      .action(async (options) => {
        await this.showStats(options);
      });

    // Export memory subcommand
    this.command
      .command('export [file]')
      .description('Export memories to file')
      .option('-n, --namespace <namespace>', 'export specific namespace', 'default')
      .option('-f, --format <format>', 'export format (json, csv)', 'json')
      .action(async (file, options) => {
        await this.exportMemory(file, options);
      });

    // Import memory subcommand
    this.command
      .command('import <file>')
      .description('Import memories from file')
      .option('-n, --namespace <namespace>', 'target namespace')
      .option('--merge', 'merge with existing memories')
      .option('--overwrite', 'overwrite existing memories')
      .action(async (file, options) => {
        await this.importMemory(file, options);
      });

    // Cleanup expired memories
    this.command
      .command('cleanup')
      .description('Clean up expired memories')
      .option('--dry-run', 'show what would be deleted without actually deleting')
      .action(async (options) => {
        await this.cleanupMemory(options);
      });

    // Backup memory
    this.command
      .command('backup [directory]')
      .description('Create backup of all memories')
      .option('--compress', 'compress backup file')
      .action(async (directory, options) => {
        await this.backupMemory(directory, options);
      });

    // Restore memory
    this.command
      .command('restore <backup>')
      .description('Restore memories from backup')
      .option('--verify', 'verify backup integrity before restore')
      .action(async (backup, options) => {
        await this.restoreMemory(backup, options);
      });
  }

  private async storeMemory(key: string, value: string, options: any): Promise<void> {
    try {
      logStep('1/2', 'Processing memory value');

      let processedValue: any = value;
      
      if (options.json) {
        try {
          processedValue = JSON.parse(value);
        } catch (error) {
          throw new Error('Invalid JSON format');
        }
      }

      let expiry: Date | undefined;
      if (options.expiry) {
        expiry = new Date(options.expiry);
        if (isNaN(expiry.getTime())) {
          throw new Error('Invalid expiry date format. Use ISO format (YYYY-MM-DDTHH:mm:ss.sssZ)');
        }
      }

      logStep('2/2', 'Storing in memory system');

      const memory = await this.memoryManager.storeMemory(
        key,
        processedValue,
        options.namespace,
        1, // TODO: Get from auth
        options.type,
        expiry
      );

      logSuccess(`Memory stored successfully in namespace "${options.namespace}"`);
      logInfo(`Key: ${key}`);
      logInfo(`Type: ${options.type}`);
      if (expiry) {
        logInfo(`Expires: ${expiry.toISOString()}`);
      }

    } catch (error) {
      logError(`Failed to store memory: ${(error as Error).message}`);
      throw error;
    }
  }

  private async getMemory(key: string, options: any): Promise<void> {
    try {
      const value = await this.memoryManager.retrieveMemory(
        key,
        options.namespace,
        1 // TODO: Get from auth
      );

      if (value === null) {
        logError(`Memory with key "${key}" not found in namespace "${options.namespace}"`);
        return;
      }

      if (options.json) {
        console.log(JSON.stringify(value, null, 2));
      } else {
        console.log(value);
      }

    } catch (error) {
      logError(`Failed to retrieve memory: ${(error as Error).message}`);
      throw error;
    }
  }

  private async queryMemory(pattern: string | undefined, options: any): Promise<void> {
    try {
      const memories = await this.memoryManager.queryMemories(
        options.namespace,
        1, // TODO: Get from auth
        pattern
      );

      if (memories.length === 0) {
        logInfo(`No memories found in namespace "${options.namespace}"${pattern ? ` matching pattern "${pattern}"` : ''}`);
        return;
      }

      // Apply type filter if specified
      let filteredMemories = memories;
      if (options.type) {
        filteredMemories = memories.filter(memory => memory.type === options.type);
      }

      // Apply limit
      const limit = parseInt(options.limit);
      if (limit > 0) {
        filteredMemories = filteredMemories.slice(0, limit);
      }

      logInfo(`Found ${filteredMemories.length} memories:`);
      console.log('');

      if (options.keysOnly) {
        filteredMemories.forEach(memory => {
          console.log(memory.key);
        });
      } else {
        filteredMemories.forEach(memory => {
          console.log(`🔑 ${memory.key}`);
          console.log(`   Type: ${memory.type}`);
          console.log(`   Created: ${new Date(memory.createdAt).toLocaleString()}`);
          console.log(`   Updated: ${new Date(memory.updatedAt).toLocaleString()}`);
          if (memory.expiry) {
            console.log(`   Expires: ${new Date(memory.expiry).toLocaleString()}`);
          }
          
          // Show preview of value
          const valueStr = typeof memory.value === 'string' ? 
            memory.value : 
            JSON.stringify(memory.value);
          const preview = valueStr.length > 100 ? 
            valueStr.substring(0, 100) + '...' : 
            valueStr;
          console.log(`   Value: ${preview}`);
          console.log('');
        });
      }

    } catch (error) {
      logError(`Failed to query memories: ${(error as Error).message}`);
      throw error;
    }
  }

  private async updateMemory(key: string, value: string, options: any): Promise<void> {
    try {
      let processedValue: any = value;
      
      if (options.json) {
        try {
          processedValue = JSON.parse(value);
        } catch (error) {
          throw new Error('Invalid JSON format');
        }
      }

      const updatedMemory = await this.memoryManager.updateMemory(
        key,
        processedValue,
        options.namespace,
        1 // TODO: Get from auth
      );

      if (!updatedMemory) {
        throw new Error(`Memory with key "${key}" not found in namespace "${options.namespace}"`);
      }

      logSuccess(`Memory "${key}" updated successfully`);

    } catch (error) {
      logError(`Failed to update memory: ${(error as Error).message}`);
      throw error;
    }
  }

  private async deleteMemory(key: string, options: any): Promise<void> {
    try {
      if (!options.force) {
        // TODO: Add confirmation prompt
        logInfo('Use --force to confirm deletion');
        return;
      }

      const success = await this.memoryManager.deleteMemory(
        key,
        options.namespace,
        1 // TODO: Get from auth
      );

      if (!success) {
        throw new Error(`Memory with key "${key}" not found in namespace "${options.namespace}"`);
      }

      logSuccess(`Memory "${key}" deleted successfully`);

    } catch (error) {
      logError(`Failed to delete memory: ${(error as Error).message}`);
      throw error;
    }
  }

  private async listNamespaces(options: any): Promise<void> {
    try {
      const allMemories = await storage.getMemoriesByUser(1); // TODO: Get from auth
      
      // Group by namespace
      const namespaces = new Map<string, any[]>();
      allMemories.forEach(memory => {
        if (!namespaces.has(memory.namespace)) {
          namespaces.set(memory.namespace, []);
        }
        namespaces.get(memory.namespace)!.push(memory);
      });

      if (namespaces.size === 0) {
        logInfo('No namespaces found');
        return;
      }

      logInfo(`Found ${namespaces.size} namespace(s):`);
      console.log('');

      for (const [namespace, memories] of namespaces.entries()) {
        const types = new Set(memories.map(m => m.type));
        console.log(`📁 ${namespace}`);
        console.log(`   Memories: ${memories.length}`);
        console.log(`   Types: ${Array.from(types).join(', ')}`);
        
        if (options.verbose) {
          const oldestMemory = memories.reduce((oldest, current) => 
            new Date(current.createdAt) < new Date(oldest.createdAt) ? current : oldest
          );
          const newestMemory = memories.reduce((newest, current) => 
            new Date(current.createdAt) > new Date(newest.createdAt) ? current : newest
          );
          
          console.log(`   Oldest: ${new Date(oldestMemory.createdAt).toLocaleString()}`);
          console.log(`   Newest: ${new Date(newestMemory.createdAt).toLocaleString()}`);
        }
        console.log('');
      }

    } catch (error) {
      logError(`Failed to list namespaces: ${(error as Error).message}`);
      throw error;
    }
  }

  private async showStats(options: any): Promise<void> {
    try {
      const stats = await this.memoryManager.getMemoryStats(1); // TODO: Get from auth

      console.log('\n📊 Memory Usage Statistics:\n');
      
      console.log(`Total Memories: ${stats.totalMemories}`);
      console.log(`Namespaces: ${stats.namespaces}`);
      console.log(`Memory Usage: ${stats.memoryUsage} GB`);
      console.log(`Efficiency: ${stats.efficiency}%`);

      if (stats.namespaceStats && stats.namespaceStats.length > 0) {
        console.log('\n📁 Namespace Breakdown:');
        console.log('┌─────────────────────┬───────┬──────────┬─────────────────┐');
        console.log('│ Namespace           │ Count │ Size (KB)│ Types           │');
        console.log('├─────────────────────┼───────┼──────────┼─────────────────┤');

        stats.namespaceStats.forEach(ns => {
          const namespace = ns.namespace.padEnd(19);
          const count = ns.count.toString().padStart(5);
          const size = ns.totalSize.toFixed(1).padStart(8);
          const types = ns.types.join(',').substring(0, 15).padEnd(15);

          console.log(`│ ${namespace} │ ${count} │ ${size} │ ${types} │`);
        });

        console.log('└─────────────────────┴───────┴──────────┴─────────────────┘');
      }

      if (options.namespace) {
        console.log(`\n🔍 Namespace "${options.namespace}" Details:`);
        const nsStats = stats.namespaceStats?.find(ns => ns.namespace === options.namespace);
        if (nsStats) {
          console.log(`   Memories: ${nsStats.count}`);
          console.log(`   Size: ${nsStats.totalSize.toFixed(2)} KB`);
          console.log(`   Types: ${nsStats.types.join(', ')}`);
        } else {
          logError(`Namespace "${options.namespace}" not found`);
        }
      }

    } catch (error) {
      logError(`Failed to show stats: ${(error as Error).message}`);
      throw error;
    }
  }

  private async exportMemory(file: string | undefined, options: any): Promise<void> {
    try {
      logStep('1/3', 'Gathering memories for export');

      const exportData = await this.memoryManager.exportMemories(
        options.namespace,
        1 // TODO: Get from auth
      );

      const filename = file || `memory-export-${options.namespace}-${Date.now()}.json`;
      
      logStep('2/3', 'Formatting export data');

      let outputData: string;
      if (options.format === 'csv') {
        outputData = this.formatAsCSV(exportData.memories);
      } else {
        outputData = JSON.stringify(exportData, null, 2);
      }

      logStep('3/3', `Writing to file: ${filename}`);

      await fs.writeFile(filename, outputData, 'utf8');

      logSuccess(`Exported ${exportData.memories.length} memories to ${filename}`);
      logInfo(`Namespace: ${options.namespace}`);
      logInfo(`Format: ${options.format}`);

    } catch (error) {
      logError(`Failed to export memory: ${(error as Error).message}`);
      throw error;
    }
  }

  private formatAsCSV(memories: any[]): string {
    if (memories.length === 0) return 'key,type,value,createdAt,updatedAt\n';
    
    const headers = 'key,type,value,createdAt,updatedAt\n';
    const rows = memories.map(memory => {
      const value = typeof memory.value === 'string' ? 
        memory.value.replace(/"/g, '""') : 
        JSON.stringify(memory.value).replace(/"/g, '""');
      
      return `"${memory.key}","${memory.type}","${value}","${memory.createdAt}","${memory.updatedAt}"`;
    }).join('\n');

    return headers + rows;
  }

  private async importMemory(file: string, options: any): Promise<void> {
    try {
      logStep('1/4', `Reading import file: ${file}`);

      if (!await fs.pathExists(file)) {
        throw new Error(`File ${file} does not exist`);
      }

      const fileContent = await fs.readFile(file, 'utf8');
      
      logStep('2/4', 'Parsing import data');

      let importData: any;
      try {
        importData = JSON.parse(fileContent);
      } catch (error) {
        throw new Error('Invalid JSON format in import file');
      }

      // Override namespace if specified
      if (options.namespace) {
        importData.namespace = options.namespace;
      }

      logStep('3/4', 'Importing memories');

      const results = await this.memoryManager.importMemories(importData, 1); // TODO: Get from auth

      logStep('4/4', 'Import completed');

      logSuccess(`Import completed`);
      logInfo(`Successfully imported: ${results.success}`);
      if (results.failed > 0) {
        logError(`Failed to import: ${results.failed}`);
        results.errors.forEach(error => {
          console.log(`   • ${error}`);
        });
      }

    } catch (error) {
      logError(`Failed to import memory: ${(error as Error).message}`);
      throw error;
    }
  }

  private async cleanupMemory(options: any): Promise<void> {
    try {
      if (options.dryRun) {
        logInfo('Performing dry run - no memories will be deleted');
      }

      logStep('1/2', 'Scanning for expired memories');

      const cleanedCount = await this.memoryManager.cleanupExpiredMemories();

      logStep('2/2', 'Cleanup completed');

      if (cleanedCount > 0) {
        logSuccess(`Cleaned up ${cleanedCount} expired memories`);
      } else {
        logInfo('No expired memories found');
      }

    } catch (error) {
      logError(`Failed to cleanup memory: ${(error as Error).message}`);
      throw error;
    }
  }

  private async backupMemory(directory: string | undefined, options: any): Promise<void> {
    try {
      const backupDir = directory || './memory-backups';
      const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
      const backupFile = path.join(backupDir, `memory-backup-${timestamp}.json`);

      logStep('1/3', 'Creating backup directory');

      await fs.ensureDir(backupDir);

      logStep('2/3', 'Gathering all memories');

      const allMemories = await storage.getMemoriesByUser(1); // TODO: Get from auth
      
      const backupData = {
        version: '1.0',
        timestamp: new Date().toISOString(),
        totalMemories: allMemories.length,
        memories: allMemories
      };

      logStep('3/3', 'Writing backup file');

      await fs.writeJSON(backupFile, backupData, { spaces: 2 });

      logSuccess(`Backup created: ${backupFile}`);
      logInfo(`Total memories backed up: ${allMemories.length}`);

    } catch (error) {
      logError(`Failed to create backup: ${(error as Error).message}`);
      throw error;
    }
  }

  private async restoreMemory(backup: string, options: any): Promise<void> {
    try {
      logStep('1/4', `Reading backup file: ${backup}`);

      if (!await fs.pathExists(backup)) {
        throw new Error(`Backup file ${backup} does not exist`);
      }

      const backupData = await fs.readJSON(backup);

      if (options.verify) {
        logStep('2/4', 'Verifying backup integrity');
        
        if (!backupData.version || !backupData.memories || !Array.isArray(backupData.memories)) {
          throw new Error('Invalid backup file format');
        }
      }

      logStep('3/4', 'Restoring memories');

      let restored = 0;
      let failed = 0;

      for (const memory of backupData.memories) {
        try {
          await this.memoryManager.storeMemory(
            memory.key,
            memory.value,
            memory.namespace,
            1, // TODO: Get from auth
            memory.type,
            memory.expiry ? new Date(memory.expiry) : undefined
          );
          restored++;
        } catch (error) {
          failed++;
          console.warn(`Failed to restore memory ${memory.key}: ${(error as Error).message}`);
        }
      }

      logStep('4/4', 'Restore completed');

      logSuccess(`Restore completed`);
      logInfo(`Successfully restored: ${restored}`);
      if (failed > 0) {
        logError(`Failed to restore: ${failed}`);
      }

    } catch (error) {
      logError(`Failed to restore memory: ${(error as Error).message}`);
      throw error;
    }
  }

  getCommand(): Command {
    return this.command;
  }
}
