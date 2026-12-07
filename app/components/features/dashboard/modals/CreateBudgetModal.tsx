import { useState } from "react";
import { FaChevronDown } from "react-icons/fa6";
import { IoClose } from "react-icons/io5";
import { RiTargetFill } from "react-icons/ri";
import { selectPosition } from "@/app/consts/SelectMenuPosition";
import { billCategories } from "@/app/data/bill-categories";
import DatePicker from "@/components/ui/DatePicker";
import Category from "@/app/components/ui/Category";
interface IProps {
  isModalOpen: boolean;
  setIsModalOpen: React.Dispatch<React.SetStateAction<boolean>>;
}
export default function CreateBudgetModal({
  isModalOpen,
  setIsModalOpen,
}: IProps) {
  const [date, setDate] = useState<Date>();
  const [select, setSelect] = useState<keyof typeof selectPosition>("Food");

  return (
    <div
      className={`${isModalOpen ? "opacity-100" : "opacity-0 pointer-events-none"} fixed inset-0 flex justify-center items-center z-50`}
    >
      <div
        onClick={() => setIsModalOpen(false)}
        className="bg-black/30 fixed inset-0 z-50"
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
        <Category select={select} setSelect={setSelect} />
        <div className="flex flex-col gap-1">
          <label className="text-lg font-semibold">Monthly Budget Amount</label>
          <input
            // value={transaction.amount}
            min={1}
            onKeyDown={(e) => {
              if (e.key === "-" || e.key === "e") {
                e.preventDefault();
              }
            }}
            // onChange={(e) =>
            //   setTransaction((prev) => ({
            //     ...prev,
            //     amount: Number(e.target.value),
            //   }))
            // }
            type="number"
            className="border rounded-lg px-3 py-2 outline-Purple"
            placeholder="$ 500.00"
          />
        </div>
        <div className="space-y-1">
          <div className="text-lg font-semibold">Start Date</div>
          <DatePicker date={date} setDate={setDate} />
        </div>
        <div className="grid grid-cols-2 gap-4">
          <button
            onClick={() => setIsModalOpen(false)}
            className="border rounded-xl py-3 font-semibold text-Purple cursor-pointer"
          >
            Cancel
          </button>
          <button
            // onClick={handleAddTransaction}
            className="bg-Purple rounded-xl py-3 font-medium text-white gap-2 cursor-pointer px-4"
          >
             Create Budget
          </button>
        </div>
      </div>
    </div>
  );
}
