export type Question = {
    id: number
    title: string
    rate?: number
    complexity?: number
    imageSrc?: string
    shortAnswer?: string
    longAnswer?: string
    code?: string
}

export type QuestionsResponse = {
    total: number
    page?: number
    limit?: number
    data: Question[]
}