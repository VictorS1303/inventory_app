
import type { APIRoute } from 'astro'
import { pool } from '@/lib/database'
import { saveUserImage, deleteUserImage } from '@/lib/utils/image_storage/user_image_storage'

import bcrypt from 'bcrypt'

import {
    validateUserFirstNameRegex,
    validateUserLastNameRegex,
    validateUserPhoneNumberRegex,
    validateUserEmailRegex,
    validateUserPasswordRegex,
    validateUserRepeatPasswordRegex,
    validateUserExistsRegex,
    validateImageRegex,
} from '@/lib/utils/validators/regex_validators'

import type { CreateUser } from '@/types/database/users'
import { checkIfUserExists } from '@/types/database/queries/queries'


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

export const POST: APIRoute = async ({ request }) =>
{
    // GET FORM DATA //
    let formData: FormData

    try
    {
        formData = await request.formData()
    }
    catch
    {
        return errorResponse('Invalid request data.', 400)
    }

    // GET AND VALIDATE FORM FIELDS //

    // FIRST NAME //
    const userFirstNameInput = formData.get('first_name_input') as string | null

    if(!userFirstNameInput?.trim())
    {
        return errorResponse('User must have a first name', 400)
    }

    const userFirstNameValidationError = validateUserFirstNameRegex(userFirstNameInput)

    if(userFirstNameValidationError)
    {
        return errorResponse(userFirstNameValidationError, 400)
    }

    // LAST NAME //
    const userLastNameInput = formData.get('last_name_input') as string | null

    if(!userLastNameInput?.trim())
    {
        return errorResponse('User must have a last name', 400)
    }

    const userLastNameValidationError = validateUserLastNameRegex(userLastNameInput)

    if(userLastNameValidationError)
    {
        return errorResponse(userLastNameValidationError, 400)
    }

    // EMAIL //
    const userEmailInput = formData.get('email_input') as string | null
    const userEmail = userEmailInput?.trim() || null

    if(userEmail)
    {
        const userEmailValidationError = validateUserEmailRegex(userEmail)

        if(userEmailValidationError)
        {
            return errorResponse(userEmailValidationError, 400)
        }
    }

    // PHONE //
    const userPhoneInput = formData.get('phone_input') as string | null
    const userPhone = userPhoneInput?.trim() || null

    if(userPhone)
    {
        const userPhoneInputValidationError = validateUserPhoneNumberRegex(userPhone)

        if(userPhoneInputValidationError)
        {
            return errorResponse(userPhoneInputValidationError, 400)
        }
    }

    if(!userEmail && !userPhone)
    {
        return errorResponse('User must provide an email address or phone number', 400)
    }

    // USER IMAGE //
    const userImage = formData.get('profile_image_input') as File | null

    if(!(userImage instanceof File))
    {
        return errorResponse('User must have a valid image.', 400)
    }

    const imageValidationError = validateImageRegex(userImage)

    if(imageValidationError)
    {
        return errorResponse(imageValidationError, 400)
    }

    // PASSWORD //
    const userPasswordInput = formData.get('password_input') as string | null

    if(!userPasswordInput?.trim())
    {
        return errorResponse('User must have a password', 400)
    }

    const userPasswordInputValidationError = validateUserPasswordRegex(userPasswordInput)

    if(userPasswordInputValidationError)
    {
        return errorResponse(userPasswordInputValidationError, 400)
    }

    // REPEAT PASSWORD //
    const userRepeatPasswordInput = formData.get('repeat_password_input') as string | null

    if(!userRepeatPasswordInput?.trim())
    {
        return errorResponse('User must confirm their password', 400)
    }

    const userRepeatPasswordInputValidator = validateUserRepeatPasswordRegex(
        userRepeatPasswordInput,
        userPasswordInput,
    )

    if(userRepeatPasswordInputValidator)
    {
        return errorResponse(userRepeatPasswordInputValidator, 400)
    }

    // NORMALIZING INPUTS //
    const userName = `${userFirstNameInput.trim()} ${userLastNameInput.trim()}`

    // CHECK FOR EXISTING USERS //
    try
    {
        const isUserExisting = await checkIfUserExists(userName, userEmail)

        const isUserExistingValidator = validateUserExistsRegex(isUserExisting)

        if(isUserExistingValidator)
        {
            return errorResponse(isUserExistingValidator, 409)
        }
    }
    catch(error)
    {
        console.error('Error checking existing users:', error)
        return errorResponse('An error occurred while checking existing users.', 500)
    }

    // HASH PASSWORD //
    const hashedUserPassword = await bcrypt.hash(userPasswordInput, 12)

    // ACQUIRE DATABASE CLIENT //
    const client = await pool.connect()

    let newUserId: string
    let userImagePath: string | null = null

    // START DATABASE TRANSACTION //
    try
    {
        await client.query('BEGIN')

        // SAVE USER IMAGE //
        userImagePath = await saveUserImage(userImage)

        // CREATE USER OBJECT //
        const newUser: CreateUser =
        {
            user_name: userName,
            phone_number: `+220 ${userPhone}`,
            email: userEmail,
            password_hash: hashedUserPassword,
            profile_image: userImagePath
        }

        const userResult = await client.query(
            `INSERT INTO users
            (
                user_name,
                phone_number,
                email,
                password_hash,
                profile_image
            )
            VALUES($1, $2, $3, $4, $5)
            RETURNING id
            `,
            [
                newUser.user_name,
                newUser.phone_number,
                newUser.email,
                newUser.password_hash,
                newUser.profile_image
            ]
        )

        if(!userResult.rows[0]?.id)
        {
            throw new Error('User ID was not returned after insertion.')
        }

        newUserId = userResult.rows[0].id

        await client.query('COMMIT')
    }
    catch(error)
    {
        // ROLLBACK TRANSACTION //
        try
        {
            await client.query('ROLLBACK')
        }
        catch(rollbackError)
        {
            console.error('Error rolling back user creation:', rollbackError)
        }

        // DELETE UPLOADED IMAGE IF USER CREATION FAILS //
        if(userImagePath)
        {
            try
            {
                await deleteUserImage(userImagePath)
            }
            catch(imageDeleteError)
            {
                console.error('Error deleting user image:', imageDeleteError)
            }
        }

        console.error('Error creating user:', error)

        if(
            typeof error === 'object' &&
            error !== null &&
            'code' in error &&
            error.code === '23505'
        )
        {
            return errorResponse('A user with this username or email already exists.', 409)
        }

        return errorResponse('An error occurred while creating the user.', 500)
    }
    finally
    {
        client.release()
    }

    return new Response(
        JSON.stringify(
            {
                success: true,
                userId: newUserId
            }
        ),
        {
            status: 201,
            headers: { 'Content-Type': 'application/json' }
        }
    )
}
