import { useRef, useEffect, useState } from 'react'
import Icon from '../ui/Icon'
import Badge from '../ui/Badge'

const FAQ_ITEMS = [
  {
    id: 0,
    question: 'How does NeuralOps handle data at petabyte scale?',
    answer:
      'NeuralOps uses a distributed columnar storage engine with automatic sharding across availability zones. Query plans are compiled to native bytecode at runtime, and our neural query optimizer rewrites slow queries automatically — delivering consistent sub-10ms latency regardless of dataset size.',
  },
  {
    id: 1,
    question: 'Can I migrate from an existing data platform?',
    answer:
      'Yes. We provide zero-downtime migration tooling for all major platforms — Databricks, Snowflake, dbt, Airflow, and Kafka. Our migration wizard runs a parallel shadow pipeline that validates data parity before you cut over, so you never risk data loss during the transition.',
  },
  {
    id: 2,
    question: 'What does the 99.99% uptime SLA actually cover?',
    answer:
      'Our SLA covers the full data path: ingestion endpoints, transformation workers, query API, and output stream delivery. Downtime is defined as any period where end-to-end pipeline latency exceeds 5 seconds. We publish live status at status.neuralops.ai and provide automatic credits if SLA is breached.',
  },
  {
    id: 3,
    question: 'Is NeuralOps SOC2 and HIPAA compliant?',
    answer:
      'Enterprise tier includes full SOC2 Type II and HIPAA BAA. All data is encrypted in transit (TLS 1.3) and at rest (AES-256). We support VPC peering, private endpoints, customer-managed encryption keys (CMEK), and audit logging to your own SIEM.',
  },
  {
    id: 4,
    question: 'How does pricing scale with usage?',
    answer:
      'Pricing is based on three dimensions: API call volume, active pipeline count, and data storage. Each tier includes a monthly baseline. Overages are billed at transparent per-unit rates listed in your dashboard. You can set hard spend caps to prevent surprise bills — we will throttle rather than overcharge.',
  },
  {
    id: 5,
    question: 'What support options are available?',
    answer:
      'Starter includes email support with a 48-hour response SLA. Pro adds priority queue access and live chat with a 4-hour SLA. Enterprise receives a dedicated Customer Success Engineer, a private Slack channel with your NeuralOps team, and 24/7 on-call support with a 15-minute response guarantee.',
  },
]

function AccordionItem({ item, isOpen, onToggle, index, isVisible }) {
  const bodyRef = useRef(null)
  const [height, setHeight] = useState(0)

  useEffect(() => {
    if (bodyRef.current) {
      setHeight(bodyRef.current.scrollHeight)
    }
  }, [item.answer])

  return (
    <div
      className="border-b border-white/5 transition-all duration-500 ease-out"
      style={{
        opacity: isVisible ? 1 : 0,
        transform: isVisible ? 'translateY(0)' : 'translateY(20px)',
        transitionDelay: `${index * 60}ms`,
      }}
    >
      <button
        onClick={() => onToggle(item.id)}
        aria-expanded={isOpen}
        aria-controls={`faq-body-${item.id}`}
        id={`faq-trigger-${item.id}`}
        className="w-full bg-transparent border-none cursor-pointer py-5 flex items-center justify-between gap-4 text-left group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forsythia rounded-lg"
      >
        <span className={`font-mono text-[clamp(0.88rem,1.5vw,1rem)] font-semibold leading-snug transition-colors duration-200 group-hover:text-forsythia ${
          isOpen ? 'text-forsythia' : 'text-text-primary'
        }`}>
          {item.question}
        </span>

        <span className={`shrink-0 w-7 h-7 rounded-full flex items-center justify-center transition-all duration-200 border ${
          isOpen
            ? 'bg-forsythia/15 border-forsythia/30'
            : 'bg-white/5 border-white/10 group-hover:border-white/25 group-hover:bg-white/10'
        }`}>
          <span className={`flex transition-transform duration-[350ms] ease-out ${isOpen ? 'rotate-180' : 'rotate-0'}`}>
            <Icon
              name="chevron-down"
              size={14}
              color={isOpen ? 'var(--color-forsythia)' : 'var(--color-text-muted)'}
            />
          </span>
        </span>
      </button>

      <div
        id={`faq-body-${item.id}`}
        role="region"
        aria-labelledby={`faq-trigger-${item.id}`}
        className="overflow-hidden transition-[max-height] duration-[350ms] ease-in-out"
        style={{ maxHeight: isOpen ? `${height}px` : '0px' }}
      >
        <div ref={bodyRef} className="pb-5">
          <p className="font-sans text-[clamp(0.85rem,1.2vw,0.95rem)] text-text-muted leading-relaxed m-0 max-w-[720px]">
            {item.answer}
          </p>
        </div>
      </div>
    </div>
  )
}

