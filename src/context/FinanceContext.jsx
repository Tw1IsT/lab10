import { createContext, useContext, useEffect, useState } from 'react'
import { INITIAL_TRANSACTIONS } from '../api/mockData'
import { STORAGE_KEY } from '../api/financeApi'

const FinanceContext = createContext(null)

const createId = () =>
  typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function'
    ? crypto.randomUUID()
    : `tx-${Date.now()}-${Math.random().toString(16).slice(2)}`

function loadTransactions() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)

    if (!raw) {
      return INITIAL_TRANSACTIONS
    }

    const parsed = JSON.parse(raw)
    return Array.isArray(parsed) ? parsed : INITIAL_TRANSACTIONS
  } catch (error) {
    console.error('[Finance] Не удалось прочитать операции', error)
    return INITIAL_TRANSACTIONS
  }
}

export function FinanceProvider({ children }) {
  const [transactions, setTransactions] = useState(loadTransactions)

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(transactions))
    } catch (error) {
      console.error('[Finance] Не удалось сохранить операции', error)
    }
  }, [transactions])

  const addTransaction = (data) => {
    const transaction = { ...data, id: createId() }
    setTransactions((prev) => [transaction, ...prev])
    return transaction
  }

  const updateTransaction = (id, data) => {
    setTransactions((prev) =>
      prev.map((transaction) =>
        transaction.id === id ? { ...transaction, ...data, id } : transaction,
      ),
    )
  }

  const deleteTransaction = (id) => {
    setTransactions((prev) =>
      prev.filter((transaction) => transaction.id !== id),
    )
  }

  const resetTransactions = () => {
    setTransactions(INITIAL_TRANSACTIONS.map((item) => ({ ...item })))
  }

  const value = {
    transactions,
    addTransaction,
    updateTransaction,
    deleteTransaction,
    resetTransactions,
  }

  return (
    <FinanceContext.Provider value={value}>
      {children}
    </FinanceContext.Provider>
  )
}

export function useFinance() {
  const context = useContext(FinanceContext)

  if (!context) {
    throw new Error('useFinance должен использоваться внутри FinanceProvider')
  }

  return context
}
