import { useState } from 'react'
import type { Question } from '../model/types'
import { Icon } from '@/shared/ui/icon'
import arrow from '@/shared/assets/icons/chevron-down.svg'
import styles from './QuestionCard.module.css'

type QuestionCardProps = {
    question: Question
}

export const QuestionCard = ({ question }: QuestionCardProps) => {
    const [isOpen, setIsOpen] = useState(false)

    return (
        <article className={styles.card}>
            <h2 className={styles.heading}>
                <button
                    type="button"
                    className={styles.header}
                    onClick={() => setIsOpen(!isOpen)}
                    aria-expanded={isOpen}
                >
                    <span className={styles.title}>
                        {question.title}
                    </span>

                    <Icon
                        src={arrow}
                        size={24}
                        alt=""
                        className={styles.arrow}
                    />
                </button>
            </h2>

            {isOpen && (
                <div className={styles.content}>
                    <ul className={styles.meta}>
                        {question.rate != null && (
                            <li className={styles.badge}>
                                Рейтинг:
                                <span className={styles.value}>
                                    {question.rate}
                                </span>
                            </li>
                        )}

                        {question.complexity != null && (
                            <li className={styles.badge}>
                                Сложность:
                                <span className={styles.value}>
                                    {question.complexity}
                                </span>
                            </li>
                        )}
                    </ul>

                    {question.imageSrc && (
                        <img
                            className={styles.image}
                            src={question.imageSrc}
                            alt=""
                        />
                    )}

                    {question.shortAnswer && (
                        <p className={styles.answer}>
                            {question.shortAnswer}
                        </p>
                    )}
                </div>
            )}
        </article>
    )
}