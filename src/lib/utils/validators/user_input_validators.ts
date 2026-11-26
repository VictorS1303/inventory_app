import { toast } from "@/components/starwind/toast"
import {
  validateUserFirstNameRegex,
  validateUserLastNameRegex,
  validateUserEmailRegex,
  validateUserPasswordRegex,
  validateUserRepeatPasswordRegex,
  validateUserLoginPasswordRegex,
  validateImageRegex,
  validateUserPhoneNumberRegex,
  validateProductNameRegex,
  validateProductCategoryRegex,
  validateProductOpeningStockAmountRegex,
  validateProductSalesPriceRegex,
  validateProductCurrentStockAmountRegex,
  validateProductMinimumStockAmountRegex,
  validateProductPurchasePriceRegex,
  validateProductAmountSoldRegex,
  validateUserLoginRegex,
  validateUserNameRegex,
  validateRepeatUserNameRegex,
  validateUserEmailRepeatRegex,
} from '@/lib/utils/validators/regex_validators'


// FIRST NAME
export const validateFirstNameInput = (value: string): boolean =>
{
  const firstNameError = validateUserFirstNameRegex(value)

  if (firstNameError)
  {
     toast({
      title: "Error on first name",
      description: firstNameError,
      variant: "error",
    })
    return false
  }
  return true
}

// LAST NAME
export const validateLastNameInput = (value: string): boolean =>
{
  const lastNameError = validateUserLastNameRegex(value)

  if (lastNameError)
  {
     toast({
      title: "Error on last name",
      description: lastNameError,
      variant: "error",
    })
    return false
  }
  return true
}


// USERNAME //
export const validateUserNameInput = (value: string): boolean =>
{
  const userNameError = validateUserNameRegex(value)

  if (userNameError)
  {
    toast({
      title: 'Error on username',
      description: userNameError,
      variant: 'error',
    })
    return false
  }

  return true
}


// REPEAT USERNAME //
export const validateRepeatUserNameInput = (newUserName: string, repeatNewUserName: string): boolean =>
{
  const error = validateRepeatUserNameRegex(newUserName, repeatNewUserName)

  if (error)
  {
    toast({
      title: 'Error on repeated username',
      description: error,
      variant: 'error',
    })
    return false
  }

  return true
}

// EMAIL //
export const validateEmailInput = (value: string): boolean =>
{
  const emailError = validateUserEmailRegex(value)

  if (emailError)
  {
    toast({
      title: 'Error on e-mail',
      description: emailError,
      variant: 'error'
    })
    return false
  }
  return true
}

export const validateRepeatEmailInput = (value: string, email: string): boolean =>
{
  const emailError = validateUserEmailRepeatRegex(value, email)

  if (emailError)
  {
    toast({
      title: 'Error on e-mail',
      description: emailError,
      variant: 'error'
    })

    return false
  }

  return true
}

export const validateUserLoginInput = (value: string): boolean =>
{
  const loginError = validateUserLoginRegex(value)

  if (loginError)
  {
    toast({
      title: 'Error on login',
      description: loginError,
      variant: 'error'
    })
    return false
  }
  return true
}


// PASSWORD //
export const validatePasswordInput = (value: string): boolean =>
{
  const passwordError = validateUserPasswordRegex(value)

  if (passwordError)
  {
    toast({
      title: 'Error on password',
      description: passwordError,
      variant: 'error',
    })
    return false
  }

  return true
}


// REPEAT PASSWORD //
export const validateRepeatPasswordInput = (value: string, password?: string): boolean =>
{
  const error = validateUserRepeatPasswordRegex(value, password ?? '')

  if (error)
  {
    toast({
      title: 'Error on repeated password',
      description: error,
      variant: 'error',
    })
    return false
  }

  return true
}


// LOGIN PASSWORD //
export const validateLoginPasswordInput = (value: string): boolean =>
{
  const passwordError = validateUserLoginPasswordRegex(value)

  if (passwordError)
  {
    toast({
      title: 'Error on password',
      description: passwordError,
      variant: 'error',
    })
    return false
  }

  return true
}


