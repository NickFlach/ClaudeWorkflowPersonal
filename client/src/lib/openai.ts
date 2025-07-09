import OpenAI from "openai";

// the newest OpenAI model is "gpt-4o" which was released May 13, 2024. do not change this unless explicitly requested by the user
const openai = new OpenAI({ 
  apiKey: process.env.OPENAI_API_KEY || import.meta.env.VITE_OPENAI_API_KEY,
  dangerouslyAllowBrowser: true
});

export interface AIAnalysisResult {
  analysis: string;
  suggestions: string[];
  confidence: number;
}

export interface AgentPersonalityConfig {
  traits: Record<string, string>;
  capabilities: string[];
  specializations: string[];
}

export async function analyzeCodeForOptimization(code: string): Promise<AIAnalysisResult> {
  try {
    const response = await openai.chat.completions.create({
      model: "gpt-4o",
      messages: [
        {
          role: "system",
          content: "You are a code optimization expert. Analyze the provided code and suggest improvements. Respond with JSON in this format: { 'analysis': string, 'suggestions': string[], 'confidence': number }",
        },
        {
          role: "user",
          content: `Analyze this code for optimization opportunities:\n\n${code}`,
        },
      ],
      response_format: { type: "json_object" },
    });

    const result = JSON.parse(response.choices[0].message.content || "{}");
    
    return {
      analysis: result.analysis || "No analysis available",
      suggestions: result.suggestions || [],
      confidence: Math.max(0, Math.min(1, result.confidence || 0.5)),
    };
  } catch (error) {
    throw new Error("Failed to analyze code: " + (error as Error).message);
  }
}

export async function generateAgentPersonality(agentType: string, capabilities: string[]): Promise<AgentPersonalityConfig> {
  try {
    const response = await openai.chat.completions.create({
      model: "gpt-4o",
      messages: [
        {
          role: "system",
          content: "You are an AI personality designer. Create a personality configuration for an AI agent. Respond with JSON in this format: { 'traits': {key: value}, 'capabilities': string[], 'specializations': string[] }",
        },
        {
          role: "user",
          content: `Create a personality for an AI agent of type "${agentType}" with capabilities: ${capabilities.join(", ")}`,
        },
      ],
      response_format: { type: "json_object" },
    });

    const result = JSON.parse(response.choices[0].message.content || "{}");
    
    return {
      traits: result.traits || {},
      capabilities: result.capabilities || capabilities,
      specializations: result.specializations || [],
    };
  } catch (error) {
    throw new Error("Failed to generate agent personality: " + (error as Error).message);
  }
}

export async function optimizeSwarmCoordination(swarmData: any): Promise<any> {
  try {
    const response = await openai.chat.completions.create({
      model: "gpt-4o",
      messages: [
        {
          role: "system",
          content: "You are a swarm intelligence optimization expert. Analyze the swarm configuration and suggest optimizations. Respond with JSON.",
        },
        {
          role: "user",
          content: `Optimize this swarm configuration:\n\n${JSON.stringify(swarmData, null, 2)}`,
        },
      ],
      response_format: { type: "json_object" },
    });

    return JSON.parse(response.choices[0].message.content || "{}");
  } catch (error) {
    throw new Error("Failed to optimize swarm coordination: " + (error as Error).message);
  }
}

export async function analyzeProjectRequirements(description: string): Promise<any> {
  try {
    const response = await openai.chat.completions.create({
      model: "gpt-4o",
      messages: [
        {
          role: "system",
          content: "You are a project analysis expert. Break down project requirements and suggest agent allocation. Respond with JSON containing: { 'requirements': string[], 'recommendedAgents': {type: string, count: number}[], 'complexity': string, 'estimatedTime': string }",
        },
        {
          role: "user",
          content: `Analyze this project description and break down requirements:\n\n${description}`,
        },
      ],
      response_format: { type: "json_object" },
    });

    return JSON.parse(response.choices[0].message.content || "{}");
  } catch (error) {
    throw new Error("Failed to analyze project requirements: " + (error as Error).message);
  }
}

export async function generateProjectTemplate(type: string, requirements: string[]): Promise<any> {
  try {
    const response = await openai.chat.completions.create({
      model: "gpt-4o",
      messages: [
        {
          role: "system",
          content: "You are a project template generator. Create a comprehensive project template with file structure, dependencies, and setup instructions. Respond with JSON.",
        },
        {
          role: "user",
          content: `Generate a ${type} project template with these requirements: ${requirements.join(", ")}`,
        },
      ],
      response_format: { type: "json_object" },
    });

    return JSON.parse(response.choices[0].message.content || "{}");
  } catch (error) {
    throw new Error("Failed to generate project template: " + (error as Error).message);
  }
}
