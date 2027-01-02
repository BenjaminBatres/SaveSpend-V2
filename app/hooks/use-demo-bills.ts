import { useEffect, useState } from "react";
import { demoBills } from "../data/demo-bills";
import type Bill from "../types/bill.types";
import { getBillStatus } from "@/lib/bill.utils";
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
  const handleMarkAsPaid = (billId: string) => {
    setBills((prevBills) =>
      prevBills.map((bill) => {
        if (bill.id !== billId) return bill;

        return {
          ...bill,
          isPaid: true,
          status: "paid",
        };
      }),
    );
  };

  // Unmark bill status from paid
  const handleMarkAsUnPaid = (billId: string) => {
    setBills((prevBills) =>
      prevBills.map((bill) => {
        if (bill.id !== billId) return bill;
        const newIsPaid = !bill.isPaid;

        const today = new Date();
        today.setHours(0, 0, 0, 0);
        const [year, month, day] = bill.dueDate.split("-").map(Number);
        const due = new Date(year, month - 1, day);

        let newStatus: Bill["status"];

        if (newIsPaid) {
          newStatus = "paid";
        } else if (due < today) {
          newStatus = "overdue";
        } else {
          newStatus = "upcoming";
        }
        return {
          ...bill,
          isPaid: false,
          status: newStatus,
        };
      }),
    );
  };

  // For Notes if wanted toggle
  const toggleBillPaid = (billId: string) => {
    setBills((prevBills) =>
      prevBills.map((bill) => {
        if (bill.id !== billId) return bill;

        const newIsPaid = !bill.isPaid;

        const today = new Date();
        today.setHours(0, 0, 0, 0);
        const [year, month, day] = bill.dueDate.split("-").map(Number);
        const due = new Date(year, month - 1, day);

        let newStatus: Bill["status"];

        if (newIsPaid) {
          newStatus = "paid";
        } else if (due < today) {
          newStatus = "overdue";
        } else {
          newStatus = "upcoming";
        }

        return {
          ...bill,
          isPaid: newIsPaid,
          status: newStatus,
        };
      }),
    );
  };

  return {
    addBill,
    deleteBill,
    isLoaded,
    bills,
    handleMarkAsPaid,
    handleMarkAsUnPaid,
    toggleBillPaid,
  };
}
