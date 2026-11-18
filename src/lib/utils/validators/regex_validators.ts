// import { IMAGE_EXTENSIONS } from '@/lib/utils/image_storage/product_image_storage'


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
const IMAGE_EXTENSIONS: Record<string, string> =
{
    'image/jpeg': '.jpg',
    'image/png': '.png',
    'image/webp': '.webp'
}
export const IMAGE_MAX_MB_SIZE: number = 5

export const validateImageRegex = (file: File | null): string | null =>
{
    if(!file || file.size === 0)
    {
        return 'Picture is required'
    }
    if(!file.type.startsWith('image/'))
    {
        return 'File must be an image'
    }
    if(!Object.keys(IMAGE_EXTENSIONS).includes(file.type))
    {
        console.log('Image MIME type:', file.type)
        console.log('Allowed MIME types:', Object.keys(IMAGE_EXTENSIONS))

        const supportedImageTypes = Object.values(IMAGE_EXTENSIONS)
            .map(extension => extension.replace('.', '').toUpperCase())
            .join(', ')
        
        return `Image must be of either type ${supportedImageTypes}`
    }
    if(file.size > IMAGE_MAX_MB_SIZE * 1024 * 1024)
    {
        return `Image cannot be larger than ${IMAGE_MAX_MB_SIZE}MB`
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


// PRODUCT NAME //
export const PRODUCT_NAME_MIN_LENGTH: number = 2
export const PRODUCT_NAME_MAX_LENGTH: number = 30
export const REGEX_PRODUCT_NAME = new RegExp(
    `^.{${PRODUCT_NAME_MIN_LENGTH},${PRODUCT_NAME_MAX_LENGTH}}$`
)

export const validateProductNameRegex = (value: string): string | null =>
{
    if (!value || value.trim() === '')
    {
        return "Product name is required"
    }
    if (!REGEX_PRODUCT_NAME.test(value.trim()))
    {
        return `Product name must be between ${PRODUCT_NAME_MIN_LENGTH} and ${PRODUCT_NAME_MAX_LENGTH} characters.`
    }
    return null
}

// PRODUCT CATEGORY //
export const validateProductCategoryRegex = (value: string): string | null =>
{
    if (!value || value.trim() === '')
    {
        return "Product category is required"
    }

    return null
}

// PRODUCT OPENING STOCK AMOUNT //
export const PRODUCT_AMOUNT_MIN: number = 0

export const validateProductOpeningStockAmountRegex = (value: string): string | null =>
{
    if (!value || value.trim() === '')
    {
        return "Opening stock amount is required"
    }
    if(!Number.isInteger(Number(value.trim())) || Number(value.trim()) < PRODUCT_AMOUNT_MIN)
    {
        return `Opening stock amount must be a whole number of at least ${PRODUCT_AMOUNT_MIN}.`
    }

    return null
}

// UNIT PURCHASE PRICE //
export const UNIT_PURCHASE_PRICE_MIN: number = .01

export const validateUnitPurchasePriceRegex = (value: string): string | null =>
{
    if (!value || value.trim() === '')
    {
        return "Unit purchase price is required"
    }

    if (!Number.isFinite(Number(value.trim())) || Number(value.trim()) < UNIT_PURCHASE_PRICE_MIN)
    {
        return `Unit purchase price must be at least $ ${UNIT_PURCHASE_PRICE_MIN}.`
    }

    return null
}


export const UNIT_SALES_PRICE_MIN: number = .01

export const validateUnitSalesPriceRegex = (value: string): string | null =>
{
    if (!value || value.trim() === '')
    {
        return "Unit sales price is required"
    }

    if (!Number.isFinite(Number(value.trim())) || Number(value.trim()) < UNIT_SALES_PRICE_MIN)
    {
        return `Unit purchase price must be at least $ ${UNIT_SALES_PRICE_MIN}.`
    }

    return null
}