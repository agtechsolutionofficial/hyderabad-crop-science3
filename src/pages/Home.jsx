import { useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { ArrowRight, FlaskConical, Leaf, ShieldCheck, Sprout } from 'lucide-react'
import Button from '../components/Button'
import SectionHeading from '../components/SectionHeading'
import { products } from '../data/products'
import { galleryItems } from '../data/gallery'

gsap.registerPlugin(ScrollTrigger)

export default function Home() {
  const heroRef = useRef(null)
  const pageRef = useRef(null)

  useEffect(() => {
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduceMotion) return undefined

    const context = gsap.context(() => {
      gsap.to('.hero-image', { yPercent: 12, ease: 'none', scrollTrigger: { trigger: heroRef.current, start: 'top top', end: 'bottom top', scrub: true } })
      gsap.utils.toArray('.reveal', pageRef.current).forEach((element) => {
        gsap.from(element, {
          y: 28,
          duration: 0.75,
          ease: 'power3.out',
          immediateRender: false,
          scrollTrigger: { trigger: element, start: 'top 92%', once: true },
        })
      })
    }, pageRef)

    return () => context.revert()
  }, [])

  return (
    <div ref={pageRef}>
      <section className="home-hero" ref={heroRef}>
        <img className="hero-image" src="https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=2000&q=90" alt="Lush green agricultural landscape" />
        <div className="hero-overlay" />
        <div className="container hero-content">
          <motion.p initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.25 }} className="hero-kicker">Science in every season</motion.p>
          <motion.h1 initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.35, duration: 0.8 }}>Cultivating Progress.<br /><em>Empowering Agriculture.</em></motion.h1>
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.65 }} className="hero-description">Integrated crop science solutions that help growers build resilient fields and stronger harvests.</motion.p>
          <motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.75 }} className="hero-actions">
            <Button to="/products" variant="gold">Explore solutions</Button>
            <Button to="/about" variant="outline">Discover our story</Button>
          </motion.div>
        </div>
        <div className="hero-index"><span>01</span><i /><span>Hyderabad</span></div>
      </section>

      <section className="intro-section section">
        <div className="container intro-grid">
          <div className="intro-image reveal">
            <img src="https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?auto=format&fit=crop&w=1100&q=88" alt="Agricultural expert inspecting a healthy crop" />
            <div className="image-caption"><span>Field knowledge</span><strong>Built into every solution</strong></div>
          </div>
          <div className="intro-copy reveal">
            <SectionHeading eyebrow="About Hyderabad Crop Science" title="Where agricultural ambition meets scientific discipline." />
            <p>We combine rigorous research, careful manufacturing and practical field understanding to create crop care solutions for a changing agricultural world.</p>
            <p>Our work is grounded in a simple purpose: help farmers protect productivity while using resources more responsibly.</p>
            <Button to="/about" variant="dark">Our company</Button>
          </div>
        </div>
      </section>

      <section className="stats-section">
        <div className="container stats-grid">
          {[['06', 'Solution categories'], ['06', 'Illustrative product concepts'], ['05', 'Gallery themes'], ['360°', 'Crop-care perspective']].map(([value, label]) => (
            <div className="stat reveal" key={label}><strong>{value}</strong><span>{label}</span></div>
          ))}
        </div>
      </section>

      <section className="category-section section">
        <div className="container">
          <SectionHeading eyebrow="Our capabilities" title="Purpose-built crop solutions." copy="A connected portfolio created around crop needs, application demands and responsible stewardship." />
          <div className="category-grid">
            {[
              [Sprout, 'Crop Protection', 'Insecticides, fungicides and herbicides'],
              [FlaskConical, 'Plant Science', 'Growth and nutritional solutions'],
              [Leaf, 'Biologicals', 'Organic and bio-based approaches'],
              [ShieldCheck, 'Quality Systems', 'Consistent, controlled performance'],
            ].map(([Icon, title, copy]) => (
              <article className="category-card reveal" key={title}>
                <Icon size={32} strokeWidth={1.25} />
                <span>0{title.length % 4 + 1}</span>
                <h3>{title}</h3>
                <p>{copy}</p>
                <ArrowRight size={20} />
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="featured-section section">
        <div className="container">
          <div className="section-top">
            <SectionHeading eyebrow="Featured portfolio" title="Solutions for every growing stage." />
            <Button to="/products" variant="dark">View all products</Button>
          </div>
          <div className="product-feature-grid">
            {products.slice(0, 3).map((product, index) => (
              <article className="featured-product reveal" key={product.slug}>
                <div className="featured-product-image">
                  <img src={product.image} alt={product.name} />
                  <span>0{index + 1}</span>
                </div>
                <p className="product-category">{product.category}</p>
                <h3>{product.name}</h3>
                <p>{product.description}</p>
                <Button to={`/products/${product.slug}`} variant="text">View details</Button>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="research-section section">
        <div className="container research-grid">
          <div className="research-copy reveal">
            <SectionHeading eyebrow="Research & quality" title="Measured at every stage." copy="From formulation development to manufacturing controls, quality thinking defines how we work." light />
            <div className="research-list">
              <div><strong>01</strong><span>Evidence-led development</span></div>
              <div><strong>02</strong><span>Controlled manufacturing</span></div>
              <div><strong>03</strong><span>Responsible stewardship</span></div>
            </div>
          </div>
          <div className="research-image reveal">
            <img src="https://images.unsplash.com/photo-1532187863486-abf9dbad1b69?auto=format&fit=crop&w=1200&q=88" alt="Research scientist in a laboratory" />
          </div>
        </div>
      </section>

      <section className="manufacturing-section section">
        <div className="container manufacturing-grid">
          <div className="manufacturing-image reveal">
            <img src="https://images.pexels.com/photos/236705/pexels-photo-236705.jpeg?auto=compress&cs=tinysrgb&w=1200" alt="Spacious industrial manufacturing facility" />
            <span>Process-led production</span>
          </div>
          <div className="manufacturing-copy reveal">
            <SectionHeading eyebrow="Manufacturing capabilities" title="Consistency is built into the process." />
            <p>Reliable crop solutions depend on disciplined processes at every stage. Our manufacturing approach puts careful formulation, process control and product integrity at the centre of production.</p>
            <div className="manufacturing-points">
              <div><strong>01</strong><span>Formulation discipline</span></div>
              <div><strong>02</strong><span>Process consistency</span></div>
              <div><strong>03</strong><span>Responsible handling</span></div>
            </div>
          </div>
        </div>
      </section>

      <section className="story-section section">
        <div className="story-image"><img src="https://images.unsplash.com/photo-1625246333195-78d9c38ad449?auto=format&fit=crop&w=1800&q=88" alt="Farmer standing in a cultivated field" /></div>
        <div className="container story-content reveal">
          <SectionHeading eyebrow="For the grower" title="Better decisions begin with better understanding." copy="We listen to the realities of the field, then translate scientific knowledge into practical crop-care solutions." light />
          <Button to="/contact" variant="outline">Connect with us</Button>
        </div>
      </section>

      <section className="gallery-preview section">
        <div className="container">
          <div className="section-top">
            <SectionHeading eyebrow="Inside our world" title="Science in action." />
            <Button to="/gallery" variant="dark">Explore gallery</Button>
          </div>
          <div className="preview-grid">
            {galleryItems.slice(0, 3).map((item) => (
              <img className="reveal" key={item.src} src={item.src} alt={item.alt} />
            ))}
          </div>
        </div>
      </section>

      <section className="closing-cta">
        <div className="container closing-inner">
          <p>Start a conversation</p>
          <h2>Let’s grow what comes next.</h2>
          <Button to="/contact" variant="gold">Make an enquiry</Button>
        </div>
      </section>
    </div>
  )
}
