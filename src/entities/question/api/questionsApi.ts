import axios from 'axios'
import type { QuestionsResponse } from '../model/types'

type GetQuestionsParams = {
    page: number
    limit: number
    titleOrDescription?: string
    specializationId?: number
}

export const getQuestions = async (
    params: GetQuestionsParams
): Promise<QuestionsResponse> => {
    const response = await axios.get<QuestionsResponse>(
        'https://api.yeatwork.ru/questions/public-questions',
        { params }
    )

    return response.data
}