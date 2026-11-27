
import type { APIRoute } from 'astro'
import { getSingleUserById, getActiveUserSession, deleteSingleUserById } from '@/types/database/queries/queries'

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

export const DELETE: APIRoute = async ({ locals, cookies, request }) =>
{
    console.log('[DELETE USER] Endpoint reached')

    // GET USER //
    const user = locals.user

    console.log('[DELETE USER] User authentication checked')

    if (!user)
    {
        console.log('[DELETE USER] No authenticated user')
        return errorResponse('User not authenticated', 401)
    }

    // GET USER ID //
    const userId = user.id

    console.log('[DELETE USER] User ID retrieved:', userId)

    const getUser = await getSingleUserById(userId)

    console.log('[DELETE USER] User database lookup completed:', !!getUser)

    if(!getUser)
    {
        return errorResponse('No user to be deleted', 400)
    }

    // CHECK FOR ACTIVE USER //

    // SESSION TOKEN
    const sessionToken = cookies.get('user-session-token')?.value

    console.log('[DELETE USER] Session token retrieved:', !!sessionToken)

    if (!sessionToken)
    {
        return errorResponse('No active session found', 400)
    }

    const activeUserSession = await getActiveUserSession(sessionToken)

    console.log('[DELETE USER] Active session lookup completed:', !!activeUserSession)

    // SIGN OUT USER IF SIGNED IN //
    if(activeUserSession)
    {
        console.log('[DELETE USER] Starting logout request')

        const logOutUrl = new URL('/apis/users/api-logout-user', request.url)

        const logOutResponse = await fetch(logOutUrl,
        {
            method: 'POST',
            headers:
            {
                'Content-Type': 'application/json',
                'Cookie': `user-session-token=${sessionToken}`
            }
        })

        console.log('[DELETE USER] Logout response status:', logOutResponse.status)

        if (!logOutResponse.ok)
        {
            console.log('[DELETE USER] Logout request failed')
            return errorResponse('Failed to sign out user', 500)
        }
    }

    // VERIFY USER INVALIDATION //
    console.log('[DELETE USER] Verifying session invalidation')

    const verifyActiveUserSession = await getActiveUserSession(sessionToken)

    console.log('[DELETE USER] Session invalidation verified:', !verifyActiveUserSession)

    if(verifyActiveUserSession)
    {
        return errorResponse('User session could not be invalidated', 500)
    }

    // DELETE USER FROM DATABASE //
    console.log('[DELETE USER] Starting database deletion')

    const deleteUser = await deleteSingleUserById(userId)

    console.log('[DELETE USER] Database deletion completed:', !!deleteUser)

    if(!deleteUser)
    {
        return errorResponse('Failed to delete user', 500)
    }

    console.log('[DELETE USER] User successfully deleted')

    return new Response(
        JSON.stringify({
            success: true,
            message: 'User successfully deleted'
        }),
        {
            status: 200,
            headers: { 'Content-Type': 'application/json' }
        }
    )
}
