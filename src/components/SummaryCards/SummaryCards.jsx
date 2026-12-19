import { formatCurrency } from '../../utils/formatters'
import styles from './SummaryCards.module.css'

export default function SummaryCards({ totals }) {
  const items = [
    { label: 'Доходы', value: totals.income, tone: 'income', icon: '↗' },
    { label: 'Расходы', value: totals.expense, tone: 'expense', icon: '↘' },
    {
      label: 'Баланс',
      value: totals.balance,
      tone: totals.balance >= 0 ? 'income' : 'expense',
      icon: 'Σ',
    },
  ]

  return (
    <section className={styles.cards} aria-label="Общие итоги по всем операциям">
      {items.map((item) => (
        <article
          key={item.label}
          className={`${styles.card} ${styles[item.tone]}`}
        >
          <div className={styles.head}>
            <p className={styles.label}>{item.label}</p>
            <span className={styles.icon} aria-hidden="true">
              {item.icon}
            </span>
          </div>
          <p className={styles.value}>{formatCurrency(item.value)}</p>
        </article>
      ))}
    </section>
  )
}
