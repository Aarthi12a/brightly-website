import Footer from '../components/Footer.jsx'
import ServiceCard from '../components/ServiceCard.jsx'
import { BookIcon, ChatIcon, ChartIcon, UsersIcon } from '../components/Icons.jsx'

const Services = () => {
  return (
    <>
      <section className="page-header">
        <div className="section-inner">
          <span className="eyebrow">Our Services</span>
          <h1>Everything you need to keep learning</h1>
          <p>
            Pick the tools that fit how you like to learn — mix and match,
            all included in one simple plan.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="section-inner">
          <div className="services-grid">
            <ServiceCard
              icon={<BookIcon />}
              title="Guided Lessons"
              description="Step-by-step lessons broken into small, easy wins you can finish on a coffee break."
            />
            <ServiceCard
              icon={<ChatIcon />}
              title="1-on-1 Support"
              description="Chat with a real mentor whenever you're stuck — no bots, no waiting days for a reply."
            />
            <ServiceCard
              icon={<ChartIcon />}
              title="Progress Tracking"
              description="See your streaks, milestones, and skill growth in one clean, easy-to-read dashboard."
            />
            <ServiceCard
              icon={<UsersIcon />}
              title="Community Groups"
              description="Join small groups of learners with similar goals to stay motivated and share wins."
            />
          </div>
        </div>
      </section>

      <Footer />
    </>
  )
}

export default Services
