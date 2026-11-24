export const slugConverter = (value: string) =>
{
    const slugifiedProductName =
        value
            .toLowerCase()
            .trim()
            .normalize('NFD')
            .replace(/[\u0300-\u036f]/g, '')
            .replace(/[^a-z0-9\s-]/g, '')
            .replace(/\s+/g, '-')
            .replace(/-+/g, '-')
            .replace(/^-|-$/g, '')
    

    return slugifiedProductName
}

export const slugifyUserName = (slug: string): string =>
{
    const slugifiedString = slug
        .toLowerCase()
        .trim()
        .replace(/\s+/g, '-')

    return slugifiedString
}