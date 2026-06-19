import { motion } from 'framer-motion'
import Icon from './Icon'
import { personalInfo, heroStats } from '../utils/data'

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 22 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.55, delay, ease: [0.22, 1, 0.36, 1] },
})

const Hero = () => (
  <section style={{ padding: '40px 0 0', borderBottom: '1px solid var(--border)' }}>
    <div className="wrap">

      <div className="grid-hero" style={{ alignItems: 'flex-start' }}>

        {/* Left */}
        <div style={{ paddingBottom: '40px' }}>

          <motion.div {...fadeUp(0)} style={{
            display: 'inline-flex', alignItems: 'center', gap: '8px',
            fontSize: '12px', fontFamily: 'JetBrains Mono, monospace',
            color: 'var(--green)', marginBottom: '24px',
            padding: '6px 14px', border: '1px solid var(--green-border)',
            background: 'var(--green-dim)', borderRadius: '20px',
          }}>
            <span style={{ width: '6px', height: '6px', borderRadius: '50%', background: 'var(--green)', animation: 'blink 2.2s ease-in-out infinite', flexShrink: 0 }} />
            Software Developer · Open to Work
          </motion.div>

          <motion.div {...fadeUp(0.08)}>
            <h1 style={{
              fontSize: 'clamp(36px, 6vw, 62px)',
              fontWeight: 800,
              letterSpacing: '-0.04em',
              lineHeight: 1.08,
              color: 'var(--text)',
              marginBottom: '24px',
            }}>
              I build products.<br />
              <span style={{ color: 'var(--text2)', fontWeight: 700 }}>Frontend to backend,</span><br />
              <span style={{ color: 'var(--green)' }}>database to deployment.</span>
            </h1>
          </motion.div>

          <motion.p {...fadeUp(0.16)} style={{
            fontSize: 'clamp(15px, 1.8vw, 17px)', color: 'var(--text2)', lineHeight: 1.8,
            maxWidth: '540px', marginBottom: '32px',
          }}>
            Final-year IT student at IET DAVV, Indore. Strong in backend systems and REST APIs,
            comfortable across the full stack — React, Node.js, MongoDB, Express.js.
          </motion.p>

          <motion.div {...fadeUp(0.22)} style={{ display: 'flex', gap: '12px', marginBottom: '32px', flexWrap: 'wrap' }}>
            <button
              onClick={() => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })}
              style={{
                display: 'inline-flex', alignItems: 'center', gap: '8px',
                padding: '13px 24px', borderRadius: '7px',
                background: 'var(--green)', color: '#000',
                fontSize: '14px', fontWeight: 700,
                border: 'none', cursor: 'pointer',
                fontFamily: 'Inter, sans-serif', letterSpacing: '-0.01em',
                transition: 'opacity 0.15s',
              }}
              onMouseEnter={e => e.currentTarget.style.opacity = '0.85'}
              onMouseLeave={e => e.currentTarget.style.opacity = '1'}
            >
              View Projects <Icon name="arrowRight" size={15} />
            </button>
            <a
              href={personalInfo.resume} download
              style={{
                display: 'inline-flex', alignItems: 'center', gap: '8px',
                padding: '13px 24px', borderRadius: '7px',
                background: 'transparent', color: 'var(--text)',
                fontSize: '14px', fontWeight: 600,
                border: '1px solid var(--border2)', cursor: 'pointer',
                fontFamily: 'Inter, sans-serif', letterSpacing: '-0.01em',
                transition: 'all 0.15s', textDecoration: 'none',
              }}
              onMouseEnter={e => { e.currentTarget.style.borderColor = 'var(--border3)'; e.currentTarget.style.background = 'var(--bg3)' }}
              onMouseLeave={e => { e.currentTarget.style.borderColor = 'var(--border2)'; e.currentTarget.style.background = 'transparent' }}
            >
              <Icon name="download" size={14} /> Download Resume
            </a>
          </motion.div>

          <motion.div {...fadeUp(0.28)} style={{ display: 'flex', gap: '26px', flexWrap: 'wrap' }}>
            {[
              { href: personalInfo.links.github, icon: 'github', label: 'GitHub' },
              { href: personalInfo.links.linkedin, icon: 'linkedin', label: 'LinkedIn' },
              { href: personalInfo.links.email, icon: 'mail', label: 'Email' },
            ].map(({ href, icon, label }) => (
              <a key={label} href={href}
                target={href.startsWith('mailto') ? '_self' : '_blank'}
                rel="noopener noreferrer"
                style={{
                  display: 'flex', alignItems: 'center', gap: '8px',
                  fontSize: '14px', fontWeight: 600, color: 'var(--text2)',
                  transition: 'color 0.15s', textDecoration: 'none',
                }}
                onMouseEnter={e => e.currentTarget.style.color = 'var(--text)'}
                onMouseLeave={e => e.currentTarget.style.color = 'var(--text2)'}
              >
                <Icon name={icon} size={16} /> {label}
              </a>
            ))}
          </motion.div>
        </div>

        {/* Photo */}
        <motion.div
          initial={{ opacity: 0, scale: 0.97 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
          style={{ paddingBottom: '40px' }}
        >
          <img
            src={personalInfo.photo} alt="Shobhit Jain"
            style={{
              width: '100%', maxWidth: '320px', height: '340px',
              objectFit: 'cover', objectPosition: 'top center',
              borderRadius: '12px', border: '1px solid var(--border)',
              display: 'block', margin: '0 auto',
            }}
          />
        </motion.div>
      </div>

      {/* Stats bar */}
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
        className="grid-stats"
        style={{
          border: '1px solid var(--border)', borderRadius: '10px',
          background: 'var(--bg2)', overflow: 'hidden', marginBottom: '40px',
        }}
      >
        {heroStats.map(({ iconKey, value, label }, i) => (
          <div key={label}
            style={{
              padding: '22px 18px',
              borderRight: '1px solid var(--border)',
              borderBottom: '1px solid var(--border)',
              display: 'flex', alignItems: 'center', gap: '13px',
              transition: 'background 0.15s', cursor: 'default',
            }}
            onMouseEnter={e => e.currentTarget.style.background = 'var(--bg3)'}
            onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
          >
            <span style={{ color: 'var(--green)', flexShrink: 0 }}>
              <Icon name={iconKey} size={24} />
            </span>
            <div>
              <div style={{
                fontSize: '23px', fontFamily: 'JetBrains Mono, monospace',
                fontWeight: 700, color: 'var(--text)',
                letterSpacing: '-0.03em', lineHeight: 1, marginBottom: '6px',
              }}>{value}</div>
              <div style={{ fontSize: '12px', color: 'var(--text2)', lineHeight: 1.4, fontWeight: 500 }}>{label}</div>
            </div>
          </div>
        ))}
      </motion.div>
    </div>

    <style>{`
      .grid-stats > div:nth-child(5n) { border-right: none; }
      .grid-stats > div:nth-last-child(-n+5) { border-bottom: none; }
      @media (max-width: 1023px) {
        .grid-stats > div:nth-child(3n) { border-right: none; }
        .grid-stats > div:nth-last-child(-n+3) { border-bottom: none; }
      }
      @media (max-width: 639px) {
        .grid-stats > div:nth-child(2n) { border-right: none; }
        .grid-stats > div:nth-last-child(-n+2) { border-bottom: none; }
      }
    `}</style>
  </section>
)

export default Hero
