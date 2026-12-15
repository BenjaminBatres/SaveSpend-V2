import Goal from "../../ui/Goal";
import type SavingsGoal from "@/app/types/savings-goal.types";
interface IProps {
  savingsGoals: SavingsGoal[]
}

export default function SavingsGoals({savingsGoals} : IProps) {
  return (
    <div>
      <h2 className="text-xl font-bold">Your Savings Goals</h2>
      <div className="flex overflow-x-auto gap-4 py-4">
        {savingsGoals.map((goal, id) => (
          <Goal
            key={id}
            length={savingsGoals.length}
            title={goal.title}
            category={goal.category}
            amount={goal.amount}
            spent={goal.spent}
            dueDate={goal.dueDate}
          />
        ))}
      </div>
    </div>
  );
}
