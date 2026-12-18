import { useRef, useState } from 'react'
import { CATEGORY_OPTIONS } from '../../utils/categories'
import {
  MAX_NOTE_LENGTH,
  normalizeAmount,
  validateTransactionForm,
} from '../../utils/validators'
import styles from './TransactionForm.module.css'

const today = new Date().toISOString().slice(0, 10)

const EMPTY_VALUES = {
  title: '',
  type: 'expense',
  category: CATEGORY_OPTIONS.expense[0],
  amount: '',
  date: today,
  status: 'completed',
  note: '',
}

function toFormValues(initialTransaction) {
  if (!initialTransaction) {
    return { ...EMPTY_VALUES }
  }

  const type = initialTransaction.type ?? 'expense'
  const options = CATEGORY_OPTIONS[type] ?? []
  const category = options.includes(initialTransaction.category)
    ? initialTransaction.category
    : (options[0] ?? '')

  return {
    title: initialTransaction.title ?? '',
    type,
    category,
    amount:
      initialTransaction.amount != null ? String(initialTransaction.amount) : '',
    date: initialTransaction.date ?? today,
    status: initialTransaction.status ?? 'completed',
    note: initialTransaction.note ?? '',
  }
}

export default function TransactionForm({
  initialTransaction = null,
  submitLabel = 'Сохранить',
  onSubmit,
  onCancel,
  isSubmitting = false,
}) {
  const [values, setValues] = useState(() => toFormValues(initialTransaction))
  const [touched, setTouched] = useState({})
  const [hasSubmitted, setHasSubmitted] = useState(false)
  const formRef = useRef(null)

  const errors = validateTransactionForm(values)
  const noteTooLong = values.note.length > MAX_NOTE_LENGTH
  const isNearLimit =
    values.note.length >= MAX_NOTE_LENGTH - 15 && !noteTooLong

  const showError = (field) =>
    Boolean(errors[field]) &&
    (hasSubmitted || Boolean(touched[field]) || (field === 'note' && noteTooLong))

  const describedBy = (field, errorId, extraId) => {
    const ids = []
    if (showError(field)) ids.push(errorId)
    if (extraId) ids.push(extraId)
    return ids.length > 0 ? ids.join(' ') : undefined
  }

  const setField = (field, value) => {
    setValues((prev) => ({ ...prev, [field]: value }))
  }

  const handleBlur = (field) => {
    setTouched((prev) => ({ ...prev, [field]: true }))
  }

  const handleTypeChange = (event) => {
    const nextType = event.target.value
    setValues((prev) => ({
      ...prev,
      type: nextType,
      category: CATEGORY_OPTIONS[nextType]?.[0] ?? '',
    }))
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    setHasSubmitted(true)

    const firstInvalid = ['title', 'amount', 'date', 'category', 'note'].find(
      (field) => errors[field],
    )

    if (firstInvalid) {
      formRef.current
        ?.querySelector(`[name="${firstInvalid}"]`)
        ?.focus()
      return
    }

    onSubmit({
      title: values.title.trim(),
      type: values.type,
      category: values.category,
      amount: normalizeAmount(values.amount),
      date: values.date,
      status: values.status,
      note: values.note.trim(),
    })
  }

  return (
    <form
      ref={formRef}
      className={styles.form}
      onSubmit={handleSubmit}
      noValidate
    >
      <div className={styles.grid}>
        <div className={styles.field}>
          <label htmlFor="tx-title">Название</label>
          <input
            id="tx-title"
            name="title"
            type="text"
            className={`${styles.input}${showError('title') ? ` ${styles.invalid}` : ''}`}
            value={values.title}
            onChange={(event) => setField('title', event.target.value)}
            onBlur={() => handleBlur('title')}
            placeholder="Например, продукты на неделю"
            aria-invalid={showError('title')}
            aria-describedby={describedBy('title', 'tx-title-error')}
          />
          {showError('title') && (
            <p id="tx-title-error" className={styles.error} role="alert">
              {errors.title}
            </p>
          )}
        </div>

        <div className={styles.field}>
          <label htmlFor="tx-amount">Сумма, ₽</label>
          <input
            id="tx-amount"
            name="amount"
            type="number"
            inputMode="decimal"
            min="0"
            step="0.01"
            className={`${styles.input}${showError('amount') ? ` ${styles.invalid}` : ''}`}
            value={values.amount}
            onChange={(event) => setField('amount', event.target.value)}
            onBlur={() => handleBlur('amount')}
            placeholder="0"
            aria-invalid={showError('amount')}
            aria-describedby={describedBy('amount', 'tx-amount-error')}
          />
          {showError('amount') && (
            <p id="tx-amount-error" className={styles.error} role="alert">
              {errors.amount}
            </p>
          )}
        </div>

        <div className={styles.field}>
          <label htmlFor="tx-type">Тип</label>
          <select
            id="tx-type"
            name="type"
            className={styles.select}
            value={values.type}
            onChange={handleTypeChange}
          >
            <option value="expense">Расход</option>
            <option value="income">Доход</option>
          </select>
        </div>

        <div className={styles.field}>
          <label htmlFor="tx-category">Категория</label>
          <select
            id="tx-category"
            name="category"
            className={`${styles.select}${showError('category') ? ` ${styles.invalid}` : ''}`}
            value={values.category}
            onChange={(event) => setField('category', event.target.value)}
            onBlur={() => handleBlur('category')}
            aria-invalid={showError('category')}
            aria-describedby={describedBy('category', 'tx-category-error')}
          >
            {(CATEGORY_OPTIONS[values.type] ?? []).map((category) => (
              <option key={category} value={category}>
                {category}
              </option>
            ))}
          </select>
          {showError('category') && (
            <p id="tx-category-error" className={styles.error} role="alert">
              {errors.category}
            </p>
          )}
        </div>

        <div className={styles.field}>
          <label htmlFor="tx-date">Дата</label>
          <input
            id="tx-date"
            name="date"
            type="date"
            className={`${styles.input}${showError('date') ? ` ${styles.invalid}` : ''}`}
            value={values.date}
            onChange={(event) => setField('date', event.target.value)}
            onBlur={() => handleBlur('date')}
            aria-invalid={showError('date')}
            aria-describedby={describedBy('date', 'tx-date-error')}
          />
          {showError('date') && (
            <p id="tx-date-error" className={styles.error} role="alert">
              {errors.date}
            </p>
          )}
        </div>

        <div className={styles.field}>
          <label htmlFor="tx-status">Статус</label>
          <select
            id="tx-status"
            name="status"
            className={styles.select}
            value={values.status}
            onChange={(event) => setField('status', event.target.value)}
          >
            <option value="completed">Проведена</option>
            <option value="planned">Запланирована</option>
          </select>
        </div>

        <div className={`${styles.field} ${styles.fullWidth}`}>
          <label htmlFor="tx-note">Комментарий / заметка</label>
          <textarea
            id="tx-note"
            name="note"
            rows="3"
            className={`${styles.textarea}${showError('note') ? ` ${styles.invalid}` : ''}`}
            value={values.note}
            onChange={(event) => setField('note', event.target.value)}
            onBlur={() => handleBlur('note')}
            placeholder="Необязательно: подробности операции"
            aria-invalid={showError('note')}
            aria-describedby={describedBy('note', 'tx-note-error', 'tx-note-counter')}
          />

          <div className={styles.noteMeta}>
            {showError('note') ? (
              <p id="tx-note-error" className={styles.error} role="alert">
                {errors.note}
              </p>
            ) : (
              <span className={styles.hint}>Лимит мягкий — текст не обрезается</span>
            )}

            <span
              id="tx-note-counter"
              className={`${styles.counter}${isNearLimit ? ` ${styles.near}` : ''}${
                noteTooLong ? ` ${styles.over}` : ''
              }`}
            >
              {values.note.length} / {MAX_NOTE_LENGTH}
            </span>
          </div>
        </div>
      </div>

      <div className={styles.actions}>
        <button
          type="submit"
          className={styles.primary}
          disabled={isSubmitting || noteTooLong}
        >
          {submitLabel}
        </button>
        {onCancel && (
          <button type="button" className={styles.secondary} onClick={onCancel}>
            Отмена
          </button>
        )}
      </div>
    </form>
  )
}
