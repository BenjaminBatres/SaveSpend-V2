import type TItems from "@/app/types/item-tips.types";

export default function TrackSpendingsDetails({ items }: TItems) {
  return (
    <div className="space-y-2.5">
      <div className="space-y-1.5">
        <p className="text-Gray-purple text-sm">
          Example monthly food spending
        </p>
        <h3 className="text-2xl font-semibold text-Purple">$600</h3>
      </div>
      <div className="space-y-3">
        {items?.slice(0, 3).map((item, id) => (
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
                  width: `${Math.floor((Number(item.value) / 600) * 100)}%`,
                }}
              ></div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
