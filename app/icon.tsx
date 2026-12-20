import { ImageResponse } from 'next/og'
import { readFile } from 'node:fs/promises'
import { join } from 'node:path'

export const size = { width: 64, height: 64 }
export const contentType = 'image/png'

// Frame the existing speech-bubble mark above the wordmark, without redrawing it.
export default async function Icon() {
  const logo = await readFile(join(process.cwd(), 'public/images/DGC_logo_small.png'))
  return new ImageResponse(
    <div style={{ display: 'flex', width: 64, height: 64, background: 'white', overflow: 'hidden' }}>
      <img alt="" src={`data:image/png;base64,${logo.toString('base64')}`}
        width={142} height={100} style={{ position: 'absolute', top: 3, left: -39 }} />
    </div>,
    size,
  )
}
