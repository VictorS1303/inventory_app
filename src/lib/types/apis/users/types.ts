
export type User =
{
    id: string
    first_name: string
    last_name: string
    email?: string
    phone?: string
    profile_image: string
}

type RegisterUserBase = Omit<User, 'id' | 'email' | 'phone'>

export type RegisterUser = RegisterUserBase &
(
    | { email: string, phone?: string }
    | { email?: string, phone: string }
)
&
{
    password: string
    repeat_password: string
}

export type Users = User[]