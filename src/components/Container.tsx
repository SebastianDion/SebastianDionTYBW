import type { ReactNode } from 'react'

interface ContainerProps {
  children: ReactNode
  className?: string
}

export function Container({ children, className = '' }: ContainerProps) {
  return (
    <div className={`w-full mx-auto max-w-[1200px] px-5 sm:px-9 ${className}`}>
      {children}
    </div>
  )
}