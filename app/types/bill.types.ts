type Bill = {
  id: string;
  name: string;
  amount: number;
  category: string;
  dueDate: string;
  frequency: "Weekly" | "Monthly" | "Yearly";
  status: "upcoming" | "due today" | "overdue" | "paid";
  isPaid: boolean;
  lastPaidDate?: string;
  reminderDays?: number;
};

export default Bill;