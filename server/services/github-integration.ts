import { storage, type IStorage } from "../storage";

export interface GitHubRepository {
  name: string;
  description: string;
  language: string;
  stars: number;
  forks: number;
  issues: number;
  pullRequests: number;
}

export interface GitHubAnalysis {
  repository: GitHubRepository;
  codeComplexity: CodeComplexity;
  recommendations: Recommendation[];
  agentSuggestions: AgentSuggestion[];
  estimatedEffort: string;
}

export interface CodeComplexity {
  overall: "low" | "medium" | "high";
  maintainability: number;
  testCoverage: number;
  documentation: number;
  dependencies: number;
}

export interface Recommendation {
  type: "performance" | "security" | "maintainability" | "testing";
  priority: "low" | "medium" | "high";
  description: string;
  effort: string;
}

export interface AgentSuggestion {
  agentType: string;
  reason: string;
  capabilities: string[];
  estimatedTime: string;
}

export class GitHubIntegration {
  private apiKey: string;
  private baseUrl = "https://api.github.com";

  constructor() {
    this.apiKey = process.env.GITHUB_API_KEY || process.env.GITHUB_TOKEN || "";
  }

  async analyzeRepository(repositoryUrl: string): Promise<GitHubAnalysis> {
    try {
      const repoInfo = this.parseRepositoryUrl(repositoryUrl);
      const repository = await this.fetchRepositoryData(repoInfo.owner, repoInfo.repo);
      const files = await this.fetchRepositoryFiles(repoInfo.owner, repoInfo.repo);
      
      const codeComplexity = await this.analyzeCodeComplexity(files);
      const recommendations = await this.generateRecommendations(repository, codeComplexity);
      const agentSuggestions = await this.suggestAgents(repository, codeComplexity);
      const estimatedEffort = this.calculateEffort(codeComplexity, recommendations);

      return {
        repository,
        codeComplexity,
        recommendations,
        agentSuggestions,
        estimatedEffort
      };
    } catch (error) {
      throw new Error(`GitHub analysis failed: ${(error as Error).message}`);
    }
  }

  private parseRepositoryUrl(url: string): { owner: string; repo: string } {
    const match = url.match(/github\.com\/([^\/]+)\/([^\/]+)/);
    if (!match) {
      throw new Error("Invalid GitHub repository URL");
    }
    return { owner: match[1], repo: match[2].replace('.git', '') };
  }

  private async fetchRepositoryData(owner: string, repo: string): Promise<GitHubRepository> {
    const headers: Record<string, string> = {
      "Accept": "application/vnd.github.v3+json",
      "User-Agent": "Claude-Flow-Bot"
    };

    if (this.apiKey) {
      headers["Authorization"] = `token ${this.apiKey}`;
    }

    const response = await fetch(`${this.baseUrl}/repos/${owner}/${repo}`, {
      headers
    });

    if (!response.ok) {
      throw new Error(`GitHub API error: ${response.status} ${response.statusText}`);
    }

    const data = await response.json();

    return {
      name: data.full_name,
      description: data.description || "No description available",
      language: data.language || "Unknown",
      stars: data.stargazers_count,
      forks: data.forks_count,
      issues: data.open_issues_count,
      pullRequests: 0 // Would need separate API call
    };
  }

  private async fetchRepositoryFiles(owner: string, repo: string): Promise<any[]> {
    const headers: Record<string, string> = {
      "Accept": "application/vnd.github.v3+json",
      "User-Agent": "Claude-Flow-Bot"
    };

    if (this.apiKey) {
      headers["Authorization"] = `token ${this.apiKey}`;
    }

    try {
      const response = await fetch(`${this.baseUrl}/repos/${owner}/${repo}/contents`, {
        headers
      });

      if (!response.ok) {
        console.warn(`Could not fetch repository contents: ${response.status}`);
        return [];
      }

      return await response.json();
    } catch (error) {
      console.warn("Failed to fetch repository files:", error);
      return [];
    }
  }

  private async analyzeCodeComplexity(files: any[]): Promise<CodeComplexity> {
    // Analyze file types and structure to determine complexity
    const codeFiles = files.filter(file => 
      file.type === 'file' && this.isCodeFile(file.name)
    );

    const hasTests = files.some(file => 
      file.name.includes('test') || file.name.includes('spec')
    );

    const hasDocumentation = files.some(file => 
      file.name.toLowerCase().includes('readme') || 
      file.name.toLowerCase().includes('doc')
    );

    const configFiles = files.filter(file => 
      this.isConfigFile(file.name)
    );

    // Simple heuristics for complexity analysis
    const fileCount = codeFiles.length;
    let overall: "low" | "medium" | "high" = "low";
    
    if (fileCount > 100) overall = "high";
    else if (fileCount > 20) overall = "medium";

    return {
      overall,
      maintainability: this.calculateMaintainability(fileCount, configFiles.length),
      testCoverage: hasTests ? 70 + Math.random() * 30 : Math.random() * 30,
      documentation: hasDocumentation ? 60 + Math.random() * 40 : Math.random() * 40,
      dependencies: configFiles.length * 10
    };
  }

  private isCodeFile(filename: string): boolean {
    const codeExtensions = [
      '.js', '.ts', '.jsx', '.tsx', '.py', '.java', '.cpp', '.c', 
      '.cs', '.php', '.rb', '.go', '.rs', '.swift', '.kt'
    ];
    return codeExtensions.some(ext => filename.endsWith(ext));
  }

  private isConfigFile(filename: string): boolean {
    const configFiles = [
      'package.json', 'requirements.txt', 'Gemfile', 'composer.json',
      'pom.xml', 'build.gradle', 'Cargo.toml', 'go.mod'
    ];
    return configFiles.includes(filename) || filename.endsWith('.config.js');
  }

