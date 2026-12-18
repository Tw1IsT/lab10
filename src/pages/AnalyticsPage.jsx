import { useMemo } from 'react'
import { Link } from 'react-router-dom'
import CategoryBreakdown from '../components/CategoryBreakdown/CategoryBreakdown'
import { useFinance } from '../context/FinanceContext'
import { calculateCategorySummary, calculateTotals } from '../utils/calculations'
import { formatCurrency } from '../utils/formatters'
import styles from './AnalyticsPage.module.css'

export default function AnalyticsPage() {
  const { transactions } = useFinance()

  const totals = useMemo(() => calculateTotals(transactions), [transactions])
  const expenseSummary = useMemo(
    () => calculateCategorySummary(transactions, 'expense'),
    [transactions],
  )
  const incomeSummary = useMemo(
    () => calculateCategorySummary(transactions, 'income'),
    [transactions],
  )

  return (
    <section className={styles.page}>
      <header className={styles.heading}>
        <div>
          <h1>Аналитика</h1>
          <p className={styles.subtitle}>
            Структура доходов и расходов по категориям
          </p>
        </div>

        <Link to="/add" className={styles.addButton}>
          + Новая операция
        </Link>
      </header>

      <div className={styles.totals}>
        <div>
          <span>Доходы</span>
          <strong className={styles.income}>
            {formatCurrency(totals.income)}
          </strong>
        </div>
        <div>
          <span>Расходы</span>
          <strong className={styles.expense}>
            {formatCurrency(totals.expense)}
          </strong>
        </div>
        <div>
          <span>Баланс</span>
          <strong>{formatCurrency(totals.balance)}</strong>
        </div>
      </div>

      <div className={styles.grid}>
        <CategoryBreakdown
          title="Расходы по категориям"
          items={expenseSummary}
          total={totals.expense}
          type="expense"
        />
        <CategoryBreakdown
          title="Доходы по категориям"
          items={incomeSummary}
          total={totals.income}
          type="income"
        />
      </div>
    </section>
  )
}
