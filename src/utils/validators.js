import { CATEGORY_OPTIONS } from './categories'

export const MAX_NOTE_LENGTH = 180
export const MAX_TITLE_LENGTH = 80

/** Принимает и "12.5", и "12,5" */
export function normalizeAmount(value) {
  return Number(String(value).trim().replace(',', '.'))
}

export function validateAmount(value) {
  const raw = String(value).trim()

  if (!raw) {
    return 'Введите сумму'
  }

  const amount = normalizeAmount(raw)

  if (!Number.isFinite(amount)) {
    return 'Сумма должна быть числом'
  }

  if (amount <= 0) {
    return 'Сумма должна быть больше нуля'
  }

  return ''
}

export function validateTitle(value) {
  const trimmed = value.trim()

  if (!trimmed) {
    return 'Введите название операции'
  }

  if (trimmed.length < 3) {
    return 'Минимум 3 символа'
  }

  if (trimmed.length > MAX_TITLE_LENGTH) {
    return `Максимум ${MAX_TITLE_LENGTH} символов`
  }

  return ''
}

export function validateDate(value) {
  if (!value) {
    return 'Выберите дату'
  }

  const date = new Date(`${value}T00:00:00`)

  if (Number.isNaN(date.getTime())) {
    return 'Некорректная дата'
  }

  return ''
}

export function validateCategory(value, type) {
  if (!value) {
    return 'Выберите категорию'
  }

  const allowed = CATEGORY_OPTIONS[type] ?? []

  if (!allowed.includes(value)) {
    return 'Категория не подходит к типу операции'
  }

  return ''
}

export function validateNote(value) {
  if (value.length > MAX_NOTE_LENGTH) {
    return `Максимум ${MAX_NOTE_LENGTH} символов (сейчас ${value.length})`
  }

  return ''
}

export function validateTransactionForm(values) {
  return {
    title: validateTitle(values.title),
    amount: validateAmount(values.amount),
    date: validateDate(values.date),
    category: validateCategory(values.category, values.type),
    note: validateNote(values.note),
  }
}

/** Проверка диапазона сумм в фильтрах */
export function validateAmountRange(from, to) {
  const fromRaw = String(from).trim()
  const toRaw = String(to).trim()
  const fromValue = fromRaw ? normalizeAmount(fromRaw) : null
  const toValue = toRaw ? normalizeAmount(toRaw) : null

  if (fromValue !== null && (!Number.isFinite(fromValue) || fromValue < 0)) {
    return 'Сумма «от» должна быть неотрицательным числом'
  }

  if (toValue !== null && (!Number.isFinite(toValue) || toValue < 0)) {
    return 'Сумма «до» должна быть неотрицательным числом'
  }

  if (fromValue !== null && toValue !== null && fromValue > toValue) {
    return 'Сумма «от» не может быть больше суммы «до»'
  }

  return ''
}
