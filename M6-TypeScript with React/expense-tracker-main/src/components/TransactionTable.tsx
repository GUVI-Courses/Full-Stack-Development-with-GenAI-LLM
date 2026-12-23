import React from 'react'
import { formatCurrency } from '../utils/format'
import type { TransactionTableProps } from './interfaces'
import TransactionRow from './TransactionRow'

const TransactionTable = ({
    transactions,
    onDelete,
    onEdit
}: TransactionTableProps) => {
  return (
    <table className='transaction-table'>
        <thead>
            <tr>
                <th>Title</th>
                <th>Category</th>
                <th>Amount</th>
                <th>Date</th>
                <th>Note</th>
                <th>Actions</th>
            </tr>
        </thead>
        <tbody>
            {transactions.map((transaction) => (
                <TransactionRow
                    key={transaction.id}
                    transaction={transaction}
                    onDelete={onDelete}
                    onEdit={onEdit}
                />
            ))}
        </tbody>
    </table>
  )
}

export default TransactionTable