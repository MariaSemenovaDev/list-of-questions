export type Specialization = {
    id: number
    title: string
    slug: string
    skillIds: number[]
}

export type SpecializationsResponse = {
    total: number
    page: number
    limit: number
    data: Specialization[]
}