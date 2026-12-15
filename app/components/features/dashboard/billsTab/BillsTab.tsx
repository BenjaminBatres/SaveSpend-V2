import { useState } from "react";
import TabHeader from "../../../ui/TabHeader";
import BillsOverview from "./BillsOverview";
import Bill from "@/app/components/ui/Bill";
import { useDemoBills } from "@/app/hooks/use-demo-bills";
import Pagination from "@/app/components/ui/Pagination";
import DeleteBillModal from "../modals/DeleteBillModal";

export default function BillsTab() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const { bills, addBill, deleteBill, handleMarkAsPaid, handleMarkAsUnpaid } =
    useDemoBills();
  const [postsPerPage, setPostsPerPage] = useState(6);
  const [selectedBill, setSelectedBill] = useState("");
  const [currentPage, setCurrentPage]: any = useState(1);
  const lastPostIndex = currentPage * postsPerPage;
  const firstPostIndex = lastPostIndex - postsPerPage;
  const currentTransaction: any[] = bills.slice(firstPostIndex, lastPostIndex);
  const tableTop = [
    "Name",
    "Date",
    "Category",
    "Amount",
    "Paying for",
    "Status",
  ];

  const handleEditClick = (id: string) => {
    setSelectedBill(id);
    setIsDeleteModalOpen(true);
  };

  return (
    <div className="px-4 py-5 bg-white rounded-2xl space-y-4 sm:space-y-3">
      <TabHeader
        title="Bills"
        desc="Keep track of your upcoming bills."
        buttonName="Add Bill"
        isModalOpen={isModalOpen}
        setIsModalOpen={setIsModalOpen}
        addItem={addBill}
      />
      {selectedBill && (
        <DeleteBillModal
          selectedBill={selectedBill}
          bills={bills}
          isDeleteModalOpen={isDeleteModalOpen}
          setIsDeleteModalOpen={setIsDeleteModalOpen}
          onDelete={deleteBill}
        />
      )}

      <div className="flex flex-col md:flex-row gap-4">
        <BillsOverview demoBills={bills} />
      </div>
      <div className="text-2xl font-semibold">All Bills</div>
      <table className="w-full">
        <thead className="hidden md:table-header-group">
          <tr>
            {tableTop.map((item, id) => (
              <th
                key={id}
                className={`text-left text-Gray-purple font-semibold ${id === 0 ? "pl-0" : "pl-5"}`}
              >
                {item}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {currentTransaction.map((bill) => (
            <Bill
              key={bill.id}
              id={bill.id}
              name={bill.name}
              category={bill.category}
              dueDate={bill.dueDate}
              amount={bill.amount}
              frequency={bill.frequency}
              status={bill.status}
              isPaid={bill.isPaid}
              handleEditClick={handleEditClick}
              handleMarkAsPaid={handleMarkAsPaid}
              handleMarkAsUnpaid={handleMarkAsUnpaid}
              selectedBill={selectedBill}
            />
          ))}
        </tbody>
      </table>
      <Pagination
        postsPerPage={postsPerPage}
        totalPosts={bills.length}
        setCurrentPage={setCurrentPage}
        currentPage={currentPage}
      />
    </div>
  );
}
