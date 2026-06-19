import { useState } from 'react'
import { useTheme } from '../context/ThemeContext'
import Icon from './Icon'
import { personalInfo } from '../utils/data'

const navLinks = [
  { label: 'About',        id: 'about' },
  { label: 'Skills',       id: 'skills' },
  { label: 'Projects',     id: 'projects' },
  { label: 'Experience',   id: 'experience' },
  { label: 'Achievements', id: 'achievements' },
  { label: 'Contact',      id: 'contact' },
]

const Navbar = () => {
  const { isDark, toggleTheme } = useTheme()
  const [menuOpen, setMenuOpen] = useState(false)

  const scrollTo = id => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
    setMenuOpen(false)
  }

  return (
    <nav style={{
      position: 'sticky', top: 0, zIndex: 99, height: '60px',
      display: 'flex', alignItems: 'center',
      backgroundColor: isDark ? 'rgba(8,8,8,0.95)' : 'rgba(248,248,248,0.95)',
      borderBottom: '1px solid var(--border)',
      backdropFilter: 'blur(14px)',
      transition: 'background-color 0.3s ease, border-color 0.3s ease',
    }}>
      <div className="wrap" style={{ width: '100%', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>

        {/* Logo */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontWeight: 800, fontSize: '16px', letterSpacing: '-0.03em', color: 'var(--text)' }}>
          <span style={{ color: 'var(--green)' }}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="16 18 22 12 16 6" /><polyline points="8 6 2 12 8 18" />
            </svg>
          </span>
          Shobhit Jain
        </div>

        {/* Desktop nav links */}
        <div className="nav-links">
          {navLinks.map(({ label, id }) => (
            <button key={id} onClick={() => scrollTo(id)}
              style={{
                fontSize: '14px', color: 'var(--text2)', padding: '6px 12px',
                borderRadius: '5px', background: 'none', border: 'none',
                cursor: 'pointer', fontFamily: 'Inter, sans-serif',
                fontWeight: 500, transition: 'color 0.15s, background 0.15s',
              }}
              onMouseEnter={e => { e.target.style.color = 'var(--text)'; e.target.style.background = 'var(--bg3)' }}
              onMouseLeave={e => { e.target.style.color = 'var(--text2)'; e.target.style.background = 'transparent' }}
            >
              {label}
            </button>
          ))}
        </div>

        {/* Right */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <button onClick={toggleTheme} title="Toggle theme"
            style={{
              width: '34px', height: '34px', borderRadius: '6px',
              border: '1px solid var(--border2)', background: 'transparent',
              color: 'var(--text2)', cursor: 'pointer',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              transition: 'all 0.15s', flexShrink: 0,
            }}
            onMouseEnter={e => { e.currentTarget.style.color = 'var(--text)'; e.currentTarget.style.borderColor = 'var(--border3)' }}
            onMouseLeave={e => { e.currentTarget.style.color = 'var(--text2)'; e.currentTarget.style.borderColor = 'var(--border2)' }}
          >
            <Icon name={isDark ? 'sun' : 'moon'} size={16} />
          </button>

          <a href={personalInfo.resume} download
            style={{
              display: 'inline-flex', alignItems: 'center', gap: '6px',
              padding: '8px 14px', borderRadius: '6px',
              border: '1px solid var(--border2)', background: 'transparent',
              color: 'var(--text)', fontSize: '13px', fontWeight: 600,
              fontFamily: 'Inter, sans-serif', transition: 'all 0.15s', textDecoration: 'none',
            }}
            onMouseEnter={e => { e.currentTarget.style.borderColor = 'var(--border3)'; e.currentTarget.style.background = 'var(--bg3)' }}
            onMouseLeave={e => { e.currentTarget.style.borderColor = 'var(--border2)'; e.currentTarget.style.background = 'transparent' }}
          >
            <Icon name="download" size={13} /> <span className="nav-resume-text">Resume</span>
          </a>

          {/* Mobile menu toggle — only visible below md breakpoint */}
          <button onClick={() => setMenuOpen(!menuOpen)}
            className="mobile-menu-btn"
            style={{
              width: '34px', height: '34px', borderRadius: '6px',
              border: '1px solid var(--border2)', background: 'transparent',
              color: 'var(--text)', cursor: 'pointer',
              alignItems: 'center', justifyContent: 'center', flexShrink: 0,
            }}
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              {menuOpen ? (
                <><line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" /></>
              ) : (
                <><line x1="3" y1="12" x2="21" y2="12" /><line x1="3" y1="6" x2="21" y2="6" /><line x1="3" y1="18" x2="21" y2="18" /></>
              )}
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile dropdown menu */}
      {menuOpen && (
        <div style={{
          position: 'absolute', top: '60px', left: 0, right: 0,
          background: 'var(--bg)', borderBottom: '1px solid var(--border)',
          display: 'flex', flexDirection: 'column', padding: '12px 24px',
        }}>
          {navLinks.map(({ label, id }) => (
            <button key={id} onClick={() => scrollTo(id)}
              style={{
                textAlign: 'left', fontSize: '15px', color: 'var(--text2)',
                padding: '12px 0', background: 'none', border: 'none',
                borderBottom: '1px solid var(--border)', cursor: 'pointer',
                fontFamily: 'Inter, sans-serif', fontWeight: 500,
              }}
            >
              {label}
            </button>
          ))}
        </div>
      )}

      <style>{`
        .mobile-menu-btn { display: flex; }
        @media (min-width: 768px) {
          .mobile-menu-btn { display: none !important; }
        }
      `}</style>
    </nav>
  )
}

export default Navbar
