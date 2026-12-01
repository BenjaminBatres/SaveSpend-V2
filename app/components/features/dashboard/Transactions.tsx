import { categoryColors } from "@/app/data/category-colors";
import Transaction from "../../ui/Transaction";

interface ITransactions {
  id: string;
  description: string;
  category: keyof typeof categoryColors;
  type: string;
  amount: number;
  date: string;
}

interface IProps {
  transactions: ITransactions[];
  category: string;
  sortFunction: (a: ITransactions, b: ITransactions) => number;
}

export default function Transactions({
  transactions,
  category,
  sortFunction,
}: IProps) {
  return (
    <>
      {category === "All Categories" ? (
        <>
          {transactions.sort(sortFunction).map((transaction) => (
            <Transaction
              key={transaction.id}
              amount={transaction.amount}
              id={transaction.id}
              category={transaction.category}
              date={transaction.date}
              description={transaction.description}
              type={transaction.type}
            />
          ))}
        </>
      ) : (
        <>
          {transactions
            .filter((transaction) => transaction.category === category)
            .sort(sortFunction)
            .map((transaction) => (
              <Transaction
                key={transaction.id}
                amount={transaction.amount}
                id={transaction.id}
                category={transaction.category}
                date={transaction.date}
                description={transaction.description}
                type={transaction.type}
              />
            ))}
        </>
      )}
    </>
  );
}
