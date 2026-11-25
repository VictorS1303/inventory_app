import type { APIRoute } from 'astro'
import { createHash } from 'node:crypto'
import { getActiveUserSession, deleteActiveUserSession } from '@/types/database/queries/queries'

const errorResponse = (error: string, status: number) =>
{
    return new Response(
        JSON.stringify({ success: false, error }),
        {
            status,
            headers: { 'Content-Type': 'application/json' }
        }
    )
}


export const POST: APIRoute = async ({ cookies }) =>
{
    console.log('LOGOUT ENDPOINT REACHED')

    // GET ACTIVE COOKIE //
    const activeCookie = cookies.get('user-session-token')?.value

    if(!activeCookie)
    {
        return errorResponse('No active cookie', 401)
    }

    // EXTRACT RAW SESSION TOKEN //
    const cookie = activeCookie

    // HASH ACTIVE COOKIE //
    const hashedCookie =
        createHash('sha256')
            .update(cookie)
            .digest('hex')


    // QUERY ACTIVE USER SESSION //
    const activeUserSession = await getActiveUserSession(hashedCookie) 
    if(!activeUserSession)
    {
        return errorResponse('No active session', 401)
    }


    // DELETE ACTIVE SESSION //
    await deleteActiveUserSession(hashedCookie)


    // CLEAR SESSION COOKIE //
    cookies.delete('user-session-token',
    {
        path: '/'
    })


    // SUCCESS MESSAGE //
    return new Response(
        JSON.stringify({
            success: true,
            message: 'User successfully logged out'
        }),
        {
            status: 200,
            headers: { 'Content-Type': 'application/json' }
        }
    )
}