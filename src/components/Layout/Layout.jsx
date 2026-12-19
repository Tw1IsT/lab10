import { useMemo } from 'react'
import { Link, NavLink, Outlet } from 'react-router-dom'
import { useFinance } from '../../context/FinanceContext'
import { calculateTotals } from '../../utils/calculations'
import { formatCurrency } from '../../utils/formatters'
import styles from './Layout.module.css'

const navClassName = ({ isActive }) =>
  isActive ? `${styles.navLink} ${styles.active}` : styles.navLink

const periodLabel = new Date().toLocaleDateString('ru-RU', {
  month: 'long',
  year: 'numeric',
})

export default function Layout() {
  const { transactions, resetTransactions } = useFinance()
  const totals = useMemo(() => calculateTotals(transactions), [transactions])

  const handleReset = () => {
    if (window.confirm('Вернуть демо-данные? Все изменения будут потеряны.')) {
      resetTransactions()
    }
  }

  return (
    <div className={styles.layout}>
      <header className={styles.header}>
        <Link to="/" className={styles.brand}>
          <img
            src="/logo.svg"
            alt=""
            width="36"
            height="36"
            onError={(event) => {
              if (!event.currentTarget.dataset.fallback) {
                event.currentTarget.dataset.fallback = 'true'
                event.currentTarget.src = '/placeholder.svg'
              }
            }}
          />
          <span>Личные финансы</span>
        </Link>

        <nav className={styles.nav} aria-label="Основная навигация">
          <NavLink to="/" end className={navClassName}>
            Обзор
          </NavLink>
          <NavLink to="/add" className={navClassName}>
            Добавить
          </NavLink>
          <NavLink to="/analytics" className={navClassName}>
            Аналитика
          </NavLink>
        </nav>
      </header>

      <aside className={styles.sidebar} aria-label="Краткая сводка">
        <h2>Общая сводка</h2>
        <p className={styles.period}>{periodLabel}</p>

        <dl className={styles.summaryList}>
          <div>
            <dt>Доходы</dt>
            <dd className={styles.income}>{formatCurrency(totals.income)}</dd>
          </div>
          <div>
            <dt>Расходы</dt>
            <dd className={styles.expense}>{formatCurrency(totals.expense)}</dd>
          </div>
          <div className={styles.totalRow}>
            <dt>Баланс</dt>
            <dd className={totals.balance >= 0 ? styles.income : styles.expense}>
              {formatCurrency(totals.balance)}
            </dd>
          </div>
        </dl>

        <Link to="/analytics" className={styles.sidebarLink}>
          Подробная аналитика →
        </Link>

        <button type="button" className={styles.resetButton} onClick={handleReset}>
          Сбросить демо-данные
        </button>
      </aside>

      <main className={styles.main}>
        <Outlet />
      </main>

      <footer className={styles.footer}>
        Учебный проект · ЛР10 · Личные финансы
      </footer>
    </div>
  )
}
