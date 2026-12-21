import { useEffect, useState } from 'react'
import { getSpecializations, type Specialization } from '@/entities/specialization'

type UseSpecializationsResult = {
    specializations: Specialization[]
    isLoading: boolean
    error: string | null
}

export const useSpecializations = (): UseSpecializationsResult => {
    const [specializations, setSpecializations] = useState<Specialization[]>([])
    const [isLoading, setIsLoading] = useState(true)
    const [error, setError] = useState<string | null>(null)

    useEffect(() => {
        const controller = new AbortController()

        const fetchSpecializations = async () => {
            setIsLoading(true)
            setError(null)

            try {
                const response = await getSpecializations(controller.signal)
                if (!controller.signal.aborted) {
                    setSpecializations(response.data)
                }
            } catch {
                if (!controller.signal.aborted) {
                    setError('Не удалось загрузить специализации')
                }
            } finally {
                if (!controller.signal.aborted) {
                    setIsLoading(false)
                }
            }
        }

        void fetchSpecializations()
        return () => controller.abort()
    }, [])

    return { specializations, isLoading, error }
}
