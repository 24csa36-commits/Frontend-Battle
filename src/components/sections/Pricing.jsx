import { useState, useCallback } from 'react'
import Icon from '../ui/Icon'
import Badge from '../ui/Badge'
import Button from '../ui/Button'
import Toggle from '../ui/Toggle'
import { PRICING_MATRIX, CURRENCY_CONFIG, ANNUAL_DISCOUNT } from '../../data/pricing.js'
import { computePrice } from '../../utils/pricingEngine.js'
import { usePersistentState } from '../../hooks/usePersistentState.js'

const CURRENCIES = Object.keys(CURRENCY_CONFIG)

function CurrencySwitcher({ currency, onChange }) {
  return (
    <div className="flex items-center gap-1 bg-white/5 border border-forsythia/10 rounded-[10px] p-1">
      {CURRENCIES.map(c => (
        <button
          key={c}
          onClick={() => onChange(c)}
          aria-pressed={currency === c}
          className={`px-4 py-1.5 rounded-md border-none cursor-pointer font-mono text-[0.8rem] font-semibold transition-all duration-[175ms] ease-out ${
            currency === c
              ? 'bg-forsythia text-oceanic shadow-sm'
              : 'bg-transparent text-text-muted hover:text-text-primary hover:bg-white/[0.06]'
          }`}
        >
          {CURRENCY_CONFIG[c].symbol} {c}
        </button>
      ))}
    </div>
  )
}

function PricingCard({ tierId, tier, price, isAnnual, isHighlighted }) {
  return (
    <article
      aria-label={`${tier.name} plan`}
      className={`group relative flex flex-col gap-6 p-8 rounded-[20px] border transition-all duration-300 flex-1 ${
        isHighlighted
          ? 'bg-white/10 border-forsythia/35 shadow-[0_0_0_1px_rgba(255,200,1,0.1),0_24px_48px_rgba(0,0,0,0.3)] z-10'
          : 'bg-white/5 border-white/10 hover:bg-white/[0.07] hover:border-white/20'
      }`}
    >
      {/* Popular badge */}
      {isHighlighted && (
        <div className="absolute -top-[13px] left-1/2 -translate-x-1/2 bg-gradient-to-br from-forsythia to-saffron text-oceanic font-mono text-[0.7rem] font-bold px-4 py-1 rounded-full whitespace-nowrap tracking-[0.06em] uppercase shadow-md">
          Most Popular
        </div>
      )}

      {/* Plan name + description */}
      <div className="flex flex-col gap-2">
        <h3 className={`font-mono text-[1.1rem] font-bold m-0 ${isHighlighted ? 'text-forsythia' : 'text-text-primary'}`}>
          {tier.name}
        </h3>
        <p className="font-sans text-[0.82rem] text-text-muted leading-relaxed m-0">
          {tier.description}
        </p>
      </div>

      {/* Price display */}
      <div className="flex flex-col gap-1.5">
        <div className="flex items-end gap-1">
          <span className="font-mono text-[clamp(2rem,4vw,2.8rem)] font-bold text-text-primary leading-none transition-all duration-300 ease-out">
            {price.monthly}
          </span>
          <span className="font-mono text-[0.8rem] text-text-muted pb-1">
            / mo
          </span>
        </div>

        <div className={`flex items-center gap-1.5 transition-all duration-300 ease-out ${isAnnual ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-1.5'}`}>
          <Icon name="arrow-trending-up" size={13} color="var(--color-forsythia)" />
          <span className="font-mono text-[0.72rem] text-forsythia">
            Save {price.savings}/yr — billed {price.annual}
          </span>
        </div>
      </div>

      {/* Divider */}
      <div className="h-px bg-white/10 w-full" />

      {/* Features list */}
      <ul className="list-none p-0 m-0 flex flex-col gap-3 flex-1">
        {tier.features.map(feature => (
          <li
            key={feature}
            className="flex items-start gap-2.5 font-sans text-[0.85rem] text-text-secondary leading-snug"
          >
            <span className={`w-4 h-4 rounded-full border flex items-center justify-center shrink-0 mt-px ${
              isHighlighted
                ? 'bg-forsythia/15 border-forsythia/30'
                : 'bg-white/5 border-white/10'
            }`}>
              <svg width="8" height="8" viewBox="0 0 8 8" fill="none">
                <path
                  d="M1.5 4L3 5.5L6.5 2"
                  stroke={isHighlighted ? 'var(--color-forsythia)' : 'var(--color-text-muted)'}
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </span>
            {feature}
          </li>
        ))}
      </ul>

      {/* CTA */}
      <Button
        variant={isHighlighted ? 'primary' : 'secondary'}
        size="md"
        className="w-full justify-center"
      >
        {tierId === 'enterprise' ? 'Contact Sales' : 'Get Started'}
        <Icon
          name="chevron-right"
          size={14}
          color={isHighlighted ? 'var(--color-oceanic)' : 'var(--color-forsythia)'}
        />
      </Button>
    </article>
  )
}

