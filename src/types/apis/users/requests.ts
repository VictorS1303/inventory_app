
import type { User, RegisterUser } from './types'


// Requests
export type CreateUserRequest = Omit<RegisterUser, 'repeat_password'>


type UpdateBase =
{
    id: string
}

export type UpdateUserFirstNameRequest = UpdateBase &
{
    first_name: string
}

export type UpdateUserLastNameRequest = UpdateBase &
{
    last_name: string
}

export type UpdateUserEmailRequest = UpdateBase &
{
    email: string
}

export type UpdateUserPhoneRequest = UpdateBase &
{
    phone: string
}

export type UpdateUserProfileImageRequest = UpdateBase &
{
    profile_image: string
}


export type UpdateUserRequest = UpdateUserFirstNameRequest
    & Pick<UpdateUserLastNameRequest, 'last_name'>
    & Partial<Pick<UpdateUserEmailRequest, 'email'>>
    & Partial<Pick<UpdateUserPhoneRequest, 'phone'>>
    & Pick<UpdateUserProfileImageRequest, 'profile_image'>


// Responses
export type GetAllUsersResponse =
{
    users: User[]
}

export type GetSingleUserResponse =
{
    user: User
}

export type CreateUserResponse =
{
    user: User
}

export type UpdateUserResponse =
{
    user: User
}

// The user?: User is for optional returning of the deleted user
export type DeleteUserResponse =
{
    user?: User
    success: boolean
    message: string
}