import type { APIRoute } from 'astro'
import { checkEmailExistense, updateUserEmailById } from '@/types/database/queries/queries'


import {
    validateUserEmailRegex,
    validateUserEmailRepeatRegex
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

export const POST: APIRoute = async ({ request, locals }) =>
{
    // GET USER //
    const user = locals.user

    if (!user)
    {
        return errorResponse('User not authenticated', 401)
    }

    // GET USER ID //
    const userId = user.id

    // REQUEST FORM DATA //
    const formData = await request.formData()

    // GET NEW E-MAIL //
    const newUserEmailInput = formData.get('new_user_email_input') as string | null

    // GET NEW REPEAT EMAIL //
    const newUserEmailRepeatInput = formData.get('repeat_new_user_email_input') as string | null
    
    if(!newUserEmailInput || !newUserEmailRepeatInput)
    {
        return errorResponse('Both e-mail fields are required', 400)
    }

    // CHECK IF NEW E-MAIL IS THE SAME AS THE CURRENT ONE //
    const isEmailExisting = await checkEmailExistense(newUserEmailInput, userId)

    if(isEmailExisting)
    {
        return errorResponse('E-mail has already been taken', 400)
    }

    // VALIDATE NEW E-MAIL //
    const isNewEmailValid = validateUserEmailRegex(newUserEmailInput)

    if(isNewEmailValid)
    {
        return errorResponse(isNewEmailValid, 400)
    }

    // VALIDATE REPEAT EMAIL //
    const isRepeatEmailValid = validateUserEmailRepeatRegex(newUserEmailRepeatInput, newUserEmailInput)

    if(isRepeatEmailValid)
    {
        return errorResponse(isRepeatEmailValid, 400)
    }

    // UPDATE EMAIL //
    const updatedUserEmail = await updateUserEmailById(newUserEmailInput, userId)

    if(!updatedUserEmail)
    {
        return errorResponse('Failed to update e-mail', 400)
    }

    // LOG OUT USER //    
    const logOutUrl = new URL('/apis/users/api-logout-user', request.url)

    const logOutResponse = await fetch(logOutUrl,
        {
            method: 'POST',
            headers: {
                Cookie: request.headers.get('cookie') ?? ''
            }
        })
    
    const logOutCookie = logOutResponse.headers.get('set-cookie')
    
    if(!logOutResponse.ok)
    {
        return errorResponse('Failed to force logout user', 500)
    }

    return new Response(
        JSON.stringify({
            success: true,
            message: 'E-mail successfully updated'
        }),
        {
            status: 200,
            headers: {
                'Content-Type': 'application/json',
                ...(logOutCookie ? { 'Set-Cookie': logOutCookie} : {})
            }
        }
    ) 

}