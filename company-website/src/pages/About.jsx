import Footer from '../components/Footer.jsx'
import { ShieldIcon, ChartIcon, StarIcon } from '../components/Icons.jsx'

const About = () => {
  return (
    <>
      <section className="page-header">
        <div className="section-inner">
                                <span className="eyebrow">About</span>

          <h1>Making everyday learning simple</h1>
          <p>
            Brightly started with a small team who wanted an easier way to
            pick up new skills without the burnout that comes with long
            courses and cluttered apps.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="section-inner about-grid">
          <div className="about-card">
            <div className="icon-circle">
              <ChartIcon />
            </div>
            <h3>Our Mission</h3>
            <p>
              To make learning something people look forward to, by keeping
              every lesson short, clear, and genuinely useful.
            </p>
          </div>

          <div className="about-card">
            <div className="icon-circle">
              <StarIcon />
            </div>
            <h3>Our Vision</h3>
            <p>
              A world where anyone, anywhere, can build real skills in the
              small pockets of time they already have.
            </p>
          </div>

          <div className="about-card">
            <div className="icon-circle">
              <ShieldIcon />
            </div>
            <h3>Why Choose Us</h3>
            <p>
              We focus on clarity over clutter — simple design, honest
              progress tracking, and support from people who actually care.
            </p>
          </div>
        </div>
      </section>

      <section className="section why-section">
        <div className="section-inner why-inner">
          <div className="why-image">
            <img src="/images/about-team.jpg" alt="Team collaborating around a table" />
          </div>
          <div className="why-text">

            <h2>A small team, a simple goal</h2>
            <p>
              We're a small, focused team of designers, teachers, and
              engineers. Every feature we build starts with one question:
              does this make learning easier, or just busier? If the answer
              is the latter, we leave it out.
            </p>
            <ul className="why-list">
              <li>Clear, jargon-free lessons</li>
              <li>Built with feedback from real learners</li>
              <li>Constantly improved, never bloated</li>
            </ul>
          </div>
        </div>
      </section>

      <Footer />
    </>
  )
}

export default About
