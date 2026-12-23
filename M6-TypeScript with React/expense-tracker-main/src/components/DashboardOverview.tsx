import React from "react"

interface DashboardOverviewProps {
  totalTransactions: number
  totalBudget: number
}

const DashboardOverview = ({
  totalTransactions,
  totalBudget,
}: DashboardOverviewProps) => {
  return (
    <>
      <p>
        Total Budget: ₹
        {totalBudget}
      </p>

      <p>
        Transactions:
        {totalTransactions}
      </p>
    </>
  )
}

export default DashboardOverview