import styles from './StatusView.module.css'

export default function StatusView({
  variant = 'loading',
  title,
  message,
  onRetry,
  action,
}) {
  if (variant === 'loading') {
    return (
      <div className={styles.status} role="status" aria-live="polite">
        <span className={styles.spinner} aria-hidden="true" />
        <p className={styles.title}>{title ?? 'Загрузка...'}</p>
      </div>
    )
  }

  if (variant === 'error') {
    return (
      <div className={`${styles.status} ${styles.error}`} role="alert">
        <p className={styles.title}>{title ?? 'Что-то пошло не так'}</p>
        {message && <p className={styles.message}>{message}</p>}
        {onRetry && (
          <button type="button" className={styles.retry} onClick={onRetry}>
            Повторить
          </button>
        )}
      </div>
    )
  }

  return (
    <div className={styles.status}>
      <p className={styles.title}>{title ?? 'Ничего не найдено'}</p>
      {message && <p className={styles.message}>{message}</p>}
      {action}
    </div>
  )
}
