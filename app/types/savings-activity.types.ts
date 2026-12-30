export type SavingsActivity = {
  id: string;
  goalId: string;
  type: "deposit" | "withdrawal";
  amount: number;
  date: string;
};