import Image from "next/image";
import { GoArrowRight } from "react-icons/go";
import { HiOutlineLightBulb } from "react-icons/hi";
import SavingsImg from "../../../assets/wallet-to-save-dollars-svgrepo-com.svg";
import SavingsTipModal from "./modals/SavingsTipModal";
import { useEffect, useState } from "react";
import { savingsTips } from "@/app/data/savings-tip-data";
import type { SavingsTip } from "@/app/data/savings-tip-data";

type SavingTipIndex = 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9;
interface IProps {
  setActiveTab: (item: string) => void;
}

export default function SavingsTip({setActiveTab}:IProps) {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [savingsTip, setSavingTip] = useState<SavingsTip>(savingsTips[0]);
  const [randomSavingTip, setRandomSavingTip] = useState<SavingTipIndex>(0);
  const getRandomTip = () => {
    const randomIndex = Math.floor(Math.random() * savingsTips.length);
    setSavingTip(savingsTips[randomIndex]);
    setRandomSavingTip(randomIndex as SavingTipIndex);
  };
  useEffect(() => {
    getRandomTip();
  }, []);
  return (
    <>
      <SavingsTipModal
        isModalOpen={isModalOpen}
        setIsModalOpen={() => setIsModalOpen(false)}
        savingsTip={savingsTip}
        randomSavingTip={randomSavingTip}
        setActiveTab={setActiveTab}
      />

      <div className="px-5 py-6 bg-Purple-Theme rounded-2xl flex justify-between gap-3 relative">
        <div className="space-y-3">
          <div className="flex items-center gap-2.5">
            <HiOutlineLightBulb className="text-5xl text-Purple" />
            <h2 className="text-[22px] font-bold">Savings Tip</h2>
          </div>
          <p className="max-w-md">
            <span className="font-bold">{savingsTip.title}: </span>
            {savingsTip.description}
          </p>

          <button
            onClick={() => setIsModalOpen(true)}
            className="bg-Purple text-white px-5 py-2 rounded-xl font-medium flex gap-2 items-center cursor-pointer"
          >
            Learn more <GoArrowRight className="text-[26px]" />
          </button>
        </div>
        <Image
          src={SavingsImg}
          alt=""
          className="absolute right-4 top-7 w-10 sm:w-22"
        />
      </div>
    </>
  );
}
