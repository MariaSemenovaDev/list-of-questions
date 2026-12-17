import axios from 'axios'
import type { QuestionsResponse } from '../model/types'

export const getQuestions = async (): Promise<QuestionsResponse> => {
    const response = await axios.get<QuestionsResponse>(
        'https://api.yeatwork.ru/questions/public-questions'
    )

    return response.data
}