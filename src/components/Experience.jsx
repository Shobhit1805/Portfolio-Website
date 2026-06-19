import { motion } from 'framer-motion'
import SectionTag from './SectionTag'
import Icon from './Icon'
import { experience } from '../utils/data'

const Experience = () => (
  <section id="experience" style={{ padding: '56px 0', borderBottom: '1px solid var(--border)' }}>
    <div className="wrap">
      <SectionTag label="Experience" />
      <h2 style={{ fontSize: 'clamp(28px, 3.5vw, 34px)', fontWeight: 800, letterSpacing: '-0.04em', color: 'var(--text)', marginBottom: '24px' }}>
        Where I've contributed.
      </h2>

      {experience.map((exp, idx) => (
        <motion.div key={idx}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          style={{ border: '1px solid var(--border)', borderRadius: '10px', background: 'var(--bg2)', overflow: 'hidden' }}
        >
          <div className="grid-exp-card">
            {/* Left */}
            <div style={{ padding: '28px 30px', borderRight: '1px solid var(--border)' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '14px', marginBottom: '8px', flexWrap: 'wrap' }}>
                <div style={{
                  width: '40px', height: '40px', borderRadius: '9px',
                  background: 'var(--bg3)', border: '1px solid var(--border)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  color: 'var(--green)', flexShrink: 0,
                }}>
                  <Icon name="briefcase" size={18} />
                </div>
                <span style={{ fontSize: '21px', fontWeight: 800, letterSpacing: '-0.03em', color: 'var(--text)' }}>
                  {exp.role}
                </span>
              </div>

              <div style={{ fontSize: '14px', color: 'var(--green)', fontFamily: 'JetBrains Mono, monospace', fontWeight: 500, marginBottom: '4px' }}>
                {exp.org}
              </div>
              <div style={{ fontSize: '12px', color: 'var(--text3)', fontFamily: 'JetBrains Mono, monospace', marginBottom: '24px' }}>
                {exp.period}
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
                {exp.points.map((pt, i) => (
                  <div key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: '11px', fontSize: '14.5px', color: 'var(--text2)', lineHeight: 1.7 }}>
                    <span style={{ width: '6px', height: '6px', borderRadius: '50%', background: 'var(--green)', marginTop: '8px', flexShrink: 0 }} />
                    <span dangerouslySetInnerHTML={{
                      __html: pt
                        .replace(/40%/g, '<strong style="color:var(--text);font-weight:700">40%</strong>')
                        .replace(/React and TailwindCSS/g, '<strong style="color:var(--text);font-weight:700">React and TailwindCSS</strong>')
                        .replace(/responsive design/g, '<strong style="color:var(--text);font-weight:700">responsive design</strong>')
                    }} />
                  </div>
                ))}
              </div>
            </div>

            {/* Right */}
            <div style={{ padding: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'var(--bg3)' }}>
              <div style={{ width: '100%', background: 'var(--bg4)', border: '1px solid var(--border)', borderRadius: '9px', padding: '24px', textAlign: 'center' }}>
                <div style={{ fontSize: '30px', marginBottom: '14px' }}>🏢</div>
                <div style={{ fontSize: '15px', fontWeight: 700, color: 'var(--text)', marginBottom: '5px', letterSpacing: '-0.02em' }}>E-Cell IET DAVV</div>
                <div style={{ fontSize: '13px', color: 'var(--text2)', marginBottom: '16px' }}>Entrepreneurship Cell</div>
                <div style={{ display: 'flex', gap: '12px', justifyContent: 'center' }}>
                  <a href={exp.liveUrl} target="_blank" rel="noopener noreferrer"
                    style={{ fontSize: '11px', fontFamily: 'JetBrains Mono, monospace', color: 'var(--green)', display: 'flex', alignItems: 'center', gap: '5px', textDecoration: 'none', transition: 'opacity 0.15s', fontWeight: 500 }}
                    onMouseEnter={e => e.currentTarget.style.opacity = '0.65'}
                    onMouseLeave={e => e.currentTarget.style.opacity = '1'}
                  >
                    <Icon name="externalLink" size={11} /> Live
                  </a>
                  <a href={exp.githubUrl} target="_blank" rel="noopener noreferrer"
                    style={{ fontSize: '11px', fontFamily: 'JetBrains Mono, monospace', color: 'var(--green)', display: 'flex', alignItems: 'center', gap: '5px', textDecoration: 'none', transition: 'opacity 0.15s', fontWeight: 500 }}
                    onMouseEnter={e => e.currentTarget.style.opacity = '0.65'}
                    onMouseLeave={e => e.currentTarget.style.opacity = '1'}
                  >
                    <Icon name="github" size={11} /> GitHub
                  </a>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      ))}
    </div>
  </section>
)

export default Experience
