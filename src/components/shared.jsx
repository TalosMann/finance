import { CAT_CLR } from '../constants.js'

export const CatDot = ({ cat, size = 8 }) => (
  <span style={{
    display: 'inline-block', width: size, height: size, borderRadius: '50%',
    background: CAT_CLR[cat] || '#94a3b8', marginRight: 6, flexShrink: 0, verticalAlign: 'middle'
  }} />
)

export const ChartTooltip = ({ active, payload, label, fmt }) => {
  if (!active || !payload?.length) return null
  return (
    <div style={{ background: '#0c1422', border: '1px solid #1a2c44', borderRadius: 10, padding: '10px 14px' }}>
      {label && <div style={{ fontSize: 12, color: '#7a8fa6', marginBottom: 6 }}>{label}</div>}
      {payload.map((p, i) => (
        <div key={i} style={{ color: p.color || p.fill, fontSize: 13, fontFamily: "'DM Mono', monospace" }}>
          {p.name}: {fmt ? fmt(p.value) : p.value}
        </div>
      ))}
    </div>
  )
}

export function Modal({ title, onClose, children }) {
  return (
    <div className="overlay" onClick={e => e.target === e.currentTarget && onClose()}>
      <div className="modal">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 22 }}>
          <div style={{ fontSize: 17, fontWeight: 700, color: '#dde6f0' }}>{title}</div>
          <button className="btn-g" onClick={onClose} style={{ padding: '4px 11px', fontSize: 15 }}>✕</button>
        </div>
        {children}
      </div>
    </div>
  )
}
