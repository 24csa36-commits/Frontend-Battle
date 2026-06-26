export default function Button({
  children,
  variant = 'primary',
  size = 'md',
  className = '',
  ...props
}) {
  const baseClasses = 'inline-flex items-center justify-center gap-2 font-mono font-semibold rounded-lg transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forsythia focus-visible:ring-offset-2 focus-visible:ring-offset-bg-primary whitespace-nowrap active:scale-[0.98]'
  
  const sizeClasses = {
    sm: 'px-4 py-2 text-sm',
    md: 'px-6 py-3 text-[0.9rem]',
    lg: 'px-8 py-4 text-base',
  }

  const variantClasses = {
    primary: 'bg-forsythia text-oceanic hover:bg-saffron hover:-translate-y-px',
    secondary: 'bg-transparent text-forsythia border border-forsythia/80 hover:bg-forsythia/10 hover:border-forsythia hover:-translate-y-px',
    ghost: 'bg-transparent text-text-secondary border border-white/10 hover:border-white/30 hover:text-white hover:-translate-y-px hover:bg-white/5',
  }

  return (
    <button
      className={`${baseClasses} ${sizeClasses[size]} ${variantClasses[variant]} ${className}`}
      {...props}
    >
      {children}
    </button>
  )
}