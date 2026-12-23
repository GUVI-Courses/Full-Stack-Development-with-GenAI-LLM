import type { Transactiion, TransactiionList } from "../types/transaction"

export const calculateTotalExpenses = (
    transactions: TransactiionList
): number => {
    return transactions.reduce(
        (total, transaction) => total + transaction.amount,
        0
    )
}

export const getTransactionCount = (
    transactions: TransactiionList
): number => {
    return transactions.length
}

export const getLatestTransaction = (
    transactions: TransactiionList
): Transactiion | undefined => {
    return transactions.at(-1)
}