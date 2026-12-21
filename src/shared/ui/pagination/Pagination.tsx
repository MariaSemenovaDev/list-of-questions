import { getPaginationPages } from './getPaginationPages'
import { Icon } from '@/shared/ui/icon'
import arrowLeft from '@/shared/assets/icons/arrow-right.svg'
import styles from './Pagination.module.css'

type PaginationProps = {
    page: number
    totalPages: number
    onPageChange: (page: number) => void
}

export const Pagination = ({
                               page,
                               totalPages,
                               onPageChange
                           }: PaginationProps) => {
    if (totalPages <= 1) {
        return null
    }

    const pages = getPaginationPages(page, totalPages)

    return (
        <nav className={styles.pagination} aria-label="Пагинация">
            <button
                type="button"
                className={styles.arrow}
                disabled={page === 1}
                onClick={() => onPageChange(page - 1)}
                aria-label="Предыдущая страница"
            >
                <Icon
                    src={arrowLeft}
                    size={32}
                    alt=""
                />
            </button>

            {pages.map((item, index) => {
                if (item === '...') {
                    return (
                        <span
                            key={`dots-${index}`}
                            className={styles.dots}
                        >
                            ...
                        </span>
                    )
                }

                return (
                    <button
                        key={item}
                        type="button"
                        className={styles.page}
                        onClick={() => onPageChange(item)}
                        aria-current={page === item ? 'page' : undefined}
                    >
                        {item}
                    </button>
                )
            })}

            <button
                type="button"
                className={styles.arrow}
                disabled={page === totalPages}
                onClick={() => onPageChange(page + 1)}
                aria-label="Следующая страница"
            >
                <Icon
                    src={arrowLeft}
                    size={32}
                    alt=""
                    className={styles.arrowRight}
                />
            </button>
        </nav>
    )
}