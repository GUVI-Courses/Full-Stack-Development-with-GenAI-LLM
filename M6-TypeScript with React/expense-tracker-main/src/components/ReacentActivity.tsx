import React from 'react'
import type { Transactiion } from '../types/transaction'

interface ReacentActivityProps{
    transactions: Transactiion[]
}

const ReacentActivity = ({
    transactions,
}: ReacentActivityProps) => {
    const latest = 
        transactions[transactions.length - 1]

    return (
        <div>

            {latest ? (
                <>
                    <p>{latest.title}</p>

                    <p>{latest.category}</p>

                    <p>{latest.date}</p>
                </>
            ) : (
                <p>No recent activity</p>
            )}
        </div>
    )
}



export default ReacentActivity