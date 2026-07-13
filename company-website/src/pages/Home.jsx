import { Link } from 'react-router-dom'
import Footer from '../components/Footer.jsx'
import FeatureCard from '../components/FeatureCard.jsx'
import { BookIcon, RocketIcon, UsersIcon } from '../components/Icons.jsx'

const Home = () => {
  return (
    <>
      {/* Hero Banner */}
      <section className="hero">
        <div className="hero-inner">
          <div className="hero-text">
            <h1>Learn a little every day. Grow a lot every year.</h1>
            <p>
              Brightly gives you simple, bite-sized lessons and tools so you
              can build real skills without the overwhelm — a few minutes a
              day is all it takes.
            </p>
            <div className="hero-actions">
              <Link to="/contact" className="btn btn-primary">
                Get Started — It's Free
              </Link>
              <Link to="/services" className="btn btn-outline">
                See What We Offer
              </Link>
            </div>
          </div>
          <div className="hero-image">
            <img src="/images/hero-illustration.png" alt="Illustration of a person learning on a laptop" />
          </div>
        </div>
      </section>

      {/* Welcome Section */}
      <section className="section welcome-section">
        <div className="section-inner welcome-inner">
          <h2>Why people choose Brightly</h2>
          <p>
            We built Brightly around one idea: learning should feel light,
            not heavy. No long courses, no pressure — just clear, friendly
            steps that fit into your day and actually stick.
          </p>
        </div>
      </section>

      {/* Features Section */}
      <section className="section features-section">
        <div className="section-inner">
          <h2 className="section-title">What makes us different</h2>
          <div className="features-grid">
            <FeatureCard
              icon={<BookIcon />}
              title="Bite-Sized Lessons"
              description="Short, focused lessons that take just a few minutes, so it's easy to stay consistent."
            />
            <FeatureCard
              icon={<RocketIcon />}
              title="Track Your Progress"
              description="Simple, visual progress tracking keeps you motivated and shows how far you've come."
            />
            <FeatureCard
              icon={<UsersIcon />}
              title="Friendly Support"
              description="A helpful team and community are always nearby whenever you have a question."
            />
          </div>
        </div>
      </section>

      <Footer />
    </>
  )
}

export default Home
