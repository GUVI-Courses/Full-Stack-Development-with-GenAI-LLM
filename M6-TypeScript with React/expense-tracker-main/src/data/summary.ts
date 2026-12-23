import { TOTAL_BUDGET } from "../constants/app"
import { transactions } from "./transactions"
import { createTransactionSummary } from "../utils/summaryUtils"

export const summary = createTransactionSummary(
  transactions,
  TOTAL_BUDGET
)