import styles from './QuestionsList.module.css'
import { QuestionCard, mockQuestions } from '@/entities/question'

export const QuestionsList = () => {
    return (
        <section className={styles.list}>
            <h1 className={styles.title}>
                Вопросы React, JavaScript
            </h1>

            <div className={styles.questions}>
                {mockQuestions.map(question => (
                    <QuestionCard
                        question={question}
                        key={question.id}
                    />
                ))}
            </div>
        </section>
    )
}