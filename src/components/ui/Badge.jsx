export default function Badge({ children, variant = 'default', className = '' }) {
  const baseClasses = 'inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-mono font-medium tracking-wide'
  
  const variantClasses = {
    default: 'bg-forsythia/10 text-forsythia border border-forsythia/20 shadow-[0_0_8px_rgba(255,200,1,0.1)]',
    saffron: 'bg-saffron/10 text-saffron border border-saffron/20 shadow-[0_0_8px_rgba(255,153,50,0.1)]',
    muted: 'bg-white/5 text-text-muted border border-white/10',
  }

  return (
    <span className={`${baseClasses} ${variantClasses[variant]} ${className}`}>
      {children}
    </span>
  )
}