import styles from './QuestionsList.module.css'
import {QuestionCard, type Question, getQuestions} from '@/entities/question'
import {useEffect, useState} from "react";

export const QuestionsList = () => {

    const [questions, setQuestions] = useState<Question[]>([]) // Когда сервер вернёт данные, мы запишем их в состояние
    const [isLoading, setIsLoading] = useState<boolean>(true)
    const [error, setError] = useState<null | string>(null)


    useEffect(() => {
        const fetchQuestions = async () =>{

            try {
                const response = await getQuestions()
                setQuestions(response.data)
            } catch {
                setError('Не удалось загрузить вопросы')
            } finally {
                setIsLoading(false)
            }
        }
        fetchQuestions()
    }, [])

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
        </section>
    )
}