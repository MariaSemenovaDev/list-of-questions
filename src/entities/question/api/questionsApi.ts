import axios from 'axios'
import type { QuestionsResponse } from '../model/types'

type GetQuestionsParams = {
    page: number
    limit: number
    titleOrDescription?: string
    specializationId?: number
    skills?: string[]
    complexity?: number[]
    rate?: number[]
    skillFilterMode?: 'ALL' | 'ANY'
    signal?: AbortSignal
}

export const getQuestions = async (
    params: GetQuestionsParams
): Promise<QuestionsResponse> => {
    const { signal, ...queryParams } = params
    const response = await axios.get<QuestionsResponse>(
        'https://api.yeatwork.ru/questions/public-questions',
        {
            params: queryParams,
            signal,
            paramsSerializer: {
                indexes: null
            }
        }
    )

    return response.data
}
