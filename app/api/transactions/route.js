import { transactionsData as transactions } from "./data"

export async function POST(request) {
    const { description, amount, category, date} = await request.json()
    const newTransaction = {id: Date.now().toString(), description, amount, category, date}
    transactions.push(newTransaction)

    return new Response(JSON.stringify(newTransaction), {
        status: 201,
        headers: {'Content-Type': 'application/json'}
    })
}

export async function GET() {
    return new Response(JSON.stringify(transactions), {
        status: 200,
        headers: {'Content-Type': 'application/json'}
    })
}