export default function Pricing() {
  const [currency, setCurrency] = usePersistentState('neuralops_currency', 'USD')
  const [isAnnual, setIsAnnual] = usePersistentState('neuralops_annual', false)

  const handleCurrency = useCallback((c) => setCurrency(c), [])
  const handleBilling  = useCallback((v) => setIsAnnual(v), [])

  return (
    <section
      id="pricing"
      aria-labelledby="pricing-heading"
      className="max-w-[1280px] mx-auto py-[clamp(60px,8vw,120px)] px-[clamp(16px,4vw,80px)]"
    >
      {/* ── Header ── */}
      <div className="text-center mb-[clamp(40px,6vw,64px)] flex flex-col items-center gap-5">
        <Badge variant="saffron">
          <Icon name="chart-pie" size={12} color="var(--color-saffron)" />
          Simple, Transparent Pricing
        </Badge>

        <h2
          id="pricing-heading"
          className="font-mono text-[clamp(1.8rem,4vw,3rem)] font-bold text-text-primary leading-tight tracking-tight m-0"
        >
          Pay for What{' '}
          <span className="bg-gradient-to-br from-forsythia to-saffron bg-clip-text text-transparent">
            You Actually Use
          </span>
        </h2>

        <p className="font-sans text-[clamp(0.95rem,1.5vw,1.05rem)] text-text-muted leading-relaxed max-w-[480px] m-0">
          No hidden fees. No lock-in. Upgrade, downgrade, or cancel anytime.
        </p>

        {/* Controls row */}
        <div className="flex flex-wrap items-center justify-center gap-5 mt-2">
          <CurrencySwitcher currency={currency} onChange={handleCurrency} />

          <div className="flex items-center gap-2.5">
            <Toggle
              checked={isAnnual}
              onChange={handleBilling}
              label={isAnnual ? 'Annual' : 'Monthly'}
            />
            {isAnnual && (
              <Badge variant="default" className="!text-[0.68rem] px-2 py-0.5">
                Save {Math.round(ANNUAL_DISCOUNT * 100)}%
              </Badge>
            )}
          </div>
        </div>
      </div>

      {/* ── Pricing Cards ── */}
      <div className="flex flex-col md:flex-row gap-4 items-stretch">
        {Object.entries(PRICING_MATRIX).map(([tierId, tier]) => {
          const price = computePrice(tierId, currency, isAnnual)
          return (
            <PricingCard
              key={tierId}
              tierId={tierId}
              tier={tier}
              price={price}
              isAnnual={isAnnual}
              isHighlighted={tier.highlight}
            />
          )
        })}
      </div>

      {/* ── Footer Note ── */}
      <p className="text-center mt-10 font-mono text-[0.75rem] text-text-muted leading-relaxed">
        All prices exclude applicable taxes. Enterprise pricing may vary by region.
        <br />
        <span className="text-forsythia">Annual plans</span> are billed upfront for the full year.
      </p>
    </section>
  )
}