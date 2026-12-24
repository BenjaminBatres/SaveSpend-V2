import type TItems from "@/app/types/item-tips.types";

export default function ReduceSpendingsDetails({ items }: TItems) {
  return (
    <div className="space-y-2">
      <h3 className="text-xl font-semibold text-Purple">
        Potential monthly savings
      </h3>

      <div className="space-y-1.5">
        {items?.map((item, id) => (
          <div key={id} className="space-y-1 flex justify-between">
            <div className="font-semibold">{item.label}</div>
            <div className="font-semibold text-lg">{item.value}</div>
          </div>
        ))}
      </div>
      <p className="text-sm text-Gray-purple">
        That's $1,020 over 12 months if you maintain the changes.
      </p>
    </div>
  );
}
