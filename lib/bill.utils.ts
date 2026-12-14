
import type Bill from "@/app/types/bill.types";

// Add days to today's date
export function addDays(days: number) {
  const date = new Date();

  date.setDate(date.getDate() + days);

  return date.toISOString().split("T")[0];
}

// Get a date in the current month
export function getDateInCurrentMonth(day: number) {
  const today = new Date();

  const lastDay = new Date(
    today.getFullYear(),
    today.getMonth() + 1,
    0
  ).getDate();

  const date = new Date(
    today.getFullYear(),
    today.getMonth(),
    Math.min(day, lastDay)
  );

  return date.toLocaleDateString("en-CA");
}

export function getBillStatus( dueDate: string, status?: string) {
  // Paid bills should always remain paid.
  if (status === "paid") {
    return "paid";
  }

  const today = new Date();
  today.setHours(0, 0, 0, 0);

  // Avoid timezone-related date issues.
  const [year, month, day] = dueDate.split("-").map(Number);

  const due = new Date(year, month - 1, day);

  if (due.getTime() < today.getTime()) {
    return "overdue";
  }

  if (due.getTime() === today.getTime()) {
    return "due today";
  }

  return "upcoming";
}
