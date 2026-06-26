import Icon from '../ui/Icon'
import { NAV_LINKS } from '../../constants/index.js'

const FOOTER_LINKS = {
    Product: [
        { label: 'Features', href: '#features' },
        { label: 'Pricing', href: '#pricing' },
        { label: 'Platform', href: '#platform' },
        { label: 'Changelog', href: '#' },
        { label: 'Roadmap', href: '#' },
    ],
    Developers: [
        { label: 'Documentation', href: '#' },
        { label: 'API Reference', href: '#' },
        { label: 'SDKs', href: '#' },
        { label: 'Status', href: '#' },
        { label: 'Community', href: '#' },
    ],
    Company: [
        { label: 'About', href: '#' },
        { label: 'Blog', href: '#' },
        { label: 'Careers', href: '#' },
        { label: 'Press', href: '#' },
        { label: 'Contact', href: '#' },
    ],
    Legal: [
        { label: 'Privacy', href: '#' },
        { label: 'Terms', href: '#' },
        { label: 'Security', href: '#' },
        { label: 'Compliance', href: '#' },
    ],
}

const SOCIAL_LINKS = [
    {
        label: 'GitHub',
        href: '#',
        icon: (
            <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true">
                <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.02 10.02 0 0 0 22 12.017C22 6.484 17.522 2 12 2Z" />
            </svg>
        ),
    },
    {
        label: 'Twitter / X',
        href: '#',
        icon: (
            <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true">
                <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
            </svg>
        ),
    },
    {
        label: 'LinkedIn',
        href: '#',
        icon: (
            <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true">
                <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
            </svg>
        ),
    },
]

export default function Footer() {
    const currentYear = new Date().getFullYear()

    const handleNavClick = (e, href) => {
        if (href === '#') return
        e.preventDefault()
        const target = document.querySelector(href)
        if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }

    return (
        <footer
            role="contentinfo"
            className="bg-bg-secondary border-t border-white/5 pt-[clamp(48px,7vw,96px)] px-[clamp(16px,4vw,80px)] pb-0"
        >
            <div className="max-w-[1280px] mx-auto">
                {/* ── Top Row: Brand + Links ── */}
                <div className="grid grid-cols-2 lg:grid-cols-5 gap-10 pb-16">
                    {/* Brand column */}
                    <div className="col-span-2 lg:col-span-1 flex flex-col gap-5">
                        {/* Logo */}
                        <a
                            href="/"
                            aria-label="NeuralOps Home"
                            className="inline-flex items-center gap-2.5 no-underline w-fit group"
                        >
                            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-forsythia to-saffron flex items-center justify-center shrink-0 shadow-[0_0_15px_rgba(255,200,1,0.3)] transition-transform duration-300 group-hover:scale-105">
                                <Icon name="cube-16-solid" size={18} color="var(--color-oceanic)" />
                            </div>
                            <span className="font-mono font-bold text-[1.1rem] text-text-primary tracking-tight">
                                Neural<span className="text-forsythia">Ops</span>
                            </span>
                        </a>

                        {/* Tagline */}
                        <p className="font-sans text-sm text-text-muted leading-relaxed m-0 max-w-[240px]">
                            AI-driven data automation for engineering teams that refuse to slow down.
                        </p>

                        {/* Social links */}
                        <div className="flex gap-2.5 mt-1">
                            {SOCIAL_LINKS.map(({ label, href, icon }) => (
                                <a
                                    key={label}
                                    href={href}
                                    aria-label={label}
                                    className="w-9 h-9 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center text-text-muted no-underline transition-all duration-200 hover:bg-forsythia/10 hover:border-forsythia/25 hover:text-forsythia"
                                >
                                    {icon}
                                </a>
                            ))}
                        </div>
                    </div>

                    {/* Link columns */}
                    {Object.entries(FOOTER_LINKS).map(([group, links]) => (
                        <div key={group} className="flex flex-col gap-4">
                            <h3 className="font-mono text-xs font-bold text-text-primary tracking-widest uppercase m-0">
                                {group}
                            </h3>
                            <ul className="list-none p-0 m-0 flex flex-col gap-2.5">
                                {links.map(({ label, href }) => (
                                    <li key={label}>
                                        <a
                                            href={href}
                                            onClick={(e) => handleNavClick(e, href)}
                                            className="font-sans text-sm text-text-muted no-underline transition-colors duration-200 inline-block hover:text-text-primary"
                                        >
                                            {label}
                                        </a>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>

                {/* ── Divider ── */}
                <div className="h-px bg-white/5" />

                {/* ── Bottom Row ── */}
                <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 py-6">
                    <p className="font-mono text-[0.78rem] text-text-muted m-0">
                        © {currentYear} NeuralOps, Inc. All rights reserved.
                    </p>

                    <div className="flex items-center gap-1.5">
                        <div className="w-1.5 h-1.5 rounded-full bg-green-500 shadow-[0_0_6px_#22c55e]" />
                        <span className="font-mono text-xs text-text-muted">
                            All systems operational
                        </span>
                    </div>
                </div>
            </div>
        </footer>
    )
}