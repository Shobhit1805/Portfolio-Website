import { motion } from 'framer-motion'
import SectionTag from './SectionTag'
import Icon from './Icon'
import { cpStats, platforms, achievements } from '../utils/data'

const CpAndAchievements = () => (
  <section id="achievements" style={{ padding: '56px 0', borderBottom: '1px solid var(--border)' }}>
    <div className="wrap">
      <div className="grid-2">

        {/* CP Box */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          style={{ border: '1px solid var(--border)', borderRadius: '10px', background: 'var(--bg2)', padding: '28px' }}
        >
          <SectionTag label="Competitive Programming" />
          <h2 style={{ fontSize: 'clamp(22px, 2.5vw, 26px)', fontWeight: 800, letterSpacing: '-0.035em', color: 'var(--text)', marginBottom: '22px' }}>
            Engineering by numbers.
          </h2>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(85px, 1fr))', gap: '18px', marginBottom: '24px' }}>
            {cpStats.map(({ value, label, iconKey }) => (
              <div key={label} style={{ display: 'flex', flexDirection: 'column', gap: '2px' }}>
                <div style={{ marginBottom: '9px', color: 'var(--green)' }}>
                  <Icon name={iconKey} size={22} />
                </div>
                <div style={{ fontSize: '22px', fontFamily: 'JetBrains Mono, monospace', fontWeight: 700, color: 'var(--text)', letterSpacing: '-0.03em', lineHeight: 1 }}>
                  {value}
                </div>
                <div style={{ fontSize: '12px', color: 'var(--text2)', lineHeight: 1.45, whiteSpace: 'pre-line', marginTop: '5px', fontWeight: 500 }}>
                  {label}
                </div>
              </div>
            ))}
          </div>

          <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
            {platforms.map(({ name, iconKey, url }) => (
              <a key={name} href={url} target="_blank" rel="noopener noreferrer"
                style={{
                  display: 'inline-flex', alignItems: 'center', gap: '6px',
                  padding: '7px 13px', border: '1px solid var(--border)', borderRadius: '5px',
                  fontSize: '12px', fontFamily: 'JetBrains Mono, monospace',
                  color: 'var(--text2)', background: 'var(--bg)', transition: 'all 0.15s', textDecoration: 'none',
                  fontWeight: 500,
                }}
                onMouseEnter={e => { e.currentTarget.style.borderColor = 'var(--border3)'; e.currentTarget.style.color = 'var(--text)' }}
                onMouseLeave={e => { e.currentTarget.style.borderColor = 'var(--border)'; e.currentTarget.style.color = 'var(--text2)' }}
              >
                <Icon name={iconKey} size={13} /> {name}
              </a>
            ))}
          </div>
        </motion.div>

        {/* Achievements Box */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
          style={{ border: '1px solid var(--border)', borderRadius: '10px', background: 'var(--bg2)', padding: '28px' }}
        >
          <SectionTag label="Achievements" />
          <h2 style={{ fontSize: 'clamp(22px, 2.5vw, 26px)', fontWeight: 800, letterSpacing: '-0.035em', color: 'var(--text)', marginBottom: '22px' }}>
            Competitive track record.
          </h2>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            {achievements.map(({ emoji, rank, event, venue, certUrl }) => (
              <div key={event}
                style={{
                  display: 'flex', alignItems: 'center', gap: '15px',
                  padding: '14px 16px', border: '1px solid var(--border)',
                  borderRadius: '8px', background: 'var(--bg)', transition: 'border-color 0.15s', cursor: 'default',
                }}
                onMouseEnter={e => e.currentTarget.style.borderColor = 'var(--border2)'}
                onMouseLeave={e => e.currentTarget.style.borderColor = 'var(--border)'}
              >
                <div style={{
                  width: '40px', height: '40px', borderRadius: '9px',
                  background: 'var(--bg3)', border: '1px solid var(--border)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  flexShrink: 0, fontSize: '18px',
                }}>
                  {emoji}
                </div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: '17px', fontWeight: 800, color: 'var(--green)', lineHeight: 1, letterSpacing: '-0.03em' }}>
                    {rank}
                  </div>
                  <div style={{ fontSize: '14px', fontWeight: 700, color: 'var(--text)', lineHeight: 1.3, marginTop: '3px' }}>
                    {event}
                  </div>
                  <div style={{ fontSize: '12px', color: 'var(--text2)', marginTop: '2px' }}>
                    {venue}
                  </div>
                </div>
                {/* {certUrl && (
                  <a href={certUrl} target="_blank" rel="noopener noreferrer"
                    style={{
                      fontSize: '10px', fontFamily: 'JetBrains Mono, monospace',
                      color: 'var(--green)', border: '1px solid var(--green-border)',
                      background: 'var(--green-dim)', padding: '4px 10px',
                      borderRadius: '4px', textDecoration: 'none', flexShrink: 0,
                      transition: 'opacity 0.15s', fontWeight: 600,
                    }}
                    onMouseEnter={e => e.currentTarget.style.opacity = '0.7'}
                    onMouseLeave={e => e.currentTarget.style.opacity = '1'}
                  >
                    Cert ↗
                  </a>
                )} */}
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  </section>
)

export default CpAndAchievements
