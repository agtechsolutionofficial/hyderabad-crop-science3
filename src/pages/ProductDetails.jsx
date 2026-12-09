import { Link, useParams } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'
import Button from '../components/Button'
import SectionHeading from '../components/SectionHeading'
import { products } from '../data/products'

export default function ProductDetails() {
  const { slug } = useParams()
  const product = products.find((item) => item.slug === slug)

  if (!product) return <div className="empty-page"><h1>Product not found</h1><Link to="/products">Back to catalogue</Link></div>

  const related = products.filter((item) => item.category === product.category && item.slug !== product.slug)

  return (
    <>
      <section className="product-detail-hero">
        <div className="container">
          <Link className="back-link" to="/products"><ArrowLeft size={17} /> Back to catalogue</Link>
          <div className="detail-grid">
            <div className="detail-image"><img src={product.image} alt={product.name} /></div>
            <div className="detail-intro">
              <p className="eyebrow">{product.category}</p>
              <h1>{product.name}</h1>
              <p>{product.description}</p>
              <Button to="/contact" variant="dark">Enquire about this solution</Button>
            </div>
          </div>
        </div>
      </section>
      <section className="section detail-specs">
        <div className="container">
          <SectionHeading eyebrow="Product information" title="Technical overview." />
          <div className="spec-grid">
            <div><span>Composition</span><strong>{product.composition}</strong></div>
            <div><span>Formulation</span><strong>{product.formulation}</strong></div>
            <div><span>Packaging</span><strong>{product.packaging}</strong></div>
          </div>
          <div className="detail-use-grid">
            <div><h3>Recommended crops</h3><ul>{product.crops.map((crop) => <li key={crop}>{crop}</li>)}</ul></div>
            <div><h3>Application focus</h3><ul>{product.applications.map((application) => <li key={application}>{application}</li>)}</ul></div>
          </div>
          <p className="demo-note">Demo product information is for website presentation only. Consult official product literature and qualified professionals for approved crops, uses and application guidance.</p>
        </div>
      </section>
      {related.length > 0 && (
        <section className="section related-section">
          <div className="container">
            <SectionHeading eyebrow="Related solutions" title="Continue exploring." />
            <div className="related-grid">
              {related.map((item) => <Link key={item.slug} to={`/products/${item.slug}`}><img src={item.image} alt={item.name} /><h3>{item.name}</h3></Link>)}
            </div>
          </div>
        </section>
      )}
    </>
  )
}
