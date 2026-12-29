import { ImageResponse } from 'next/og'
import { site } from '@/content/site'

export function GET(req: Request) {
  const text = (new URL(req.url).searchParams.get('t') ?? site.title).slice(0, 110)
  return new ImageResponse(
    (
      <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', padding: 72, background: '#0e1211', color: '#f3f6f4' }}>
        <div style={{ display: 'flex', fontSize: 68, lineHeight: 1.12, letterSpacing: -2 }}>{text}</div>
        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 30 }}>
          <span>{site.name}</span>
          <span style={{ color: '#4fd08a' }}>abduldev.co</span>
        </div>
      </div>
    ),
    { width: 1200, height: 630, headers: { 'Cache-Control': 'public, max-age=31536000, immutable' } },
  )
}
