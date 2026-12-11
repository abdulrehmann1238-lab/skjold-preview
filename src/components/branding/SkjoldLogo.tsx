import React from 'react'

interface SkjoldLogoProps {
  className?: string
  showWordmark?: boolean
  animate?: boolean
  size?: 'sm' | 'md' | 'lg'
}

export const SkjoldLogo: React.FC<SkjoldLogoProps> = ({
  className = '',
  showWordmark = true,
  animate = false,
  size = 'md',
}) => {
  const iconSize = size === 'sm' ? 24 : size === 'lg' ? 44 : 28
  const textSize = size === 'sm' ? 'text-base' : size === 'lg' ? 'text-2xl' : 'text-lg'

  return (
    <div className={`inline-flex items-center gap-2.5 select-none ${className}`}>
      <svg
        width={iconSize}
        height={iconSize}
        viewBox="0 0 36 36"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <path
          d="M18 3.5L6.5 8.2V17.4C6.5 24.8 11.4 30.8 18 32.8C24.6 30.8 29.5 24.8 29.5 17.4V8.2L18 3.5Z"
          stroke="#243D35"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className={animate ? 'animate-shield-draw' : ''}
        />
        <path
          d="M18 9.5L11.5 12.2V17.4C11.5 22.1 14.3 26.1 18 27.6C21.7 26.1 24.5 22.1 24.5 17.4V12.2L18 9.5Z"
          fill="#355849"
          fillOpacity="0.14"
        />
        <path
          d="M14.5 18.2L16.9 20.6L21.8 15.6"
          stroke="#355849"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
      {showWordmark && (
        <span className={`font-semibold tracking-[0.12em] text-[#243D35] ${textSize}`}>
          SKJOLD
        </span>
      )}
    </div>
  )
}
