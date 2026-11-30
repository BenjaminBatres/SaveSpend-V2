import React from "react";
import { BsThreeDots } from "react-icons/bs";
import { FaCarAlt } from "react-icons/fa";
import { FaHouse, FaPlane } from "react-icons/fa6";
import { IoCarOutline } from "react-icons/io5";
import Goal from "../../ui/Goal";

export default function SavingsGoals() {
  const savingsGoals = [
    {
      icon: <FaPlane />,
      background: "#E6F0FF",
      text: "#4776C5",
      title: "Dream Vacation",
      amount: 2000,
      spent: 1200,
      dueDate: "11-1-2027",
    },
    {
      icon: <FaHouse />,
      text: "#25865B",
      background: "#E5F7EE",
      title: "New Laptop",
      amount: 2000,
      spent: 1200,
      dueDate: "11-1-2027",
    },
    {
      icon: <FaCarAlt />,
      text: "#C56A32",
      background: "#FFF0E5",
      title: "Emergency Fund",
      amount: 2000,
      spent: 1200,
      dueDate: "11-1-2027",
    },
  ];
  return (
    <div>
      <h2 className="text-xl font-bold">Your Savings Goals</h2>
      <div className="flex overflow-x-auto gap-4 py-4">
        {savingsGoals.map((goal, id) => (
          <Goal
            key={id}
            length={savingsGoals.length}
            icon={goal.icon}
            text={goal.text}
            background={goal.background}
            title={goal.title}
            amount={goal.amount}
            spent={goal.spent}
            dueDate={goal.dueDate}
          />
        ))}
      </div>
    </div>
  );
}
