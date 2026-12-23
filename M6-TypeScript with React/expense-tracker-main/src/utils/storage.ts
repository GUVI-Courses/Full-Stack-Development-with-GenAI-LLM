import type { Transactiion } from "../types/transaction"

const STORAGE_KEY = "expense-tracker-transactions"

export const loadTransactions = (): Transactiion[] => {
  const storedTransactions = localStorage.getItem(STORAGE_KEY)

  if (!storedTransactions) {
    return []
  }

  try {
    return JSON.parse(storedTransactions) as Transactiion[]
  } catch {
    return []
  }
}

export const saveTransactions = (
  transactions: Transactiion[]
): void => {
  localStorage.setItem(
    STORAGE_KEY,
    JSON.stringify(transactions)
  )
}