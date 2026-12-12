import { IoClose } from "react-icons/io5";

interface IProps {
  icon: React.ReactNode;
  title: string;
  desc: string;
  setIsModalOpen: React.Dispatch<React.SetStateAction<boolean>>;
}

export default function ModalHeader({
  icon,
  title,
  desc,
  setIsModalOpen,
}: IProps) {
  return (
    <>
      <IoClose
        onClick={() => setIsModalOpen(false)}
        className="absolute right-4 sm:right-6 top-4 sm:top-6 text-4xl cursor-pointer"
      />
      <div className="flex items-center gap-4 sm:gap-6 border-b pb-4">
        <div className="flex justify-center items-center size-14 sm:size-17 bg-Purple-Theme rounded-full">
          <span className="text-Purple text-4xl sm:text-5xl">{icon}</span>
        </div>
        <div>
          <h2 className="text-xl sm:text-2xl font-bold">{title}</h2>
          <p className="text-Gray-purple">{desc}</p>
        </div>
      </div>
    </>
  );
}
