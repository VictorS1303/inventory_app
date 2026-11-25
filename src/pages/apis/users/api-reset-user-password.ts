
import type { APIRoute } from 'astro'
import bcrypt from 'bcrypt'
import { getCurrentPasswordHash, updateUserPasswordHash } from '@/types/database/queries/queries'

import {
    validateUserPasswordRegex,
    validateUserRepeatPasswordRegex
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

    // GET NEW PASSWORD //
    const newPasswordInput = formData.get('new_password_input') as string | null

    // GET NEW REPEAT PASSWORD //
    const newRepeatPasswordInput = formData.get('new_repeat_password_input') as string | null
    
    if (!newPasswordInput || !newRepeatPasswordInput)
    {
        return errorResponse('Both password fields are required', 400)
    }


    // GET CURRENT PASSWORD HASH //
    const currentPasswordHash = await getCurrentPasswordHash(userId)

    const encryptedPasswordComparison = await bcrypt.compare(newPasswordInput, currentPasswordHash)

    if(currentPasswordHash && encryptedPasswordComparison)
    {
        return errorResponse('Password already existing: ', 400)
    }


    // VALIDATE NEW PASSWORD //    
    const newPasswordValidationError = validateUserPasswordRegex(newPasswordInput)

    if(newPasswordValidationError)
    {
        return errorResponse(newPasswordValidationError, 400)
    }

    // VALIDATE REPEAT PASSWORD //
    const repeatPasswordValidationError = validateUserRepeatPasswordRegex(
        newRepeatPasswordInput,
        newPasswordInput
    )

    if(repeatPasswordValidationError)
    {
        return errorResponse(repeatPasswordValidationError, 400)
    }

    // HASH NEW PASSWORD //
    const hashedPassword = await bcrypt.hash(newPasswordInput, 12)
    if(!hashedPassword)
    {
        return errorResponse('Password not hashed', 500)
    }

    // QUERY NEWLY HASHED PASSWORD //
    const newHashedPassword = await updateUserPasswordHash(hashedPassword, userId)
    if(!newHashedPassword)
    {
        return errorResponse('Failed to update user password', 500)
    }

    return new Response(
        JSON.stringify({
            success: true,
            message: 'Password successfully reset'
        }),
        {
            status: 200,
            headers: {
                'Content-Type': 'application/json'
            }
        }
    )
}
