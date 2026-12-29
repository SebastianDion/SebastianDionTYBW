import { Container } from './Container'

export function Topbar() {
  return (
    <header className="relative z-10">
      <Container>
        <div className="flex flex-wrap items-baseline gap-x-3.5 gap-y-1 border-b border-line py-7">
          <span className="font-display text-[22px] font-bold tracking-[-0.025em] text-ink">
            Dion
          </span>
          <span className="text-[14px] font-semibold text-ink-muted">
            Software Engineer
          </span>
        </div>
      </Container>
    </header>
  )
}