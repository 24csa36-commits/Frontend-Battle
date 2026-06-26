import { PRICING_MATRIX, CURRENCY_CONFIG, ANNUAL_DISCOUNT } from '../data/pricing.js'

/**
 * Computes final price for a given tier, currency, and billing cycle
 * Never hardcoded — always derived from the matrix
 *
 * @param {string} tierId    - 'starter' | 'pro' | 'enterprise'
 * @param {string} currency  - 'USD' | 'INR' | 'EUR'
 * @param {boolean} isAnnual - true = apply 20% discount
 * @returns {{ display: string, perMonth: string, savings: string }}
 */
export function computePrice(tierId, currency, isAnnual) {
    const tier = PRICING_MATRIX[tierId]
    const rate = tier.rates[currency]
    const config = CURRENCY_CONFIG[currency]

    // Base monthly price in minor units (cents/paise)
    const baseMonthly = rate.base * rate.tariff

    // Apply annual discount
    const monthlyPrice = isAnnual
        ? baseMonthly * (1 - ANNUAL_DISCOUNT)
        : baseMonthly

    // Annual total
    const annualTotal = monthlyPrice * 12

    // Format to decimal
    const monthly = monthlyPrice / config.divisor
    const annual = annualTotal / config.divisor
    const savings = (baseMonthly * 12 - annualTotal) / config.divisor

    // Format as currency string
    const fmt = (val) =>
        new Intl.NumberFormat(config.locale, {
            style: 'currency',
            currency,
            minimumFractionDigits: 0,
            maximumFractionDigits: 0,
        }).format(val)

    return {
        monthly: fmt(monthly),
        annual: fmt(annual),
        savings: fmt(savings),
        perMonth: fmt(monthly),
    }
}

/**
 * Get all tier prices for a given currency + billing cycle
 */
export function getAllPrices(currency, isAnnual) {
    return Object.fromEntries(
        Object.keys(PRICING_MATRIX).map(tierId => [
            tierId,
            computePrice(tierId, currency, isAnnual),
        ])
    )
}