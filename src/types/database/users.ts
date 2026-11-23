export interface User
{
    id: string
    user_name: string
    phone_number: string | null
    email: string | null
    profile_image: string
    password_hash: string
    created_at: Date
}

export type CreateUser =
    Omit<User, "id" | "created_at">