import React from 'react'
import SummaryCard from './SummaryCard'
import { summary } from '../data/summary'
import type { SummaryCardsProps } from './interfaces'

const SummaryCards = ({
    selectedCard,
    onSelectCard
}: SummaryCardsProps) => {
  return (
    <div className='summary-grid'>
        <SummaryCard
          title='Total Budget'
          subtitle='Available Budget'
          amount={summary.totalIncome}
          isSelected={
            selectedCard === "Total Budget"
          }
          onClick={() => onSelectCard("Total Budget")}
        />
        <SummaryCard
          title='Total Expenses'
          amount={summary.totalExpense}
          isSelected={
            selectedCard === "Total Expenses"
          }
          onClick={() => onSelectCard("Total Expenses")}
        />
        <SummaryCard
          title='Remaining Budget'
          amount={summary.remainingBalance}
          isSelected={
            selectedCard === "Remaining Budget"
          }
          onClick={() => onSelectCard("Remaining Budget")}
        />
    </div>
  )
}

export default SummaryCards