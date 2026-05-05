"use client";

import { useEffect, useState, useCallback } from "react";
import { io } from "socket.io-client";

export function useSocket() {
  const [socket, setSocket] = useState(null);
  const [notifications, setNotifications] = useState([]);
  const [isConnected, setIsConnected] = useState(false);

  useEffect(() => {
    // Connect to the standalone socket server
    const socketInstance = io("http://localhost:3001");

    socketInstance.on("connect", () => {
      console.log("🟢 Connected to Chrono Real-time Server");
      setIsConnected(true);
    });

    socketInstance.on("notification", (notif) => {
      console.log("🔔 New Real-time Notification:", notif);
      setNotifications((prev) => [notif, ...prev].slice(0, 5)); // Keep last 5
    });

    socketInstance.on("disconnect", () => {
      console.log("🔴 Disconnected from Server");
      setIsConnected(false);
    });

    setSocket(socketInstance);

    return () => {
      socketInstance.disconnect();
    };
  }, []);

  const clearNotifications = useCallback(() => {
    setNotifications([]);
  }, []);

  return { socket, notifications, isConnected, clearNotifications };
}
