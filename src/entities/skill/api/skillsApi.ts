import axios from 'axios'
import type { SkillsResponse } from '../model/types'

export type GetSkillsParams = {
    page: number
    limit: number
    specializations?: number[]
    signal?: AbortSignal
}

export const getSkills = async (
    params: GetSkillsParams
): Promise<SkillsResponse> => {
    const { signal, ...queryParams } = params
    const response = await axios.get<SkillsResponse>(
        'https://api.yeatwork.ru/skills',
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
