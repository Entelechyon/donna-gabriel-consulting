import { ImageResponse } from 'next/og'
import { readFile } from 'node:fs/promises'
import { join } from 'node:path'

export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'
export const alt = 'Donna Gabriel Consulting — social and relationship training and events in Melbourne'

export default async function OpenGraphImage() {
  const logo = await readFile(join(process.cwd(), 'public/images/logo.png'))
  return new ImageResponse(
    <div style={{ display: 'flex', width: '100%', height: '100%', background: 'white', alignItems: 'center' }}>
      <img width={510} height={483} alt="" src={`data:image/png;base64,${logo.toString('base64')}`} />
      <div style={{
        display: 'flex', flexDirection: 'column', justifyContent: 'center',
        background: '#10635B', width: 690, height: 630, padding: 60, color: 'white',
      }}>
        <div style={{ fontSize: 61, fontWeight: 700 }}>Social and relationship training and events</div>
        <div style={{ display: 'flex', fontSize: 42, marginTop: 42, borderTop: '6px solid #F7941D', paddingTop: 26 }}>
          Melbourne
        </div>
      </div>
    </div>,
    size,
  )
}
