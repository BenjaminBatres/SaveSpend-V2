import TabHeader from "../../ui/TabHeader";
import SavingsOverview from "./SavingsOverview";
import SavingsGoals from "./SavingsGoals";
import SavingsTip from "./SavingsTip";
import QuickActions from "./QuickActions";
import { useDemoSavingsGoals } from "@/app/hooks/use-demo-savings-goals";
import { useState } from "react";
import DeleteSavingsGoalModal from "./modals/DeleteSavingsGoalModal";
import EditSavingsGoalModal from "./modals/EditSavingsGoalModal";
import SavingsGoal from "@/app/types/savings-goal.types";
import SelectSavingsGoalModal from "./modals/SelectSavingsGoalModal";
import AddSavingsModal from "./modals/AddSavingsModal";

interface IProps {
  setActiveTab: (item: string) => void;
}

export default function SavingsTab({ setActiveTab }: IProps) {
  const [isAddSavingsGoalModalOpen, setIsAddSavingsGoalModalOpen] =
    useState(false);
  const [activeGoal, setActiveGoal] = useState<null | number>(null);
  const { savingsGoals, addSavingsGoal, editGoal, deleteSavingsGoal } =
    useDemoSavingsGoals();
  const [selectedGoal, setSelectedGoal] = useState("");
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [isAddSavingsModalOpen, setIsAddSavingsModalOpen] = useState(false);
  const [isSelectSavingsModalOpen, setIsSelectSavingsModalOpen] =
    useState(false);
  const handleEditClick = (id: string) => {
    setSelectedGoal(id);
    setIsEditModalOpen(true);
  };
  const handleDeleteClick = (id: string) => {
    setSelectedGoal(id);
    setIsDeleteModalOpen(true);
  };

  const handleSelectedSavingsGoal = (id: string, idx: null | number) => {
    setSelectedGoal(id);
    setActiveGoal(idx);
  };

  const handleSaveGoal = (updatedGoal: Omit<SavingsGoal, "id">) => {
    editGoal(selectedGoal, updatedGoal);
    setIsEditModalOpen(false);
    setSelectedGoal("");
  };
  
  const handleSavingsGoal = (updatedSavingsGoal: Omit<SavingsGoal, "id">) => {
    editGoal(selectedGoal, updatedSavingsGoal);
    setIsAddSavingsModalOpen(false)
    setSelectedGoal("");
  }

  return (
    <div className="px-4 py-5 bg-white rounded-2xl space-y-4">
      <TabHeader
        title="Savings"
        desc="Build your financial future, one goal at a time."
        buttonName="Add Goal"
        isModalOpen={isAddSavingsGoalModalOpen}
        setIsModalOpen={setIsAddSavingsGoalModalOpen}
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
      {selectedGoal && (
        <EditSavingsGoalModal
          isEditModalOpen={isEditModalOpen}
          setIsEditModalOpen={setIsEditModalOpen}
          selectedGoal={selectedGoal}
          goals={savingsGoals}
          onSave={handleSaveGoal}
          isSelectSavingsModalOpen={isSelectSavingsModalOpen}
        />
      )}
      <SelectSavingsGoalModal
        isSelectSavingsModalOpen={isSelectSavingsModalOpen}
        setIsSelectSavingsModalOpen={setIsSelectSavingsModalOpen}
        savingsGoals={savingsGoals}
        activeGoal={activeGoal}
        handleSelectedSavingsGoal={handleSelectedSavingsGoal}
        setIsAddSavingsModalOpen={setIsAddSavingsModalOpen}
        setIsAddSavingsGoalModalOpen={setIsAddSavingsGoalModalOpen}
        isAddSavingsGoalModalOpen={isAddSavingsGoalModalOpen}
      />

      {selectedGoal && (
        <AddSavingsModal
          isModalOpen={isAddSavingsModalOpen}
          setIsModalOpen={setIsAddSavingsModalOpen}
          selectedGoal={selectedGoal}
          goals={savingsGoals}
          onSave={handleSavingsGoal}
          setSelectedGoal={setSelectedGoal}
          setActiveGoal={setActiveGoal}
        />
      )}
      <SavingsOverview goals={savingsGoals} />
      <SavingsGoals
        savingsGoals={savingsGoals}
        handleEditClick={handleEditClick}
        handleDeleteClick={handleDeleteClick}
        setIsModalOpen={() => setIsAddSavingsGoalModalOpen(true)}
      />
      <div className="grid xl:grid-cols-2 gap-4">
        <SavingsTip setActiveTab={setActiveTab} />
        <QuickActions
          setIsModalOpen={setIsAddSavingsGoalModalOpen}
          setIsSelectSavingsModalOpen={setIsSelectSavingsModalOpen}
        />
      </div>
    </div>
  );
}
