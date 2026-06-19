import { motion } from 'framer-motion'
import SectionTag from './SectionTag'
import Icon from './Icon'
import { aboutPoints, expertise } from '../utils/data'

const expertiseIcons = ['terminal', 'database', 'monitor', 'globe', 'tool', 'cpu']

const About = () => (
  <section id="about" style={{ padding: '56px 0', borderBottom: '1px solid var(--border)' }}>
    <div className="wrap">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="grid-about"
        style={{ border: '1px solid var(--border)', borderRadius: '10px', overflow: 'hidden' }}
      >
        {/* About col */}
        <div id="skills" style={{ padding: '32px', borderBottom: '1px solid var(--border)', background: 'var(--bg2)' }}>
          <SectionTag label="About Me" />
          <h2 style={{
            fontSize: 'clamp(28px, 3.5vw, 34px)', fontWeight: 800, letterSpacing: '-0.04em',
            lineHeight: 1.1, color: 'var(--text)', marginBottom: '18px',
          }}>
            Who I Am
          </h2>
          <p style={{ fontSize: '15px', color: 'var(--text2)', lineHeight: 1.85, marginBottom: '26px' }}>
            Final-year IT student at IET DAVV. I enjoy building scalable
            applications, designing backend systems, and solving algorithmic problems.
          </p>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
            {aboutPoints.map(point => (
              <div key={point} style={{ display: 'flex', alignItems: 'flex-start', gap: '11px', fontSize: '14.5px', color: 'var(--text)', fontWeight: 500, lineHeight: 1.6 }}>
                <span style={{ color: 'var(--green)', marginTop: '3px', flexShrink: 0 }}>
                  <Icon name="check" size={15} />
                </span>
                {point}
              </div>
            ))}
          </div>
        </div>

        {/* Expertise col */}
        <div style={{ padding: '32px', background: 'var(--bg2)' }}>
          <SectionTag label="Core Expertise" />
          <h2 style={{
            fontSize: 'clamp(28px, 3.5vw, 34px)', fontWeight: 800, letterSpacing: '-0.04em',
            color: 'var(--text)', marginBottom: '20px',
          }}>
            What I Work With
          </h2>
          <div className="grid-expertise">
            {expertise.map(({ title, tags }, idx) => (
              <motion.div key={title}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.3, delay: idx * 0.06 }}
                style={{
                  padding: '18px', border: '1px solid var(--border)', borderRadius: '8px',
                  background: 'var(--bg)', transition: 'background 0.15s, border-color 0.15s', cursor: 'default',
                }}
                onMouseEnter={e => { e.currentTarget.style.background = 'var(--bg3)'; e.currentTarget.style.borderColor = 'var(--border2)' }}
                onMouseLeave={e => { e.currentTarget.style.background = 'var(--bg)'; e.currentTarget.style.borderColor = 'var(--border)' }}
              >
                <div style={{
                  width: '34px', height: '34px', borderRadius: '7px',
                  background: 'var(--bg3)', border: '1px solid var(--border)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  marginBottom: '14px', color: 'var(--green)',
                }}>
                  <Icon name={expertiseIcons[idx]} size={16} />
                </div>
                <div style={{
                  fontSize: '15px', fontWeight: 700, marginBottom: '12px',
                  color: 'var(--text)', letterSpacing: '-0.02em',
                }}>
                  {title}
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                  {tags.map(tag => (
                    <span key={tag} style={{ fontSize: '13px', color: 'var(--text2)', fontWeight: 500 }}>{tag}</span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.div>
    </div>

    <style>{`
      @media (min-width: 900px) {
        .grid-about > div:first-child { border-bottom: none !important; border-right: 1px solid var(--border); }
      }
    `}</style>
  </section>
)

export default About
