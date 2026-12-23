import React from "react"
import type {
  ChangeEvent,
  FormEvent,
} from "react"
import type {
  TransactionFormProps,
} from "./interfaces"

const TransactionForm = ({
  title,
  amount,
  category,
  onTitleChange,
  onAmountChange,
  onCategoryChange,
  onSubmit,
  isEditing
}: TransactionFormProps) => {
  const handleSubmit = (
    event: FormEvent<HTMLFormElement>
  ) => {
    event.preventDefault()
    onSubmit()
  }

  const isFormValid =
    title.trim() !== "" &&
    Number(amount) > 0

  return (
    <form onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="Title"
        value={title}
        onChange={(
          event: ChangeEvent<HTMLInputElement>
        ) =>
          onTitleChange(event.target.value)
        }
      />

      <input
        type="number"
        placeholder="Amount"
        value={amount}
        onChange={(
          event: ChangeEvent<HTMLInputElement>
        ) =>
          onAmountChange(event.target.value)
        }
      />

      <select
        value={category}
        onChange={(
          event: ChangeEvent<HTMLSelectElement>
        ) =>
          onCategoryChange(
            event.target.value as typeof category
          )
        }
      >
        <option>Food</option>
        <option>Travel</option>
        <option>Shopping</option>
        <option>Bills</option>
      </select>

      <button type="submit" disabled={!isFormValid}>
        {isEditing
          ? "Edit Transaction"
          : "Add Transaction"}
      </button>
      <button
        type="button"
        onClick={() => {
          onTitleChange("")
          onAmountChange("")
          onCategoryChange("Food")
        }}
      >
        Reset
      </button>
    </form>
  )
}

export default TransactionForm