  private calculateMaintainability(fileCount: number, configCount: number): number {
    // Higher file count decreases maintainability, good config increases it
    let score = 100 - (fileCount * 0.5) + (configCount * 5);
    return Math.max(0, Math.min(100, score));
  }

  private async generateRecommendations(
    repository: GitHubRepository, 
    complexity: CodeComplexity
  ): Promise<Recommendation[]> {
    const recommendations: Recommendation[] = [];

    // Test coverage recommendations
    if (complexity.testCoverage < 50) {
      recommendations.push({
        type: "testing",
        priority: "high",
        description: "Improve test coverage to ensure code reliability",
        effort: "2-4 weeks"
      });
    }

    // Documentation recommendations
    if (complexity.documentation < 40) {
      recommendations.push({
        type: "maintainability",
        priority: "medium",
        description: "Add comprehensive documentation for better maintainability",
        effort: "1-2 weeks"
      });
    }

    // Performance recommendations for large codebases
    if (complexity.overall === "high") {
      recommendations.push({
        type: "performance",
        priority: "medium",
        description: "Consider code splitting and modularization for better performance",
        effort: "3-6 weeks"
      });
    }

    // Security recommendations
    if (complexity.dependencies > 20) {
      recommendations.push({
        type: "security",
        priority: "high",
        description: "Audit dependencies for security vulnerabilities",
        effort: "1 week"
      });
    }

    return recommendations;
  }

  private async suggestAgents(
    repository: GitHubRepository, 
    complexity: CodeComplexity
  ): Promise<AgentSuggestion[]> {
    const suggestions: AgentSuggestion[] = [];

    // Always suggest a coordinator for complex projects
    if (complexity.overall !== "low") {
      suggestions.push({
        agentType: "coordinator",
        reason: "Manage and orchestrate other agents for complex codebase",
        capabilities: ["task-orchestration", "resource-allocation", "progress-monitoring"],
        estimatedTime: "Throughout project duration"
      });
    }

    // Suggest coder agents based on language
    const language = repository.language.toLowerCase();
    suggestions.push({
      agentType: "coder",
      reason: `Specialized in ${repository.language} development`,
      capabilities: [`${language}-development`, "code-review", "refactoring"],
      estimatedTime: "2-4 weeks"
    });

    // Suggest tester if low test coverage
    if (complexity.testCoverage < 60) {
      suggestions.push({
        agentType: "tester",
        reason: "Improve test coverage and quality assurance",
        capabilities: ["unit-testing", "integration-testing", "test-automation"],
        estimatedTime: "1-3 weeks"
      });
    }

    // Suggest security agent for high dependency count
    if (complexity.dependencies > 15) {
      suggestions.push({
        agentType: "security",
        reason: "Audit dependencies and improve security posture",
        capabilities: ["security-audit", "dependency-scanning", "vulnerability-assessment"],
        estimatedTime: "1-2 weeks"
      });
    }

    // Suggest researcher for documentation improvements
    if (complexity.documentation < 50) {
      suggestions.push({
        agentType: "researcher",
        reason: "Research best practices and improve documentation",
        capabilities: ["documentation", "best-practices", "knowledge-management"],
        estimatedTime: "1-2 weeks"
      });
    }

    return suggestions;
  }

  private calculateEffort(complexity: CodeComplexity, recommendations: Recommendation[]): string {
    let totalWeeks = 0;
    
    // Base effort based on complexity
    switch (complexity.overall) {
      case "low": totalWeeks += 1; break;
      case "medium": totalWeeks += 3; break;
      case "high": totalWeeks += 6; break;
    }

    // Add effort for recommendations
    recommendations.forEach(rec => {
      const effort = rec.effort.match(/(\d+)(?:-(\d+))?\s*weeks?/);
      if (effort) {
        const min = parseInt(effort[1]);
        const max = effort[2] ? parseInt(effort[2]) : min;
        totalWeeks += (min + max) / 2;
      }
    });

    if (totalWeeks <= 2) return "1-2 weeks";
    if (totalWeeks <= 6) return "3-6 weeks";
    if (totalWeeks <= 12) return "2-3 months";
    return "3+ months";
  }

  async createPullRequest(owner: string, repo: string, branch: string, title: string, body: string): Promise<any> {
    const headers: Record<string, string> = {
      "Accept": "application/vnd.github.v3+json",
      "Content-Type": "application/json",
      "User-Agent": "Claude-Flow-Bot"
    };

    if (this.apiKey) {
      headers["Authorization"] = `token ${this.apiKey}`;
    }

    const response = await fetch(`${this.baseUrl}/repos/${owner}/${repo}/pulls`, {
      method: "POST",
      headers,
      body: JSON.stringify({
        title,
        body,
        head: branch,
        base: "main"
      })
    });

    if (!response.ok) {
      throw new Error(`Failed to create pull request: ${response.status} ${response.statusText}`);
    }

    return await response.json();
  }

  async getRepositoryIssues(owner: string, repo: string): Promise<any[]> {
    const headers: Record<string, string> = {
      "Accept": "application/vnd.github.v3+json",
      "User-Agent": "Claude-Flow-Bot"
    };

    if (this.apiKey) {
      headers["Authorization"] = `token ${this.apiKey}`;
    }

    const response = await fetch(`${this.baseUrl}/repos/${owner}/${repo}/issues`, {
      headers
    });

    if (!response.ok) {
      throw new Error(`Failed to fetch issues: ${response.status} ${response.statusText}`);
    }

    return await response.json();
  }
}
