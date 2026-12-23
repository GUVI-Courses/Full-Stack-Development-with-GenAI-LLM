import React, { type MouseEvent } from 'react'
import { formatCurrency } from '../utils/format'
import type { AmountCardProps } from './interfaces'


const SummaryCard = ({
    title,
    amount,
    subtitle,
    onClick,
    isSelected
}: AmountCardProps) => {

  const handleCardClick = (
    event: MouseEvent<HTMLDivElement>,
    onClick?: () => void
  ) => {
    onClick?.()
  }

  return (
    <div 
      onClick={(event) => handleCardClick(event, onClick)}
      className='summary-card'
      >
        <h3>{title}</h3>
        {subtitle && <small>{subtitle}</small>}
        <p>{formatCurrency(amount)}</p>
    </div>
  )
}

export default SummaryCard