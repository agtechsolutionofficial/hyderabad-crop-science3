import { useEffect, useState } from 'react'
import { NavLink, Link } from 'react-router-dom'
import { ChevronDown, Menu, X } from 'lucide-react'
import { navigation } from '../data/navigation'
import { categories } from '../data/products'

function Brand() {
  return (
    <Link className="brand" to="/" aria-label="Hyderabad Crop Science home">
      <span className="brand-mark" aria-hidden="true">
        <svg viewBox="0 0 48 48">
          <path d="M24 43V20" />
          <path d="M24 28C15 27 9 22 8 13c9-1 14 4 16 15Z" />
          <path d="M24 22c9-1 15-6 16-15-9-1-14 4-16 15Z" />
        </svg>
      </span>
      <span className="brand-text">
        <strong>Hyderabad</strong>
        <small>Crop Science</small>
      </span>
    </Link>
  )
}

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [productsOpen, setProductsOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <>
      <div className="utility-bar">
        <div className="container utility-inner">
          <span>Science for sustainable agriculture</span>
          <span>Hyderabad, India</span>
        </div>
      </div>
      <nav className={`navbar ${scrolled ? 'scrolled' : ''}`} aria-label="Primary navigation">
        <div className="container nav-inner">
          <Brand />
          <div className={`nav-links ${open ? 'open' : ''}`}>
            {navigation.map((item) => item.label === 'Products' ? (
              <div className="nav-dropdown" key={item.to}>
                <button type="button" onClick={() => setProductsOpen((value) => !value)} aria-expanded={productsOpen}>
                  Products <ChevronDown size={14} />
                </button>
                {productsOpen && (
                  <div className="dropdown-panel">
                    {categories.filter((category) => category !== 'All').map((category) => (
                      <Link
                        key={category}
                        to={`/products?category=${encodeURIComponent(category)}`}
                        onClick={() => { setProductsOpen(false); setOpen(false) }}
                      >
                        {category}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ) : (
              <NavLink key={item.to} to={item.to} end={item.to === '/'}>{item.label}</NavLink>
            ))}
          </div>
          <Link className="nav-enquiry" to="/contact">Make an enquiry</Link>
          <button className="menu-button" type="button" onClick={() => setOpen((value) => !value)} aria-label="Toggle menu" aria-expanded={open}>
            {open ? <X /> : <Menu />}
          </button>
        </div>
      </nav>
    </>
  )
}
