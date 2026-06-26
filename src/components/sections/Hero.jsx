import { useEffect, useRef, useState } from 'react'
import Button from '../ui/Button'
import Badge from '../ui/Badge'
import Icon from '../ui/Icon'

const STATS = [
    { value: '99.99%', label: 'Uptime SLA', icon: 'arrow-trending-up' },
    { value: '10ms', label: 'Avg Latency', icon: 'cog-8-tooth' },
    { value: '500M+', label: 'API Calls/Day', icon: 'chart-pie' },
    { value: '3x', label: 'Faster Automation', icon: 'arrow-path' },
]

const FLOATING_TAGS = [
    { label: 'ML Pipeline', top: '18%', left: '6%', delay: '0ms' },
    { label: 'Auto-Scale', top: '35%', left: '3%', delay: '400ms' },
    { label: 'Real-time Sync', top: '55%', left: '7%', delay: '200ms' },
    { label: 'Neural Engine', top: '18%', right: '6%', delay: '600ms' },
    { label: 'Zero Downtime', top: '38%', right: '3%', delay: '100ms' },
    { label: 'Edge Deploy', top: '58%', right: '6%', delay: '500ms' },
]

export default function Hero() {
    const [mounted, setMounted] = useState(false)
    const [mousePos, setMousePos] = useState({ x: 0, y: 0 })
    const heroRef = useRef(null)
    const rafRef = useRef(null)

    // Entry animation — triggers after mount
    useEffect(() => {
        const t = setTimeout(() => setMounted(true), 50)
        return () => clearTimeout(t)
    }, [])

    // Parallax mouse tracking
    useEffect(() => {
        const onMouseMove = (e) => {
            if (rafRef.current) return
            rafRef.current = requestAnimationFrame(() => {
                const rect = heroRef.current?.getBoundingClientRect()
                if (!rect) { rafRef.current = null; return }
                const x = (e.clientX - rect.left) / rect.width - 0.5
                const y = (e.clientY - rect.top) / rect.height - 0.5
                setMousePos({ x, y })
                rafRef.current = null
            })
        }
        const el = heroRef.current
        el?.addEventListener('mousemove', onMouseMove)
        return () => {
            el?.removeEventListener('mousemove', onMouseMove)
            if (rafRef.current) cancelAnimationFrame(rafRef.current)
        }
    }, [])

    return (
        <section
            id="hero"
            ref={heroRef}
            aria-label="Hero — AI-Driven Data Automation Platform"
            className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden pt-24 pb-16 px-4 sm:px-6 bg-bg-primary"
        >
            {/* ── Background Grid ── */}
            <div 
                aria-hidden="true" 
                className="absolute inset-0 z-0 transition-transform duration-[600ms] ease-out"
                style={{
                    backgroundImage: `
                        linear-gradient(rgba(255,200,1,0.04) 1px, transparent 1px),
                        linear-gradient(90deg, rgba(255,200,1,0.04) 1px, transparent 1px)
                    `,
                    backgroundSize: '60px 60px',
                    transform: `translate(${mousePos.x * 8}px, ${mousePos.y * 8}px)`,
                }} 
            />

            {/* ── Radial Glow Center ── */}
            <div 
                aria-hidden="true" 
                className="absolute inset-0 z-0"
                style={{
                    background: 'radial-gradient(ellipse 80% 60% at 50% 40%, rgba(17,76,90,0.55) 0%, transparent 70%)',
                }} 
            />

            {/* ── Accent Glow Bottom Left ── */}
            <div 
                aria-hidden="true" 
                className="absolute bottom-[-10%] left-[-5%] w-[500px] h-[500px] rounded-full z-0 transition-transform duration-[800ms] ease-out"
                style={{
                    background: 'radial-gradient(circle, rgba(255,200,1,0.06) 0%, transparent 70%)',
                    transform: `translate(${mousePos.x * -20}px, ${mousePos.y * -20}px)`,
                }} 
            />

            {/* ── Accent Glow Top Right ── */}
            <div 
                aria-hidden="true" 
                className="absolute top-[-5%] right-[-5%] w-[400px] h-[400px] rounded-full z-0 transition-transform duration-[800ms] ease-out"
                style={{
                    background: 'radial-gradient(circle, rgba(255,153,50,0.07) 0%, transparent 70%)',
                    transform: `translate(${mousePos.x * 15}px, ${mousePos.y * 15}px)`,
                }} 
            />

            {/* ── Floating Tags (desktop only) ── */}
            {FLOATING_TAGS.map(({ label, delay, ...pos }) => (
                <div
                    key={label}
                    aria-hidden="true"
                    className="hidden md:flex absolute z-10 items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-nocturnal/50 border border-forsythia/15 backdrop-blur-md font-mono text-[0.72rem] text-text-muted whitespace-nowrap transition-all duration-[600ms] ease-out"
                    style={{
                        ...pos,
                        opacity: mounted ? 1 : 0,
                        transform: mounted ? 'translateY(0)' : 'translateY(12px)',
                        transitionDelay: delay,
                    }}
                >
                    <span className="w-1.5 h-1.5 rounded-full bg-forsythia shadow-[0_0_6px_var(--color-forsythia)] shrink-0" />
                    {label}
                </div>
            ))}

            {/* ── Main Content ── */}
            <div className="relative z-20 max-w-[860px] w-full text-center flex flex-col items-center gap-7">

                {/* Badge */}
                <div 
                    className={`transition-all duration-500 ease-out ${mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'}`}
                >
                    <Badge variant="default">
                        <Icon name="arrow-trending-up" size={12} color="var(--color-forsythia)" />
                        Now in Public Beta — v2.4 Released
                    </Badge>
                </div>

                {/* Headline */}
                <div 
                    className={`transition-all duration-500 delay-[80ms] ease-out ${mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}
                >
                    <h1 className="font-mono text-[clamp(2.2rem,5.5vw,4.2rem)] font-bold leading-[1.1] tracking-[-0.03em] text-text-primary m-0">
                        Automate Everything.{' '}
                        <br />
                        <span className="bg-gradient-to-br from-forsythia to-saffron bg-clip-text text-transparent">
                            Scale Without Limits.
                        </span>
                    </h1>
                </div>

                {/* Subheadline */}
                <div 
                    className={`transition-all duration-500 delay-[160ms] ease-out ${mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}
                >
                    <p className="font-sans text-[clamp(1rem,2vw,1.2rem)] text-text-muted leading-[1.7] max-w-[600px] mx-auto m-0">
                        NeuralOps is the next-generation AI data automation platform —
                        built for engineers who refuse to compromise on speed, reliability,
                        or scale.
                    </p>
                </div>

                {/* CTA Buttons */}
                <div 
                    className={`flex gap-3.5 flex-wrap justify-center transition-all duration-500 delay-[240ms] ease-out ${mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}
                >
                    <Button variant="primary" size="lg">
                        <Icon name="arrow-trending-up" size={16} color="currentColor" />
                        Start Building Free
                    </Button>
                    <Button variant="secondary" size="lg">
                        <Icon name="link" size={16} color="currentColor" />
                        View Documentation
                    </Button>
                </div>

                {/* Trust Line */}
                <div 
                    className={`transition-opacity duration-500 delay-[320ms] ease-out ${mounted ? 'opacity-100' : 'opacity-0'}`}
                >
                    <p className="font-mono text-xs text-text-muted tracking-widest">
                        No credit card required &nbsp;·&nbsp; Free tier forever &nbsp;·&nbsp; Deploy in 60 seconds
                    </p>
                </div>

                {/* ── Dashboard Preview Card ── */}
                <div 
                    className="w-full mt-4 transition-all duration-[700ms] delay-[400ms] ease-out perspective-[1000px]"
                    style={{
                        opacity: mounted ? 1 : 0,
                        transform: mounted ? 'translateY(0) rotateX(0deg)' : 'translateY(40px) rotateX(4deg)',
                    }}
                >
                    <div className="bg-gradient-to-br from-[#1E3A47]/90 to-bg-secondary/95 border border-forsythia/10 rounded-2xl p-6 backdrop-blur-xl shadow-[0_40px_80px_rgba(0,0,0,0.4),0_0_0_1px_rgba(255,200,1,0.05)] text-left">
                        {/* Window chrome */}
                        <div className="flex items-center gap-2 mb-5">
                            {['#FF5F57', '#FFBD2E', '#28CA41'].map(c => (
                                <div key={c} className="w-3 h-3 rounded-full" style={{ backgroundColor: c }} />
                            ))}
                            <div className="flex-1 h-6 bg-white/5 rounded pl-2.5 ml-2 flex items-center">
                                <span className="font-mono text-[0.7rem] text-text-muted">
                                    app.neuralops.ai/dashboard
                                </span>
                            </div>
                        </div>

                        {/* Mock pipeline visualization */}
                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-4">
                            {[
                                { label: 'Data Ingestion', status: 'active', icon: 'arrow-path' },
                                { label: 'Neural Process', status: 'active', icon: 'cog-8-tooth' },
                                { label: 'Output Stream', status: 'pending', icon: 'arrow-trending-up' },
                            ].map(({ label, status, icon }) => (
                                <div key={label} className={`bg-white/5 rounded-[10px] p-3.5 flex flex-col gap-2.5 border ${status === 'active' ? 'border-forsythia/20' : 'border-white/5'}`}>
                                    <div className="flex items-center justify-between">
                                        <Icon name={icon} size={18} color={status === 'active' ? 'var(--color-forsythia)' : 'var(--color-text-muted)'} />
                                        <span className={`font-mono text-[0.6rem] px-2 py-0.5 rounded-full ${status === 'active' ? 'bg-forsythia/10 text-forsythia' : 'bg-white/5 text-text-muted'}`}>
                                            {status}
                                        </span>
                                    </div>
                                    <span className="font-mono text-[0.72rem] text-text-secondary">
                                        {label}
                                    </span>
                                    {/* Progress bar */}
                                    <div className="h-[3px] bg-white/5 rounded-sm overflow-hidden">
                                        <div 
                                            className={`h-full rounded-sm transition-all duration-1000 ease-out ${status === 'active' ? 'bg-gradient-to-r from-forsythia to-saffron' : 'bg-white/15'}`}
                                            style={{ width: status === 'active' ? '72%' : '28%' }} 
                                        />
                                    </div>
                                </div>
                            ))}
                        </div>

                        {/* Bottom metrics row */}
                        <div className="flex gap-3 pt-3 border-t border-white/5">
                            {[
                                { label: 'Throughput', value: '2.4M req/s' },
                                { label: 'Error Rate', value: '0.001%' },
                                { label: 'Nodes', value: '128 active' },
                            ].map(({ label, value }) => (
                                <div key={label} className="flex-1">
                                    <div className="font-mono text-[0.65rem] text-text-muted mb-1">
                                        {label}
                                    </div>
                                    <div className="font-mono text-[0.85rem] font-semibold text-forsythia">
                                        {value}
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>

            {/* ── Stats Row ── */}
            <div 
                className="relative z-20 w-full max-w-[860px] grid grid-cols-2 md:grid-cols-4 gap-px mt-12 bg-forsythia/10 rounded-2xl overflow-hidden border border-forsythia/10 transition-all duration-[600ms] delay-[480ms] ease-out"
                style={{
                    opacity: mounted ? 1 : 0,
                    transform: mounted ? 'translateY(0)' : 'translateY(20px)',
                }}
            >
                {STATS.map(({ value, label, icon }) => (
                    <div
                        key={label}
                        className="bg-bg-primary p-6 flex flex-col items-center gap-2 transition-colors duration-200 hover:bg-nocturnal/60"
                    >
                        <Icon name={icon} size={20} color="var(--color-forsythia)" />
                        <span className="font-mono text-[clamp(1.3rem,2.5vw,1.8rem)] font-bold text-text-primary leading-none">
                            {value}
                        </span>
                        <span className="font-sans text-xs text-text-muted text-center">
                            {label}
                        </span>
                    </div>
                ))}
            </div>

            {/* ── Scroll Indicator ── */}
            <div
                aria-hidden="true"
                className="absolute bottom-7 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-1.5 transition-opacity duration-[600ms] delay-[600ms] ease-out"
                style={{
                    opacity: mounted ? 0.5 : 0,
                    animation: mounted ? 'bounce 2s infinite' : 'none',
                }}
            >
                <span className="font-mono text-[0.65rem] text-text-muted tracking-[0.1em] uppercase">
                    Scroll
                </span>
                <Icon name="chevron-down" size={16} color="currentColor" className="text-text-muted" />
            </div>
        </section>
    )
}