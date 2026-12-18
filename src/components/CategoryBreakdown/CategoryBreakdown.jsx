import { formatCurrency, formatOperationCount, formatPercent } from '../../utils/formatters'
import styles from './CategoryBreakdown.module.css'

export default function CategoryBreakdown({ title, items, total, type }) {
  const headingId = `${type}-breakdown-title`
  const isIncome = type === 'income'

  return (
    <section className={styles.card} aria-labelledby={headingId}>
      <header className={styles.header}>
        <h2 id={headingId}>{title}</h2>
        <span>{formatCurrency(total)}</span>
      </header>

      {items.length === 0 ? (
        <p className={styles.empty}>
          {isIncome ? 'Доходов пока нет.' : 'Расходов пока нет.'}
        </p>
      ) : (
        <ul className={styles.list}>
          {items.map((item) => (
            <li key={item.category} className={styles.row}>
              <div className={styles.rowTop}>
                <span className={styles.name}>{item.category}</span>
                <span className={styles.percent}>
                  {formatPercent(item.percent)}
                </span>
              </div>

              <div className={styles.bar} aria-hidden="true">
                <span
                  className={`${styles.fill} ${
                    isIncome ? styles.income : styles.expense
                  }`}
                  style={{ width: `${Math.min(100, Math.max(0, item.percent))}%` }}
                />
              </div>

              <div className={styles.rowBottom}>
                <span>{formatCurrency(item.total)}</span>
                <span>{formatOperationCount(item.count)}</span>
              </div>
            </li>
          ))}
        </ul>
      )}
    </section>
  )
}
