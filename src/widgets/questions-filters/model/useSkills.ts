import { useEffect, useState } from 'react'
import { getSkills, type Skill } from '@/entities/skill'

const SKILLS_REQUEST_LIMIT = 100

export const useSkills = (specializationId: number | null) => {
    const [skills, setSkills] = useState<Skill[]>([])
    const [isLoading, setIsLoading] = useState(true)
    const [error, setError] = useState<string | null>(null)
    const [isExpanded, setIsExpanded] = useState(false)

    useEffect(() => {
        const controller = new AbortController()

        const fetchSkills = async () => {
            setIsLoading(true)
            setError(null)
            setSkills([])
            setIsExpanded(false)

            try {
                const allSkills: Skill[] = []
                let page = 1

                while (true) {
                    const response = await getSkills({
                        page,
                        limit: SKILLS_REQUEST_LIMIT,
                        specializations: specializationId === null
                            ? undefined
                            : [specializationId],
                        signal: controller.signal,
                    })

                    if (controller.signal.aborted) return

                    allSkills.push(...response.data)

                    if (
                        allSkills.length >= response.total ||
                        response.data.length === 0
                    ) {
                        break
                    }

                    page++
                }

                setSkills(allSkills)
            } catch {
                if (!controller.signal.aborted) {
                    setError('Не удалось загрузить навыки')
                }
            } finally {
                if (!controller.signal.aborted) {
                    setIsLoading(false)
                }
            }
        }

        void fetchSkills()

        return () => controller.abort()
    }, [specializationId])

    const toggleExpanded = () => {
        setIsExpanded(prev => !prev)
    }

    return {
        skills,
        total: skills.length,
        isLoading,
        error,
        isExpanded,
        toggleExpanded,
    }
}