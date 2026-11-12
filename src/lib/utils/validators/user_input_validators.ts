import { toast } from "@/components/starwind/toast"
import {
  validateUserEmailRegex,
  validateUserFirstNameRegex,
  validateUserLastNameRegex,
  validateUserPasswordRegex,
  validateUserRepeatPasswordRegex,
  validateUserImageRegex,
  validateUserLoginPasswordRegex,
  validateReviewTextRegex,
  validateReviewTitleRegex,
  validatePhoneNumberRegex,
  validateMessageInputLengthRegex,
  validateTopicInputRegex,
} from '@/lib/utils/validators/regex_validators'


// FIRST NAME //
export const validateFirstNameInput = (value: string): boolean =>
{
  const firstNameError = validateUserFirstNameRegex(value)

  if (firstNameError)
  {
    toast({
      title: "Błąd w imieniu",
      description: firstNameError,
      variant: "error",
    })
    return false
  }
  return true
}


// LAST NAME //
export const validateLastNameInput = (value: string): boolean =>
{
  const lastNameError = validateUserLastNameRegex(value)

  if (lastNameError)
  {
    toast({
      title: 'Błąd w nazwisku',
      description: lastNameError,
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
      title: 'Błąd w e-mailu',
      description: emailError,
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
      title: 'Błąd z hasłem',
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
      title: 'Błąd z powtarzającym się hasłem',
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
      title: 'Błąd z hasłem',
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
  const imageError = validateUserImageRegex(value)

  if (imageError)
  {
    toast({
      title: 'Błąd ze zdjęciem',
      description: imageError,
      variant: 'error',
    })
    return false
  }
  return true
}


// REVIEW TITLE //
export const validateReviewTitleInput = (value: string): boolean =>
{
  const titleError = validateReviewTitleRegex(value)

  if (titleError)
  {
    toast({
      title: 'Błąd w tytule recenzji',
      description: titleError,
      variant: 'error'
    })
    return false
  }

  return true
}


// REVIEW TEXT //
export const validateReviewTextInput = (value: string): boolean =>
{
  const textError = validateReviewTextRegex(value)

  if (textError)
  {
    toast({
      title: 'Błąd w tekście recenzji',
      description: textError,
      variant: 'error',
    })
    return false
  }
  return true
}


// PHONE NUMBER //
export const validatePhoneNumberInput = (value: string): boolean =>
{
  const phoneNumberError = validatePhoneNumberRegex(value)

  if (phoneNumberError)
  {
    toast({
      title: 'Błąd numeru telefonu',
      description: phoneNumberError,
      variant: 'error',
    })
    return false
  }

  return true
}

export function validateContactMethodInput(contactMethod: string): boolean
{
  if (!contactMethod || !["email", "phone", "message"].includes(contactMethod))
  {
    toast({
      title: "Błąd metody kontaktu",
      description: "Wybierz metodę kontaktu",
      variant: "error",
    })
    return false
  }
  return true
}

export function validateTopicInputLength(value: string): boolean
{
  const topicInputError = validateTopicInputRegex(value)

  if(topicInputError)
    {
      toast({
        title: 'Błąd długości tematu',
        description: topicInputError,
        variant: 'error'
      })

      return false
    }

    return true
}


export function validateMessageInputLength(value: string): boolean
{
    const messageInputError = validateMessageInputLengthRegex(value)

    if(messageInputError)
    {
      toast({
        title: 'Błąd dotyczący długości komunikatu',
        description: messageInputError,
        variant: 'error'
      })

      return false
    }

    return true
}