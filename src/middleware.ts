import { defineMiddleware } from 'astro:middleware'
import { createHash } from 'node:crypto'
import { validateSessionResult } from './types/database/queries/queries'
import { isProtectedRoute } from './lib/utils/route_protectors/route_protector'

export const onRequest = defineMiddleware(async (context, next) =>
{
    // GET SESSION COOKIE //
    const sessionToken = context.cookies.get('user-session-token')?.value

    context.locals.user = null

    if(sessionToken)
    {
        // HASH SESSION TOKEN //
        const hashedSessionToken = createHash('sha256')
            .update(sessionToken)
            .digest('hex')

        // VALIDATED SESSION RESULT //
        const validatedSessionResult = await validateSessionResult(hashedSessionToken)

        const authenticatedUser = validatedSessionResult

        if(!authenticatedUser)
        {
            context.cookies.delete('user-session-token',
            {
                path: '/'
            })

            console.log('Logout cookie deletion executed')
        }
        else
        {
            // SET AUTHENTICATED USER //
            context.locals.user = authenticatedUser
        }
    }

    // PROTECT ROUTES //
    const pathname = context.url.pathname
    const authenticatedUser = context.locals.user

    if(
        authenticatedUser &&
        (
            pathname === '/' ||
            pathname === '/forgot-password' ||
            pathname === '/register-user'
        )
    )
    {
        return context.redirect('/dashboard')
    }

    if(!authenticatedUser && isProtectedRoute(pathname))
    {
        return context.redirect('/')
    }

    return next()
})