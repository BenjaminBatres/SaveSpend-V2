import { IoAdd } from "react-icons/io5";
import { FaLightbulb } from "react-icons/fa";
import { RiTargetFill } from "react-icons/ri";
import { FaChevronRight } from "react-icons/fa";
import { FaPlus } from "react-icons/fa6";

export default function QuickActions() {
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
  return (
    <div className="space-y-5 shadow rounded-2xl px-5 py-6">
      <h2 className="text-[30px] leading-[100%] font-bold">Quick Actions</h2>
      <div className="space-y-2">
        {actions.map((action, id) => (
          <div
            key={id}
            className="flex justify-between items-center bg-Purple-Theme rounded-xl px-4 py-3"
          >
            <div className="flex items-center gap-3">
              <span className="text-3xl text-Purple">{action.icon}</span>
              <span className="font-medium">{action.title}</span>
            </div>
            <FaChevronRight className="text-Purple text-lg" />
          </div>
        ))}
      </div>
    </div>
  );
}
