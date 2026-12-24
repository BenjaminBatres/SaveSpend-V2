import type TItems from "@/app/types/item-tips.types"

export default function EmergencyFundDetails({ items }: TItems) {
  return (
    <div className="space-y-3">
      <div className="space-y-1.5">
        <h2 className="text-2xl font-semibold text-Purple">$6,000</h2>
        <p className="text-Gray-purple text-sm">
          Example target based on $2,000 in essential monthly expenses.
        </p>
      </div>
      <div className="space-y-3">
        {items?.map((item, id) => (
          <div key={id} className="space-y-1">
            <div className="flex justify-between">
              <div className="font-semibold">{item.label}</div>
              <div className="font-semibold text-lg">
                ${Number(item.value).toLocaleString()}
              </div>
            </div>
            <div className={`w-full rounded-full bg-[#e7e1ef]`}>
              <div
                className={`h-3 rounded-full bg-Green`}
                style={{
                  width: `${Math.floor((Number(item.value) / 6000) * 100)}%`,
                }}
              ></div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
