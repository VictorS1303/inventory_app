export interface User
{
    id: string
    admin_id: string | null
    user_name: string
    phone_number: string | null
    email: string | null
    is_admin: boolean | null
    password_hash: string
    created_at: Date
}

export type CreateUser =
    Omit<User, "id" | "created_at">