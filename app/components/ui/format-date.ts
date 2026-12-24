
export function formatDueDate(dueDate: string) {
  if (dueDate === "Ongoing") return "Ongoing";

  const [year, month, day] = dueDate.split("-").map(Number);

  const parsedDate = new Date(year, month - 1, day);

  if (Number.isNaN(parsedDate.getTime())) {
    return "Invalid date";
  }

  return parsedDate.toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
  });
}
