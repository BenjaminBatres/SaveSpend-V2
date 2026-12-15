import { useEffect, useState } from "react";
import { demoBills } from "../data/demo-bills";
import type Bill from "../types/bill.types";
const STORAGE_KEY = "savespend-demo-bills";

export function useDemoBills() {
  const [bills, setBills] = useState<Bill[]>(demoBills);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    try {
      const savedBills = sessionStorage.getItem(STORAGE_KEY);

      if (savedBills) {
        setBills(JSON.parse(savedBills));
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

    sessionStorage.setItem(STORAGE_KEY, JSON.stringify(bills));
  }, [bills, isLoaded]);

  // Add bills
  const addBill = (bill: Bill) => {
    setBills((prev) => [bill, ...prev]);
  };

  // Delete bill
  const deleteBill = (id: string) => {
    setBills((prev) => prev.filter((bill) => bill.id !== id));
  };

  // Mark Bill Status as paid
  const handleMarkAsPaid = (id: string) => {
    setBills((prevBills) =>
      prevBills.map((bill) =>
        bill.id === id ? { ...bill, isPaid: true } : bill,
      ),
    );
  };

  // Unmark bill status from paid
  const handleMarkAsUnpaid = (id: string) => {
    setBills((prevBills) =>
      prevBills.map((bill) =>
        bill.id === id ? { ...bill, isPaid: false } : bill,
      ),
    );
  };

  return {
    addBill,
    deleteBill,
    isLoaded,
    bills,
    handleMarkAsPaid,
    handleMarkAsUnpaid,
  };
}
