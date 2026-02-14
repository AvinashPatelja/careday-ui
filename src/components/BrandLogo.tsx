interface BrandLogoProps {
  className?: string
  textClassName?: string
}

export default function BrandLogo({ className = '', textClassName = 'text-primary' }: BrandLogoProps) {
  return (
    <div className={`inline-flex items-center gap-3 ${className}`.trim()}>
      <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10">
        <svg
          aria-hidden="true"
          viewBox="0 0 32 32"
          className="h-7 w-7"
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
        >
          <path
            d="M16 28s-8.5-5.7-11-11.1C2.8 12.2 6.1 7 11.2 7c2 0 3.9 1 4.8 2.6C16.9 8 18.8 7 20.8 7 26 7 29.2 12.2 27 16.9 24.5 22.3 16 28 16 28Z"
            fill="#0ea5a4"
          />
          <path
            d="M16 9.6c1.1-1.6 2.7-2.6 4.8-2.6 5.2 0 8.4 5.2 6.2 9.9-.9 2-2.6 4.1-4.5 6"
            stroke="#0f766e"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="11.1" cy="13.2" r="1.2" fill="#ffffff" />
        </svg>
      </span>
      <div className={`leading-none ${textClassName}`.trim()}>
        <div className="text-2xl font-heading font-bold">CaringYou</div>
        <div className="text-[10px] font-semibold tracking-[0.18em] opacity-70">CARINGYOU.COM</div>
      </div>
    </div>
  )
}