// IMAGE //
export const validateProfileImageInput = (value: string | File): boolean =>
{
  const imageError = validateImageRegex(value)

  if (imageError)
  {
    toast({
      title: 'Error on photo',
      description: imageError,
      variant: 'error',
    })
    return false
  }
  return true
}


// PHONE NUMBER //
export const validatePhoneNumberInput = (value: string): boolean =>
{
  const phoneNumberError = validateUserPhoneNumberRegex(value)

  if (phoneNumberError)
  {
    toast({
      title: 'Error on phone number',
      description: phoneNumberError,
      variant: 'error',
    })
    return false
  }

  return true
}

// PRODUCT NAME //
export const validateProductNameInput = (value: string): boolean =>
{
  const productNameError = validateProductNameRegex(value)

  if (productNameError)
  {
    toast({
      title: 'Error on product name',
      description: productNameError,
      variant: 'error',
    })
    return false
  }

  return true
}

// PRODUCT CATEGORY //
export const validateProductCategoryInput = (value: string): boolean =>
{
  const productCategoryError = validateProductCategoryRegex(value)

  if (productCategoryError)
  {
    toast({
      title: 'Error on product category',
      description: productCategoryError,
      variant: 'error',
    })
    return false
  }

  return true
}

// PRODUCT OPENING STOCK AMOUNT //
export const validateProductOpeningStockAmountInput = (value: string): boolean =>
{
  const productOpeningStockAmountError = validateProductOpeningStockAmountRegex(value)

  if (productOpeningStockAmountError)
  {
    toast({
      title: 'Error on product opening stock amount',
      description: productOpeningStockAmountError,
      variant: 'error',
    })
    return false
  }

  return true
}


// PRODUCT CURRENT STOCK AMOUNT //
export const validateProductCurrentStockAmountInput = (value: string): boolean =>
{
  const productCurrentStockAmountError = validateProductCurrentStockAmountRegex(value)

  if (productCurrentStockAmountError)
  {
    toast({
      title: 'Error on product current stock amount',
      description: productCurrentStockAmountError,
      variant: 'error',
    })
    return false
  }

  return true
}

// PRODUCT CURRENT STOCK AMOUNT //
export const validateProductMinimumStockAmountInput = (value: string): boolean =>
{
  const productMinimumStockAmountError = validateProductMinimumStockAmountRegex(value)

  if (productMinimumStockAmountError)
  {
    toast({
      title: 'Error on product current stock amount',
      description: productMinimumStockAmountError,
      variant: 'error',
    })
    return false
  }

  return true
}


// PRODUCT PURCHASE PRICE //
export const validateProductPurchasePriceInput = (value: string): boolean =>
{
  const productPurchasePrice = validateProductPurchasePriceRegex(value)

  if (productPurchasePrice)
  {
    toast({
      title: 'Error on unit purchase price',
      description: productPurchasePrice,
      variant: 'error',
    })
    return false
  }

  return true
}

// PRODUCT SALES PRICE //
export const validateProductSalesPriceInput = (value: string): boolean =>
{
  const productSalesPriceError = validateProductSalesPriceRegex(value)

  if (productSalesPriceError)
  {
    toast({
      title: 'Error on unit sales price',
      description: productSalesPriceError,
      variant: 'error',
    })
    return false
  }

  return true
}


// AMOUNT SOLD //
export const validateProductAmountSoldInput = (value: string): boolean =>
{
  const productAmountSoldError = validateProductAmountSoldRegex(value)

  if (productAmountSoldError)
  {
    toast({
      title: 'Error on amount sold',
      description: productAmountSoldError,
      variant: 'error',
    })
    return false
  }

  return true
}


// IMAGE //
export const validateImageInput = (value: File | null): boolean =>
{
  const imageError = validateImageRegex(value)

  if (imageError)
  {
    toast({
      title: 'Error on image',
      description: imageError,
      variant: 'error',
    })
    return false
  }

  return true
}