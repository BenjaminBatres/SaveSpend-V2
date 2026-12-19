import TabHeader from "../../ui/TabHeader";
import SavingsOverview from "./SavingsOverview";
import SavingsGoals from "./SavingsGoals";
import SavingsTip from "./SavingsTip";
import QuickActions from "./QuickActions";
import { useDemoSavingsGoals } from "@/app/hooks/use-demo-savings-goals";
import { useState } from "react";
import DeleteSavingsGoalModal from "./modals/DeleteSavingsGoalModal";

export default function SavingsTab() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const { savingsGoals, addSavingsGoal, deleteSavingsGoal } =
    useDemoSavingsGoals();
  const [selectedGoal, setSelectedGoal] = useState("");
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const handleEditClick = (id: string) => {
    setSelectedGoal(id);
    setIsDeleteModalOpen(true);
  };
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
      {selectedGoal && (
        <DeleteSavingsGoalModal
          goals={savingsGoals}
          isDeleteModalOpen={isDeleteModalOpen}
          selectedGoal={selectedGoal}
          setIsDeleteModalOpen={setIsDeleteModalOpen}
          onDelete={deleteSavingsGoal}
        />
      )}
      <SavingsOverview />
      <SavingsGoals
        savingsGoals={savingsGoals}
        handleEditClick={handleEditClick}
        setIsModalOpen={() => setIsModalOpen(true)}
      />
      <div className="grid xl:grid-cols-2 gap-4">
        <SavingsTip />
        <QuickActions />
      </div>
    </div>
  );
}
