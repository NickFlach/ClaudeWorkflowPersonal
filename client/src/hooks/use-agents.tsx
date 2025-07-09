import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import type { Agent, CreateAgentRequest } from "@/types/agent";

export function useAgents() {
  return useQuery<Agent[]>({
    queryKey: ["/api/agents"],
  });
}

export function useAgent(id: number) {
  return useQuery<Agent>({
    queryKey: ["/api/agents", id],
  });
}

export function useCreateAgent() {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async (agentData: CreateAgentRequest) => {
      const response = await apiRequest("POST", "/api/agents", agentData);
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/agents"] });
    },
  });
}

export function useUpdateAgent() {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async ({ id, updates }: { id: number; updates: Partial<Agent> }) => {
      const response = await apiRequest("PATCH", `/api/agents/${id}`, updates);
      return response.json();
    },
    onSuccess: (data) => {
      queryClient.invalidateQueries({ queryKey: ["/api/agents"] });
      queryClient.invalidateQueries({ queryKey: ["/api/agents", data.id] });
    },
  });
}

export function useDeleteAgent() {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async (id: number) => {
      await apiRequest("DELETE", `/api/agents/${id}`);
      return id;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/agents"] });
    },
  });
}

export function useAgentMetrics() {
  return useQuery({
    queryKey: ["/api/agents/metrics"],
    refetchInterval: 30000, // Refresh every 30 seconds
  });
}

export function useAgentsByType(type: string) {
  return useQuery<Agent[]>({
    queryKey: ["/api/agents", "type", type],
  });
}
