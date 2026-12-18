import styles from './FilterBar.module.css'

export default function FilterBar({
  query,
  onQueryChange,
  isSearching,
  type,
  onTypeChange,
  category,
  onCategoryChange,
  status,
  onStatusChange,
  amountFrom,
  onAmountFromChange,
  amountTo,
  onAmountToChange,
  rangeError,
  categories,
  onReset,
}) {
  const invalidClass = rangeError ? ` ${styles.invalid}` : ''

  return (
    <section className={styles.panel} aria-label="Поиск и фильтры">
      <div className={styles.searchBlock}>
        <label htmlFor="tx-search" className={styles.label}>
          Поиск по операциям
        </label>
        <input
          id="tx-search"
          type="search"
          className={styles.input}
          value={query}
          onChange={(event) => onQueryChange(event.target.value)}
          placeholder="Название или комментарий"
        />
        {isSearching && (
          <span className={styles.searching} role="status">
            Поиск...
          </span>
        )}
      </div>

      <div className={styles.row}>
        <div className={styles.field}>
          <label htmlFor="filter-type" className={styles.label}>
            Тип
          </label>
          <select
            id="filter-type"
            className={styles.select}
            value={type}
            onChange={(event) => onTypeChange(event.target.value)}
          >
            <option value="all">Все</option>
            <option value="income">Доходы</option>
            <option value="expense">Расходы</option>
          </select>
        </div>

        <div className={styles.field}>
          <label htmlFor="filter-status" className={styles.label}>
            Статус
          </label>
          <select
            id="filter-status"
            className={styles.select}
            value={status}
            onChange={(event) => onStatusChange(event.target.value)}
          >
            <option value="all">Все</option>
            <option value="completed">Проведённые</option>
            <option value="planned">Запланированные</option>
          </select>
        </div>
      </div>

      <div className={styles.field}>
        <label htmlFor="filter-category" className={styles.label}>
          Категория
        </label>
        <select
          id="filter-category"
          className={styles.select}
          value={category}
          onChange={(event) => onCategoryChange(event.target.value)}
        >
          <option value="all">Все категории</option>
          {categories.map((item) => (
            <option key={item} value={item}>
              {item}
            </option>
          ))}
        </select>
      </div>

      <div className={styles.field}>
        <span className={styles.label}>Сумма, ₽</span>
        <div className={styles.range}>
          <input
            type="number"
            min="0"
            step="100"
            inputMode="decimal"
            aria-label="Сумма от"
            placeholder="от"
            className={`${styles.input}${invalidClass}`}
            value={amountFrom}
            onChange={(event) => onAmountFromChange(event.target.value)}
          />
          <input
            type="number"
            min="0"
            step="100"
            inputMode="decimal"
            aria-label="Сумма до"
            placeholder="до"
            className={`${styles.input}${invalidClass}`}
            value={amountTo}
            onChange={(event) => onAmountToChange(event.target.value)}
          />
        </div>
        {rangeError && (
          <p className={styles.error} role="alert">
            {rangeError}
          </p>
        )}
      </div>

      <button type="button" className={styles.reset} onClick={onReset}>
        Сбросить фильтры
      </button>
    </section>
  )
}
