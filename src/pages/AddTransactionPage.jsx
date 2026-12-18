import { useEffect, useState } from 'react'
import { Link, useLocation, useNavigate, useSearchParams } from 'react-router-dom'
import StatusView from '../components/StatusView/StatusView'
import TransactionForm from '../components/TransactionForm/TransactionForm'
import { fetchTransactionById } from '../api/financeApi'
import { useFinance } from '../context/FinanceContext'
import styles from './AddTransactionPage.module.css'

export default function AddTransactionPage() {
  const [searchParams] = useSearchParams()
  const editId = searchParams.get('id')
  const isEdit = Boolean(editId)

  const navigate = useNavigate()
  const location = useLocation()
  const { addTransaction, updateTransaction } = useFinance()

  const [transaction, setTransaction] = useState(null)
  const [status, setStatus] = useState(isEdit ? 'loading' : 'idle')
  const [error, setError] = useState('')
  const [retryKey, setRetryKey] = useState(0)

  useEffect(() => {
    if (!editId) return undefined

    const controller = new AbortController()
    setStatus('loading')
    setError('')

    fetchTransactionById(editId, { signal: controller.signal })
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
  }, [editId, retryKey])

  const from = location.state?.from || '/'

  const handleSubmit = (values) => {
    if (isEdit) {
      updateTransaction(editId, values)
      navigate(`/transaction/${editId}`, { replace: true, state: { from } })
      return
    }

    const created = addTransaction(values)
    navigate(`/transaction/${created.id}`, { state: { from } })
  }

  const handleCancel = () => navigate(from)

  if (isEdit && status === 'loading') {
    return <StatusView variant="loading" title="Загружаем операцию..." />
  }

  if (isEdit && status === 'error') {
    return (
      <StatusView
        variant="error"
        title="Не удалось загрузить операцию"
        message={error}
        onRetry={() => setRetryKey((prev) => prev + 1)}
      />
    )
  }

  if (isEdit && status === 'empty') {
    return (
      <StatusView
        variant="empty"
        title="Операция не найдена"
        message="Возможно, её уже удалили."
        action={<Link to="/">На главную</Link>}
      />
    )
  }

  return (
    <section className={styles.page}>
      <div className={styles.heading}>
        <Link to={from} className={styles.backLink}>
          ← Назад
        </Link>
        <h1>{isEdit ? 'Редактирование операции' : 'Новая операция'}</h1>
        <p className={styles.subtitle}>
          {isEdit
            ? 'Измените нужные поля и сохраните изменения.'
            : 'Заполните форму — операция сразу появится в списке.'}
        </p>
      </div>

      <div className={styles.card}>
        <TransactionForm
          key={transaction?.id ?? 'new'}
          initialTransaction={transaction}
          submitLabel={isEdit ? 'Сохранить изменения' : 'Добавить операцию'}
          onSubmit={handleSubmit}
          onCancel={handleCancel}
        />
      </div>
    </section>
  )
}
