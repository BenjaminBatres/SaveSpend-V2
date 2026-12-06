
"use client";

import { useEffect, useState } from "react";
import { demoTransactions } from "@/app/data/demo-transaction";
import type Transaction from "@/app/types/transaction";

const STORAGE_KEY = "savespend-demo-transactions";

export function useDemoTransactions() {
  const [transactions, setTransactions] =
    useState<Transaction[]>(demoTransactions);

  const [isLoaded, setIsLoaded] = useState(false);

  // Load demo transactions from sessionStorage
  useEffect(() => {
    try {
      const savedTransactions = sessionStorage.getItem(STORAGE_KEY);

      if (savedTransactions) {
        setTransactions(JSON.parse(savedTransactions));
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

    sessionStorage.setItem(
      STORAGE_KEY,
      JSON.stringify(transactions)
    );
  }, [transactions, isLoaded]);

  // Add transaction
  const addTransaction = (transaction: Transaction) => {
    setTransactions((prev) => [transaction, ...prev]);
  };

  // Delete transaction
  const deleteTransaction = (id: string) => {
    setTransactions((prev) =>
      prev.filter((transaction) => transaction.id !== id)
    );
  };

  return {
    transactions,
    addTransaction,
    deleteTransaction,
    isLoaded,
  };
}
