import { useState } from 'react'
import { Header } from '@/widgets/header'
import { Footer } from '@/widgets/footer'
import { QuestionsList } from '@/widgets/questions-list'
import { QuestionsFilters } from '@/widgets/questions-filters'
import styles from './QuestionsPage.module.css'
import { Container } from '@/shared/ui/container'
import { useDebounce } from '@/shared/lib/hooks'

export const QuestionsPage = () => {
    const [search, setSearch] = useState('')
    const debouncedSearch = useDebounce(search, 500)
    const [specializationId, setSpecializationId] = useState<number | null>(null)
    const [selectedSkills, setSelectedSkills] = useState<number[]>([])
    const [selectedComplexity, setSelectedComplexity] = useState<number[]>([])
    const [selectedRates, setSelectedRates] = useState<number[]>([])
    const [page, setPage] = useState(1)
    const isSearchPending = search !== debouncedSearch

    const resetToFirstPage = () => setPage(1)

    const handleSearchChange = (value: string) => {
        setSearch(value)
        resetToFirstPage()
    }

    const handleSpecializationChange = (id: number | null) => {
        setSpecializationId(id)
        setSelectedSkills([])
        resetToFirstPage()
    }

    const handleSkillsChange = (skills: number[]) => {
        setSelectedSkills(skills)
        resetToFirstPage()
    }

    const handleComplexityChange = (complexity: number[]) => {
        setSelectedComplexity(complexity)
        resetToFirstPage()
    }

    const handleRatesChange = (rates: number[]) => {
        setSelectedRates(rates)
        resetToFirstPage()
    }

    const handleReset = () => {
        setSearch('')
        setSpecializationId(null)
        setSelectedSkills([])
        setSelectedComplexity([])
        setSelectedRates([])
        resetToFirstPage()
    }

    return (
        <div className={styles.page}>
            <Header />
            <main className={styles.main}>
                <Container className={styles.content}>
                    <QuestionsList
                        search={debouncedSearch}
                        specializationId={specializationId}
                        skills={selectedSkills}
                        complexity={selectedComplexity}
                        rate={selectedRates}
                        page={page}
                        onPageChange={setPage}
                        skipRequest={isSearchPending}
                    />

                    <QuestionsFilters
                        search={search}
                        onSearchChange={handleSearchChange}
                        specializationId={specializationId}
                        onSpecializationChange={handleSpecializationChange}
                        selectedSkills={selectedSkills}
                        onSkillsChange={handleSkillsChange}
                        selectedComplexity={selectedComplexity}
                        onComplexityChange={handleComplexityChange}
                        selectedRates={selectedRates}
                        onRatesChange={handleRatesChange}
                        onReset={handleReset}
                    />
                </Container>
            </main>
            <Footer />
        </div>
    )
}