export default function Accordion() {
  const [openId, setOpenId] = useState(null)
  const [isVisible, setIsVisible] = useState(false)
  const sectionRef = useRef(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setIsVisible(true) },
      { threshold: 0.08 }
    )
    if (sectionRef.current) observer.observe(sectionRef.current)
    return () => observer.disconnect()
  }, [])

  const handleToggle = (id) => {
    setOpenId(prev => prev === id ? null : id)
  }

  return (
    <section
      id="faq"
      ref={sectionRef}
      aria-labelledby="faq-heading"
      className="max-w-[900px] mx-auto py-[clamp(60px,8vw,120px)] px-[clamp(16px,4vw,80px)]"
    >
      {/* Header */}
      <div 
        className="text-center mb-[clamp(40px,6vw,64px)] flex flex-col items-center gap-5 transition-all duration-600 ease-out"
        style={{
          opacity: isVisible ? 1 : 0,
          transform: isVisible ? 'translateY(0)' : 'translateY(24px)',
        }}
      >
        <Badge variant="muted">
          <Icon name="search" size={12} color="var(--color-text-muted)" />
          Frequently Asked
        </Badge>

        <h2
          id="faq-heading"
          className="font-mono text-[clamp(1.8rem,4vw,2.8rem)] font-bold text-text-primary leading-tight tracking-tight m-0"
        >
          Got{' '}
          <span className="bg-gradient-to-br from-forsythia to-saffron bg-clip-text text-transparent">
            Questions?
          </span>
        </h2>

        <p className="font-sans text-[clamp(0.95rem,1.5vw,1.05rem)] text-text-muted leading-relaxed max-w-[440px] m-0">
          Everything you need to know about the platform, pricing, and compliance.
        </p>
      </div>

      {/* Accordion list */}
      <div role="list">
        {FAQ_ITEMS.map((item, index) => (
          <AccordionItem
            key={item.id}
            item={item}
            isOpen={openId === item.id}
            onToggle={handleToggle}
            index={index}
            isVisible={isVisible}
          />
        ))}
      </div>

      {/* Bottom CTA */}
      <div 
        className="mt-12 p-7 sm:px-8 rounded-2xl bg-white/5 border border-white/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 transition-all duration-600 ease-out delay-[400ms]"
        style={{
          opacity: isVisible ? 1 : 0,
        }}
      >
        <div className="flex flex-col gap-1.5">
          <span className="font-mono text-base font-semibold text-text-primary">
            Still have questions?
          </span>
          <span className="font-sans text-[0.85rem] text-text-muted">
            Our engineering team responds within 4 hours.
          </span>
        </div>
        <button
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg border border-forsythia/30 bg-transparent text-forsythia font-mono text-[0.85rem] font-semibold cursor-pointer whitespace-nowrap transition-all duration-200 hover:bg-forsythia/10 hover:border-forsythia/50 shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forsythia"
        >
          <Icon name="link" size={14} color="var(--color-forsythia)" />
          Talk to Engineering
        </button>
      </div>
    </section>
  )
}