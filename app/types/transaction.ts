type Transaction = {
     id: string;
  description: string;
  category:
    | "Food"
    | "Income"
    | "Entertainment"
    | "Transportation"
    | "Shopping"
    | "Utilities"
    | "Housing"
    | "Health"
    | "Education";
//   type: "income" | "expense";
  amount: number;
  date: string;
}

export default Transaction


