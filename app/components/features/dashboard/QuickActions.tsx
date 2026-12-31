import { FaLightbulb } from "react-icons/fa";
import { RiTargetFill } from "react-icons/ri";
import { FaChevronRight } from "react-icons/fa";
import { FaPlus } from "react-icons/fa6";

interface IProps {
  setIsModalOpen: React.Dispatch<React.SetStateAction<boolean>>;
  setIsSelectSavingsModalOpen: React.Dispatch<React.SetStateAction<boolean>>;
}

export default function QuickActions({
  setIsModalOpen,
  setIsSelectSavingsModalOpen,
}: IProps) {
  const actions = [
    {
      icon: <FaPlus />,
      title: "Add Savings",
    },
    {
      icon: <RiTargetFill />,
      title: "Set a Goal",
    },
    {
      icon: <FaLightbulb />,
      title: "Get a Tip",
    },
  ];

  const handleActionButton = (title: string) => {
    if (title === "Set a Goal") {
      return setIsModalOpen(true);
    } else if (title === "Add Savings") {
      return setIsSelectSavingsModalOpen(true);
    }
  };
  return (
    <div className="space-y-5 shadow rounded-2xl px-5 py-6">
      <h2 className="text-[30px] leading-[100%] font-bold">Quick Actions</h2>
      <div className="space-y-2">
        {actions.map((action, id) => (
          <button
            key={id}
            onClick={() => handleActionButton(action.title)}
            className="flex justify-between items-center bg-Purple-Theme rounded-xl px-4 py-3 cursor-pointer w-full"
          >
            <div className="flex items-center gap-3">
              <span className="text-3xl text-Purple">{action.icon}</span>
              <span className="font-medium">{action.title}</span>
            </div>
            <FaChevronRight className="text-Purple text-lg" />
          </button>
        ))}
      </div>
    </div>
  );
}
