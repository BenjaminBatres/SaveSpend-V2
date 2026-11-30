import Image from "next/image";
import { GoArrowRight } from "react-icons/go";
import { HiOutlineLightBulb } from "react-icons/hi";
import SavingsImg from "../../../assets/wallet-to-save-dollars-svgrepo-com.svg";
export default function SavingsTip() {
  return (
    <div className="px-5 py-6 bg-Purple-Theme rounded-2xl flex justify-between gap-3 relative">
      <div className="space-y-3">
        <div className="flex items-center gap-2.5">
          <HiOutlineLightBulb className="text-5xl text-Purple" />
          <h2 className="text-[22px] font-bold">Savings Tip</h2>
        </div>
        <p className="max-w-sm">
          <span className="font-bold">Try the 50/30/20 rule: </span>Spend 50% on
          needs, 30% on wants, and save 20% of your income!
        </p>

        <button className="bg-Purple text-white px-5 py-2 rounded-xl font-medium flex gap-2 items-center">
          Learn more <GoArrowRight className="text-[26px]" />
        </button>
      </div>
      <Image
        src={SavingsImg}
        alt=""
        className="absolute right-4 top-6 sm:block w-10 sm:w-30"
      />
    </div>
  );
}
