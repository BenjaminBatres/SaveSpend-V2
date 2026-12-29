import BlackBackgroundOverlay from "@/app/components/ui/BlackBackgroundOverlay";
import { useEffect, useState } from "react";
import { HiOutlineLightBulb } from "react-icons/hi";
import { savingsTips } from "@/app/data/savings-tip-data";
import type { SavingsTip } from "@/app/data/savings-tip-data";
import { IoClose } from "react-icons/io5";
import { AiOutlineExclamationCircle } from "react-icons/ai";
import BudgetRuleDetails from "@/app/components/ui/BudgetRuleDetails";
import EmergencyFundDetails from "@/app/components/ui/EmergencyFundDetails";
import PayYourselfDetails from "@/app/components/ui/PayYourselfDetails";
import SmartSavingsGoalDetails from "@/app/components/ui/SmartSavingsGoalDetails";
import SmartMeaning from "@/app/components/ui/SmartMeaning";
import TrackSpendingsDetails from "@/app/components/ui/TrackSpendingsDetails";
import ReviewSubscriptionDetails from "@/app/components/ui/ReviewSubscriptionDetails";
import ReduceSpendingsDetails from "@/app/components/ui/ReduceSpendingsDetails";
import UpcomingBillsDetails from "@/app/components/ui/UpcomingBillsDetails";
import SavingsMilestones from "@/app/components/ui/SavingsMilestones";
import BudgetMonthlyDetails from "@/app/components/ui/BudgetMonthlyDetails";

type SavingTipIndex = 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9;
interface IProps {
  isModalOpen: boolean;
  setIsModalOpen: (isOpen: boolean) => void;
  savingsTip: SavingsTip;
  randomSavingTip: SavingTipIndex;
  setActiveTab: (item: string) => void;
}

export default function SavingsTipModal({
  isModalOpen,
  setIsModalOpen,
  savingsTip,
  randomSavingTip,
  setActiveTab,
}: IProps) {
  const savingTipComponents = {
    0: <BudgetRuleDetails />,
    1: <EmergencyFundDetails items={savingsTip.example?.items} />,
    2: <PayYourselfDetails items={savingsTip.example?.items} />,
    3: <SmartSavingsGoalDetails items={savingsTip.example?.items} />,
    4: <TrackSpendingsDetails items={savingsTip.example?.items} />,
    5: <ReviewSubscriptionDetails items={savingsTip.example?.items} />,
    6: <ReduceSpendingsDetails items={savingsTip.example?.items} />,
    7: <UpcomingBillsDetails items={savingsTip.example?.items} />,
    8: <SavingsMilestones items={savingsTip.example?.items} />,
    9: <BudgetMonthlyDetails />,
  };

  const handleActionButton = (tab: string) => {
    tab === "Savings" ? setIsModalOpen(false) : setActiveTab(tab);
  };

  useEffect(() => {
    document.body.style.overflow = isModalOpen ? "hidden" : "auto";
  }, [isModalOpen]);
  return (
    <div
      className={`${isModalOpen ? "opacity-100" : "opacity-0 pointer-events-none"} fixed inset-0 flex justify-center items-center z-50`}
    >
      <BlackBackgroundOverlay
        isModalOpen={isModalOpen}
        setIsModalOpen={setIsModalOpen}
      />
      <div className="bg-white w-[97%] lg:w-220 z-50 p-4 pr-2 rounded-2xl relative space-y-7">
        <div className="flex justify-between items-center pr-4">
          <div className="flex items-center gap-2.5">
            <div className="flex justify-center items-center size-13 bg-Purple-Theme rounded-2xl">
              <HiOutlineLightBulb className="text-4xl text-Purple" />
            </div>
            <h3 className="text-xl font-bold">Savings Tip</h3>
          </div>
          <div className="flex flex-col items-end gap-2">
            <IoClose
              className="text-3xl cursor-pointer"
              onClick={() => setIsModalOpen(false)}
            />
            <p className="bg-Purple-Theme px-2 py-0.75 text-Purple text-[15px] font-medium rounded-full">
              Tip {randomSavingTip + 1} of {savingsTips.length}
            </p>
          </div>
        </div>
        <div className="max-h-105 overflow-y-auto 2xl:max-h-160 space-y-4">
          <div className="space-y-2 pr-4">
            <div className="space-y-4">
              <p className="bg-Purple-Theme px-2 py-0.75 text-Purple text-[15px] font-semibold rounded-full w-fit">
                {savingsTip.category}
              </p>

              <div className="space-y-2.5">
                <h2 className="text-2xl font-bold">{savingsTip.title}</h2>
                <p className="text-Gray-purple">{savingsTip.description}</p>
              </div>
            </div>

            <div className="bg-Purple-Theme p-3 rounded-lg">
              {savingTipComponents[randomSavingTip] ?? null}
            </div>
          </div>
          {randomSavingTip === 0 && (
            <div className="space-y-2 pr-4">
              <h3 className="font-semibold">Let's Look at an example</h3>
              <div className="space-y-1.5">
                {savingsTip.example?.subtitle ? (
                  <>
                    <p className="text-2xl font-semibold text-Purple">
                      {savingsTip.example?.title}
                    </p>
                    <p className="text-Gray-purple text-sm font-semibold">
                      {savingsTip.example?.subtitle}
                    </p>
                  </>
                ) : (
                  <p className="text-Gray-purple font-semibold">
                    {savingsTip.example?.title}
                  </p>
                )}
                {savingsTip.example?.items.map((item, id) => (
                  <div key={id} className="flex justify-between">
                    <p className="text-Gray-purple">{item.label}</p>
                    <p className="text-Gray-purple font-semibold">
                      {item.value}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}
          {randomSavingTip === 3 && <SmartMeaning />}

          <div className="space-y-1.5">
            <h3 className="text-xl font-semibold">Why it matters</h3>
            <p className="text-Gray-purple">{savingsTip.whyItMatters}</p>
          </div>

          <div className="space-y-3 pr-4">
            <h3 className="text-xl font-semibold">How to get started</h3>
            <ol className="list-decimal pl-8">
              {savingsTip.steps.map((step, id) => (
                <li key={id} className="text-Gray-purple">
                  {step}
                </li>
              ))}
            </ol>
            <div className="p-3 bg-Purple-Theme rounded-lg space-y-1">
              <div className="flex items-center gap-2">
                <AiOutlineExclamationCircle className="text-Purple text-xl" />
                <p className="font-medium text-Purple">Reminder</p>
              </div>
              <p className="text-Gray-purple">{savingsTip.whyItMatters}</p>
            </div>
          </div>
        </div>
        <div className="pr-2">
          <button
            onClick={() => handleActionButton(savingsTip.actionType)}
            className="w-full py-2 rounded-full bg-Purple text-white font-semibold cursor-pointer"
          >
            {savingsTip.actionText}
          </button>
        </div>
      </div>
    </div>
  );
}
