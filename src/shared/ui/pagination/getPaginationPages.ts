export const getPaginationPages = (
    page: number,
    totalPages: number
): (number | '...')[] => {
    const pages: (number | '...')[] = []

    // Если страниц мало
    if (totalPages <= 7) {
        for (let i = 1; i <= totalPages; i++) {
            pages.push(i)
        }
        return pages
    }

    // Если мы в начале списка
    if (page <= 4) {
        for (let i = 1; i <= 6; i++) {
            pages.push(i)
        }

        pages.push('...', totalPages)
        return pages
    }

    // Если мы в конце списка
    if (page >= totalPages - 3) {
        pages.push(1, '...')

        for (let i = totalPages - 5; i <= totalPages; i++) {
            pages.push(i)
        }

        return pages
    }

    // Если мы в середине списка
    pages.push(1, '...')

    for (let i = page - 2; i <= page + 2; i++) {
        pages.push(i)
    }

    pages.push('...', totalPages)

    return pages
}