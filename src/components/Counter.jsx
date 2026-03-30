import { useRef } from 'react'
import { motion } from 'framer-motion'
import { useCounter } from '../hooks/hook.js'

export default function Counter() {
  const startDate = useRef(new Date('2020-06-06T00:00:00')).current
  const counter   = useCounter(startDate)

  const items = [
    { label: 'Days',    value: counter.days    },
    { label: 'Hours',   value: counter.hours   },
    { label: 'Minutes', value: counter.minutes },
    { label: 'Seconds', value: counter.seconds },
  ]

  return (
    <section style={{ padding: '110px 10vw', textAlign: 'center', background: '#faf8f5' }}>
      <p style={{ fontSize: '0.68rem', letterSpacing: '0.28em', color: '#b8a48a', fontFamily: "'Lato', sans-serif", textTransform: 'uppercase', marginBottom: 16 }}>
        TIME IN THIS HOME
      </p>
      <h2 style={{ fontSize: '3rem', fontWeight: 300, lineHeight: 1.15, marginBottom: 52, fontFamily: "'Cormorant Garamond', Georgia, serif" }}>
        Every Moment<br />Counts
      </h2>

      <div style={{ display: 'flex', justifyContent: 'center', gap: 28, flexWrap: 'wrap' }}>
        {items.map((c) => (
          <motion.div
            key={c.label}
            whileHover={{ y: -4 }}
            style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', width: 165, padding: '32px 20px', background: '#fff', border: '1px solid rgba(184,164,138,0.28)', borderRadius: 4 }}
          >
            <span style={{ fontSize: '3.6rem', fontWeight: 300, color: '#2c2c2c', lineHeight: 1, letterSpacing: '-0.02em', fontFamily: "'Cormorant Garamond', Georgia, serif" }}>
              {String(c.value).padStart(2, '0')}
            </span>
            <span style={{ fontSize: '0.65rem', letterSpacing: '0.24em', color: '#b8a48a', fontFamily: "'Lato', sans-serif", textTransform: 'uppercase', marginTop: 14 }}>
              {c.label}
            </span>
          </motion.div>
        ))}
      </div>

      <p style={{ marginTop: 32, fontSize: '0.75rem', letterSpacing: '0.18em', color: '#bbb', fontFamily: "'Lato', sans-serif", textTransform: 'uppercase' }}>
        Since June 6, 2020
      </p>
    </section>
  )
}