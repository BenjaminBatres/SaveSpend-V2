import { transactionsData as transactions } from "../data";

export async function GET(request, {params}) {
    const transaction = transactions.find(transaction => transaction.id === params.id
    )
    if (!transaction) {
        return new Response(JSON.stringify(transaction), {
            status: 200,
            headers: {'Content-Type': 'application/json'}
        })
    }

    return new Response(JSON.stringify({message: 'Transaction not found'}), {
        status: 404,
        headers: {'Content-Type': 'application/json'}
    })
}

export async function PUT(request, {params}) {
    const { description} = await request.json()
        const transactionIndex = transactions.findIndex(transaction => transaction.id === params.id)
        
        if (transactionIndex !== -1) {
            transactions[transactionIndex].description === description
            return new Response(JSON.stringify(transactions[transactionIndex]), {
                status: 200,
                headers: {'Content-Type': 'application/json'}
            })
        }
        return new Response(JSON.stringify({message: 'Transaction not found'}), {
            status: 404,
            headers: {'Content-Type': 'application/json'}
        })
} 
    export async function DELETE(request, {params}) {
          const { id } = await params
        const transactionIndex = transactions.findIndex(transaction => transaction.id === id)
        if (transactionIndex !== -1) {
        transactions.splice(transactionIndex, 1)
        return new Response(null, {
        status: 204,
            })
        }
    return new Response(JSON.stringify({message: 'Transaction not found'}), {
        status: 404,
        headers: {'Content-Type': 'application/json'}
    })
    }