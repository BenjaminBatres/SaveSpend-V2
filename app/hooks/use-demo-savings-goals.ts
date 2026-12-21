import { useEffect, useState } from "react";
import { demoSavingsGoals } from "../data/demo-savings-goals";
import type SavingsGoal from "../types/savings-goal.types";
const STORAGE_KEY = "savespend-demo-savings-goals";

export function useDemoSavingsGoals() {
  const [savingsGoals, setSavingsGoals] =
    useState<SavingsGoal[]>(demoSavingsGoals);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    try {
      const savedSavingsGoals = sessionStorage.getItem(STORAGE_KEY);

      if (savedSavingsGoals) {
        setSavingsGoals(JSON.parse(savedSavingsGoals));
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

    sessionStorage.setItem(STORAGE_KEY, JSON.stringify(savingsGoals));
  }, [savingsGoals, isLoaded]);

  // Add savings goal
  const addSavingsGoal = (savingsGoal: SavingsGoal) => {
    setSavingsGoals((prev) => [savingsGoal, ...prev]);
  };

  // Edit savings goal
  const editGoal = (
    id: string,
    updatedGoal: Partial<Omit<SavingsGoal, "id">>,
  ) => {
    setSavingsGoals((prevGoals) =>
      prevGoals.map((goal) =>
        goal.id === id ? { ...goal, ...updatedGoal } : goal,
      ),
    );
  };

  // Delete savings goal
  const deleteSavingsGoal = (id: string) => {
    setSavingsGoals((prev) =>
      prev.filter((savingsGoal) => savingsGoal.id !== id),
    );
  };

  return {
    addSavingsGoal,
    editGoal,
    deleteSavingsGoal,
    isLoaded,
    savingsGoals,
  };
}
