type EarningsCalculator =
{
    productPurchasePrice: number
    productSalesPrice: number
    amountSold: number
}

export const calculateEarnings = ({ productPurchasePrice, productSalesPrice, amountSold}: EarningsCalculator): number =>
{
    const calculateEarnings = (productSalesPrice - productPurchasePrice) * amountSold

    return calculateEarnings
}