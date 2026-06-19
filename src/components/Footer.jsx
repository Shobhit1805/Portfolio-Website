const Footer = () => (
  <footer style={{ padding: '24px 0', borderTop: '1px solid var(--border)', transition: 'border-color 0.3s' }}>
    <div className="wrap" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '8px' }}>
      <span style={{ fontSize: '12.5px', color: 'var(--text3)', fontFamily: 'JetBrains Mono, monospace' }}>
        © 2025 Shobhit Jain. All rights reserved.
      </span>
      {/* <span style={{ fontSize: '12.5px', color: 'var(--text3)', fontFamily: 'JetBrains Mono, monospace' }}>
        Built with ❤️ and lots of ☕
      </span> */}
    </div>
  </footer>
)

export default Footer
