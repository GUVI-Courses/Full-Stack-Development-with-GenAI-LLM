import type { Transactiion } from "../types/transaction";

export const transactions: Transactiion[] = [
    {
        id: 1,
        title: "Groceries",
        amount: 450,
        category: "Food",
        date: "2026-07-01",
        note: "Weekle vegetables"
    },
    {
        id: 2,
        title: "Uber",
        amount: 800,
        category: "Travel",
        date: "2026-07-03"
    },
    {
        id: 3,
        title: "Electricity Bill",
        amount: 1200,
        category: "Bills",
        date: "2026-07-06"
    },
    {
        id: 4,
        title: "Shopping",
        amount: 600,
        category: "Shopping",
        date: "2026-07-08"
    }
]

// transactions[0].id = 10