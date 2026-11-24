declare namespace App
{
    interface Locals
    {
        user: {
            id: string
            user_name: string
            phone_number: string | null
            email: string | null
            created_at: Date
            profile_image: string | null
        } | null
    }
}