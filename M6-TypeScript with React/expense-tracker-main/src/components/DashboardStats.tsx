import React from 'react'

interface DashboardStatsProps{
    selectedCard: string
    transactionCount: number
}

const DashboardStats = ({
    selectedCard,
    transactionCount
}: DashboardStatsProps) => {
  return (
    <>
        <p>
            Selected Card: {selectedCard}
        </p>

        <p>
            Total Transactions: {transactionCount}
        </p>
    </>
  )
}

export default DashboardStats