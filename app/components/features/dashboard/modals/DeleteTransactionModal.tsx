import BlackBackgroundOverlay from "@/app/components/ui/BlackBackgroundOverlay";
import { billCategories } from "@/app/data/bill-categories";
import { categoryColors } from "@/app/data/category-colors";
import { useEffect } from "react";
import { FaRegTrashAlt } from "react-icons/fa";
import { IoClose } from "react-icons/io5";

interface ITransactions {
  id: string;
  description: string;
  category:
    | "Food"
    | "Income"
    | "Entertainment"
    | "Transportation"
    | "Shopping"
    | "Utilities"
    | "Health"
    | "Housing"
    | "Education";
  type: string;
  amount: number;
  date: string;
}
interface IProps {
  isDeleteModalOpen: boolean;
  selectedTransaction: string;
  setIsDeleteModalOpen: React.Dispatch<React.SetStateAction<boolean>>;
  onDelete: (id: string) => void;
  transactions: ITransactions[];
}

export default function DeleteTransactionModal({
  selectedTransaction,
  isDeleteModalOpen,
  setIsDeleteModalOpen,
  onDelete,
  transactions,
}: IProps) {
  const transactionId = transactions.filter(
    (transaction) => transaction.id === selectedTransaction,
  );
  const transactionCategory = transactionId[0]?.category;
  const billCategory = billCategories.find(
    (bill) => bill?.name === transactionCategory,
  );
  const colors = categoryColors[transactionCategory];

  const handleDelete = async (id: string) => {
    onDelete(id); // Notify parent component
    setIsDeleteModalOpen(false);
  };

  useEffect(() => {
    document.body.style.overflow = isDeleteModalOpen ? "hidden" : "auto";

    return () => {
      document.body.style.overflow = "auto";
    };
  }, [isDeleteModalOpen]);

  return (
    <div
      className={`${isDeleteModalOpen ? "opacity-100" : "opacity-0 pointer-events-none"} fixed inset-0 flex justify-center items-center z-50`}
    >
      <BlackBackgroundOverlay setIsModalOpen={() => setIsDeleteModalOpen(false)} isModalOpen={isDeleteModalOpen} />
      <div className="bg-white w-[93%] sm:w-140 py-6 px-4 sm:p-6 z-50 rounded-2xl space-y-5 relative">
        <IoClose
          onClick={() => setIsDeleteModalOpen(false)}
          className="absolute right-6 text-4xl cursor-pointer"
        />
        <div className="flex flex-col items-center gap-2">
          <div className="flex justify-center items-center size-16 bg-[#f8e2ea] rounded-full">
            <FaRegTrashAlt className="text-3xl text-red-500" />
          </div>
          <h2 className="text-2xl font-bold">Are you sure?</h2>
          <p className="text-center max-w-85 text-Gray-purple">
            This transaction will be permanelty deleted and cannot be undone.
          </p>
        </div>

        {transactionId.map((transaction) => (
          <div
            key={transaction.id}
            className="flex justify-between items-center p-3 bg-Purple-Theme rounded-xl"
          >
            <div className="flex gap-4 items-center">
              <div
                className="flex justify-center items-center size-16 rounded-full"
                style={{ backgroundColor: colors.background }}
              >
                <span className="text-3xl" style={{ color: colors.text }}>
                  {billCategory?.icon}
                </span>
              </div>
              <div>
                <h3 className="text-lg font-semibold">
                  {transaction.description}
                </h3>
                <p>
                  {new Date(transaction.date).toLocaleDateString("en-US", {
                    year: "numeric",
                    day: "numeric",
                    month: "short",
                  })}
                </p>
              </div>
            </div>
            <p className="text-xl sm:text-[22px] font-semibold">
              {new Intl.NumberFormat("en-US", {
                style: "currency",
                currency: "USD",
              }).format(transaction.amount * -1)}
            </p>
          </div>
        ))}
        <div className="grid sm:grid-cols-2 gap-3">
          <button
            onClick={() => setIsDeleteModalOpen(false)}
            className="border border-Purple rounded-xl py-4 font-semibold text-Purple sm:text-lg cursor-pointer"
          >
            Cancel
          </button>
          <button
            onClick={() => handleDelete(selectedTransaction)}
            className="bg-[#d33e65] text-white rounded-xl font-medium flex justify-center items-center gap-3 py-4 cursor-pointer"
          >
            <FaRegTrashAlt className="text-xl sm:text-[22px] text-white" />
            <span className="sm:text-lg">Delete Transaction</span>
          </button>
        </div>
      </div>
    </div>
  );
}
