// The two overlapping speech bubbles from Donna's logo. Where they overlap
// the colours multiply to green, as they do in the logo.
export default function Bubbles({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 520 300" className={className} aria-hidden="true" focusable="false">
      <path
        fill="#1A9B8E"
        d="M190 20c94 0 170 49 170 110s-76 110-170 110c-23 0-45-3-65-8L48 276l22-70C39 186 20 160 20 130 20 69 96 20 190 20z"
      />
      <path
        fill="#F7941D"
        style={{ mixBlendMode: 'multiply' }}
        d="M330 20c-94 0-170 49-170 110s76 110 170 110c23 0 45-3 65-8l77 44-22-70c31-20 50-46 50-76 0-61-76-110-170-110z"
      />
    </svg>
  )
}
