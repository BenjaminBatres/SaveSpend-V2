import { useEffect, useState } from "react";
import { IoClose } from "react-icons/io5";
import { RiTargetFill } from "react-icons/ri";
import { selectPosition } from "@/app/consts/SelectMenuPosition";
import Category from "@/app/components/ui/Category";
import Budget from "@/app/types/budget.types";
import { BsExclamationCircle } from "react-icons/bs";
import BlackBackgroundOverlay from "@/app/components/ui/BlackBackgroundOverlay";

type FieldValues = {
  spent: string;
  amount: string;
};

type InputField = {
  id: string;
  label: string;
  placeholder: string;
  stateKey: keyof FieldValues;
};
interface IProps {
  isModalOpen: boolean;
  setIsModalOpen: React.Dispatch<React.SetStateAction<boolean>>;
  addBudget: (item: any) => void;
}
export default function CreateBudgetModal({
  isModalOpen,
  setIsModalOpen,
  addBudget,
}: IProps) {
  const [select, setSelect] = useState<keyof typeof selectPosition>("Food");
  const [message, setMessage] = useState("");
  const [budget, setBudget] = useState({
    category: select,
    spent: 0,
    amount: 0,
  });

  const inputFields: InputField[] = [
    {
      label: "Monthly Budget Amount",
      id: "amount",
      placeholder: "500",
      stateKey: "amount",
    },
    {
      label: "Budget Spent",
      id: "spent",
      placeholder: "200",
      stateKey: "spent",
    },
  ];

  const handleInputChange = (stateKey: string, value: string) => {
    setBudget({
      ...budget,
      [stateKey]: Number(value),
    });
  };

  const handleAddBudget = () => {
    setMessage("");

    if (budget.amount <= 0) {
      return setMessage("Amount must be greater than $0.");
    }
    if (budget.amount > 10000) {
      return setMessage("Budget cannot exceed $10,000.");
    }
    if (budget.spent <= 0) {
      return setMessage("Spent must be greater than $0.");
    }

    const newBudget: Omit<Budget, "id"> = {
      amount: budget.amount,
      spent: budget.spent,
      category: select,
    };

    addBudget({
      ...newBudget,
      id: crypto.randomUUID(),
    });

    setBudget({
      category: select,
      spent: 0,
      amount: 0,
    });

    setSelect("Food");
    setIsModalOpen(false);
  };

  useEffect(() => {
    document.body.style.overflow = isModalOpen ? "hidden" : "auto";

    return () => {
      document.body.style.overflow = "auto";
    };
  }, [isModalOpen]);

  return (
    <div
      className={`${isModalOpen ? "opacity-100" : "opacity-0 pointer-events-none"} fixed inset-0 flex justify-center items-center z-50`}
    >
      <BlackBackgroundOverlay
        setIsModalOpen={() => setIsModalOpen(false)}
        isModalOpen={isModalOpen}
      />
      <div className="bg-white w-[93%] sm:w-120 py-6 px-4 sm:p-6 z-50 rounded-2xl relative space-y-4">
        <IoClose
          onClick={() => setIsModalOpen(false)}
          className="absolute right-4 sm:right-6 top-4 sm:top-6 text-4xl cursor-pointer"
        />
        <div className="flex items-center gap-4 sm:gap-6 border-b pb-4">
          <div className="flex justify-center items-center size-14 sm:size-17 bg-Purple-Theme rounded-full">
            <RiTargetFill className="text-Purple text-4xl sm:text-5xl" />
          </div>
          <div>
            <h2 className="text-xl sm:text-2xl font-bold">Create Budget</h2>
            <p className="text-Gray-purple">
              Set a spending limit for a catgory
            </p>
          </div>
        </div>
        <Category isLabel={true} select={select} setSelect={setSelect} />
        {inputFields.map((field) => (
          <div key={field.id} className="flex flex-col gap-1">
            <label className="text-lg font-semibold">{field.label}</label>
            <input
              value={budget[field.stateKey] || ""}
              min={1}
              max={10000}
              onKeyDown={(e) => {
                if (e.key === "-" || e.key === "e") {
                  e.preventDefault();
                }
              }}
              onChange={(e) =>
                handleInputChange(field.stateKey, e.target.value)
              }
              type="number"
              className="border rounded-lg px-3 py-2 outline-Purple"
              placeholder={`$ ${field.placeholder}.00`}
            />
          </div>
        ))}

        {message && (
          <p className="flex items-center gap-2 text-pink-500 text-sm">
            <BsExclamationCircle /> {message}
          </p>
        )}
        <div className="grid grid-cols-2 gap-4">
          <button
            onClick={() => setIsModalOpen(false)}
            className="border rounded-xl py-3 font-semibold text-Purple cursor-pointer"
          >
            Cancel
          </button>
          <button
            onClick={handleAddBudget}
            className="bg-Purple rounded-xl py-3 font-medium text-white gap-2 cursor-pointer px-4"
          >
            Create Budget
          </button>
        </div>
      </div>
    </div>
  );
}
