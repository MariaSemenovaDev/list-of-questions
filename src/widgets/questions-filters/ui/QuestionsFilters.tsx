import { Icon } from '@/shared/ui/icon'
import searchIcon from '@/shared/assets/icons/search.svg'
import styles from './QuestionsFilters.module.css'

type QuestionsFiltersProps = {
    search: string
    onSearchChange: (search: string) => void
}

export const QuestionsFilters = ({
                                     search,
                                     onSearchChange
                                 }: QuestionsFiltersProps) => {
    return (
        <aside className={styles.filters}>
            <div className={styles.search}>
                <Icon
                    src={searchIcon}
                    size={20}
                    alt=""
                    className={styles.searchIcon}
                />

                <input
                    type="search"
                    className={styles.input}
                    placeholder="Введите запрос..."
                    value={search}
                    onChange={(event) => onSearchChange(event.target.value)}
                    aria-label="Поиск вопросов"
                />
            </div>
        </aside>
    )
}