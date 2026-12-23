import React, { Activity, useEffect, useState } from 'react'
import { ACTIVE_TAB, APP_TITLE, CURRENCY, CURRENT_MONTH, TOTAL_BUDGET } from './constants/app'
import { categories, getCategoryCount } from './data/categories'
import { currentUser, getGreeting, getUserLocation } from './data/user'
import { formatCurrency } from './utils/format'
import { transactions as initialTransactions} from './data/transactions'
import { calculateTotalExpenses, getLatestTransaction, getTransactionCount } from './utils/transactionUtils'
import SummaryCard from './components/SummaryCard'
import TransactionTable from './components/TransactionTable'
import Header from './components/Header'
import UserCard from './components/UserCard'
import Section from './components/Section'
import SummaryCards from './components/SummaryCards'
import Dashboard from './components/Dashboard'
import Loading from './components/Loading'
import EmptyState from './components/EmptyState'
import DashboardStats from './components/DashboardStats'
import Button from './components/Button'
import SearchBar from './components/SearchBar'
import TransactionForm from './components/TransactionForm'
import type { Category } from './types/category'
import { createTransactionSummary } from './utils/summaryUtils'
import DashboardLayout from './components/DashboardLayout'
import StatsGrid from './components/StatsGrid'
import ReacentActivity from './components/ReacentActivity'
import Footer from './components/Footer'
import DashboardWidget from './components/DashboardWidget'
import TransactionInsights from './components/TransactionInsights'
import CategoryStatistics from './components/CategoryStatistics'
import DashboardOverview from './components/DashboardOverview'

import "./dashboard.css"
import { loadTransactions, saveTransactions } from './utils/storage'
import type { Transactiion } from './types/transaction'

