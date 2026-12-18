export function formatCurrency(value) {
  const amount = Number(value) || 0

  return amount.toLocaleString('ru-RU', {
    style: 'currency',
    currency: 'RUB',
    minimumFractionDigits: 0,
    maximumFractionDigits: 2,
  })
}

export function formatDate(isoDate) {
  if (!isoDate) {
    return '—'
  }

  const date = new Date(`${isoDate}T00:00:00`)

  if (Number.isNaN(date.getTime())) {
    return '—'
  }

  return date.toLocaleDateString('ru-RU', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  })
}

export function formatPercent(value) {
  return `${(Number(value) || 0).toLocaleString('ru-RU', {
    maximumFractionDigits: 1,
  })}%`
}

export function formatOperationCount(count) {
  const mod10 = count % 10
  const mod100 = count % 100

  if (mod10 === 1 && mod100 !== 11) {
    return `${count} операция`
  }

  if (mod10 >= 2 && mod10 <= 4 && (mod100 < 12 || mod100 > 14)) {
    return `${count} операции`
  }

  return `${count} операций`
}
