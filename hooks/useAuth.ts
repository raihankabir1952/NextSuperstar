"use client";

import { useState, useEffect, useCallback } from "react";

const AUTH_KEY = "isAuthenticated";

export function useAuth() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  // Read auth state on mount
  useEffect(() => {
    if (typeof window === "undefined") return;
    setIsAuthenticated(localStorage.getItem(AUTH_KEY) === "true");
    setIsLoading(false);

    // Listen to storage changes (multi-tab sync)
    const handleStorage = () => {
      setIsAuthenticated(localStorage.getItem(AUTH_KEY) === "true");
    };
    window.addEventListener("storage", handleStorage);
    return () => window.removeEventListener("storage", handleStorage);
  }, []);

  const login = useCallback(() => {
    localStorage.setItem(AUTH_KEY, "true");
    setIsAuthenticated(true);
  }, []);

  const logout = useCallback(() => {
    localStorage.removeItem(AUTH_KEY);
    localStorage.removeItem("votedContestants");
    setIsAuthenticated(false);
  }, []);

  return { isAuthenticated, isLoading, login, logout };
}