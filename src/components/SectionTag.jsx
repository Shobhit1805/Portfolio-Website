const SectionTag = ({ label }) => (
  <div style={{
    display: 'inline-flex',
    alignItems: 'center',
    gap: '8px',
    fontSize: '11.5px',
    fontFamily: 'JetBrains Mono, monospace',
    color: 'var(--green)',
    fontWeight: 600,
    letterSpacing: '0.12em',
    textTransform: 'uppercase',
    marginBottom: '14px',
  }}>
    <span style={{ fontSize: '6px' }}>●</span>
    {label}
  </div>
)

export default SectionTag
