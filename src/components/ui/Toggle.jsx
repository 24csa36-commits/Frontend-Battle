export default function Toggle({ checked, onChange, label }) {
  return (
    <button
      role="switch"
      aria-checked={checked}
      onClick={() => onChange(!checked)}
      className="group inline-flex items-center gap-2.5 bg-transparent border-none cursor-pointer p-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forsythia focus-visible:ring-offset-2 focus-visible:ring-offset-bg-primary rounded-md"
    >
      <span
        className={`relative inline-block w-11 h-6 rounded-full transition-colors duration-200 ${
          checked ? 'bg-forsythia shadow-[0_0_12px_rgba(255,200,1,0.3)]' : 'bg-white/15 group-hover:bg-white/25'
        }`}
      >
        <span
          className={`absolute top-[3px] w-[18px] h-[18px] rounded-full transition-all duration-200 shadow-sm ${
            checked 
              ? 'left-[23px] bg-oceanic' 
              : 'left-[3px] bg-text-muted group-hover:bg-text-secondary'
          }`}
        />
      </span>
      {label && (
        <span className={`font-mono text-[0.85rem] transition-colors duration-200 ${
          checked ? 'text-forsythia' : 'text-text-muted group-hover:text-text-primary'
        }`}>
          {label}
        </span>
      )}
    </button>
  )
}