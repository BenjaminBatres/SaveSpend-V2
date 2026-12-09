"use client";
import { useEffect, useState } from "react";
import { demoBudgets } from "../data/demo-budgets";
import type Budget from "../types/budget.types";
const STORAGE_KEY = "savespend-demo-budgets";
export default function useDemoBudgets() {
  const [budgets, setBudgets] = useState<Budget[]>(demoBudgets);
  const [isLoaded, setIsLoaded] = useState(false);
  // Load budgets from session storage
  useEffect(() => {
    try {
      const savedBudgets = sessionStorage.getItem(STORAGE_KEY);

      if (savedBudgets) {
        setBudgets(JSON.parse(savedBudgets));
      }
    } catch {
      sessionStorage.removeItem(STORAGE_KEY);
    } finally {
      setIsLoaded(true);
    }
  }, []);

  // Save changes to sessionStorage
  useEffect(() => {
    if (!isLoaded) return;
    sessionStorage.setItem(STORAGE_KEY, JSON.stringify(budgets));
  }, [budgets, isLoaded]);

  // Add transaction
  const addBudget = (budget: Budget) => {
    setBudgets((prev) => [budget, ...prev]);
  };

  // Delete transaction
  const deleteBudget = (id: string) => {
    setBudgets((prev) => prev.filter((budget) => budget.id !== id));
  };

  return {
    budgets,
    addBudget,
    deleteBudget,
    isLoaded
  };
}
