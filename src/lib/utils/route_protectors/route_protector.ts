export const isProtectedRoute = (
    pathname: string
): boolean =>
{
    const unoprotectedRoutes = [
        '/',
        '/register-user'
    ]

    return !unoprotectedRoutes.includes(pathname)
        && !pathname.startsWith('/apis/')
}