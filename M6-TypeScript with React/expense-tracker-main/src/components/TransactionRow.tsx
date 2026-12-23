import React from 'react'
import type { TransactiionRowProps } from './interfaces'
import { formatCurrency } from '../utils/format'

const TransactionRow = ({
    transaction,
    onDelete,
    onEdit
}: TransactiionRowProps) => {
  return (
    <tr>
        <td>{transaction.title}</td>
        <td>
          <span className='category-badge'>
            {transaction.category}
          </span>
        </td>
        <td>{formatCurrency(transaction.amount)}</td>
        <td>{transaction.date}</td>
        <td>{transaction.note ?? "-"}</td>
        <td>
          <button
            onClick={() => onEdit(transaction)}
          >
            Edit
          </button>

          <button
            onClick={() =>
              onDelete(transaction.id)
            }
          >
            Delete
          </button>
        </td>
    </tr>
  )
}

export default TransactionRow