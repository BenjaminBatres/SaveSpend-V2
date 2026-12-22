import { IoAddOutline } from "react-icons/io5";
import Goal from "../../ui/Goal";
import type SavingsGoal from "@/app/types/savings-goal.types";
import { LuLaptop, LuPiggyBank } from "react-icons/lu";
import { HiOutlineShieldCheck } from "react-icons/hi";
import { FaPlane } from "react-icons/fa6";
interface IProps {
  savingsGoals: SavingsGoal[];
  handleEditClick: (id: string) => void;
  handleDeleteClick: (id: string) => void;
  setIsModalOpen: () => void;
}

export default function SavingsGoals({
  savingsGoals,
  handleEditClick,
  handleDeleteClick,
  setIsModalOpen,
}: IProps) {
  const suggestGoals = [
    {
      icon: <HiOutlineShieldCheck />,
      name: "Emergency Fund",
      desc: "Prepare for the unexpected",
      background: "#FFF0E5",
      color: "#C56A32",
    },
    {
      icon: <FaPlane />,
      name: "Dream Vacation",
      desc: "Save for your next adventure",
      background: "#E6F0FF",
      color: "#4776C5",
    },
    {
      icon: <LuLaptop />,
      name: "New Technology",
      desc: "Save for something special",
      background: "#E8F3F4",
      color: "#397F83",
    },
  ];
  return (
    <div>
      <h2 className="text-xl font-bold">Your Savings Goals</h2>
      <div className="flex overflow-x-auto gap-4 py-4">
        {savingsGoals.length < 1 ? (
          <div className="rounded-2xl grid lg:grid-cols-2 gap-y-4 gap-x-3">
            <div className="space-y-4 bg-Purple-Theme py-6 px-5 lg:px-6 rounded-2xl">
              <div className="space-y-2.5">
                <h2 className="font-bold text-2xl">No savings goal yet!</h2>
                <p className="text-Gray-purple">
                  Start by creating your first savings goal. Wheather it's a
                  dream vacation or an emergency fund, we'll help you stay on
                  track.
                </p>
              </div>
              <button
                onClick={setIsModalOpen}
                className="bg-Purple rounded-2xl py-3 font-medium text-white flex items-center justify-center gap-2 cursor-pointer px-5 capitalize"
              >
                <IoAddOutline className="text-3xl" />
                Add your first goal
              </button>
            </div>
            <div className="py-6 px-4 lg:px-6 rounded-2xl shadow">
              <div className="flex flex-col items-center space-y-3">
                <div className="flex flex-col items-center gap-2">
                  <LuPiggyBank className="text-4xl text-Purple" />
                  <div>
                    <h2 className="text-xl font-bold">
                      What are you saving for?
                    </h2>
                    <p className="text-Gray-purple">
                      Here are a few ideas to get started.
                    </p>
                  </div>
                </div>
                <div className="space-y-4 w-full">
                  {suggestGoals.map((goal, id) => (
                    <div
                      key={id}
                      className="bg-Purple-Theme px-3 py-4 flex items-center gap-3 rounded-2xl"
                    >
                      <div
                        style={{
                          backgroundColor: goal.background,
                          color: goal.color,
                        }}
                        className="size-12 rounded-lg flex justify-center items-center text-2xl"
                      >
                        {goal.icon}
                      </div>
                      <div>
                        <h3 className="font-semibold text-lg">{goal.name}</h3>
                        <p className="text-Gray-purple">{goal.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        ) : (
          <>
            {savingsGoals.map((goal, id) => (
              <Goal
                key={id}
                id={goal.id}
                length={savingsGoals.length}
                title={goal.title}
                category={goal.category}
                amount={goal.amount}
                spent={goal.spent}
                dueDate={goal.dueDate}
                handleEditClick={handleEditClick}
                handleDeleteClick={handleDeleteClick}
              />
            ))}
          </>
        )}
      </div>
    </div>
  );
}
