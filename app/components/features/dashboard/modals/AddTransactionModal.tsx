import DatePicker from "@/components/ui/DatePicker";
import { useEffect, useState } from "react";
import { FaCheck, FaChevronDown } from "react-icons/fa6";
import { FiDatabase } from "react-icons/fi";
import { IoCloseOutline } from "react-icons/io5";
import { selectPosition } from "@/app/consts/SelectMenuPosition";
interface IProps {
  isModalOpen: boolean;
  setIsModalOpen: () => void;
}
export default function AddTransactionModal({
  setIsModalOpen,
  isModalOpen,
}: IProps) {
  const [select, setSelect] = useState<keyof typeof selectPosition>("Food");
  const [isOpen, setIsOpen] = useState(false);
  const topPosition = selectPosition[select];

  const categories: (keyof typeof selectPosition)[] = [
    "Food",
    "Income",
    "Entertainment",
    "Transportation",
    "Shopping",
    "Utilities",
    "Health",
    "Housing",
    "Education",
  ];

  const handleSelect = (id: number) => {
    setIsOpen(false);
    setSelect(categories[id]);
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
      <div
        onClick={setIsModalOpen}
        className="fixed inset-0 bg-black/30 z-50"
      />
      <div className="bg-white w-[93%] sm:w-140 z-50 px-4 py-8 sm:p-6 rounded-2xl space-y-6 relative">
        <IoCloseOutline
          onClick={setIsModalOpen}
          className="absolute right-4 top-6 text-4xl cursor-pointer"
        />
        <div className="flex gap-4">
          <div className="flex justify-center items-center size-15 bg-[#d7c4fc] rounded-full">
            <FiDatabase className="text-3xl text-Purple" />
          </div>
          <div>
            <h2 className="text-xl sm:text-2xl font-bold">Add Transaction</h2>
            <p className="text-Gray-purple">Add recent transaction</p>
          </div>
        </div>
        <div className="space-y-4">
          <div className="flex flex-col gap-1">
            <label className="text-lg font-semibold">Name</label>
            <input
              type="text"
              className="border rounded-lg px-3 py-2 outline-Purple"
              placeholder="Netflix"
            />
          </div>
          <div className="relative flex flex-col gap-1">
            <label className="text-lg font-semibold">Category</label>
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="w-full flex justify-between items-center border rounded-xl px-3 py-2 cursor-pointer"
            >
              <span className="font-medium">{select}</span>
              <FaChevronDown className="text-sm" />
            </button>
            <div
              className={`${isOpen ? "opacity-100" : "opacity-0 pointer-events-none"} bg-white absolute ${topPosition} w-full h left-0 p-1 shadow-[0_4px_25px]/25 rounded-lg z-20 flex flex-col`}
            >
              <div className="pl-2 py-1.5 text-[13px] text-Gray-purple">
                All Categories
              </div>
              {categories.map((category, id) => (
                <button
                  onClick={() => handleSelect(id)}
                  key={id}
                  className="text-left cursor-pointer text-sm pl-2 py-1.5 pr-8"
                >
                  {category}
                </button>
              ))}
            </div>
          </div>
          <div className="flex flex-col gap-1">
            <label className="text-lg font-semibold">Amount</label>
            <input
            min={1}
            onKeyDown={(e) => {
              if (e.key === "-" || e.key === "e") {
                e.preventDefault();
              }
            }}
              type="number"
              className="border rounded-lg px-3 py-2 outline-Purple"
              placeholder="e.g. 50.00"
            />
          </div>
          <DatePicker />
          <div className="grid grid-cols-2 gap-4">
            <button
              onClick={setIsModalOpen}
              className="border rounded-xl py-3 font-semibold text-Purple cursor-pointer"
            >
              Cancel
            </button>
            <button className="bg-Purple rounded-xl py-3 font-medium text-white flex items-center justify-center gap-2 text-[15px]">
              <FaCheck className="text-[17px]" /> Add Transaction
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
