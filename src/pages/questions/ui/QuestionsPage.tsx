import { Header } from '@/widgets/header'
import {Footer} from "@/widgets/footer";
import {QuestionsList} from "@/widgets/questions-list";
import {QuestionsFilters} from "@/widgets/questions-filters";
import styles from "./QuestionsPage.module.css"

export const QuestionsPage = () => {
    return (
        <div className={styles.page}>
            <Header/>
            <main className={styles.main}>
                <QuestionsList />
                <QuestionsFilters />
            </main>
            <Footer/>
        </div>
    );
};