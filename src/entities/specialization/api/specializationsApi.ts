import axios from 'axios'
import type { SpecializationsResponse } from '../model/types'

export const getSpecializations = async (): Promise<SpecializationsResponse> => {
    const response = await axios.get<SpecializationsResponse>(
        'https://api.yeatwork.ru/specializations',
        {
            params: {
                page: 1,
                limit: 100
            }
        }
    )

    return response.data
}