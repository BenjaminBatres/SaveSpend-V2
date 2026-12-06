import { categoryColors } from "@/app/data/category-colors";
import Transaction from "../../ui/Transaction";
import type Transactions from "@/app/types/transaction";

interface IProps {
  demoTransactions: Transactions[];
  transactions: Transactions[];
  category: string;
  sortFunction: (a: Transactions, b: Transactions) => number;
  setIsDeleteModalOpen: React.Dispatch<React.SetStateAction<boolean>>;
  handleEditClick: (item: string) => void;
}

export default function Transactions({
  demoTransactions,
  transactions,
  category,
  handleEditClick,
  sortFunction,
}: IProps) {
  return (
    <>
      {category === "All Categories" ? (
        <>
          {transactions.sort(sortFunction).map((transaction) => (
            <Transaction
              handleEditClick={handleEditClick}
              key={transaction.id}
              amount={transaction.amount}
              id={transaction.id}
              category={transaction.category}
              date={transaction.date}
              description={transaction.description}
              
            />
          ))}
          {/* {demoTransactions.sort(sortFunction).map((transaction) => (
            <Transaction
              handleEditClick={handleEditClick}
              key={transaction.id}
              amount={transaction.amount}
              id={transaction.id}
              category={transaction.category}
              date={transaction.date}
              description={transaction.description}
              
            />
          ))} */}
        </>
      ) : (
        <>
          {transactions
            .filter((transaction) => transaction.category === category)
            .sort(sortFunction)
            .map((transaction) => (
              <Transaction
                handleEditClick={handleEditClick}
                key={transaction.id}
                amount={transaction.amount}
                id={transaction.id}
                category={transaction.category}
                date={transaction.date}
                description={transaction.description}
                
              />
            ))}
          {/* {demoTransactions
            .filter((transaction) => transaction.category === category)
            .sort(sortFunction)
            .map((transaction) => (
              <Transaction
                handleEditClick={handleEditClick}
                key={transaction.id}
                amount={transaction.amount}
                id={transaction.id}
                category={transaction.category}
                date={transaction.date}
                description={transaction.description}
                
              />
            ))} */}
        </>
      )}
    </>
  );
}
