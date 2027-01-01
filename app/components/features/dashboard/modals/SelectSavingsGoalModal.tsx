import BlackBackgroundOverlay from "@/app/components/ui/BlackBackgroundOverlay";
import SavingsGoal from "@/app/types/savings-goal.types";
import React, { useEffect, useState } from "react";
import { BsExclamationCircle } from "react-icons/bs";
import { IoClose } from "react-icons/io5";
import GoalCard from "@/app/components/ui/GoalCard";
import { LuPiggyBank } from "react-icons/lu";
import { FaLess } from "react-icons/fa6";

interface IProps {
  savingsGoals: SavingsGoal[];
  isSelectSavingsModalOpen: boolean;
  setIsSelectSavingsModalOpen: React.Dispatch<React.SetStateAction<boolean>>;
  activeGoal: null | number;
  handleSelectedSavingsGoal: (id: string, idx: null | number) => void;
  setIsAddSavingsModalOpen: (isOpen: boolean) => void;
  setIsAddSavingsGoalModalOpen: (isOpen: boolean) => void;
  isAddSavingsGoalModalOpen: boolean;
}

export default function SelectSavingsGoalModal({
  savingsGoals,
  isSelectSavingsModalOpen,
  handleSelectedSavingsGoal,
  activeGoal,
  setIsSelectSavingsModalOpen,
  setIsAddSavingsModalOpen,
  isAddSavingsGoalModalOpen,
  setIsAddSavingsGoalModalOpen
}: IProps) {
  useEffect(() => {
    if (isSelectSavingsModalOpen || isAddSavingsGoalModalOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "auto";
    }

    return () => {
      document.body.style.overflow = "auto";
    };
  }, [isSelectSavingsModalOpen]);
  return (
    <div
      className={`${isSelectSavingsModalOpen ? "opacity-100" : "opacity-0 pointer-events-none"} fixed inset-0 flex justify-center items-center z-50 sm:px-4`}
    >
      <BlackBackgroundOverlay
        isModalOpen={isSelectSavingsModalOpen}
        setIsModalOpen={() => setIsSelectSavingsModalOpen(false)}
      />
      <div className="bg-white w-[93%] sm:w-200 z-50 py-4 pl-4 sm:pl-5 pr-3 md:pr-5 rounded-2xl space-y-4 relative">
        {savingsGoals.length < 1 ? (
          <>
            <div className="flex justify-between items-center">
              <h2 className="text-xl font-semibold">Add Savings</h2>
              <IoClose
                onClick={() => setIsSelectSavingsModalOpen(false)}
                className="text-4xl cursor-pointer"
              />
            </div>
            <div className="flex flex-col items-center gap-2.5">
              <div className="size-20 rounded-2xl flex justify-center items-center bg-Purple-Theme">
                <LuPiggyBank className="text-4xl text-Purple" />
              </div>
              <h3 className="text-[22px] font-semibold">
                No savings goals yet
              </h3>
              <p className="text-Gray-purple text-center text-sm">
                Before you can add savings, you'll need to create a goal. Start
                by choosing something you'd like to save for!
              </p>
              <button
                onClick={() => {
                  (setIsAddSavingsGoalModalOpen(true),
                    setIsSelectSavingsModalOpen(false));
                }}
                className="py-2 bg-Purple w-full rounded-full text-white font-medium cursor-pointer"
              >
                Create a Savings Goal
              </button>
              <button
                onClick={() => setIsSelectSavingsModalOpen(false)}
                className="py-2 border w-full
               rounded-full text-Purple font-medium cursor-pointer"
              >
                Maybe Later
              </button>
            </div>
          </>
        ) : (
          <>
            <div className="space-y-1">
              <h2 className="text-xl sm:text-2xl font-bold">
                Select a Savings Goal
              </h2>
              <IoClose
                onClick={() => setIsSelectSavingsModalOpen(false)}
                className="text-4xl absolute right-3 sm:right-5 top-3 sm:top-5 cursor-pointer"
              />

              <p className="text-Gray-purple text-[15px] sm:text-base">
                Choose which goal you'd like to add money toward.
              </p>
            </div>
            <div className="space-y-4 overflow-hidden max-h-85 overflow-y-auto pr-3">
              {savingsGoals.map((goal, idx) => (
                <GoalCard
                  key={goal.id}
                  activeGoal={activeGoal}
                  id={goal.id}
                  handleSelectedSavingsGoal={handleSelectedSavingsGoal}
                  idx={idx}
                  title={goal.title}
                  category={goal.category}
                  spent={goal.spent}
                  amount={goal.amount}
                />
              ))}
            </div>
            <div className="space-y-2.5">
              <p className="text-Gray-purple text-sm">
                <BsExclamationCircle className="inline-block mr-2" />
                You can create another savings goal from the Set a Goal action.
              </p>
              <div className="flex flex-col gap-3">
                <button
                  disabled={activeGoal === null}
                  onClick={() => {
                    (setIsAddSavingsModalOpen(true), setIsSelectSavingsModalOpen(false));
                  }}
                  className="w-full bg-Purple py-2.25 rounded-full text-white font-medium disabled:bg-Purple/70 duration-300 not-disabled:cursor-pointer disabled:cursor-not-allowed"
                >
                  Continue
                </button>
                <button
                  onClick={() => setIsSelectSavingsModalOpen(false)}
                  className="w-full border text-Purple font-medium py-2.25 rounded-full cursor-pointer"
                >
                  Cancel
                </button>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
