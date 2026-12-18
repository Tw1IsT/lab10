import { Link } from 'react-router-dom'
import { STATUS_LABELS, TYPE_LABELS } from '../../utils/categories'
import { formatCurrency, formatDate } from '../../utils/formatters'
import styles from './TransactionItem.module.css'

export default function TransactionItem({ transaction, from }) {
  const { id, title, type, category, amount, date, status, note } = transaction
  const isIncome = type === 'income'

  return (
    <li className={styles.item}>
      <div
        className={`${styles.icon} ${isIncome ? styles.income : styles.expense}`}
        aria-hidden="true"
      >
        {isIncome ? '↗' : '↘'}
      </div>

      <div className={styles.main}>
        <div className={styles.heading}>
          <h3 className={styles.title}>{title}</h3>
          <span
            className={`${styles.badge} ${
              status === 'planned' ? styles.planned : styles.completed
            }`}
          >
            {STATUS_LABELS[status] ?? status}
          </span>
        </div>

        <p className={styles.meta}>
          {TYPE_LABELS[type] ?? type} · {category} · {formatDate(date)}
        </p>

        {note && <p className={styles.note}>{note}</p>}
      </div>

      <div className={styles.side}>
        <p
          className={`${styles.amount} ${
            isIncome ? styles.incomeText : styles.expenseText
          }`}
        >
          {isIncome ? '+' : '−'} {formatCurrency(amount)}
        </p>

        <Link
          to={`/transaction/${id}`}
          state={{ from }}
          className={styles.detailsLink}
        >
          Подробнее
        </Link>
      </div>
    </li>
  )
}
