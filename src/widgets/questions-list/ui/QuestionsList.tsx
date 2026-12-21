import { useEffect, useState } from 'react'
import { getQuestions, QuestionCard, type Question } from '@/entities/question'
import { Pagination } from '@/shared/ui/pagination'
import styles from './QuestionsList.module.css'

type QuestionsListProps = {
    search: string
    specializationId: number | null
    skills: number[]
    complexity: number[]
    rate: number[]
    page: number
    onPageChange: (page: number) => void
    skipRequest: boolean
}

export const QUESTIONS_PER_PAGE = 10

export const QuestionsList = ({
    search,
    specializationId,
    skills,
    complexity,
    rate,
    page,
    onPageChange,
    skipRequest,
}: QuestionsListProps) => {
    const [questions, setQuestions] = useState<Question[]>([])
    const [isLoading, setIsLoading] = useState(true)
    const [error, setError] = useState<string | null>(null)
    const [total, setTotal] = useState(0)
    const totalPages = Math.ceil(total / QUESTIONS_PER_PAGE)

    useEffect(() => {
        if (skipRequest) {
            return
        }

        const controller = new AbortController()

        const fetchQuestions = async () => {
            setIsLoading(true)
            setError(null)

            try {
                const response = await getQuestions({
                    page,
                    limit: QUESTIONS_PER_PAGE,
                    titleOrDescription: search || undefined,
                    specializationId: specializationId ?? undefined,
                    skills: skills.length > 0 ? skills.map(String) : undefined,
                    complexity: complexity.length > 0 ? complexity : undefined,
                    rate: rate.length > 0 ? rate : undefined,
                    skillFilterMode: 'ALL',
                    signal: controller.signal,
                })

                if (!controller.signal.aborted) {
                    setQuestions(response.data)
                    setTotal(response.total)
                }
            } catch {
                if (!controller.signal.aborted) {
                    setError('Не удалось загрузить вопросы')
                }
            } finally {
                if (!controller.signal.aborted) {
                    setIsLoading(false)
                }
            }
        }

        void fetchQuestions()
        return () => controller.abort()
    }, [page, search, specializationId, skills, complexity, rate, skipRequest])

    if (isLoading) {
        return <p>Загрузка вопросов...</p>
    }

    if (error) {
        return <p>{error}</p>
    }

    return (
        <section className={styles.list}>
            <h1 className={styles.title}>Список вопросов</h1>

            {questions.length === 0 && (
                <p>По вашему запросу ничего не найдено</p>
            )}

            <div className={styles.questions}>
                {questions.map(question => (
                    <QuestionCard question={question} key={question.id} />
                ))}
            </div>

            {!skipRequest && (
                <Pagination
                    page={page}
                    totalPages={totalPages}
                    onPageChange={onPageChange}
                />
            )}
        </section>
    )
}
