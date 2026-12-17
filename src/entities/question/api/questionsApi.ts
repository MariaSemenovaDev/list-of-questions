import type { QuestionsResponse } from '../model/types'

export const getQuestions = async (): Promise<QuestionsResponse> => {
    const response = await fetch (`https://api.yeatwork.ru/questions/public-questions`)

    if (!response.ok) {
        throw new Error(`Ошибка: ${response.statusText}`)
    }

    const data = await response.json()

    return data
}
