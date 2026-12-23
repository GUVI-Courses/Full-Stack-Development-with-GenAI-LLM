import type { Category } from "../types/category"
import type { Transactiion } from "../types/transaction"
import type { User } from "../types/user"

export interface BaseCardProps{
    readonly title: string
}

export interface AmountCardProps
    extends BaseCardProps,
        Clickable {
        amount: number
        subtitle?: string
        isSelected?: boolean
}


export interface Clickable {
    onClick?: () => void
}

export interface TransactionTableProps {
    transactions: readonly Transactiion[]
    onDelete: (id: number) => void
    onEdit: (transaction: Transactiion) => void
  }

export interface HeaderProps{
    title: string
    subtitle: string
}

export interface TransactiionRowProps{
    transaction: Transactiion
    onDelete: (id: number) => void
    onEdit: (transaction: Transactiion) => void
}

export interface UserCardProps{
    user: User
}

export interface SummaryCardsProps{
    selectedCard: string
    onSelectCard: (
        cardTitle: string
    ) => void
}

export interface SearchBarProps{
    value: string
    onSearch: (value: string) => void
}

export interface TransactionFormProps{
    title: string
    amount: string
    category: Category
    onTitleChange: (value: string) => void
    onAmountChange: (value: string) => void
    onCategoryChange: (value: Category) => void
    onSubmit: () => void
    isEditing: boolean
}

export interface NewTransaction{
    title: string
    amount: number
    category: Category
}