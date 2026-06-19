import { useState } from 'react'
import { motion } from 'framer-motion'
import SectionTag from './SectionTag'
import Icon from './Icon'
import { personalInfo } from '../utils/data'

const contactLinks = [
  { iconKey: 'mail',     label: 'Email',    value: 'shobhitj1805@gmail.com',             href: 'mailto:shobhitj1805@gmail.com' },
  { iconKey: 'phone',    label: 'Phone',    value: '+91 8815879819',                      href: 'tel:+918815879819' },
  { iconKey: 'location', label: 'Location', value: 'Indore, Madhya Pradesh, India',       href: null },
  { iconKey: 'linkedin', label: 'LinkedIn', value: 'linkedin.com/in/shobhit-jain1805',   href: 'https://www.linkedin.com/in/shobhit-jain1805/' },
  { iconKey: 'github',   label: 'GitHub',   value: 'github.com/Shobhit1805',             href: 'https://github.com/Shobhit1805' },
]

const inputStyle = {
  padding: '13px 16px', borderRadius: '6px',
  border: '1px solid var(--border)', background: 'var(--bg)',
  color: 'var(--text)', fontSize: '14px',
  fontFamily: 'Inter, sans-serif', outline: 'none',
  transition: 'border-color 0.15s', width: '100%',
}

const Contact = () => {
  const [form, setForm] = useState({ name: '', email: '', message: '' })

  const handleChange = e => setForm(prev => ({ ...prev, [e.target.name]: e.target.value }))

  const handleSubmit = () => {
    const { name, email, message } = form
    window.location.href = `mailto:shobhitj1805@gmail.com?subject=Portfolio Contact from ${name}&body=${encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n${message}`)}`
  }

  return (
    <section id="contact" style={{ padding: '56px 0' }}>
      <div className="wrap">
        <SectionTag label="Let's Build Something Meaningful" />
        <h2 style={{ fontSize: 'clamp(28px, 3.5vw, 34px)', fontWeight: 800, letterSpacing: '-0.04em', color: 'var(--text)', marginBottom: '24px' }}>
          Let's Connect.
        </h2>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="grid-contact"
          style={{
            border: '1px solid var(--border)', borderRadius: '10px',
            background: 'var(--bg2)', overflow: 'hidden',
          }}
        >
          {/* Left */}
          <div style={{ padding: '32px', borderBottom: '1px solid var(--border)' }}>
            <p style={{ fontSize: '15px', color: 'var(--text2)', lineHeight: 1.8, marginBottom: '30px', maxWidth: '360px' }}>
              I'm always open to discussing new projects, collaborations, or opportunities.
            </p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              {contactLinks.map(({ iconKey, label, value, href }) => (
                <div key={label} style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                  <span style={{ color: 'var(--green)', flexShrink: 0 }}>
                    <Icon name={iconKey} size={16} />
                  </span>
                  <div>
                    <div style={{ fontSize: '10px', fontFamily: 'JetBrains Mono, monospace', color: 'var(--text3)', letterSpacing: '0.08em', marginBottom: '2px' }}>
                      {label.toUpperCase()}
                    </div>
                    {href ? (
                      <a href={href}
                        target={href.startsWith('mailto') || href.startsWith('tel') ? '_self' : '_blank'}
                        rel="noopener noreferrer"
                        style={{ fontSize: '14.5px', color: 'var(--text)', fontWeight: 500, textDecoration: 'none', transition: 'color 0.15s' }}
                        onMouseEnter={e => e.currentTarget.style.color = 'var(--green)'}
                        onMouseLeave={e => e.currentTarget.style.color = 'var(--text)'}
                      >
                        {value}
                      </a>
                    ) : (
                      <span style={{ fontSize: '14.5px', color: 'var(--text)', fontWeight: 500 }}>{value}</span>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Form */}
          <div style={{ padding: '32px' }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
              {[
                { name: 'name',  placeholder: 'Name',  type: 'text' },
                { name: 'email', placeholder: 'Email', type: 'email' },
              ].map(({ name, placeholder, type }) => (
                <input key={name} type={type} name={name} placeholder={placeholder}
                  value={form[name]} onChange={handleChange}
                  style={inputStyle}
                  onFocus={e => e.target.style.borderColor = 'var(--border3)'}
                  onBlur={e => e.target.style.borderColor = 'var(--border)'}
                />
              ))}
              <textarea name="message" placeholder="Message" rows={4}
                value={form.message} onChange={handleChange}
                style={{ ...inputStyle, resize: 'vertical' }}
                onFocus={e => e.target.style.borderColor = 'var(--border3)'}
                onBlur={e => e.target.style.borderColor = 'var(--border)'}
              />
              <button onClick={handleSubmit}
                style={{
                  display: 'inline-flex', alignItems: 'center', gap: '8px',
                  padding: '13px 24px', borderRadius: '7px',
                  background: 'var(--green)', color: '#000',
                  fontSize: '14px', fontWeight: 700,
                  border: 'none', cursor: 'pointer',
                  fontFamily: 'Inter, sans-serif', transition: 'opacity 0.15s',
                  alignSelf: 'flex-start',
                }}
                onMouseEnter={e => e.currentTarget.style.opacity = '0.85'}
                onMouseLeave={e => e.currentTarget.style.opacity = '1'}
              >
                <Icon name="send" size={15} /> Send Message
              </button>
            </div>
          </div>
        </motion.div>
      </div>

      <style>{`
        @media (min-width: 768px) {
          .grid-contact > div:first-child { border-bottom: none !important; border-right: 1px solid var(--border); }
        }
      `}</style>
    </section>
  )
}

export default Contact
