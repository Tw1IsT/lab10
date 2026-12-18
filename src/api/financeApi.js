import { INITIAL_TRANSACTIONS } from './mockData'

export const STORAGE_KEY = 'finance.transactions.v1'

const SEARCH_DELAY_MS = 300
const DETAILS_DELAY_MS = 250

function readStoredTransactions() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)

    if (!raw) {
      return INITIAL_TRANSACTIONS
    }

    const parsed = JSON.parse(raw)
    return Array.isArray(parsed) ? parsed : INITIAL_TRANSACTIONS
  } catch (error) {
    console.error('[API] Не удалось прочитать операции из localStorage', error)
    return INITIAL_TRANSACTIONS
  }
}

function createAbortError() {
  return new DOMException('Запрос отменён', 'AbortError')
}

/** Задержка с поддержкой AbortSignal — общий контракт для mock-API */
function runWithAbort(delayMs, signal, getResult) {
  return new Promise((resolve, reject) => {
    if (signal?.aborted) {
      reject(createAbortError())
      return
    }

    let timerId

    const onAbort = () => {
      clearTimeout(timerId)
      reject(createAbortError())
    }

    timerId = setTimeout(() => {
      signal?.removeEventListener('abort', onAbort)

      try {
        resolve(getResult())
      } catch (error) {
        reject(error)
      }
    }, delayMs)

    signal?.addEventListener('abort', onAbort, { once: true })
  })
}

/** Поиск по названию и комментарию с искусственной задержкой */
export function searchTransactions(query, { signal } = {}) {
  const normalized = query.trim().toLowerCase()

  return runWithAbort(SEARCH_DELAY_MS, signal, () => {
    console.info(`[API] searchTransactions("${normalized}")`)

    const transactions = readStoredTransactions()

    if (!normalized) {
      return transactions
    }

    return transactions.filter((transaction) =>
      `${transaction.title ?? ''} ${transaction.note ?? ''}`
        .toLowerCase()
        .includes(normalized),
    )
  })
}

/** Загрузка одной операции по id */
export function fetchTransactionById(id, { signal } = {}) {
  return runWithAbort(DETAILS_DELAY_MS, signal, () => {
    const transactions = readStoredTransactions()
    return transactions.find((transaction) => transaction.id === id) ?? null
  })
}
