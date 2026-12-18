import { Link } from 'react-router-dom'
import TransactionItem from '../TransactionItem/TransactionItem'
import styles from './TransactionList.module.css'

export default function TransactionList({
  transactions,
  from,
  totalCount,
  searchEmpty,
}) {
  if (transactions.length === 0) {
    if (totalCount === 0) {
      return (
        <div className={styles.empty}>
          <p>Операций пока нет.</p>
          <Link to="/add" className={styles.emptyLink}>
            Добавить первую операцию
          </Link>
        </div>
      )
    }

    return (
      <p className={styles.emptyText}>
        {searchEmpty
          ? 'По вашему запросу операции не найдены.'
          : 'Нет операций по выбранным фильтрам.'}
      </p>
    )
  }

  return (
    <ul className={styles.list}>
      {transactions.map((transaction) => (
        <TransactionItem
          key={transaction.id}
          transaction={transaction}
          from={from}
        />
      ))}
    </ul>
  )
}
