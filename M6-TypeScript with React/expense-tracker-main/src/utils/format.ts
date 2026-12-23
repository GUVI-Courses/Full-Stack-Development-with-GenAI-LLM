import { CURRENCY } from "../constants/app"

export const formatCurrency = (
    amount: number
): string => {
    return `${CURRENCY}${amount}`
}