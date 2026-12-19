import { useEffect, useMemo, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import FilterBar from '../components/FilterBar/FilterBar'
import StatusView from '../components/StatusView/StatusView'
import SummaryCards from '../components/SummaryCards/SummaryCards'
import TransactionList from '../components/TransactionList/TransactionList'
import { useFinance } from '../context/FinanceContext'
import { searchTransactions } from '../api/financeApi'
import { useDebounce } from '../hooks/useDebounce'
import { calculateTotals, sortByDateDesc } from '../utils/calculations'
import { validateAmountRange } from '../utils/validators'
import styles from './DashboardPage.module.css'

const todayLabel = new Date().toLocaleDateString('ru-RU', {
  weekday: 'long',
  day: 'numeric',
  month: 'long',
})

export default function DashboardPage() {
  const { transactions } = useFinance()
  const location = useLocation()

  const [query, setQuery] = useState('')
  const [searchResults, setSearchResults] = useState(null)
  const [searchStatus, setSearchStatus] = useState('idle')
  const [searchError, setSearchError] = useState('')
  const [retryKey, setRetryKey] = useState(0)

  const [type, setType] = useState('all')
  const [category, setCategory] = useState('all')
  const [status, setStatus] = useState('all')
  const [amountFrom, setAmountFrom] = useState('')
  const [amountTo, setAmountTo] = useState('')

  const trimmedQuery = query.trim()
  const debouncedQuery = useDebounce(trimmedQuery, 300)
  const isSearchActive = Boolean(trimmedQuery) && Boolean(debouncedQuery)

  useEffect(() => {
    if (!debouncedQuery) {
      setSearchResults(null)
      setSearchStatus('idle')
      setSearchError('')
      return undefined
    }

    const controller = new AbortController()
    setSearchStatus('loading')
    setSearchError('')

    searchTransactions(debouncedQuery, { signal: controller.signal })
      .then((items) => {
        setSearchResults(items)
        setSearchStatus('success')
      })
      .catch((error) => {
        if (error.name === 'AbortError') return
        setSearchError(error.message || 'Не удалось выполнить поиск')
        setSearchStatus('error')
      })

    return () => controller.abort()
  }, [debouncedQuery, retryKey])

  // Результаты поиска — снимок; подставляем актуальные операции по id
  const baseTransactions = useMemo(() => {
    if (!isSearchActive || searchResults === null) {
      return transactions
    }

    const byId = new Map(transactions.map((item) => [item.id, item]))
    return searchResults.map((item) => byId.get(item.id)).filter(Boolean)
  }, [isSearchActive, searchResults, transactions])

  const rangeError = validateAmountRange(amountFrom, amountTo)

  const filteredTransactions = useMemo(() => {
    const fromValue =
      amountFrom === '' ? null : Number(String(amountFrom).replace(',', '.'))
    const toValue =
      amountTo === '' ? null : Number(String(amountTo).replace(',', '.'))

    const filtered = baseTransactions.filter((item) => {
      if (type !== 'all' && item.type !== type) return false
      if (category !== 'all' && item.category !== category) return false
      if (status !== 'all' && item.status !== status) return false

      if (!rangeError) {
        if (fromValue !== null && item.amount < fromValue) return false
        if (toValue !== null && item.amount > toValue) return false
      }

      return true
    })

    return sortByDateDesc(filtered)
  }, [baseTransactions, type, category, status, amountFrom, amountTo, rangeError])

  const totals = useMemo(() => calculateTotals(transactions), [transactions])

  const categories = useMemo(
    () =>
      Array.from(new Set(transactions.map((item) => item.category))).sort(
        (a, b) => a.localeCompare(b, 'ru'),
      ),
    [transactions],
  )

  const from = `${location.pathname}${location.search}`

  const handleReset = () => {
    setQuery('')
    setType('all')
    setCategory('all')
    setStatus('all')
    setAmountFrom('')
    setAmountTo('')
  }

  const handleRetry = () => setRetryKey((prev) => prev + 1)

  const isSearchLoading = isSearchActive && searchStatus === 'loading'
  const isSearchFailed = isSearchActive && searchStatus === 'error'
  const searchEmpty =
    isSearchActive &&
    searchStatus === 'success' &&
    searchResults !== null &&
    searchResults.length === 0

  return (
    <section className={styles.page}>
      <header className={styles.heading}>
        <div>
          <h1>Обзор финансов</h1>
          <p className={styles.subtitle}>Доходы и расходы в одном месте</p>
          <p className={styles.today}>Сегодня, {todayLabel}</p>
        </div>

        <Link to="/add" className={styles.addButton}>
          + Новая операция
        </Link>
      </header>

      <p className={styles.caption}>Итоги по всем операциям</p>
      <SummaryCards totals={totals} />

      <div className={styles.dashboardGrid}>
        <FilterBar
          query={query}
          onQueryChange={setQuery}
          isSearching={searchStatus === 'loading'}
          type={type}
          onTypeChange={setType}
          category={category}
          onCategoryChange={setCategory}
          status={status}
          onStatusChange={setStatus}
          amountFrom={amountFrom}
          onAmountFromChange={setAmountFrom}
          amountTo={amountTo}
          onAmountToChange={setAmountTo}
          rangeError={rangeError}
          categories={categories}
          onReset={handleReset}
        />

        <div className={styles.listColumn}>
          <div className={styles.listHeader}>
            <h2>Операции</h2>
            <span className={styles.count}>
              Показано: {filteredTransactions.length} из {transactions.length}
            </span>
          </div>

          {isSearchFailed ? (
            <StatusView
              variant="error"
              title="Не удалось выполнить поиск"
              message={searchError}
              onRetry={handleRetry}
            />
          ) : isSearchLoading ? (
            <StatusView variant="loading" title="Ищем операции..." />
          ) : (
            <TransactionList
              transactions={filteredTransactions}
              from={from}
              totalCount={transactions.length}
              searchEmpty={searchEmpty}
            />
          )}
        </div>
      </div>
    </section>
  )
}
