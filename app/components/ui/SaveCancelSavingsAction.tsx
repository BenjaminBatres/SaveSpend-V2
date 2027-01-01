import { IoMdSave } from "react-icons/io";

interface IProps {
  setIsEditModalOpen: (isOpen: boolean) => void;
  handleUpdateGoal: () => void;
}
export default function SaveCancelSavingsAction({
  setIsEditModalOpen,
  handleUpdateGoal,
}: IProps) {
  return (
    <>
      <button
        className="border rounded-2xl px-5 py-2.5 text-Purple font-semibold w-full lg:w-auto cursor-pointer"
        onClick={() => setIsEditModalOpen(false)}
      >
        Cancel
      </button>
      <button
        onClick={() => handleUpdateGoal()}
        className="border rounded-2xl px-5 py-2.5 text-white bg-Purple font-medium w-full flex justify-center items-center gap-2 cursor-pointer"
      >
        <IoMdSave className="text-xl" />
        Save Changes
      </button>
    </>
  );
}
