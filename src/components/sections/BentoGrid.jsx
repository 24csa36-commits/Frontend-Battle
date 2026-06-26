import { useEffect, useRef, useState } from 'react'
import Icon from '../ui/Icon'
import Badge from '../ui/Badge'

const BENTO_ITEMS = [
    {
        id: 0,
        title: 'Real-Time Pipeline Monitor',
        description: 'Watch your data flow live across every node. Instant alerts on anomalies.',
        icon: 'arrow-path',
        span: 'large',
        accent: 'var(--color-forsythia)',
        visual: 'pipeline',
    },
    {
        id: 1,
        title: 'Neural Analytics',
        description: 'Sub-10ms query latency on petabyte-scale datasets.',
        icon: 'chart-pie',
        span: 'tall',
        accent: 'var(--color-saffron)',
        visual: 'chart',
    },
    {
        id: 2,
        title: 'API Mesh',
        description: '200+ connectors. One unified gateway.',
        icon: 'link-solid',
        span: 'normal',
        accent: 'var(--color-forsythia)',
        visual: 'api',
    },
    {
        id: 3,
        title: 'Edge Deploy',
        description: '300+ global edge nodes. Sub-5ms inference.',
        icon: 'cube-16-solid',
        span: 'normal',
        accent: 'var(--color-saffron)',
        visual: 'edge',
    },
    {
        id: 4,
        title: 'Auto-Scaling Engine',
        description: 'ML-powered forecasting scales infra before traffic spikes hit.',
        icon: 'arrow-trending-up',
        span: 'wide',
        accent: 'var(--color-forsythia)',
        visual: 'scale',
    },
]

function PipelineVisual() {
    const nodes = ['Ingest', 'Transform', 'Enrich', 'Stream', 'Output']
    return (
        <div className="flex items-center flex-wrap gap-y-2 mt-4">
            {nodes.map((node, i) => (
                <div key={node} className="flex items-center">
                    <div className={`px-3 py-1.5 rounded-lg font-mono text-[0.68rem] whitespace-nowrap border ${
                        i === 2 
                            ? 'bg-forsythia/15 border-forsythia/35 text-forsythia' 
                            : 'bg-white/5 border-white/10 text-text-muted'
                    }`}>
                        {node}
                    </div>
                    {i < nodes.length - 1 && (
                        <div className="w-6 h-px shrink-0 bg-gradient-to-r from-forsythia/40 to-forsythia/10" />
                    )}
                </div>
            ))}
        </div>
    )
}

function ChartVisual() {
    const bars = [40, 65, 45, 80, 55, 90, 70]
    return (
        <div className="flex items-end gap-1.5 h-20 mt-4 px-1">
            {bars.map((h, i) => (
                <div
                    key={i}
                    className={`flex-1 rounded-t-md transition-all duration-[600ms] ease-out ${
                        i === 5 
                            ? 'bg-gradient-to-b from-forsythia to-saffron' 
                            : 'bg-white/10'
                    }`}
                    style={{ height: `${h}%` }}
                />
            ))}
        </div>
    )
}

function ApiVisual() {
    const endpoints = ['POST /ingest', 'GET /stream', 'PUT /transform']
    return (
        <div className="flex flex-col gap-1.5 mt-3">
            {endpoints.map((ep, i) => (
                <div key={ep} className="flex items-center gap-2 px-2 py-1.5 rounded-md bg-white/5 font-mono text-[0.62rem]">
                    <span className={`shrink-0 ${
                        i === 0 ? 'text-forsythia' : i === 1 ? 'text-saffron' : 'text-emerald-400'
                    }`}>
                        {ep.split(' ')[0]}
                    </span>
                    <span className="text-text-muted">
                        {ep.split(' ')[1]}
                    </span>
                    <span className="ml-auto text-emerald-400 text-[0.58rem]">200</span>
                </div>
            ))}
        </div>
    )
}

function EdgeVisual() {
    return (
        <div className="relative h-16 mt-3 flex items-center justify-center">
            <div className="w-7 h-7 rounded-full bg-gradient-to-br from-forsythia to-saffron flex items-center justify-center z-10 shrink-0 shadow-[0_0_16px_rgba(255,200,1,0.3)]">
                <Icon name="cube-16-solid" size={14} color="var(--color-oceanic)" />
            </div>
            {[0, 60, 120, 180, 240, 300].map((deg) => {
                const rad = (deg * Math.PI) / 180
                const r = 26
                const x = Math.cos(rad) * r
                const y = Math.sin(rad) * r
                const isYellow = deg % 120 === 0
                return (
                    <div
                        key={deg}
                        className={`absolute w-1.5 h-1.5 rounded-full ${isYellow ? 'bg-forsythia shadow-[0_0_6px_var(--color-forsythia)]' : 'bg-white/25'}`}
                        style={{
                            left: `calc(50% + ${x}px - 3px)`,
                            top: `calc(50% + ${y}px - 3px)`,
                        }}
                    />
                )
            })}
        </div>
    )
}

