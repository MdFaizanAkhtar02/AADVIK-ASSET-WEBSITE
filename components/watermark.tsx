'use client'

export function Watermark() {
  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden" style={{ zIndex: 50 }}>
      <div
        className="absolute font-sans font-medium whitespace-nowrap select-none"
        style={{
          top: '120px',
          left: '-60px',
          transform: 'rotate(-45deg)',
          fontSize: '56px',
          fontWeight: 'bold',
          lineHeight: '1',
          opacity: 0.015,
          letterSpacing: '1px',
          color: 'currentColor',
        }}
      >
        AADVIKASSET
      </div>
    </div>
  )
}
