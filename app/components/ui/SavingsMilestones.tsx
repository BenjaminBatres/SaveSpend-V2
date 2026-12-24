import TItems from "@/app/types/item-tips.types";
import { IoIosCheckmarkCircle } from "react-icons/io";

export default function SavingsMilestones({ items }: TItems) {
  return (
    <div className="space-y-3">
      <div className="space-y-1.5">
        <h2 className="text-xl font-semibold text-Purple">
          Progress toward a $2,000 goal
        </h2>
        <p className="text-2xl font-semibold text-Green">$1,000 / $2,000</p>
        <div className={`w-full rounded-full bg-[#e7e1ef]`}>
          <div className={`h-3 rounded-full bg-Green w-1/2`} />
        </div>
      </div>
      <div className="space-y-3">
        {items?.map((item, id) => (
          <div key={id} className="space-y-1 flex justify-between">
            <div className="flex justify-center items-center gap-2">
              {id < 2 ? (
                <IoIosCheckmarkCircle className="text-lg text-Green" />
              ) : (
                <div className="size-4 bg-Gray-purple rounded-full"></div>
              )}

              <div className="font-semibold">{item.label}</div>
            </div>
            <div className="font-semibold text-lg">
              ${Number(item.value).toLocaleString()}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
