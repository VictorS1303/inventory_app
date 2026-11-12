
// FIRST NAME //
export const USER_FIRST_NAME_MIN_LENGTH: number = 2
export const USER_FIRST_NAME_MAX_LENGTH: number = 50
const REGEX_USER_FIRST_NAME = new RegExp(`^.{${USER_FIRST_NAME_MIN_LENGTH},${USER_FIRST_NAME_MAX_LENGTH}}$`)

export const validateUserFirstNameRegex = (value: string): string | null =>
{
    if (!value || value.trim() === '')
    {
        return "First name is required"
    }
    if (!REGEX_USER_FIRST_NAME.test(value.trim()))
    {
        return `First name must be between ${USER_FIRST_NAME_MIN_LENGTH} and ${USER_FIRST_NAME_MAX_LENGTH} characters.`
    }
    return null
}


// LAST NAME //
export const USER_LAST_NAME_MIN_LENGTH: number = 2
export const USER_LAST_NAME_MAX_LENGTH: number = 50
const REGEX_USER_LAST_NAME = new RegExp(`^.{${USER_LAST_NAME_MIN_LENGTH},${USER_LAST_NAME_MAX_LENGTH}}$`)

export const validateUserLastNameRegex = (value: string): string | null =>
{
    if(!value || value.trim() === '')
    {
        return 'Last name is required'
    }
    if(!REGEX_USER_LAST_NAME.test(value.trim()))
    {
        return `Last name must be between ${USER_LAST_NAME_MIN_LENGTH} and ${USER_LAST_NAME_MAX_LENGTH} characters.`
    }

    return null
}


// EMAIL //
export const REGEX_USER_EMAIL = /^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/

export const validateUserEmailRegex = (value: string): string | null =>
{
    if (!value || value.trim() === '') {
        return 'Invalid email address'
    }
    if (!REGEX_USER_EMAIL.test(value.trim())) {
        return 'Invalid email address'
    }

    return null
}


// PASSWORD //
export const USER_PASSWORD_MIN_LENGTH: number = 8
export const USER_PASSWORD_MAX_LENGTH: number = 30
const REGEX_USER_PASSWORD = new RegExp(`^.{${USER_PASSWORD_MIN_LENGTH},${USER_PASSWORD_MAX_LENGTH}}$`)


export const validateUserPasswordRegex = (value: string): string | null =>
{
  
    if (!value || value.trim() === '')
    {
       return 'Password is required'
    }

    if (!REGEX_USER_PASSWORD.test(value.trim()))
    {
        return `Password must be between ${USER_PASSWORD_MIN_LENGTH} and ${USER_PASSWORD_MAX_LENGTH} characters.`
    }

    return null
}


// REPEAT PASSWORD //
export const validateUserRepeatPasswordRegex = (value: string, password: string): string | null => 
{
    if(!value || value.trim() === '')
    {
        return 'Password confirmation is required'
    }
    if(value.trim() !== password.trim())
    {
        return 'Passwords do not match'
    }

    return null
}

// LOGIN PASSWORD //
export const validateUserLoginPasswordRegex = (value: string): string | null =>
{
    if (!value || value.trim() === '')
    {
        return 'Password is required'
    }
    return null
}

// IMAGE //
export const USER_IMAGE_MAX_MB_SIZE: number = 5

export const validateUserImageRegex = (file: File | null): string | null =>
{
    if(!file || file.size === 0)
    {
        return 'Profile picture is required'
    }
    if(!file.type.startsWith('image/'))
    {
        return 'File must be an image'
    }
    if(file.size > USER_IMAGE_MAX_MB_SIZE * 1024 * 1024)
    {
        return `Image cannot be larger than ${USER_IMAGE_MAX_MB_SIZE}MB`
    }
    return null
}


// REVIEW TITLE //
export const REVIEW_TITLE_MIN_LENGTH: number = 10
export const REVIEW_TITLE_MAX_LENGTH: number = 30
const REGEX_REVIEW_TITLE = new RegExp(`^.{${REVIEW_TITLE_MIN_LENGTH},${REVIEW_TITLE_MAX_LENGTH}}$`)

export const validateReviewTitleRegex = (value: string): string | null =>
{
    if(!value || value.trim() === '')
    {
        return 'Review title is required'
    }
    if (!REGEX_REVIEW_TITLE.test(value.trim()))
    {
        return `Review title must be between ${REVIEW_TITLE_MIN_LENGTH} and ${REVIEW_TITLE_MAX_LENGTH} characters.`
    }
    return null
}

// REVIEW TEXT //
export const REVIEW_TEXT_MIN_LENGTH: number = 10
export const REVIEW_TEXT_MAX_LENGTH: number = 1000
const REGEX_REVIEW_TEXT = new RegExp(`^.{${REVIEW_TEXT_MIN_LENGTH},${REVIEW_TEXT_MAX_LENGTH}}$`)

export const validateReviewTextRegex = (value: string): string | null =>
{
    if (!value || value.trim() === '')
    {
        return 'Review text is required'
    }
    if (!REGEX_REVIEW_TEXT.test(value.trim()))
    {
        return `Review text must be between ${REVIEW_TEXT_MIN_LENGTH} and ${REVIEW_TEXT_MAX_LENGTH} characters.`
    }
    return null
}

// PHONE //
export const PHONE_NUMBER_REGEX = /^(?:\+220\s?)?\d{3}[\s-]?\d{4}$/

export const validatePhoneNumberRegex = (value: string): string | null =>
{
    if (!value || value.trim() === '')
    {
        return 'Phone number is required'
    }

    if (!PHONE_NUMBER_REGEX.test(value.trim()))
    {
        return 'Please enter a valid Gambian phone number'
    }

    return null
}
