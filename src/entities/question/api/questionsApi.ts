import axios from 'axios'
import type { QuestionsResponse } from '../model/types'

export const getQuestions = async (
    page: number,
    limit: number
): Promise<QuestionsResponse> => {
    const response = await axios.get<QuestionsResponse>(
        'https://api.yeatwork.ru/questions/public-questions',
        {
            params: { page, limit }
        }
    )

    return response.data
}