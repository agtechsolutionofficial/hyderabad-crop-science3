import { useMemo, useState } from 'react'
import { useSearchParams, Link } from 'react-router-dom'
import { Search } from 'lucide-react'
import SectionHeading from '../components/SectionHeading'
import { categories, products } from '../data/products'

export default function Products() {
  const [searchParams, setSearchParams] = useSearchParams()
  const initialCategory = searchParams.get('category') || 'All'
  const [category, setCategory] = useState(categories.includes(initialCategory) ? initialCategory : 'All')
  const [search, setSearch] = useState('')

  const visibleProducts = useMemo(() => products.filter((product) => {
    const categoryMatch = category === 'All' || product.category === category
    const searchMatch = `${product.name} ${product.category} ${product.description}`.toLowerCase().includes(search.trim().toLowerCase())
    return categoryMatch && searchMatch
  }), [category, search])

  function selectCategory(nextCategory) {
    setCategory(nextCategory)
    setSearchParams(nextCategory === 'All' ? {} : { category: nextCategory })
  }

  return (
    <>
      <header className="page-hero product-hero">
        <img src="https://images.unsplash.com/photo-1628352081506-83c43123ed6d?auto=format&fit=crop&w=2000&q=88" alt="Agricultural crop protection field" />
        <div className="page-hero-overlay" />
        <div className="container page-hero-content">
          <p className="eyebrow">Product portfolio</p>
          <h1>Science for<br /><em>every growing need.</em></h1>
        </div>
      </header>

      <section className="products-section section">
        <div className="container">
          <SectionHeading eyebrow="Our solutions" title="Explore the portfolio." />
          <div className="product-controls">
            <div className="category-tabs" role="tablist" aria-label="Product categories">
              {categories.map((item) => (
                <button key={item} type="button" className={category === item ? 'active' : ''} onClick={() => selectCategory(item)} role="tab" aria-selected={category === item}>{item}</button>
              ))}
            </div>
            <label className="search-box">
              <Search size={18} />
              <span className="sr-only">Search products</span>
              <input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search products" />
            </label>
          </div>
          <p className="results-count">{visibleProducts.length} solution{visibleProducts.length === 1 ? '' : 's'} found</p>
          {visibleProducts.length ? (
            <div className="product-grid">
              {visibleProducts.map((product) => (
                <article className="product-card" key={product.slug}>
                  <Link to={`/products/${product.slug}`} className="product-card-image">
                    <img src={product.image} alt={product.name} />
                    <span>View details</span>
                  </Link>
                  <div className="product-card-copy">
                    <p>{product.category}</p>
                    <h2>{product.name}</h2>
                    <span>{product.description}</span>
                    <Link to={`/products/${product.slug}`}>Discover solution <b>→</b></Link>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <div className="empty-state"><h2>No matching solutions</h2><p>Try another category or search term.</p></div>
          )}
        </div>
      </section>
    </>
  )
}
