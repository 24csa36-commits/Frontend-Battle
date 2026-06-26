import { useEffect, useRef, useState } from 'react'
import Icon from '../ui/Icon'
import Badge from '../ui/Badge'

const FEATURES = [
    {
        icon: 'cog-8-tooth',
        title: 'Autonomous Pipeline Engine',
        description:
            'Self-healing data pipelines that detect failures, reroute traffic, and recover automatically — zero human intervention required.',
        accent: 'var(--color-forsythia)',
        stat: '99.99% uptime',
    },
    {
        icon: 'arrow-trending-up',
        title: 'Predictive Auto-Scaling',
        description:
            'ML-powered load forecasting scales your infrastructure before demand spikes hit — not after. Stay ahead of traffic at all times.',
        accent: 'var(--color-saffron)',
        stat: '3x faster scale',
    },
    {
        icon: 'chart-pie',
        title: 'Neural Analytics Core',
        description:
            'Real-time streaming analytics with sub-10ms query latency. Slice, drill, and visualize petabyte-scale data as it flows live.',
        accent: 'var(--color-forsythia)',
        stat: '<10ms latency',
    },
    {
        icon: 'arrow-path',
        title: 'Universal Data Sync',
        description:
            'Bi-directional sync across 200+ data sources. Kafka, Postgres, S3, Snowflake — connected and consistent in real time.',
        accent: 'var(--color-saffron)',
        stat: '200+ connectors',
    },
    {
        icon: 'link-solid',
        title: 'API Mesh Architecture',
        description:
            'Unified API gateway with automatic versioning, rate limiting, and schema validation. Ship integrations 10x faster.',
        accent: 'var(--color-forsythia)',
        stat: '10x faster APIs',
    },
    {
        icon: 'cube-16-solid',
        title: 'Edge-Native Deployment',
        description:
            'Deploy AI models to 300+ edge nodes globally. Inference at the edge means lower latency, lower cost, higher reliability.',
        accent: 'var(--color-saffron)',
        stat: '300+ edge nodes',
    },
]

function FeatureCard({ feature, index, isVisible }) {
    const isYellow = feature.accent === 'var(--color-forsythia)'

    return (
        <article
            className="group relative flex flex-col gap-4 bg-white/5 border border-white/10 rounded-2xl p-7 cursor-default overflow-hidden transition-all duration-[600ms] ease-out hover:bg-white/[0.07] hover:border-white/20"
            style={{
                opacity: isVisible ? 1 : 0,
                transform: isVisible ? 'translateY(0)' : 'translateY(32px)',
                transitionDelay: `${index * 80}ms`,
            }}
        >
            {/* Hover glow */}
            <div 
                className="absolute -top-10 -left-10 w-40 h-40 rounded-full opacity-0 transition-opacity duration-300 pointer-events-none group-hover:opacity-100"
                style={{
                    background: `radial-gradient(circle, ${isYellow ? 'rgba(255,200,1,0.07)' : 'rgba(255,153,50,0.07)'} 0%, transparent 70%)`
                }}
            />

            {/* Icon + Stat row */}
            <div className="flex items-center justify-between">
                <div 
                    className={`w-11 h-11 rounded-[10px] flex items-center justify-center transition-transform duration-200 group-hover:scale-110 ${
                        isYellow ? 'bg-forsythia/10 border border-forsythia/20' : 'bg-saffron/10 border border-saffron/20'
                    }`}
                >
                    <Icon name={feature.icon} size={22} color={feature.accent} />
                </div>

                <span 
                    className={`font-mono text-[0.7rem] px-2.5 py-1 rounded-full opacity-70 transition-opacity duration-200 group-hover:opacity-100 ${
                        isYellow ? 'bg-forsythia/10 text-forsythia border border-forsythia/20' : 'bg-saffron/10 text-saffron border border-saffron/20'
                    }`}
                >
                    {feature.stat}
                </span>
            </div>

            {/* Text */}
            <div className="flex flex-col gap-2">
                <h3 className="font-mono text-base font-semibold text-text-primary m-0 leading-snug">
                    {feature.title}
                </h3>
                <p className="font-sans text-sm text-text-muted leading-relaxed m-0">
                    {feature.description}
                </p>
            </div>

            {/* Bottom link */}
            <div className="flex items-center gap-1.5 mt-auto opacity-0 -translate-x-2 transition-all duration-200 group-hover:opacity-100 group-hover:translate-x-0">
                <span className="font-mono text-[0.78rem]" style={{ color: feature.accent }}>
                    Learn more
                </span>
                <Icon name="chevron-right" size={14} color={feature.accent} />
            </div>

        </article>
    )
}

export default function Features() {
    const [isVisible, setIsVisible] = useState(false)
    const sectionRef = useRef(null)

    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => { if (entry.isIntersecting) setIsVisible(true) },
            { threshold: 0.1 }
        )
        if (sectionRef.current) observer.observe(sectionRef.current)
        return () => observer.disconnect()
    }, [])

    return (
        <section
            id="features"
            ref={sectionRef}
            aria-labelledby="features-heading"
            className="max-w-[1280px] mx-auto py-[clamp(60px,8vw,120px)] px-[clamp(16px,4vw,80px)]"
        >
            {/* ── Section Header ── */}
            <div 
                className="text-center mb-[clamp(40px,6vw,80px)] flex flex-col items-center gap-5 transition-all duration-600 ease-out"
                style={{
                    opacity: isVisible ? 1 : 0,
                    transform: isVisible ? 'translateY(0)' : 'translateY(24px)',
                }}
            >
                <Badge variant="default">
                    <Icon name="cog-8-tooth" size={12} color="var(--color-forsythia)" />
                    Platform Capabilities
                </Badge>

                <h2
                    id="features-heading"
                    className="font-mono text-[clamp(1.8rem,4vw,3rem)] font-bold text-text-primary leading-tight tracking-tight m-0 max-w-[640px]"
                >
                    Built for Engineers.{' '}
                    <span className="bg-gradient-to-br from-forsythia to-saffron bg-clip-text text-transparent">
                        Designed for Scale.
                    </span>
                </h2>

                <p className="font-sans text-[clamp(0.95rem,1.5vw,1.1rem)] text-text-muted leading-relaxed max-w-[540px] m-0">
                    Every feature is obsessively engineered to eliminate bottlenecks,
                    reduce operational overhead, and let your team ship faster.
                </p>
            </div>

            {/* ── Feature Grid ── */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {FEATURES.map((feature, index) => (
                    <FeatureCard
                        key={feature.title}
                        feature={feature}
                        index={index}
                        isVisible={isVisible}
                    />
                ))}
            </div>
        </section>
    )
}