export default function SectionHeading({ eyebrow, title, copy, align = 'left', light = false }) {
  return (
    <header className={`section-heading ${align === 'center' ? 'center' : ''} ${light ? 'light' : ''}`}>
      {eyebrow && <p className="eyebrow">{eyebrow}</p>}
      <h2>{title}</h2>
      {copy && <p className="section-copy">{copy}</p>}
    </header>
  )
}
