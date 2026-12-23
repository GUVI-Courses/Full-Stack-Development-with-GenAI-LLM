import React from "react"
import type { Transactiion } from "../types/transaction"

interface CategoryStatisticsProps {
  transactions: Transactiion[]
}

const CategoryStatistics = ({
  transactions,
}: CategoryStatisticsProps) => {
  const categoryCount =
    transactions.reduce<
      Record<string, number>
    >((accumulator, transaction) => {
      accumulator[
        transaction.category
      ] =
        (accumulator[
          transaction.category
        ] || 0) + 1

      return accumulator
    }, {})

  return (
    <>
      {Object.entries(categoryCount).map(
        ([category, count]) => (
          <p key={category}>
            {category}: {count}
          </p>
        )
      )}
    </>
  )
}

export default CategoryStatistics