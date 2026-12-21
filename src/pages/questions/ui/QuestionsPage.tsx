import { Header } from '@/widgets/header'
import {Footer} from "@/widgets/footer";
import {QuestionsList} from "@/widgets/questions-list";
import {QuestionsFilters} from "@/widgets/questions-filters";
import styles from "./QuestionsPage.module.css"
import {Container} from "@/shared/ui/container";
import {useState} from "react";
import { useDebounce } from '@/shared/lib/hooks'

export const QuestionsPage = () => {

    const [search, setSearch] = useState('')
    const debouncedSearch = useDebounce(search, 500)
    const [specializationId, setSpecializationId] =
        useState<number | null>(null)


    return (
        <div className={styles.page}>
            <Header/>
            <main className={styles.main}>
                <Container className={styles.content}>
                    <QuestionsList
                        key={`${debouncedSearch}-${specializationId}`}
                        search={debouncedSearch}
                        specializationId={specializationId}
                    />

                    <QuestionsFilters
                        search={search}
                        onSearchChange={setSearch}
                        specializationId={specializationId}
                        onSpecializationChange={setSpecializationId}
                    />
                </Container>
            </main>
            <Footer/>
        </div>
    );
};