
import type { APIRoute } from 'astro'
import { validateUserNameRegex, validateRepeatUserNameRegex } from '@/lib/utils/validators/regex_validators'
import { getCurrentUserName, checkUserNameExistense, updateUserNameById } from '@/types/database/queries/queries'
import { slugifyUserName } from '@/lib/utils/converters/slug_converter'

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


export const PATCH: APIRoute = async ({ request }) =>
{
    try
    {
        // GET FORM DATA //
        const formData = await request.formData()

        const userId = formData.get('user_id') as string | null

        if(!userId)
        {
            return errorResponse(`No user found with ID: ${userId}`, 400)
        }


        // NEW USERNAME INPUT //
        const newUserNameInput = formData.get('new_username_input') as string | null

        // REPEAT USERNAME INPUT //
        const repeatNewUserNameInput = formData.get('repeat_new_username_input') as string | null

        if(!newUserNameInput)
        {
            return errorResponse('New username is required', 400)
        }

        if(!repeatNewUserNameInput)
        {
            return errorResponse('Repeated username is required', 400)
        }


        // VALIDATE NEW USERNAME //
        const isNewUserNameValid = validateUserNameRegex(newUserNameInput)

        if(isNewUserNameValid)
        {
            return errorResponse(isNewUserNameValid, 400)
        }


        // VALIDATE REPEAT USERNAME //
        const areUserNamesMatching = validateRepeatUserNameRegex(newUserNameInput, repeatNewUserNameInput)

        if(areUserNamesMatching)
        {
            return errorResponse(areUserNamesMatching, 400)
        }


        // GET AND CHECK CURRENT USERNAME //
        const currentUserName = await getCurrentUserName(userId)

        if(currentUserName === null)
        {
            return errorResponse('User not found', 404)
        }

        if(newUserNameInput.trim() === currentUserName.trim())
        {
            return errorResponse('New username cannot match the current one', 400)
        }


        // GET AND CHECK IF REQUESTED USERNAME'S ALREADY TAKEN //
        const isUserNameTaken = await checkUserNameExistense(newUserNameInput, userId)

        if(isUserNameTaken)
        {
            return errorResponse('Username is already taken', 409)
        }


        // UPDATE USERNAME //
        const updatedUserName = await updateUserNameById(newUserNameInput, userId)

        if(updatedUserName === null)
        {
            return errorResponse('Failed to update username', 500)
        }


        // GENERATE UPDATED SLUG //
        const updatedSlug = slugifyUserName(updatedUserName)


        // SUCCESS RESPONSE //
        return new Response(
            JSON.stringify({
                success: true,
                message: 'Username updated successfully',
                userName: updatedUserName,
                slug: updatedSlug
            }),
            {
                status: 200,
                headers: { 'Content-Type': 'application/json' }
            }
        )
    }
    catch(error)
    {
        console.error('Failed to edit username:', error)
        console.error('Error message:', error instanceof Error ? error.message : error)

        return errorResponse('Failed to edit username', 500)
    }
}
