'use client'
import { useEffect } from 'react'

interface AdZoneProps {
  zone: 0 | 1 | 2 | 3 | 4 | 5 | 6
  className?: string
}

const zoneConfig: Record<number, { width: number; height: number }> = {
  0: { width: 320, height: 50 },
  1: { width: 728, height: 90 },
  2: { width: 320, height: 50 },
  3: { width: 300, height: 250 },
  4: { width: 300, height: 250 },
  5: { width: 300, height: 250 },
  6: { width: 300, height: 600 },
}

export default function AdZone({ zone, className = '' }: AdZoneProps) {
  const cfg = zoneConfig[zone]

  useEffect(() => {
    try {
      // @ts-ignore
      ;(window.adsbygoogle = window.adsbygoogle || []).push({})
    } catch {}
  }, [])

  return (
    <div className={`flex justify-center items-center ${className}`}>
      <ins
        className="adsbygoogle"
        style={{ display: 'block', width: cfg.width, height: cfg.height }}
        data-ad-client="ca-pub-XXXXXXXXXX"
        data-ad-slot={`zone-${zone}`}
        data-ad-format="auto"
        data-full-width-responsive="true"
      />
    </div>
  )
}
