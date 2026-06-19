import { useState } from 'react'
import { motion } from 'framer-motion'
import SectionTag from './SectionTag'
import Icon from './Icon'
import { projects } from '../utils/data'

const ProjectThumb = ({ image, emoji, name }) => {
  const [imgError, setImgError] = useState(false)

  if (image && !imgError) {
    return (
      <img
        src={image}
        alt={`${name} preview`}
        onError={() => setImgError(true)}
        style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
      />
    )
  }

  return (
    <div style={{
      width: '100%', height: '100%', display: 'flex',
      alignItems: 'center', justifyContent: 'center',
      fontSize: '40px', opacity: 0.3,
    }}>
      {emoji}
    </div>
  )
}

const ProjectCard = ({ project, delay }) => {
  const { name, featured, emoji, image, desc, tags, liveUrl, githubUrl } = project
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4, delay }}
      style={{
        border: '1px solid var(--border)', borderRadius: '10px',
        background: 'var(--bg2)', overflow: 'hidden', transition: 'border-color 0.15s',
      }}
      onMouseEnter={e => e.currentTarget.style.borderColor = 'var(--border2)'}
      onMouseLeave={e => e.currentTarget.style.borderColor = 'var(--border)'}
    >
      <div className="grid-project-card">
        {/* Thumb */}
        <div style={{
          background: 'var(--bg3)', borderRight: '1px solid var(--border)',
          minHeight: '180px',
        }}>
          <ProjectThumb image={image} emoji={emoji} name={name} />
        </div>

        {/* Info */}
        <div style={{ padding: '22px 24px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '12px', flexWrap: 'wrap' }}>
            <span style={{ fontSize: '20px', fontWeight: 800, letterSpacing: '-0.03em', color: 'var(--text)' }}>
              {name}
            </span>
          </div>

          <p style={{ fontSize: '14px', color: 'var(--text2)', lineHeight: 1.7, marginBottom: '16px' }}>
            {desc}
          </p>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px', marginBottom: '18px' }}>
            {tags.map(tag => (
              <span key={tag} style={{
                fontSize: '11px', fontFamily: 'JetBrains Mono, monospace',
                color: 'var(--text2)', padding: '4px 10px',
                border: '1px solid var(--border)', borderRadius: '4px', background: 'var(--bg)',
                fontWeight: 500,
              }}>
                {tag}
              </span>
            ))}
          </div>

          <div style={{ display: 'flex', gap: '18px' }}>
            {[
              { href: liveUrl, icon: 'externalLink', label: 'Live Demo' },
              { href: githubUrl, icon: 'github', label: 'GitHub' },
            ].map(({ href, icon, label }) => (
              <a key={label} href={href} target="_blank" rel="noopener noreferrer"
                style={{
                  display: 'flex', alignItems: 'center', gap: '6px',
                  fontSize: '13px', fontFamily: 'JetBrains Mono, monospace',
                  color: 'var(--green)', transition: 'opacity 0.15s', textDecoration: 'none',
                  fontWeight: 500,
                }}
                onMouseEnter={e => e.currentTarget.style.opacity = '0.65'}
                onMouseLeave={e => e.currentTarget.style.opacity = '1'}
              >
                <Icon name={icon} size={13} /> {label}
              </a>
            ))}
          </div>
        </div>
      </div>
    </motion.div>
  )
}

const Projects = () => (
  <section id="projects" style={{ padding: '56px 0', borderBottom: '1px solid var(--border)' }}>
    <div className="wrap">
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '8px', flexWrap: 'wrap', gap: '8px' }}>
        <SectionTag label="Featured Projects" />
        <a href="https://github.com/Shobhit1805" target="_blank" rel="noopener noreferrer"
          style={{ fontSize: '13px', fontFamily: 'JetBrains Mono, monospace', color: 'var(--green)', textDecoration: 'none', transition: 'opacity 0.15s', fontWeight: 500 }}
          onMouseEnter={e => e.currentTarget.style.opacity = '0.65'}
          onMouseLeave={e => e.currentTarget.style.opacity = '1'}
        >
          View all projects →
        </a>
      </div>

      <h2 style={{ fontSize: 'clamp(28px, 3.5vw, 34px)', fontWeight: 800, letterSpacing: '-0.04em', color: 'var(--text)', marginBottom: '24px' }}>
        Shipped, not just built.
      </h2>

      <div className="grid-2">
        {projects.map((project, i) => (
          <ProjectCard key={project.name} project={project} delay={i * 0.1} />
        ))}
      </div>
    </div>
  </section>
)

export default Projects