function ScaleVisual() {
    const points = [20, 22, 25, 28, 24, 30, 45, 70, 90, 85, 88, 92]
    const max = Math.max(...points)
    const w = 200, h = 48
    const pathD = points.map((v, i) => {
        const x = (i / (points.length - 1)) * w
        const y = h - (v / max) * h
        return `${i === 0 ? 'M' : 'L'} ${x} ${y}`
    }).join(' ')

    return (
        <div className="mt-4">
            <svg
                viewBox={`0 0 ${w} ${h}`}
                className="w-full h-12 overflow-visible"
                aria-hidden="true"
            >
                <defs>
                    <linearGradient id="scaleGrad" x1="0" y1="0" x2="1" y2="0">
                        <stop offset="0%" stopColor="var(--color-forsythia)" stopOpacity="0.4" />
                        <stop offset="100%" stopColor="var(--color-forsythia)" stopOpacity="1" />
                    </linearGradient>
                </defs>
                <path
                    d={pathD}
                    fill="none"
                    stroke="url(#scaleGrad)"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                />
                <circle cx={(7 / 11) * w} cy={h - (90 / max) * h} r="3" fill="var(--color-forsythia)" />
            </svg>
            <div className="flex justify-between mt-1">
                <span className="font-mono text-[0.6rem] text-text-muted">Baseline</span>
                <span className="font-mono text-[0.6rem] text-forsythia">↑ Traffic spike — auto-scaled</span>
            </div>
        </div>
    )
}

const VISUALS = {
    pipeline: PipelineVisual,
    chart: ChartVisual,
    api: ApiVisual,
    edge: EdgeVisual,
    scale: ScaleVisual,
}

function BentoCard({ item, isVisible }) {
    const Visual = VISUALS[item.visual]
    const isYellow = item.accent === 'var(--color-forsythia)'
    
    const spanClasses = {
        large: 'col-span-1 md:col-span-2 md:row-span-2 lg:col-span-2 lg:row-span-2',
        tall: 'col-span-1 md:col-span-1 md:row-span-2 lg:col-span-1 lg:row-span-2',
        wide: 'col-span-1 md:col-span-2 md:row-span-1 lg:col-span-2 lg:row-span-1',
        normal: 'col-span-1 md:col-span-1 md:row-span-1 lg:col-span-1 lg:row-span-1',
    }

    return (
        <article
            className={`group relative p-6 rounded-2xl bg-white/5 border border-white/10 overflow-hidden flex flex-col transition-all duration-[600ms] ease-out hover:bg-white/[0.07] hover:border-white/20 ${spanClasses[item.span]}`}
            style={{
                opacity: isVisible ? 1 : 0,
                transform: isVisible ? 'translateY(0) scale(1)' : 'translateY(24px) scale(0.98)',
                transitionDelay: `${item.id * 100}ms`,
            }}
        >
            {/* Background glow */}
            <div 
                className="absolute -top-16 -right-16 w-[200px] h-[200px] rounded-full opacity-40 transition-opacity duration-300 pointer-events-none group-hover:opacity-100"
                style={{
                    background: `radial-gradient(circle, ${isYellow ? 'rgba(255,200,1,0.06)' : 'rgba(255,153,50,0.06)'} 0%, transparent 70%)`
                }}
            />

            {/* Icon */}
            <div 
                className={`w-10 h-10 rounded-[10px] flex items-center justify-center mb-3.5 transition-transform duration-200 shrink-0 group-hover:scale-110 ${
                    isYellow ? 'bg-forsythia/10 border border-forsythia/20' : 'bg-saffron/10 border border-saffron/20'
                }`}
            >
                <Icon name={item.icon} size={20} color={item.accent} />
            </div>

            {/* Text */}
            <h3 className={`font-mono font-semibold text-text-primary m-0 mb-2 leading-snug ${item.span === 'large' ? 'text-[1.15rem]' : 'text-[0.95rem]'}`}>
                {item.title}
            </h3>
            <p className={`font-sans text-[0.82rem] text-text-muted leading-relaxed m-0 ${item.span === 'large' ? 'max-w-[380px]' : 'w-full'}`}>
                {item.description}
            </p>

            {/* Mini visual */}
            <div className="mt-auto pt-3">
                <Visual />
            </div>
        </article>
    )
}

export default function BentoGrid() {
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

    return (
        <section
            id="platform"
            ref={sectionRef}
            aria-labelledby="bento-heading"
            className="max-w-[1280px] mx-auto py-[clamp(60px,8vw,120px)] px-[clamp(16px,4vw,80px)]"
        >
            {/* Header */}
            <div 
                className="text-center mb-[clamp(40px,6vw,64px)] flex flex-col items-center gap-5 transition-all duration-600 ease-out"
                style={{
                    opacity: isVisible ? 1 : 0,
                    transform: isVisible ? 'translateY(0)' : 'translateY(24px)',
                }}
            >
                <Badge variant="default">
                    <Icon name="cube-16-solid" size={12} color="var(--color-forsythia)" />
                    The Platform
                </Badge>

                <h2
                    id="bento-heading"
                    className="font-mono text-[clamp(1.8rem,4vw,3rem)] font-bold text-text-primary leading-tight tracking-tight m-0"
                >
                    Everything in{' '}
                    <span className="bg-gradient-to-br from-forsythia to-saffron bg-clip-text text-transparent">
                        One Place
                    </span>
                </h2>

                <p className="font-sans text-[clamp(0.95rem,1.5vw,1.05rem)] text-text-muted leading-relaxed max-w-[480px] m-0">
                    From ingestion to inference — NeuralOps unifies your entire
                    data stack into a single, observable platform.
                </p>
            </div>

            {/* Bento Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 auto-rows-[auto] md:auto-rows-[200px] lg:auto-rows-[220px] gap-3.5">
                {BENTO_ITEMS.map(item => (
                    <BentoCard key={item.id} item={item} isVisible={isVisible} />
                ))}
            </div>
        </section>
    )
}