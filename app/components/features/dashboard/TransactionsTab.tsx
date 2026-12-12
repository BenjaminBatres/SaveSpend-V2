import { demoUser } from "@/app/data/demo-data";
import { IoAddOutline } from "react-icons/io5";
import { FiSearch } from "react-icons/fi";
import TransactionFilters from "../../ui/TransactionFilters";
import { demoTransactions } from "@/app/data/demo-transaction";
import Transaction from "../../ui/Transaction";
import { useState } from "react";
import { RiFilter2Fill } from "react-icons/ri";
import { PiSortAscendingFill } from "react-icons/pi";
import Transactions from "./Transactions";
import AddTransactionModal from "./modals/AddTransactionModal";
import DeleteTransactionModal from "./modals/DeleteTransactionModal";
import { useDemoTransactions } from "@/app/hooks/use-demo-transactions";
import Pagination from "../../ui/Pagination";

export default function TransactionsTab() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [sortBy, setSortBy] = useState("Latest");
  const [category, setCategory] = useState("All Categories");
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedTransaction, setSelectedTransaction] = useState("");
  const { transactions, deleteTransaction, addTransaction } =
    useDemoTransactions();
    const [postsPerPage, setPostsPerPage] = useState(10);
    const [currentPage, setCurrentPage]: any = useState(1);
    const lastPostIndex = currentPage * postsPerPage;
    const firstPostIndex = lastPostIndex - postsPerPage;
    const currentTransaction: any[] = transactions.slice(
      firstPostIndex,
      lastPostIndex,
    );
  const categories = [
    "All Categories",
    "Food",
    "Income",
    "Entertainment",
    "Transportation",
    "Shopping",
    "Utilities",
    "Health",
    "Housing",
    "Education",
  ];


  const sortByOptions = ["Latest", "A to Z", "Z to A", "Highest", "Lowest"];
  const tableTop = ["Date", "Description", "Category", "Amount"];

  const latestFirst = (a: any, b: any) =>
    new Date(b.date).getTime() - new Date(a.date).getTime();

  const AToZ = (a: any, b: any) => a.description.localeCompare(b.description);
  const ZToA = (a: any, b: any) => b.description.localeCompare(a.description);

  const highestAmount = (a: any, b: any) => b.amount - a.amount;
  const lowestAmount = (a: any, b: any) => a.amount - b.amount;
  const filteredTransactions = transactions.filter((transaction) =>
    transaction.description
      .toLocaleLowerCase()
      .includes(searchTerm.toLowerCase()),
  );

  const handleEditClick = (id: string) => {
    setSelectedTransaction(id);
    setIsDeleteModalOpen(true);
  };

  return (
    <div className="px-4 py-5 bg-white rounded-2xl space-y-4">
      <div className="flex flex-col sm:flex-row items-center sm:items-start gap-y-3 justify-between">
        <div className="space-y-1.5">
          <h2 className="text-3xl font-semibold text-center sm:text-left">
            Transactions
          </h2>
          <p className="text-Gray-purple text-[15px] sm:text-base text-center sm:text-left">
            View and manage your transactions.
          </p>
        </div>
        <div className="flex flex-col items-center sm:items-end gap-3">
          <div className="flex items-center gap-4">
            <div className="py-2 px-5 text-Purple uppercase font-semibold bg-[#efe5fe] rounded-full">
              Demo mode
            </div>
            <div className="size-11 bg-[#efe5fe] rounded-full flex justify-center items-center text-Purple font-medium">
              {demoUser.name.split("")[0]}
            </div>
          </div>
          <button
            onClick={() => setIsModalOpen(true)}
            className="bg-Purple px-3 py-2 rounded-full text-white flex items-center gap-1.5 cursor-pointer"
          >
            <IoAddOutline className="text-2xl" /> Add Transaction
          </button>
          <AddTransactionModal
            addTransaction={addTransaction}
            isModalOpen={isModalOpen}
            setIsModalOpen={setIsModalOpen}
          />
          {selectedTransaction && (
            <DeleteTransactionModal
            transactions={demoTransactions}
              selectedTransaction={selectedTransaction}
              isDeleteModalOpen={isDeleteModalOpen}
              setIsDeleteModalOpen={setIsDeleteModalOpen}
              onDelete={deleteTransaction}
            />
          )}
        </div>
      </div>

      <div className="flex justify-between gap-2">
        <div className="flex items-center w-70">
          <FiSearch className="absolute left-11 text-lg" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="sm:hidden border border-zinc-200 shadow rounded-lg py-2 pl-10 pr-4 outline-Purple w-full"
            placeholder="Search trans..."
          />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="hidden sm:block border border-zinc-200 shadow rounded-lg py-2 pl-10 pr-4 outline-Purple w-full"
            placeholder="Search transactions..."
          />
        </div>
        <div className="flex gap-2 sm:gap-4 justify-end">
          <TransactionFilters
            icon={<RiFilter2Fill />}
            name={category}
            setSelected={setCategory}
            filters={categories}
            width="w-49.25"
          />
          <TransactionFilters
            icon={<PiSortAscendingFill />}
            name={sortBy}
            setSelected={setSortBy}
            filters={sortByOptions}
          />
        </div>
      </div>

      <table className="w-full shadow-md">
        <thead className="bg-Purple-Theme hidden sm:table-header-group">
          <tr>
            {tableTop.map((item) => (
              <th
                key={item}
                className="text-left py-4 px-5 text-Gray-purple font-semibold"
              >
                {item}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {searchTerm === "" ? (
            <>
              {sortBy === "Latest" && (
                <Transactions
                  handleEditClick={handleEditClick}
                  transactions={currentTransaction}
                  setIsDeleteModalOpen={setIsDeleteModalOpen}
                  sortFunction={latestFirst}
                  category={category}
                />
              )}
              {sortBy === "A to Z" && (
                <Transactions
                  handleEditClick={handleEditClick}
                  transactions={currentTransaction}
                  setIsDeleteModalOpen={setIsDeleteModalOpen}
                  sortFunction={AToZ}
                  category={category}
                />
              )}
              {sortBy === "Z to A" && (
                <Transactions
                  handleEditClick={handleEditClick}
                  transactions={currentTransaction}
                  setIsDeleteModalOpen={setIsDeleteModalOpen}
                  sortFunction={ZToA}
                  category={category}
                />
              )}
              {sortBy === "Highest" && (
                <Transactions
                  handleEditClick={handleEditClick}
                  transactions={currentTransaction}
                  setIsDeleteModalOpen={setIsDeleteModalOpen}
                  sortFunction={highestAmount}
                  category={category}
                />
              )}
              {sortBy === "Lowest" && (
                <Transactions
                  handleEditClick={handleEditClick}
                  transactions={currentTransaction}
                  setIsDeleteModalOpen={setIsDeleteModalOpen}
                  sortFunction={lowestAmount}
                  category={category}
                />
              )}
            </>
          ) : (
            <>
              {filteredTransactions.length < 1 && (
                <td className="text-xl font-bold p-5">No Results</td>
              )}
              {filteredTransactions.map((transaction) => (
                <Transaction
                  handleEditClick={handleEditClick}
                  key={transaction.id}
                  amount={transaction.amount}
                  id={transaction.id}
                  category={transaction.category}
                  date={transaction.date}
                  description={transaction.description}
                />
              ))}
            </>
          )}
        </tbody>
      </table>
      {!searchTerm && (
        <Pagination
          postsPerPage={postsPerPage}
          totalPosts={transactions.length}
          setCurrentPage={setCurrentPage}
          currentPage={currentPage}
        />
      )}
      
    </div>
  );
}
