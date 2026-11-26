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


// USERNAME //
export const USER_NAME_MIN_LENGTH = USER_FIRST_NAME_MIN_LENGTH
export const USER_NAME_MAX_LENGTH = USER_LAST_NAME_MAX_LENGTH
const REGEX_USER_NAME = new RegExp(`^.{${USER_NAME_MIN_LENGTH},${USER_NAME_MAX_LENGTH}}$`)

export const validateUserNameRegex = (value: string): string | null =>
{
    if(!value || value.trim() === '')
    {
        return 'Username is required'
    }

    if(!REGEX_USER_NAME.test(value.trim()))
    {
        return `Username must be between ${USER_NAME_MIN_LENGTH} and ${USER_NAME_MAX_LENGTH} characters long.`
    }

    return null
}

// REPEAT USERNAME //
export const validateRepeatUserNameRegex = (newUserName: string, repeatNewUserName: string): string | null =>
{
    if(!newUserName || !repeatNewUserName || repeatNewUserName.trim() === '')
    {
        return 'Usernames required'
    }
    if(newUserName !== repeatNewUserName)
    {
        return 'Usernames do not match'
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

// REPEAT EMAIL //
export const validateUserEmailRepeatRegex = (value: string, email: string): string | null =>
{
    if(!value || value === '')
    {
        return 'E-mail confirmation is required'
    }
    if(value !== email)
    {
        return 'E-mails do not match'
    }

    return null 
}


// USER LOGIN //
export const validateUserLoginRegex = (value: string): string | null =>
{
    const trimmedValue = value.trim()

    if(!trimmedValue)
    {
        return 'Username or email is required'
    }

    if(trimmedValue.length > 100)
    {
        return 'Username or email is too long'
    }

    return null
}

// DUPLICATE USER //
export const validateUserExistsRegex = (isUserExisting: boolean): string | null =>
{
    if(isUserExisting)
    {
        return 'A user with this username or email already exists'
    }

    return null
}


// PASSWORD //
export const USER_PASSWORD_MIN_LENGTH: number = 8
export const USER_PASSWORD_MAX_LENGTH: number = 30
const REGEX_USER_PASSWORD = new RegExp(`^.{${USER_PASSWORD_MIN_LENGTH},${USER_PASSWORD_MAX_LENGTH}}$`)


export const validateUserPasswordRegex = (value: string): string | null =>
{
  
    if (!value || value === '')
    {
       return 'Password is required'
    }

    if (!REGEX_USER_PASSWORD.test(value))
    {
        return `Password must be between ${USER_PASSWORD_MIN_LENGTH} and ${USER_PASSWORD_MAX_LENGTH} characters.`
    }

    return null
}


// REPEAT PASSWORD //
export const validateUserRepeatPasswordRegex = (value: string, password: string): string | null => 
{
    if(!value || value === '')
    {
        return 'Password confirmation is required'
    }
    if(value !== password)
    {
        return 'Passwords do not match'
    }

    return null
}

// LOGIN PASSWORD //
export const validateUserLoginPasswordRegex = (value: string): string | null =>
{
    if (!value || value === '')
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

export const validateUserPhoneNumberRegex = (value: string): string | null =>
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


// PRODUCT MINIMUM STOCK AMOUNT //
export const PRODUCT_MINIMUM_AMOUNT_MIN: number = 0

export const validateProductMinimumStockAmountRegex = (value: string): string | null =>
{
    if (!value || value.trim() === '')
    {
        return "Minimum stock amount is required"
    }
    if(!Number.isInteger(Number(value.trim())) || Number(value.trim()) < PRODUCT_MINIMUM_AMOUNT_MIN)
    {
        return `Minimum stock amount must be a whole number of at least ${PRODUCT_MINIMUM_AMOUNT_MIN}.`
    }

    return null
}

// PRODUCT OPENING STOCK AMOUNT //
export const PRODUCT_OPENING_AMOUNT_MIN: number = 0

export const validateProductOpeningStockAmountRegex = (value: string): string | null =>
{
    if (!value || value.trim() === '')
    {
        return "Opening stock amount is required"
    }
    if(!Number.isInteger(Number(value.trim())) || Number(value.trim()) < PRODUCT_OPENING_AMOUNT_MIN)
    {
        return `Opening stock amount must be a whole number of at least ${PRODUCT_OPENING_AMOUNT_MIN}.`
    }

    return null
}

// PRODUCT CURRENT STOCK AMOUNT //
export const PRODUCT_CURRENT_STOCK_MIN: number = 0

export const validateProductCurrentStockAmountRegex = (value: string): string | null =>
{
    if (!value || value.trim() === '')
    {
        return "Current stock amount is required"
    }
    if (!Number.isInteger(Number(value.trim())) || Number(value.trim()) < PRODUCT_CURRENT_STOCK_MIN)
    {
        return `Current stock amount must be a whole number of at least ${PRODUCT_CURRENT_STOCK_MIN}.`
    }

    return null
}

// PRODUCT CLOSING STOCK AMOUNT //
export const PRODUCT_CLOSING_AMOUNT_MIN: number = 0

export const validateProductClosingStockAmountRegex = (value: string): string | null =>
{
    if (!value || value.trim() === '')
    {
        return "Closing stock amount is required"
    }
    if(!Number.isInteger(Number(value.trim())) || Number(value.trim()) < PRODUCT_CLOSING_AMOUNT_MIN)
    {
        return `Closing stock amount must be a whole number of at least ${PRODUCT_CLOSING_AMOUNT_MIN}.`
    }

    return null
}

// PRODUCT SALES QUANTITY //
export const SALE_QUANTITY_MIN: number = 1

export const validateSaleQuantityRegex = (value: string): string | null =>
{
    if (!value || value.trim() === '')
    {
        return "Sale quantity is required"
    }

    const quantity = Number(value.trim())

    if (!Number.isInteger(quantity) || quantity < SALE_QUANTITY_MIN)
    {
        return "Sale quantity must be a positive integer"
    }

    return null
}

// PRODUCT AMOUNT SOLD //
export const PRODUCT_AMOUNT_SOLD_MIN: number = 0

export const validateProductAmountSoldRegex = (value: string): string | null =>
{
    if (!value || value.trim() === '')
    {
        return "Amount sold is required"
    }
    if (!Number.isInteger(Number(value.trim())) || Number(value.trim()) < PRODUCT_AMOUNT_SOLD_MIN)
    {
        return `Amount sold must be a whole number of at least ${PRODUCT_AMOUNT_SOLD_MIN}.`
    }

    return null
}


// PRODUCT PURCHASE PRICE //
export const PRODUCT_PURCHASE_PRICE_MIN: number = 0.01

export const validateProductPurchasePriceRegex = (value: string): string | null =>
{
    if (!value || value.trim() === '')
    {
        return "Product purchase price is required"
    }

    const price = Number(value.trim())

    if (!Number.isFinite(price) || price < PRODUCT_PURCHASE_PRICE_MIN || !/^\d+(\.\d{1,2})?$/.test(value.trim()))
    {
        return `Product purchase price must be at least $ ${PRODUCT_PURCHASE_PRICE_MIN} and have no more than two decimal places.`
    }

    return null
}

// PRODUCT SALES PRICE //
export const PRODUCT_SALES_PRICE_MIN: number = 0.01

export const validateProductSalesPriceRegex = (value: string): string | null =>
{
    if (!value || value.trim() === '')
    {
        return "Product sales price is required"
    }

    const price = Number(value.trim())

    if (!Number.isFinite(price) || price < PRODUCT_SALES_PRICE_MIN || !/^\d+(\.\d{1,2})?$/.test(value.trim()))
    {
        return `Product sales price must be at least $ ${PRODUCT_SALES_PRICE_MIN} and have no more than two decimal places.`
    }

    return null
}