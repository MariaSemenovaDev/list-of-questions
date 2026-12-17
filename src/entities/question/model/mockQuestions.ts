import type { Question } from './types'

export const mockQuestions: Question[] = [
    {
        id: 1,
        title: 'Что такое Virtual DOM и как он работает?',
        rate: 4,
        complexity: 10,
        shortAnswer: 'Virtual DOM — это виртуальное представление интерфейса в памяти.'
    },
    {
        id: 2,
        title: 'Что такое JSX?',
        rate: 5,
        complexity: 3,
        shortAnswer: 'JSX — это расширение синтаксиса JavaScript для описания интерфейса.'
    },
    {
        id: 3,
        title: 'Что такое компонентный подход в React?',
        rate: 4,
        complexity: 5,
        shortAnswer: 'Компонентный подход предполагает разделение интерфейса на независимые переиспользуемые компоненты.'
    }
]