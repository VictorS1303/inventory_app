import { defineMiddleware } from 'astro:middleware'
import { createHash } from 'node:crypto'
import { pool } from '@/lib/database'
import { validateSessionResult } from './types/database/queries/queries'

export const onRequest = defineMiddleware(async (context, next) =>
{
    // GET SESSION COOKIE //
    const sessionToken = context.cookies.get('user-session-token')?.value

    context.locals.user = null

    if(!sessionToken)
    {
        return next()
    }

    // HASH SESSION TOKEN //
    const hashedSessionToken = createHash('sha256')
        .update(sessionToken)
        .digest('hex')


    // VALIDATED SESSION RESULT //
    const validatedSessionResult = await validateSessionResult(hashedSessionToken)

    const authenticatedUser = validatedSessionResult

    if(!authenticatedUser)
    {
        context.cookies.delete('user-session-cookies',
        {
            path: '/'
        })

        return next()
    }

    // SET AUTHENTICATED USER //
    context.locals.user = authenticatedUser

    return next()
})