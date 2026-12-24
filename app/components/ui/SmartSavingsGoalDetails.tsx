import { LuLaptop } from "react-icons/lu";
import type TItems from "@/app/types/item-tips.types"

export default function SmartSavingsGoalDetails({ items }: TItems) {
  return (
    <div className="space-y-3">
      <div className="space-y-1">
        <LuLaptop className="text-2xl text-Purple"/>
        <h3 className="text-2xl font-semibold text-Purple">$1,500</h3>
        <p className="text-Gray-purple text-sm">Your savings target</p>
      </div>
      <div className="space-y-1.5">
        {items?.map((item, id) => (
          <div key={id} className="space-y-1 flex justify-between">
              <div className="font-semibold">{item.label}</div>
              <div className="font-semibold text-lg">{item.value}</div>
           
          </div>
        ))}
      </div>
    </div>
  );
}
