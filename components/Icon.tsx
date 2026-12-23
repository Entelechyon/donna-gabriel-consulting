const paths = {
  arrow: 'M4 12h16m-6-6 6 6-6 6',
  external: 'M6 18 18 6M7 6h11v11',
  back: 'M20 12H4m6-6-6 6 6 6',
  chat: 'M4 4h16a1 1 0 0 1 1 1v11a1 1 0 0 1-1 1H10l-6 4v-4a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1Zm4 5h8m-8 4h4',
  training: 'M3 5q5-2 9 1 4-3 9-1v14q-5-2-9 1-4-3-9-1Zm9 1v14',
  workshop: 'M3 4h18v12H3ZM12 1v3m0 12v4m-4 2 4-3 4 3M7 12l3-3 3 2 4-4',
  mail: 'M3 5h18v14H3ZM3 6l9 7 9-7',
  photo: 'M3 5h18v14H3ZM3 16l5-5 4 4 3-3 6 6M16 9a1 1 0 1 1-2 0 1 1 0 1 1 2 0Z',
  calendar: 'M4 5h16v16H4ZM4 10h16M8 3v4m8-4v4M8 14h2m4 0h2m-8 3h2',
  print: 'M6 9V3h12v6M6 17H3V9h18v8h-3M6 14h12v7H6Zm11-2h1',
}

export default function Icon({ name, size = 20 }: { name: keyof typeof paths; size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true" className="shrink-0"
      stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" strokeLinecap="round" fill="none">
      <path d={paths[name]} />
    </svg>
  )
}
