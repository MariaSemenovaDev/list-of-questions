import { useState } from 'react'
import { COMPLEXITY_RANGES } from '@/features/filter-questions'
import { Icon } from '@/shared/ui/icon'
import searchIcon from '@/shared/assets/icons/search.svg'
import { useSkills } from '../model/useSkills'
import { useSpecializations } from '../model/useSpecializations'
import { FilterGroup } from './FilterGroup'
import styles from './QuestionsFilters.module.css'

type QuestionsFiltersProps = {
    search: string
    onSearchChange: (search: string) => void
    specializationId: number | null
    onSpecializationChange: (id: number | null) => void
    selectedSkills: number[]
    onSkillsChange: (skills: number[]) => void
    selectedComplexity: number[]
    onComplexityChange: (complexity: number[]) => void
    selectedRates: number[]
    onRatesChange: (rates: number[]) => void
    onReset: () => void
}

const toggleValue = (values: number[], value: number) => {
    return values.includes(value)
        ? values.filter(item => item !== value)
        : [...values, value]
}

export const QuestionsFilters = ({
                                     search,
                                     onSearchChange,
                                     specializationId,
                                     onSpecializationChange,
                                     selectedSkills,
                                     onSkillsChange,
                                     selectedComplexity,
                                     onComplexityChange,
                                     selectedRates,
                                     onRatesChange,
                                     onReset,
                                 }: QuestionsFiltersProps) => {
    const [isSpecializationsExpanded, setIsSpecializationsExpanded] =
        useState(false)
    const [failedSkillImageIds, setFailedSkillImageIds] = useState<number[]>([])

    const {
        specializations,
        isLoading: isSpecializationsLoading,
        error: specializationsError,
    } = useSpecializations()

    const {
        skills,
        total: skillsTotal,
        isLoading: isSkillsLoading,
        error: skillsError,
        isExpanded: isSkillsExpanded,
        toggleExpanded: toggleSkillsExpanded,
    } = useSkills(specializationId)

    const visibleSpecializations = isSpecializationsExpanded
        ? specializations
        : specializations.filter(
            (item, index) => index < 5 || item.id === specializationId
        )

    const visibleSkills = isSkillsExpanded
        ? skills
        : skills.filter(
            (skill, index) => index < 6 || selectedSkills.includes(skill.id)
        )

    const handleComplexityChange = (values: readonly number[]) => {
        const isSelected = values.every(value =>
            selectedComplexity.includes(value)
        )

        onComplexityChange(
            isSelected
                ? selectedComplexity.filter(value => !values.includes(value))
                : [...new Set([...selectedComplexity, ...values])]
        )
    }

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
                    onChange={event => onSearchChange(event.target.value)}
                    aria-label="Поиск вопросов"
                />
            </div>

            <FilterGroup title="Специализация">
                {isSpecializationsLoading && <p>Загрузка...</p>}

                {specializationsError && <p>{specializationsError}</p>}

                <div className={styles.options}>
                    {visibleSpecializations.map(specialization => (
                        <button
                            key={specialization.id}
                            type="button"
                            className={styles.option}
                            aria-pressed={
                                specializationId === specialization.id
                            }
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
                        onClick={() =>
                            setIsSpecializationsExpanded(prev => !prev)
                        }
                        aria-expanded={isSpecializationsExpanded}
                    >
                        {isSpecializationsExpanded
                            ? 'Скрыть'
                            : 'Посмотреть все'}
                    </button>
                )}
            </FilterGroup>

            <FilterGroup title="Навыки">
                {isSkillsLoading && <p>Загрузка...</p>}

                {skillsError && <p>{skillsError}</p>}

                {!isSkillsLoading && !skillsError && skills.length === 0 && (
                    <p>Навыки не найдены</p>
                )}

                <div className={styles.options}>
                    {visibleSkills.map(skill => (
                        <button
                            key={skill.id}
                            type="button"
                            className={styles.option}
                            aria-pressed={selectedSkills.includes(skill.id)}
                            onClick={() =>
                                onSkillsChange(
                                    toggleValue(selectedSkills, skill.id)
                                )
                            }
                        >
                            {skill.imageSrc && !failedSkillImageIds.includes(skill.id) && (
                                <Icon
                                    src={skill.imageSrc}
                                    size={24}
                                    alt=""
                                    onError={event => {
                                        event.currentTarget.style.display = 'none'
                                        setFailedSkillImageIds(previous =>
                                            previous.includes(skill.id)
                                                ? previous
                                                : [...previous, skill.id]
                                        )
                                    }}
                                />
                            )}

                            {skill.title}
                        </button>
                    ))}
                </div>

                {skillsTotal > 6 && (
                    <button
                        type="button"
                        className={styles.showMore}
                        onClick={toggleSkillsExpanded}
                        aria-expanded={isSkillsExpanded}
                    >
                        {isSkillsExpanded ? 'Скрыть' : 'Посмотреть все'}
                    </button>
                )}
            </FilterGroup>

            <FilterGroup title="Уровень сложности">
                <div className={styles.options}>
                    {COMPLEXITY_RANGES.map(range => (
                        <button
                            key={range.label}
                            type="button"
                            className={styles.option}
                            aria-pressed={range.values.every(value =>
                                selectedComplexity.includes(value)
                            )}
                            onClick={() =>
                                handleComplexityChange(range.values)
                            }
                        >
                            {range.label}
                        </button>
                    ))}
                </div>
            </FilterGroup>

            <FilterGroup title="Рейтинг">
                <div className={styles.options}>
                    {[1, 2, 3, 4, 5].map(rate => (
                        <button
                            key={rate}
                            type="button"
                            className={styles.option}
                            aria-pressed={selectedRates.includes(rate)}
                            onClick={() =>
                                onRatesChange(toggleValue(selectedRates, rate))
                            }
                        >
                            {rate}
                        </button>
                    ))}
                </div>
            </FilterGroup>

            <button
                type="button"
                className={styles.reset}
                onClick={onReset}
            >
                Сбросить фильтры
            </button>
        </aside>
    )
}
