export type Skill = {
    id: number
    title: string
    description: string
    imageSrc: string | null
}

export type SkillsResponse = {
    total: number
    page: number
    limit: number
    data: Skill[]
}