const App = () => {

  const [selectedCard, setSelectedCard] = useState<string>("Total Budget")
  
  const [transactionList, setTransactionList] =
    useState(() => {
      const storedTransactions =
        loadTransactions()

      return storedTransactions.length > 0
        ? storedTransactions
        : initialTransactions
    })
  
  const transactionCount = transactionList.length
  
  const [loading] = useState<boolean>(false)
  
  const [searchText, setSearchText] = useState<string>("")
  
  const [sortBy, setSortBy] = useState<"latest" | "oldest" | "highest">("latest")

  const [editingTransaction, setEditingTransaction] =useState<Transactiion | null>(null)

  useEffect(() => {
    saveTransactions(transactionList)
  }, [transactionList])

  const filteredTransactions = 
    transactionList.filter((transaction) => {
      const search = searchText.toLowerCase()

      return (
        transaction.title
          .toLowerCase()
          .includes(search) ||
        transaction.category
          .toLowerCase()
          .includes(search)
      )
    }
    )

    const [selectedCategory, setSelectedCategory] = useState<string>("All")

    const displayedTransactions = [
      ...(selectedCategory === "All"
        ? filteredTransactions
        : filteredTransactions.filter(
            (transaction) =>
              transaction.category ===
              selectedCategory
          )),
    ]
    
    switch (sortBy) {
      case "highest":
        displayedTransactions.sort(
          (a, b) =>
            b.amount - a.amount
        )
        break
    
      case "oldest":
        displayedTransactions.sort(
          (a, b) =>
            a.date.localeCompare(b.date)
        )
        break
    
      default:
        displayedTransactions.sort(
          (a, b) =>
            b.date.localeCompare(a.date)
        )
    }

    const [title, setTitle] = useState<string>("")

    const [amount, setAmount] = useState<string>("")

    const [category, setCategory] = useState<Category>("Food")

    const handleAddTransaction = () => {
      if (
        title.trim() === "" ||
        Number(amount) <= 0
      ) {
        alert(
          "Please enter a valid title and amount."
        )
      
        return
      }
      
      const duplicateTransaction =
        transactionList.some(
          (transaction) =>
            transaction.title
              .trim()
              .toLowerCase() ===
            title.trim().toLowerCase()
        )
      
      if (duplicateTransaction) {
        alert(
          "A transaction with this title already exists."
        )
      
        return
      } {
        alert("Please fill all fields.")
        return
      }
      
    
      if (editingTransaction) {
        setTransactionList((previous) =>
          previous.map((transaction) =>
            transaction.id ===
            editingTransaction.id
              ? {
                  ...transaction,
                  title,
                  amount: Number(amount),
                  category,
                }
              : transaction
          )
        )
      
        setEditingTransaction(null)
      } else {
        const newTransaction = {
          id: Date.now(),
          title,
          amount: Number(amount),
          category,
          date: new Date()
            .toISOString()
            .split("T")[0],
          note: "",
        }
      
        setTransactionList((previous) => [
          ...previous,
          newTransaction,
        ])
      }
    }

    const handleDeleteTransaction = (
      id: number
    ) => {
      const confirmed = window.confirm(
        "Are you sure you want to delete this transaction?"
      )
    
      if (!confirmed) {
        return
      }
    
      setTransactionList((previous) =>
        previous.filter(
          (transaction) =>
            transaction.id !== id
        )
      )
    }

    const handleEditTransaction = (
      transaction: Transactiion
    ) => {
      setEditingTransaction(transaction)
    
      setTitle(transaction.title)
    
      setAmount(
        transaction.amount.toString()
      )
    
      setCategory(transaction.category)
    }

    const summary = createTransactionSummary(
      transactionList,
      TOTAL_BUDGET
    )

    const hasTransactions = transactionList.length > 0


  return (
    <div>
      <DashboardLayout>
        <Dashboard>
          {loading && <Loading/>}
          <Header
            title={APP_TITLE}
            subtitle='Manage your daily expenses'
          />

          <DashboardWidget title='Overview'>
            <DashboardOverview
            totalBudget={summary.totalIncome}
            totalTransactions={transactionCount}
            />
          </DashboardWidget>

          <DashboardStats
            selectedCard={selectedCard}
            transactionCount={transactionCount}
          />

          <Button
            label='Show Selected Card'
            onClick={() => alert(selectedCard)}
          />

          <Section title='Current User'>
            <UserCard
              user={currentUser}
            />
          </Section>

          <Section title='Summary'>
            <StatsGrid>
              <SummaryCards
                selectedCard={selectedCard}
                onSelectCard={setSelectedCard}
              />
            </StatsGrid>
          </Section>

          <Section title='Recent Activity'>
            <ReacentActivity
              transactions={transactionList}
            />
          </Section>

          <DashboardWidget title='Transaction Insights'>
            <TransactionInsights
              transactions={transactionList}
            />
          </DashboardWidget>

          <DashboardWidget title='Category Statistics'>
            <CategoryStatistics
              transactions={transactionList}
            />
          </DashboardWidget>

          <Section title='Add Transaction'>
            <TransactionForm
              title={title}
              amount={amount}
              category={category}
              onTitleChange={setTitle}
              onAmountChange={setAmount}
              onCategoryChange={setCategory}
              onSubmit={handleAddTransaction}
              isEditing={editingTransaction !== null}
            />
          </Section>

          <Section title='Recent Transaction'>
            <SearchBar
              value={searchText}
              onSearch={(setSearchText)}
            />

          <select
            value={sortBy}
            onChange={(event) =>
              setSortBy(
                event.target.value as
                  | "latest"
                  | "oldest"
                  | "highest"
              )
            }
          >
            <option value="latest">
              Latest
            </option>

            <option value="oldest">
              Oldest
            </option>

            <option value="highest">
              Highest Amount
            </option>
          </select>

            <p>
              Searching for: {searchText || "Nothing"}
            </p>
            <p>
              Results Found:
              {filteredTransactions.length}
            </p>
            <p>
              Selected Category:
              {selectedCategory}
            </p>
            <p>
              Displayed Transactions:
              {displayedTransactions.length}
            </p>

            <p>
              Total Transactions:
              {transactionCount}
            </p>
            {hasTransactions ? (
              <TransactionTable
                transactions={displayedTransactions}
                onDelete={handleDeleteTransaction}
                onEdit={handleEditTransaction}
              />
            ) : (
              <EmptyState message='No transactions found.'/>
            )}
          </Section>
          
          <Footer/>
        </Dashboard>
      </DashboardLayout>
      
    </div>
  )
}

export default App