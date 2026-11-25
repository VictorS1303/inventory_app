export const isProtectedRoute = (
    pathname: string
): boolean =>
{
    const unoprotectedRoutes = [
        '/',
        '/register-user',
        '/forgot-password'
    ]

    return !unoprotectedRoutes.includes(pathname)
        && !pathname.startsWith('/apis/')
}