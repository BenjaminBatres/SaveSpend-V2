import { FaRegTrashAlt } from "react-icons/fa";
import { LuPencil } from "react-icons/lu";
interface IProps {
    id: string,
    isOpen: boolean
    handleEditClick: (id: string) => void;
    handleDeleteClick: (id: string) => void;
}
export default function SavingsGoalDropDownMenu({isOpen, handleEditClick, id, handleDeleteClick}:IProps) {
  return (
    <div className={`${isOpen ? "opacity-100" : 'opacity-0 pointer-events-none'} absolute right-4 top-10 rounded-lg px-3 py-2.5 bg-white border shadow w-30 flex flex-col gap-2`}>
      <button onClick={() => handleEditClick(id)} className="flex items-center gap-1.5 cursor-pointer">
        <LuPencil /> Edit
      </button>

      <button onClick={() => handleDeleteClick(id)} className="flex items-center gap-1.5 text-rose-600 cursor-pointer">
        <FaRegTrashAlt className="text-[17px]" /> Delete
      </button>
    </div>
  );
}
