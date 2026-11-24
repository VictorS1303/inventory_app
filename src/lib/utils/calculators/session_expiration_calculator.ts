type SessionExpirationCalculator =
{
    start_time?: Date
    days?: number
    hours?: number
    minutes?: number
    seconds?: number
    milliseconds?: number
}

export const calculateSessionExpirationTime = ({ start_time = new Date(), days = 0, hours = 0, minutes = 0, seconds = 0, milliseconds = 0 }: SessionExpirationCalculator) =>
{
    const calculatedExpirationTime = new Date(
        start_time.getTime() + (
            days * 24 * 60 * 60 * 1000 +
            hours * 60 * 60 * 1000 +
            minutes * 60 * 1000 +
            seconds * 1000 +
            milliseconds
        )
    )

    return calculatedExpirationTime
}