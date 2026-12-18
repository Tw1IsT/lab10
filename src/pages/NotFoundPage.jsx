import { Link } from 'react-router-dom'
import styles from './NotFoundPage.module.css'

export default function NotFoundPage() {
  return (
    <section className={styles.page}>
      <p className={styles.code} aria-hidden="true">
        404
      </p>
      <h1>Страница не найдена</h1>
      <p className={styles.message}>
        Такого адреса нет. Возможно, ссылка устарела или в ней опечатка.
      </p>
      <Link to="/" className={styles.link}>
        Вернуться на главную
      </Link>
    </section>
  )
}
