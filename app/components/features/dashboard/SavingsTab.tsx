import TabHeader from "../../ui/TabHeader";
import SavingsOverview from "./SavingsOverview";
import SavingsGoals from "./SavingsGoals";
import SavingsTip from "./SavingsTip";
import QuickActions from "./QuickActions";
import { useDemoSavingsGoals } from "@/app/hooks/use-demo-savings-goals";
import { useState } from "react";

export default function SavingsTab() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const { savingsGoals, addSavingsGoal } = useDemoSavingsGoals();
  return (
    <div className="px-4 py-5 bg-white rounded-2xl space-y-4">
      <TabHeader
        title="Savings"
        desc="Build your financial future, one goal at a time."
        buttonName="Add Goal"
        isModalOpen={isModalOpen}
        setIsModalOpen={setIsModalOpen}
        addItem={addSavingsGoal}
      />
      <SavingsOverview />
      <SavingsGoals savingsGoals={savingsGoals} />
      <div className="grid xl:grid-cols-2 gap-4">
        <SavingsTip />
        <QuickActions />
      </div>
    </div>
  );
}
