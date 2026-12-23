import React from "react"
import type { Transactiion } from "../types/transaction"

interface TransactionInsightsProps {
  transactions: Transactiion[]
}

const TransactionInsights = ({
  transactions,
}: TransactionInsightsProps) => {
  const highestTransaction =
    transactions.reduce((highest, current) =>
      current.amount > highest.amount
        ? current
        : highest
    )

  return (
    <>
      <p>
        Highest Expense:
        {highestTransaction.title}
      </p>

      <p>
        Amount: ₹
        {highestTransaction.amount}
      </p>

      <p>
        Category:
        {highestTransaction.category}
      </p>
    </>
  )
}

export default TransactionInsights