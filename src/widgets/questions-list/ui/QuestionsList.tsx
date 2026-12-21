import styles from './QuestionsList.module.css'
import {QuestionCard, type Question, getQuestions} from '@/entities/question'
import {useEffect, useState} from "react";
import {Pagination} from "@/shared/ui/pagination/Pagination.tsx";

const QUESTIONS_PER_PAGE = 10

export const QuestionsList = () => {

    const [questions, setQuestions] = useState<Question[]>([]) // Когда сервер вернёт данные, мы запишем их в состояние
    const [isLoading, setIsLoading] = useState<boolean>(true)
    const [error, setError] = useState<null | string>(null)

    const [page, setPage] = useState(1)
    const [total, setTotal] = useState(0)

    const totalPages = Math.ceil(total / QUESTIONS_PER_PAGE)

    useEffect(() => {
        const fetchQuestions = async () =>{

            setIsLoading(true)
            setError(null)

            try {
                const response = await getQuestions(page, QUESTIONS_PER_PAGE)
                setQuestions(response.data)
                setTotal(response.total)
            } catch {
                setError('Не удалось загрузить вопросы')
            } finally {
                setIsLoading(false)
            }
        }
        fetchQuestions()
    }, [page])

    if (isLoading) {
        return <p>Загрузка вопросов...</p>
    }

    if (error) {
        return <p>{error}</p>
    }

    return (
        <section className={styles.list}>
            <h1 className={styles.title}>
                Вопросы React, JavaScript
            </h1>

            <div className={styles.questions}>
                {questions.map(question => (
                    <QuestionCard
                        question={question}
                        key={question.id}
                    />
                ))}
            </div>

            <Pagination
                page={page}
                totalPages={totalPages}
                onPageChange={setPage}
            />
        </section>
    )
}