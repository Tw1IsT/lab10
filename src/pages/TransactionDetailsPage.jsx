import { useEffect, useState } from 'react'
import { Link, useLocation, useNavigate, useParams } from 'react-router-dom'
import StatusView from '../components/StatusView/StatusView'
import { fetchTransactionById } from '../api/financeApi'
import { useFinance } from '../context/FinanceContext'
import { STATUS_LABELS, TYPE_LABELS } from '../utils/categories'
import { formatCurrency, formatDate } from '../utils/formatters'
import styles from './TransactionDetailsPage.module.css'

export default function TransactionDetailsPage() {
  const { id } = useParams()
  const navigate = useNavigate()
  const location = useLocation()
  const { deleteTransaction } = useFinance()

  const [transaction, setTransaction] = useState(null)
  const [status, setStatus] = useState('loading')
  const [error, setError] = useState('')
  const [retryKey, setRetryKey] = useState(0)

  const from = location.state?.from || '/'

  useEffect(() => {
    const controller = new AbortController()
    setStatus('loading')
    setError('')

    fetchTransactionById(id, { signal: controller.signal })
      .then((item) => {
        if (!item) {
          setTransaction(null)
          setStatus('empty')
          return
        }

        setTransaction(item)
        setStatus('success')
      })
      .catch((err) => {
        if (err.name === 'AbortError') return
        setError(err.message || 'Не удалось загрузить операцию')
        setStatus('error')
      })

    return () => controller.abort()
  }, [id, retryKey])

  const handleDelete = () => {
    if (!transaction) return

    if (window.confirm(`Удалить операцию «${transaction.title}»?`)) {
      deleteTransaction(transaction.id)
      navigate(from, { replace: true })
    }
  }

  if (status === 'loading') {
    return <StatusView variant="loading" title="Загружаем операцию..." />
  }

  if (status === 'error') {
    return (
      <StatusView
        variant="error"
        title="Не удалось загрузить операцию"
        message={error}
        onRetry={() => setRetryKey((prev) => prev + 1)}
      />
    )
  }

  if (status === 'empty' || !transaction) {
    return (
      <StatusView
        variant="empty"
        title="Операция не найдена"
        message="Возможно, её уже удалили."
        action={<Link to="/">На главную</Link>}
      />
    )
  }

  const isIncome = transaction.type === 'income'

  return (
    <section className={styles.page}>
      <div className={styles.topbar}>
        <button
          type="button"
          className={styles.backButton}
          onClick={() => navigate(from)}
        >
          ← Назад
        </button>

        <div className={styles.actions}>
          <Link
            to={`/add?id=${transaction.id}`}
            state={{ from }}
            className={styles.editLink}
          >
            Редактировать
          </Link>
          <button
            type="button"
            className={styles.deleteButton}
            onClick={handleDelete}
          >
            Удалить
          </button>
        </div>
      </div>

      <article className={styles.card}>
        <header className={styles.header}>
          <div>
            <p className={styles.kicker}>
              {TYPE_LABELS[transaction.type] ?? transaction.type}
            </p>
            <h1>{transaction.title}</h1>
          </div>

          <p
            className={`${styles.amount} ${
              isIncome ? styles.income : styles.expense
            }`}
          >
            {isIncome ? '+' : '−'} {formatCurrency(transaction.amount)}
          </p>
        </header>

        <dl className={styles.details}>
          <div>
            <dt>Тип</dt>
            <dd>{TYPE_LABELS[transaction.type] ?? transaction.type}</dd>
          </div>
          <div>
            <dt>Категория</dt>
            <dd>{transaction.category}</dd>
          </div>
          <div>
            <dt>Дата</dt>
            <dd>{formatDate(transaction.date)}</dd>
          </div>
          <div>
            <dt>Статус</dt>
            <dd>{STATUS_LABELS[transaction.status] ?? transaction.status}</dd>
          </div>
          <div>
            <dt>Сумма</dt>
            <dd>{formatCurrency(transaction.amount)}</dd>
          </div>
        </dl>

        <div className={styles.noteBlock}>
          <h2>Комментарий</h2>
          <p>{transaction.note || 'Без комментария'}</p>
        </div>
      </article>
    </section>
  )
}
