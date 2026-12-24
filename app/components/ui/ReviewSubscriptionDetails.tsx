import type TItems from "@/app/types/item-tips.types";

export default function ReviewSubscriptionDetails({ items }: TItems) {
  return (
    <div className="space-y-2">
      <h3 className="text-[22px] font-semibold text-Purple">
        Your example subscriptions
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
        Canceling a $14.99 monthly subscription could save $179.88 per year.
      </p>
    </div>
  );
}
