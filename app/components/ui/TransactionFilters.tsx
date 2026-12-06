import { useEffect, useRef, useState } from "react";
import { IoIosArrowDown } from "react-icons/io";

interface IFilters {
  width?: string;
  icon: React.ReactNode;
  filters: string[];
  name: string;
  setSelected: React.Dispatch<React.SetStateAction<string>>;
}

export default function TransactionFilters({
  filters,
  name,
  icon,
  setSelected,
  width,
}: IFilters) {
  const [isOpen, setIsOpen] = useState(false);
  const selectRef: any = useRef(null);
  const handleFilter = (id: number, name: string) => {
    setIsOpen(false);
    setSelected(filters[id]);
  };
  useEffect(() => {
    function handleClickOutside(e: any) {
      if (selectRef.current && !selectRef.current.contains(e.target)) {
        setIsOpen(false);
      }
    }

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);
  return (
    <div className="relative" ref={selectRef}>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="border border-zinc-200 px-4 py-3 rounded-lg shadow cursor-pointer flex items-center gap-10"
      >
        <span className="text-2xl text-Purple md:hidden">{icon}</span>
        <span className="hidden md:block">{name}</span>
        <IoIosArrowDown className="hidden md:block text-lg" />
      </button>
      {isOpen && (
        <div
          className={`absolute top-15 right-0 w-38 ${width ? width : "md:w-full"} z-10`}
        >
          <div
            className={`flex flex-col gap-3 px-5 py-3 text-left bg-white shadow-[0_4px_24px_0]/25 rounded-lg max-h-75 ${filters.length > 5 && "overflow-y-scroll"}`}
          >
            {filters.map((opt, id) => (
              <button
                onClick={() => handleFilter(id, opt)}
                key={id}
                className="not-last:border-b border-Gray-100 not-last:pb-3 cursor-pointer w-full text-left text-sm"
              >
                {opt}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
