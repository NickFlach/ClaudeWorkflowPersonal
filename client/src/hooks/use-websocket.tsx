import { useEffect, useState, useCallback } from "react";
import { websocketManager } from "@/lib/websocket";

export function useWebSocket() {
  const [connectionState, setConnectionState] = useState<string>("disconnected");
  const [lastMessage, setLastMessage] = useState<any>(null);

  useEffect(() => {
    const updateConnectionState = () => {
      setConnectionState(websocketManager.getConnectionState());
    };

    const handleMessage = (data: any) => {
      setLastMessage(data);
    };

    const handleConnected = () => {
      setConnectionState("connected");
    };

    const handleDisconnected = () => {
      setConnectionState("disconnected");
    };

    const handleError = (error: any) => {
      console.error("WebSocket error:", error);
    };

    websocketManager.on("connected", handleConnected);
    websocketManager.on("disconnected", handleDisconnected);
    websocketManager.on("error", handleError);

    // Update initial state
    updateConnectionState();

    return () => {
      websocketManager.off("connected", handleConnected);
      websocketManager.off("disconnected", handleDisconnected);
      websocketManager.off("error", handleError);
    };
  }, []);

  const sendMessage = useCallback((type: string, payload: any) => {
    websocketManager.send(type, payload);
  }, []);

  const subscribe = useCallback((event: string, callback: Function) => {
    websocketManager.on(event, callback);
    return () => websocketManager.off(event, callback);
  }, []);

  return {
    connectionState,
    lastMessage,
    sendMessage,
    subscribe,
    isConnected: connectionState === "connected",
  };
}

export function useRealtimeUpdates() {
  const { subscribe } = useWebSocket();
  const [updates, setUpdates] = useState<any[]>([]);

  useEffect(() => {
    const unsubscribe = subscribe("update", (data: any) => {
      setUpdates(prev => [data, ...prev.slice(0, 49)]); // Keep last 50 updates
    });

    return unsubscribe;
  }, [subscribe]);

  return updates;
}
