
import type { APIRoute } from 'astro'
import bcrypt from 'bcrypt'
import { randomBytes, createHash } from 'node:crypto'

import { loginUser, setSessionExpiration } from '@/types/database/queries/queries'
import { calculateSessionExpirationTime } from '@/lib/utils/calculators/session_expiration_calculator'

import {
    validateUserLoginRegex,
    validateUserLoginPasswordRegex,
} from '@/lib/utils/validators/regex_validators'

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


export const POST: APIRoute = async ({ request, cookies }) =>
{
    // GET FORM DATA //
    let formData

    try
    {
        formData = await request.formData()
    }
    catch
    {
        return errorResponse('Invalid request data.', 400)
    }

    // GET AND VALIDATE FORM FIELDS //

    // USERNAME OR EMAIL //
    const userNameOrUserEmailInput = formData.get('identifier_input') as string | null

    if(!userNameOrUserEmailInput?.trim())
    {
        return errorResponse('User must provide a username or email address.', 400)
    }

    const userNameOrUserEmailValidationError = validateUserLoginRegex(userNameOrUserEmailInput)

    if(userNameOrUserEmailValidationError)
    {
        return errorResponse(userNameOrUserEmailValidationError, 400)
    }

    // PASSWORD //
    const userPasswordInput = formData.get('password_input') as string | null

    if(!userPasswordInput?.trim())
    {
        return errorResponse('User must provide a password.', 400)
    }

    const userPasswordValidationError = validateUserLoginPasswordRegex(userPasswordInput)

    if(userPasswordValidationError)
    {
        return errorResponse(userPasswordValidationError, 400)
    }


    // AUTHENTICATE USER //
    const trimmedUserNameOrEmailInput = userNameOrUserEmailInput.trim()
    const authenticatedUser = await loginUser(trimmedUserNameOrEmailInput)

    if(!authenticatedUser)
    {
        return errorResponse('Invalid username/email or password.', 401)
    }


    // VERIFY PASSWORD //
    const hashedUserPassword = authenticatedUser.password_hash
    const verifiedPassword = await bcrypt.compare(userPasswordInput, hashedUserPassword)

    if(!verifiedPassword)
    {
        return errorResponse('Invalid username/email or password.', 401)
    }


    // CREATE AUTH SESSION //
    const sessionToken = randomBytes(32).toString('hex')

    const hashedSessionToken = createHash('sha256')
        .update(sessionToken)
        .digest('hex')

    const sessionExpiration = calculateSessionExpirationTime({
        days: 7
    })


    try
    {
        // INSERT SESSION IN POSTGRES //
        console.log('Session expiration:', sessionExpiration)
        console.log('Valid date:', !Number.isNaN(sessionExpiration.getTime()))
        
        const userSession = await setSessionExpiration(
            authenticatedUser.id,
            hashedSessionToken,
            sessionExpiration
        )

        if(!userSession)
        {
            return errorResponse('Unable to create user session.', 500)
        }
    }
    catch
    {
        return errorResponse('An error occurred while creating the user session.', 500)
    }


    // SET COOKIE //
    cookies.set('user-session-token', sessionToken, {
        httpOnly: true,
        secure: import.meta.env.PROD,
        sameSite: 'lax',
        path: '/',
        expires: sessionExpiration
    })

    return new Response(
        JSON.stringify({ success: true }),
        {
            status: 200,
            headers: { 'Content-Type': 'application/json' }
        }
    )
}
