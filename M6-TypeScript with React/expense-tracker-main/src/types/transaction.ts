import type { Category } from "./category"

export type Transactiion = {
    readonly id: number
    title: string,
    amount: number,
    category: Category,
    date: string,
    note?: string
}

export type TransactiionList = Transactiion[]