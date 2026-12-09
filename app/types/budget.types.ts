type Budget = {
    id: string,
    category:
    | "Food"
    | "Income"
    | "Entertainment"
    | "Transportation"
    | "Shopping"
    | "Utilities"
    | "Housing"
    | "Health"
    | "Education";
    spent: number,
    amount: number,
}

export default Budget