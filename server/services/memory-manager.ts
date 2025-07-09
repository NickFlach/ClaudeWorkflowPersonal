import { storage, type IStorage } from "../storage";
import type { Memory, InsertMemory } from "@shared/schema";

export class MemoryManager {
  private storage: IStorage;
  private memoryCache: Map<string, any> = new Map();

  constructor(storage: IStorage) {
    this.storage = storage;
  }

  async storeMemory(key: string, value: any, namespace = 'default', userId: number, type = 'data', expiry?: Date): Promise<Memory> {
    const memoryData: InsertMemory = {
      key,
      value,
      namespace,
      type,
      expiry,
      userId
    };

    const memory = await this.storage.createMemory(memoryData);
    
    // Cache for quick access
    const cacheKey = this.getCacheKey(key, namespace, userId);
    this.memoryCache.set(cacheKey, value);

    console.log(`Memory stored: ${key} in namespace ${namespace}`);
    return memory;
  }

  async retrieveMemory(key: string, namespace = 'default', userId: number): Promise<any> {
    const cacheKey = this.getCacheKey(key, namespace, userId);
    
    // Check cache first
    if (this.memoryCache.has(cacheKey)) {
      return this.memoryCache.get(cacheKey);
    }

    // Retrieve from storage
    const memory = await this.storage.getMemory(key, namespace, userId);
    if (!memory) {
      return null;
    }

    // Check if memory has expired
    if (memory.expiry && new Date() > new Date(memory.expiry)) {
      await this.storage.deleteMemory(memory.id);
      this.memoryCache.delete(cacheKey);
      return null;
    }

    // Cache and return
    this.memoryCache.set(cacheKey, memory.value);
    return memory.value;
  }

  async queryMemories(namespace: string, userId: number, pattern?: string): Promise<Memory[]> {
    const memories = await this.storage.getMemoriesByNamespace(namespace, userId);
    
    if (pattern) {
      // Simple pattern matching for now
      return memories.filter(memory => 
        memory.key.includes(pattern) || 
        JSON.stringify(memory.value).includes(pattern)
      );
    }

    return memories;
  }

  async updateMemory(key: string, value: any, namespace = 'default', userId: number): Promise<Memory | null> {
    const existingMemory = await this.storage.getMemory(key, namespace, userId);
    if (!existingMemory) {
      return null;
    }

    const updatedMemory = await this.storage.updateMemory(existingMemory.id, {
      value,
      updatedAt: new Date()
    });

    if (updatedMemory) {
      const cacheKey = this.getCacheKey(key, namespace, userId);
      this.memoryCache.set(cacheKey, value);
    }

    return updatedMemory;
  }

  async deleteMemory(key: string, namespace = 'default', userId: number): Promise<boolean> {
    const memory = await this.storage.getMemory(key, namespace, userId);
    if (!memory) {
      return false;
    }

    const success = await this.storage.deleteMemory(memory.id);
    if (success) {
      const cacheKey = this.getCacheKey(key, namespace, userId);
      this.memoryCache.delete(cacheKey);
    }

    return success;
  }

  async getMemoryStats(userId: number): Promise<any> {
    const allMemories = await this.storage.getMemoriesByUser(userId);
    
    // Group by namespace
    const namespaces = new Set(allMemories.map(m => m.namespace));
    const namespaceStats = Array.from(namespaces).map(namespace => {
      const namespaceMemories = allMemories.filter(m => m.namespace === namespace);
      return {
        namespace,
        count: namespaceMemories.length,
        totalSize: this.calculateMemorySize(namespaceMemories),
        types: [...new Set(namespaceMemories.map(m => m.type))]
      };
    });

    return {
      totalMemories: allMemories.length,
      namespaces: namespaces.size,
      memoryUsage: this.calculateTotalSize(allMemories),
      efficiency: 97.2, // Mock efficiency calculation
      namespaceStats
    };
  }

  async exportMemories(namespace: string, userId: number): Promise<any> {
    const memories = await this.storage.getMemoriesByNamespace(namespace, userId);
    
    return {
      namespace,
      exportDate: new Date().toISOString(),
      version: '1.0',
      memories: memories.map(memory => ({
        key: memory.key,
        value: memory.value,
        type: memory.type,
        createdAt: memory.createdAt,
        updatedAt: memory.updatedAt
      }))
    };
  }

  async importMemories(importData: any, userId: number): Promise<{ success: number; failed: number; errors: string[] }> {
    const results = { success: 0, failed: 0, errors: [] as string[] };
    
    if (!importData.memories || !Array.isArray(importData.memories)) {
      results.errors.push('Invalid import format');
      return results;
    }

    for (const memoryData of importData.memories) {
      try {
        await this.storeMemory(
          memoryData.key,
          memoryData.value,
          importData.namespace || 'imported',
          userId,
          memoryData.type || 'data'
        );
        results.success++;
      } catch (error) {
        results.failed++;
        results.errors.push(`Failed to import ${memoryData.key}: ${(error as Error).message}`);
      }
    }

    return results;
  }

  async cleanupExpiredMemories(): Promise<number> {
    let cleanedCount = 0;
    
    // This is a simplified cleanup - in a real implementation,
    // you'd want to do this at the database level for efficiency
    const allMemories = await this.storage.getMemoriesByUser(1); // TODO: Handle all users
    
    for (const memory of allMemories) {
      if (memory.expiry && new Date() > new Date(memory.expiry)) {
        await this.storage.deleteMemory(memory.id);
        const cacheKey = this.getCacheKey(memory.key, memory.namespace, memory.userId);
        this.memoryCache.delete(cacheKey);
        cleanedCount++;
      }
    }

    console.log(`Cleaned up ${cleanedCount} expired memories`);
    return cleanedCount;
  }

  private getCacheKey(key: string, namespace: string, userId: number): string {
    return `${userId}:${namespace}:${key}`;
  }

  private calculateMemorySize(memories: Memory[]): number {
    // Rough size calculation in KB
    return memories.reduce((total, memory) => {
      const size = JSON.stringify(memory.value).length / 1024;
      return total + size;
    }, 0);
  }

  private calculateTotalSize(memories: Memory[]): number {
    // Return size in GB
    const totalKB = this.calculateMemorySize(memories);
    return Math.round((totalKB / (1024 * 1024)) * 100) / 100;
  }
}
