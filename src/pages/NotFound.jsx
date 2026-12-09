import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <section className="empty-page">
      <p className="eyebrow">404</p>
      <h1>This page could not be found.</h1>
      <Link to="/">Return home</Link>
    </section>
  )
}
