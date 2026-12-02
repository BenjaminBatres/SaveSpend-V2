import DatePicker from "@/components/ui/DatePicker";
import { useState } from "react";
import { BsArrowUpCircle } from "react-icons/bs";
import { FaCheck, FaChevronDown } from "react-icons/fa6";
import { FiDatabase, FiDownload } from "react-icons/fi";
import { IoCloseOutline } from "react-icons/io5";

interface IProps {
  isModalOpen: boolean;
  setIsModalOpen: () => void;
}
export default function AddTransactionModal({
  setIsModalOpen,
  isModalOpen,
}: IProps) {
  const [select, setSelect] = useState("Food");
  const [isOpen, setIsOpen] = useState(false);

  const categories = [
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
  const inputFields = [
    {
      label: "Name",
      placeholder: "Netflix",
      id: "name",
      type: "text",
      stateKey: "name",
    },
    {
      label: "Amount",
      placeholder: "e.g. 50.00",
      id: "amount",
      type: "number",
      stateKey: "number",
    },
  ];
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
            <h2 className="text-2xl font-bold">Add Transaction</h2>
            <p className="text-Gray-purple">Add money to your savings goal</p>
          </div>
        </div>
        <div className="grid grid-cols-2 ">
          <button className="flex justify-center items-center gap-2 bg-Purple text-white py-3.5 rounded-xl rounded-r-none font-medium">
            <BsArrowUpCircle className="text-2xl" /> Add money
          </button>
          <button className="flex justify-center items-center gap-2 bg-Purple-Theme py-3.5 rounded-xl rounded-l-none  font-medium">
            <FiDownload className="text-2xl text-Purple" /> Withdraw
          </button>
        </div>
        <div className="space-y-5">
          {inputFields.map((field) => (
            <div key={field.id} className="flex flex-col gap-1">
              <label className="text-lg font-semibold">{field.label}</label>
              <input
                type="text"
                className="border rounded-lg px-3 py-2 outline-Purple"
                placeholder={field.placeholder}
              />
            </div>
          ))}
          <div className="relative flex flex-col gap-1">
            <label className="text-lg font-semibold">Category</label>
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="w-full flex justify-between items-center border rounded-xl px-3 py-2"
            >
              <span className="font-medium">{select}</span>
              <FaChevronDown className="text-sm" />
            </button>
            <div
              className={`${isOpen ? "opacity-100" : "opacity-0 pointer-events-none"} duration-300 bg-white absolute -top-7 w-full h left-0 p-1 shadow-[0_4px_25px]/25 rounded-lg  z-20 flex flex-col`}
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
