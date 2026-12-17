import { FaRegTrashAlt } from "react-icons/fa";
import { IoClose } from "react-icons/io5";

interface IProps {
  title: string;
  desc: string;
  setIsDeleteModalOpen: () => void;
}
export default function ModalDeleteHeader({
  title,
  desc,
  setIsDeleteModalOpen,
}: IProps) {
  return (
    <div>
      <IoClose
        onClick={setIsDeleteModalOpen}
        className="absolute right-6 text-4xl cursor-pointer"
      />
      <div className="flex flex-col items-center gap-2">
        <div className="flex justify-center items-center size-16 bg-[#f8e2ea] rounded-full">
          <FaRegTrashAlt className="text-3xl text-red-500" />
        </div>
        <h2 className="text-2xl font-bold capitalize">Delete {title}?</h2>
        <p className="text-center max-w-85 text-Gray-purple">
          {desc}
        </p>
      </div>
    </div>
  );
}
