import { categoryColors } from "@/app/data/category-colors";
import { BsThreeDots } from "react-icons/bs";

interface IProps {
  id: string;
  description: string;
  category: keyof typeof categoryColors;
  amount: number;
  date: string;
  handleEditClick: (item: string) => void;
}

export default function Transaction({
  id,
  description,
  date,
  amount,
  category,
  handleEditClick,
}: IProps) {
  const colors = categoryColors[category];
  return (
    <tr onClick={() => handleEditClick(id)} className="border-b cursor-pointer">
      {/* Date Desktop */}
      <td className="hidden sm:table-cell pl-5 py-4 font-medium">
        {new Date(date).toLocaleDateString("en-US", {
          year: "numeric",
          day: "numeric",
          month: "short",
          timeZone: 'UTC'
        })}
      </td>
      {/* Description */}
      <td className="pl-3 sm:pl-5 py-4 font-medium">
        {description}
        <div
          className="sm:hidden px-3 py-0.5 border w-fit rounded-full font-medium mt-2"
          style={{
            backgroundColor: colors.background,
            color: colors.text,
          }}
        >
          {category}
        </div>
      </td>
      <td className="hidden sm:table-cell pl-5 py-2">
        <div
          className="px-3 py-0.5 border w-fit rounded-full font-medium"
          style={{
            backgroundColor: colors.background,
            color: colors.text,
          }}
        >
          {category}
        </div>
      </td>
      <td
        className={`flex flex-col gap-2 sm:table-cell items-end pl-5 pr-7 sm:px-5 py-4 relative`}
      >
        <div className="flex flex-col sm:flex-row justify-between items-end sm:items-center">
          {category === "Income" ? (
            <span className="text-Green font-semibold">
              {new Intl.NumberFormat("en-US", {
                style: "currency",
                currency: "USD",
              }).format(amount)}
            </span>
          ) : (
            <span className="text-[#E05252] font-semibold">
              {new Intl.NumberFormat("en-US", {
                style: "currency",
                currency: "USD",
              }).format(amount * -1)}
            </span>
          )}
          <span className="text-[15px] sm:hidden font-medium">
            {new Date(date).toLocaleDateString("en-US", {
              year: "numeric",
              day: "numeric",
              month: "short",
              timeZone: 'UTC'
            })}
          </span>

          <BsThreeDots className="absolute sm:static top-9 right-1.5 rotate-90 sm:rotate-0 cursor-pointer text-xl" />
        </div>
      </td>
    </tr>
  );
}
