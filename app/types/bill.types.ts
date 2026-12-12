type Bill = {
  id: string;
  name: string;
  amount: number;
  category: string;
  dueDate: string;
  frequency: "Weekly" | "Monthly" | "Yearly";
  status: "upcoming" | "paid" | "overdue";
  lastPaidDate?: string;
  reminderDays?: number;
};

export default Bill