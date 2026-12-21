import { Icon } from '@/shared/ui/icon'
import searchIcon from '@/shared/assets/icons/search.svg'
import styles from './QuestionsFilters.module.css'
import { useState, useEffect } from 'react'
import { getSpecializations, type Specialization } from '@/entities/specialization'

type QuestionsFiltersProps = {
    search: string
    onSearchChange: (search: string) => void
    specializationId: number | null
    onSpecializationChange: (id: number | null) => void
}

export const QuestionsFilters = ({
                                     search,
                                     onSearchChange,
                                     specializationId,
                                     onSpecializationChange
                                 }: QuestionsFiltersProps) => {

    const [specializations, setSpecializations]	= useState<Specialization[]>([])
    const [isLoading, setIsLoading]	= useState<boolean>(true)
    const [error, setError]	= useState<string | null>(null)
    const [isExpanded, setIsExpanded] = useState(false)

    useEffect(() => {
        const fetchSpecializations = async () => {
            try {
                const response = await getSpecializations()
                setSpecializations(response.data)
            } catch {
                setError('Не удалось загрузить специализации')
            } finally {
                setIsLoading(false)
            }
        }

        fetchSpecializations()
    }, [])


    const visibleSpecializations = isExpanded
        ? specializations
        : specializations.filter(
            (item, index) => index < 5 || item.id === specializationId
        )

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

            <div className={styles.group}>
                <h3 className={styles.title}>Специализация</h3>

                {isLoading && <p>Загрузка...</p>}

                {error && <p>{error}</p>}

                <div className={styles.options}>
                    {visibleSpecializations.map(specialization => (
                        <button
                            key={specialization.id}
                            type="button"
                            className={styles.option}
                            aria-pressed={specializationId === specialization.id}
                            onClick={() =>
                                onSpecializationChange(
                                    specializationId === specialization.id
                                        ? null
                                        : specialization.id
                                )
                            }
                        >
                            {specialization.title}
                        </button>
                    ))}
                </div>

                {specializations.length > 5 && (
                    <button
                        type="button"
                        className={styles.showMore}
                        onClick={() => setIsExpanded(prev => !prev)}
                        aria-expanded={isExpanded}
                    >
                        {isExpanded ? 'Скрыть' : 'Посмотреть все'}
                    </button>
                )}

            </div>

        </aside>
    )
}