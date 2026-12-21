import type { ReactNode } from 'react'
import styles from './QuestionsFilters.module.css'

type FilterGroupProps = {
    title: string
    children: ReactNode
}

export const FilterGroup = ({ title, children }: FilterGroupProps) => (
    <section className={styles.group}>
        <h2 className={styles.title}>{title}</h2>
        {children}
    </section>
)
