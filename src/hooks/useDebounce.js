import { useEffect, useState } from 'react'

/**
 * Возвращает value, обновлённое только после паузы в delay мс.
 * Каждое новое значение сбрасывает предыдущий таймер (cleanup).
 */
export function useDebounce(value, delay = 300) {
  const [debouncedValue, setDebouncedValue] = useState(value)

  useEffect(() => {
    const timerId = setTimeout(() => {
      setDebouncedValue(value)
    }, delay)

    return () => clearTimeout(timerId)
  }, [value, delay])

  return debouncedValue
}
