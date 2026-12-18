export function calculateTotals(transactions) {
  return transactions.reduce(
    (totals, transaction) => {
      const amount = Number(transaction.amount) || 0

      if (transaction.type === 'income') {
        totals.income += amount
      } else if (transaction.type === 'expense') {
        totals.expense += amount
      }

      totals.balance = totals.income - totals.expense
      return totals
    },
    { income: 0, expense: 0, balance: 0 },
  )
}

/** CategorySummary: { category, total, percent, count } */
export function calculateCategorySummary(transactions, type) {
  const filtered = transactions.filter((item) => item.type === type)
  const total = filtered.reduce((sum, item) => sum + (Number(item.amount) || 0), 0)

  const byCategory = new Map()

  for (const transaction of filtered) {
    const amount = Number(transaction.amount) || 0
    const current = byCategory.get(transaction.category) ?? {
      category: transaction.category,
      total: 0,
      count: 0,
    }

    current.total += amount
    current.count += 1
    byCategory.set(transaction.category, current)
  }

  return Array.from(byCategory.values())
    .map((item) => ({
      ...item,
      percent: total > 0 ? (item.total / total) * 100 : 0,
    }))
    .sort((a, b) => b.total - a.total)
}

export function sortByDateDesc(transactions) {
  return [...transactions].sort((a, b) =>
    String(b.date).localeCompare(String(a.date)),
  )
}
