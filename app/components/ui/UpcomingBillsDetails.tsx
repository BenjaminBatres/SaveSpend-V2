import type TItems from "@/app/types/item-tips.types";

export default function UpcomingBillsDetails({ items }: TItems) {
  return (
    <div className="space-y-2">
      <h3 className="text-xl font-semibold text-Purple">
        Example upcoming bills
      </h3>
      <div className="space-y-1.5">
        {items?.map((item, id) => (
          <div key={id} className="space-y-1 flex justify-between">
            <div className="font-semibold">{item.label}</div>
            <div className="font-semibold text-lg">{item.value}</div>
          </div>
        ))}
        <div className="space-y-1 flex justify-between">
          <div className="font-semibold">Total</div>
          <div className="font-semibold text-lg">$1,455</div>
        </div>
      </div>
    </div>
  );
}
