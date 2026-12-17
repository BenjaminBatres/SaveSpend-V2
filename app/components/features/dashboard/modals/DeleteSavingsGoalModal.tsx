import BlackBackgroundOverlay from "@/app/components/ui/BlackBackgroundOverlay";
import ModalDeleteHeader from "@/app/components/ui/ModalDeleteHeader";
import { savingsGoalsCategories } from "@/app/data/savings-goals-categories";
import type SavingsGoal from "@/app/types/savings-goal.types";
import { useEffect } from "react";
import { FaRegTrashAlt } from "react-icons/fa";
interface IProps {
  isDeleteModalOpen: boolean;
  selectedGoal: string;
  setIsDeleteModalOpen: React.Dispatch<React.SetStateAction<boolean>>;
  goals: SavingsGoal[];
  onDelete: (id: string) => void;
}

export default function DeleteSavingsGoalModal({
  isDeleteModalOpen,
  onDelete,
  selectedGoal,
  goals,
  setIsDeleteModalOpen,
}: IProps) {
  const savingsGoalId = goals.filter((goal) => goal.id === selectedGoal);
  const savingsGoalCategory = savingsGoalId[0]?.category;
  const goalCategory = savingsGoalsCategories.find(
    (goal) => goal?.name === savingsGoalCategory,
  );

  const handleDelete = async (id: string) => {
    onDelete(id); // Notify parent component
    setIsDeleteModalOpen(false);
  };

  const formatAmount = (amount: number) => {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
    }).format(amount);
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
      <BlackBackgroundOverlay
        isModalOpen={true}
        setIsModalOpen={() => setIsDeleteModalOpen(false)}
      />
      <div className="bg-white w-[93%] sm:w-140 py-6 px-4 sm:p-6 z-50 rounded-2xl space-y-5 relative">
        <ModalDeleteHeader
          title="Savings goal"
          desc="Are you sure you want to delete this savings goal?"
          setIsDeleteModalOpen={() => setIsDeleteModalOpen(false)}
        />
        {savingsGoalId.map((goal) => (
          <div
            key={goal.id}
            className="flex justify-between items-center p-3 bg-Purple-Theme rounded-xl"
          >
            <div className="flex gap-4 items-center">
              <div className="flex justify-center items-center size-16 rounded-full bg-Purple/15">
                <span className="text-3xl text-Purple">
                  {goalCategory?.icon}
                </span>
              </div>
              <div>
                <h3 className="text-lg font-semibold">{goal.title}</h3>
                <p className="font-semibold sm:hidden">
                  {formatAmount(goal.spent)} / {formatAmount(goal.amount)}
                </p>
              </div>
            </div>
            <p className="hidden sm:block font-semibold text-lg sm:text-xl">
              {formatAmount(goal.spent)} / {formatAmount(goal.amount)}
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
            onClick={() => handleDelete(selectedGoal)}
            className="bg-[#d33e65] text-white rounded-xl font-medium flex justify-center items-center gap-3 py-4 cursor-pointer"
          >
            <FaRegTrashAlt className="text-xl sm:text-[22px] text-white" />
            <span className="sm:text-lg">Delete Goal</span>
          </button>
        </div>
      </div>
    </div>
  );
}
