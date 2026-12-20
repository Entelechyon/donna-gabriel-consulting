import { bookingLinks, conversations, type Conversation } from '@/lib/booking'
import { enquiryLink } from '@/lib/site'
import Icon from './Icon'

export default function BookingLink({ type, className = 'text-link', compact = false }: {
  type: Conversation
  className?: string
  compact?: boolean
}) {
  const info = conversations[type]
  const url = bookingLinks(process.env)[type]
  return (
    <a className={className} href={url || enquiryLink(info.title, info.request)}>
      {url ? (
        <>{compact ? 'Choose a time' : info.title}
          <span className="sr-only">{compact && ` to ${info.title[0].toLowerCase() + info.title.slice(1)}`} on Cal.com</span>
          <Icon name="external" size={18} />
        </>
      ) : (
        <><Icon name="mail" size={18} />{info.fallback}</>
      )}
    </a>
  )
}
