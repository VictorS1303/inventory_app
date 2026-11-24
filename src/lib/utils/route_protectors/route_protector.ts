export const isProtectedRoute = (
    pathname: string,
    unoprotectedRoutes: string[] = [
        '/', '/register-user', '/apis/users/api-login-user'
    ]
): boolean =>
{
    return !unoprotectedRoutes.includes(pathname)
}