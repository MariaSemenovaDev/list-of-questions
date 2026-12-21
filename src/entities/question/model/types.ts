export type Question = {
    id: number
    title: string
    rate?: number
    complexity?: number
    imageSrc?: string | null
    shortAnswer?: string
    longAnswer?: string
    code?: string | null
}

export type QuestionsResponse = {
    total: number
    page?: number
    limit?: number
    data: Question[]
}
