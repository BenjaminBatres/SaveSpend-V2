import Goal from "../../ui/Goal";
import type SavingsGoal from "@/app/types/savings-goal.types";
interface IProps {
  savingsGoals: SavingsGoal[]
  handleEditClick: (id: string) => void;
}

export default function SavingsGoals({savingsGoals, handleEditClick} : IProps) {
  return (
    <div>
      <h2 className="text-xl font-bold">Your Savings Goals</h2>
      <div className="flex overflow-x-auto gap-4 py-4">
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
          />
        ))}
      </div>
    </div>
  );
}
