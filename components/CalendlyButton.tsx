import { CALENDAR } from '@/lib/site'

export default function CalendlyButton({ children, className }: {
  children: React.ReactNode
  className?: string
}) {
  return (
    <a href={CALENDAR} className={className}>
      {children}<span className="sr-only"> on Calendly</span>
    </a>
  )
}
