import type { Transactiion } from "../types/transaction";
import type { TransactionSummary } from "../types/transactionSummary";

export const createTransactionSummary = (
    transactions: Transactiion[],
    totalIncome: number
): TransactionSummary => {
    const totalExpense = transactions.reduce(
        (total, transaction) => total + transaction.amount,
        0
    )

    return{
        totalIncome,
        totalExpense,
        remainingBalance: totalIncome - totalExpense,
    }
}