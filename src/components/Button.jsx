import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'

export default function Button({ to, children, variant = 'gold', className = '' }) {
  return (
    <Link className={`button button-${variant} ${className}`} to={to}>
      <span>{children}</span>
      <ArrowUpRight size={17} strokeWidth={1.7} />
    </Link>
  )
}
