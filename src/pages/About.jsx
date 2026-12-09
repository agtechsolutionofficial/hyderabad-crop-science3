import { motion } from 'framer-motion'
import { Award, FlaskConical, Leaf, ShieldCheck } from 'lucide-react'
import Button from '../components/Button'
import SectionHeading from '../components/SectionHeading'

const timeline = [
  ['Foundation', 'A vision for scientific, dependable crop care'],
  ['Expansion', 'Broader capabilities across crop protection'],
  ['Innovation', 'Research-led product development'],
  ['Tomorrow', 'Responsible solutions for resilient agriculture'],
]

export default function About() {
  return (
    <>
      <header className="page-hero about-hero">
        <img src="https://images.unsplash.com/photo-1464226184884-fa280b87c399?auto=format&fit=crop&w=2000&q=88" alt="Rows of crops growing in the field" />
        <div className="page-hero-overlay" />
        <motion.div className="container page-hero-content" initial={{ opacity: 0, y: 25 }} animate={{ opacity: 1, y: 0 }}>
          <p className="eyebrow">Our company</p>
          <h1>Rooted in purpose.<br /><em>Driven by science.</em></h1>
        </motion.div>
      </header>

      <section className="section">
        <div className="container about-intro">
          <SectionHeading eyebrow="Who we are" title="A new generation of agricultural science." />
          <div className="about-lead">
            <p>Hyderabad Crop Science Pvt. Ltd. is dedicated to creating reliable, responsible and research-informed solutions for agriculture.</p>
          </div>
        </div>
        <div className="container about-story-grid">
          <img src="https://images.unsplash.com/photo-1589923188900-85dae523342b?auto=format&fit=crop&w=1000&q=88" alt="Farmer examining a crop" />
          <div>
            <p className="dropcap">Our approach begins with listening. Every field has a distinct set of conditions, every crop has a different story, and every grower expects solutions grounded in real needs.</p>
            <p>By bringing field insight together with laboratory discipline, we work to deliver crop-care solutions that support productivity, consistency and long-term agricultural resilience.</p>
          </div>
        </div>
      </section>

      <section className="timeline-section section">
        <div className="container">
          <SectionHeading eyebrow="Our journey" title="Progress, measured over seasons." light />
          <div className="timeline">
            {timeline.map(([year, text], index) => (
              <article key={year}>
                <span>0{index + 1}</span>
                <h3>{year}</h3>
                <p>{text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section values-section">
        <div className="container">
          <SectionHeading eyebrow="Purpose & principles" title="Guided by what matters." />
          <div className="values-grid">
            {[
              [Leaf, 'Vision', 'To contribute to a more productive and resilient agricultural future.'],
              [ShieldCheck, 'Mission', 'To deliver dependable crop science through responsible innovation.'],
              [Award, 'Integrity', 'To act with transparency, accountability and respect.'],
              [FlaskConical, 'Excellence', 'To uphold disciplined standards across every stage.'],
            ].map(([Icon, title, text]) => (
              <article key={title}><Icon size={29} strokeWidth={1.25} /><h3>{title}</h3><p>{text}</p></article>
            ))}
          </div>
        </div>
      </section>

      <section className="about-research section">
        <div className="container split-feature">
          <div>
            <SectionHeading eyebrow="Research & development" title="Insight before intervention." />
            <p>Our development philosophy brings together formulation knowledge, crop understanding and controlled evaluation. It is a process built for relevance—not shortcuts.</p>
            <ul className="check-list">
              <li>Application-focused development</li>
              <li>Quality-led formulation discipline</li>
              <li>Continuous process improvement</li>
            </ul>
          </div>
          <img src="https://images.unsplash.com/photo-1532187863486-abf9dbad1b69?auto=format&fit=crop&w=1100&q=88" alt="Scientist conducting laboratory research" />
        </div>
      </section>

      <section className="closing-cta">
        <div className="container closing-inner">
          <p>Build with us</p>
          <h2>Partnership is at the heart of progress.</h2>
          <Button to="/contact" variant="gold">Connect with our team</Button>
        </div>
      </section>
    </>
  )
}
