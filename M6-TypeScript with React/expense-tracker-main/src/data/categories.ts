import type { Category } from "../types/category"

export const categories: Category[] = [
    "Food",
    "Travel",
    "Shopping",
    "Bills"
]

export const getCategoryCount = () => {
    return categories.length
}