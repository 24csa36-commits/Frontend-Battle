// Multi-dimensional pricing matrix
// base rates are in USD cents to avoid float precision issues
// Structure: tiers → currencies → { monthly base, tariff multiplier }

export const PRICING_MATRIX = {
  starter: {
    name: 'Starter',
    description: 'Perfect for indie developers and small projects.',
    highlight: false,
    features: [
      '10,000 API calls/month',
      '5 automation pipelines',
      'Basic analytics dashboard',
      'Email support',
      '99.5% uptime SLA',
    ],
    rates: {
      USD: { base: 2900,  tariff: 1.000 },
      INR: { base: 240000, tariff: 1.000 },
      EUR: { base: 2700,  tariff: 1.000 },
    },
  },
  pro: {
    name: 'Pro',
    description: 'For growing teams that need more power and scale.',
    highlight: true,
    features: [
      '500,000 API calls/month',
      'Unlimited pipelines',
      'Advanced AI analytics',
      'Priority support',
      '99.9% uptime SLA',
      'Custom integrations',
    ],
    rates: {
      USD: { base: 7900,  tariff: 1.000 },
      INR: { base: 650000, tariff: 1.000 },
      EUR: { base: 7400,  tariff: 1.000 },
    },
  },
  enterprise: {
    name: 'Enterprise',
    description: 'Unlimited scale with dedicated infrastructure.',
    highlight: false,
    features: [
      'Unlimited API calls',
      'Dedicated infrastructure',
      'Custom AI model training',
      '24/7 dedicated support',
      '99.99% uptime SLA',
      'On-premise deployment',
      'SOC2 & HIPAA compliant',
    ],
    rates: {
      USD: { base: 24900, tariff: 1.000 },
      INR: { base: 2050000, tariff: 1.000 },
      EUR: { base: 23200, tariff: 1.000 },
    },
  },
}

export const CURRENCY_CONFIG = {
  USD: { symbol: '$',  locale: 'en-US', divisor: 100 },
  INR: { symbol: '₹',  locale: 'en-IN', divisor: 100 },
  EUR: { symbol: '€',  locale: 'de-DE', divisor: 100 },
}

export const ANNUAL_DISCOUNT = 0.20 // 20% off