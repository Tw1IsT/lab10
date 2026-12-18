export const CATEGORY_OPTIONS = {
  income: ['Зарплата', 'Фриланс', 'Инвестиции', 'Подарки', 'Прочее'],
  expense: [
    'Продукты',
    'Жильё',
    'Транспорт',
    'Развлечения',
    'Здоровье',
    'Образование',
    'Кафе',
    'Прочее',
  ],
}

export const ALL_CATEGORIES = Array.from(
  new Set([...CATEGORY_OPTIONS.income, ...CATEGORY_OPTIONS.expense]),
).sort((a, b) => a.localeCompare(b, 'ru'))

export const TYPE_LABELS = {
  income: 'Доход',
  expense: 'Расход',
}

export const STATUS_LABELS = {
  completed: 'Проведена',
  planned: 'Запланирована',
}
