import { Link } from 'react-router-dom'
import './About.css'

const About = () => {
  return (
    <div className="about">
      <section className="about-hero">
        <div className="hero-background">
          <img 
            src="https://images.unsplash.com/photo-1488646953014-85cb44e25828?w=1600&q=80" 
            alt="Travel destination" 
            className="hero-image"
          />
          <div className="hero-overlay"></div>
        </div>
        <div className="container">
          <div className="hero-content">
            <p className="hero-subtitle">About Us</p>
            <h1 className="hero-title">Your Trusted Travel Partner</h1>
            <p className="hero-description">
              Discover the world with ACE Destinations. We craft unforgettable travel experiences tailored to your dreams.
            </p>
          </div>
        </div>
      </section>

      <section className="about-story-section">
        <div className="container">
          <div className="story-content">
            <div className="story-text">
              <p className="section-subtitle">Our Story</p>
              <h2 className="section-title">Transforming Travel Dreams Into Reality</h2>
              <div className="title-divider"></div>
              <p className="story-description">
                ACE Destinations was founded with a simple mission: to transform travel dreams into extraordinary experiences. We believe that every journey should be as unique as the traveler, and we're dedicated to crafting personalized adventures that exceed expectations.
              </p>
              <p className="story-description">
                With years of expertise in the travel industry, our team of passionate travel consultants has helped thousands of clients discover the world's most beautiful destinations. From romantic honeymoons in the Maldives to thrilling safaris in Africa, we've made it our business to know the best places, the finest accommodations, and the most memorable experiences.
              </p>
              <p className="story-description">
                Our commitment to excellence and attention to detail has earned us the trust of travelers worldwide. We understand that planning a trip can be overwhelming, which is why we handle every aspect of your journey with care and precision.
              </p>
            </div>
            <div className="story-image">
              <img 
                src="https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?w=1200&q=80" 
                alt="Travel experience" 
              />
            </div>
          </div>
        </div>
      </section>

      <section className="values-section">
        <div className="container">
          <div className="values-header">
            <p className="section-subtitle">Our Values</p>
            <h2 className="section-title">What Drives Us</h2>
            <div className="title-divider"></div>
            <p className="section-intro">
              The principles that guide every journey we create
            </p>
          </div>
          <div className="values-grid">
            <div 
              className="value-card"
              style={{backgroundImage: 'url(https://images.unsplash.com/photo-1436491865332-7a61a109cc05?w=800&q=80)'}}
            >
              <div className="value-overlay"></div>
              <div className="value-content-wrapper">
                <div className="value-icon-wrapper">
                  <i className="fas fa-bullseye"></i>
                </div>
                <h3>Excellence</h3>
                <p>We strive for perfection in every detail of your journey, ensuring each moment exceeds your expectations.</p>
              </div>
            </div>
            <div 
              className="value-card"
              style={{backgroundImage: 'url(https://images.unsplash.com/photo-1516026672322-bc52d61a55d5?w=800&q=80)'}}
            >
              <div className="value-overlay"></div>
              <div className="value-content-wrapper">
                <div className="value-icon-wrapper">
                  <i className="fas fa-handshake"></i>
                </div>
                <h3>Trust</h3>
                <p>Building lasting relationships through transparency, reliability, and unwavering commitment to your satisfaction.</p>
              </div>
            </div>
            <div 
              className="value-card"
              style={{backgroundImage: 'url(https://images.unsplash.com/photo-1488646953014-85cb44e25828?w=800&q=80)'}}
            >
              <div className="value-overlay"></div>
              <div className="value-content-wrapper">
                <div className="value-icon-wrapper">
                  <i className="fas fa-compass"></i>
                </div>
                <h3>Adventure</h3>
                <p>Inspiring you to explore new horizons, discover hidden gems, and create lasting memories that define your journey.</p>
              </div>
            </div>
            <div 
              className="value-card"
              style={{backgroundImage: 'url(https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800&q=80)'}}
            >
              <div className="value-overlay"></div>
              <div className="value-content-wrapper">
                <div className="value-icon-wrapper">
                  <i className="fas fa-gem"></i>
                </div>
                <h3>Luxury</h3>
                <p>Curating premium experiences that reflect your style and preferences, from boutique hotels to exclusive resorts.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="why-choose-section">
        <div className="container">
          <div className="why-choose-header">
            <p className="section-subtitle">Why Choose Us</p>
            <h2 className="section-title">Your Journey, Our Expertise</h2>
            <div className="title-divider"></div>
            <p className="section-intro">
              Experience the difference of premium travel planning with our expert team
            </p>
          </div>
          <div className="why-choose-grid">
            <div className="why-item">
              <h3>Expert Travel Planning</h3>
              <p>
                Our team of travel experts has extensive knowledge of destinations worldwide. We stay updated with the latest travel trends, visa requirements, and local insights to ensure your trip is seamless and enjoyable.
              </p>
            </div>
            <div className="why-item">
              <h3>Handpicked Accommodations</h3>
              <p>
                We personally vet every hotel, resort, and accommodation we recommend. From boutique hotels to luxury resorts, we ensure you stay in places that meet our high standards for comfort, service, and location.
              </p>
            </div>
            <div className="why-item">
              <h3>Custom Itineraries</h3>
              <p>
                No two travelers are the same, and neither should their trips be. We create fully customized itineraries tailored to your interests, budget, and travel style. Whether you're seeking adventure, relaxation, or cultural immersion, we've got you covered.
              </p>
            </div>
            <div className="why-item">
              <h3>24/7 Support</h3>
              <p>
                Travel can be unpredictable, but your peace of mind shouldn't be. Our support team is available around the clock to assist you before, during, and after your journey. We're here whenever you need us.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="commitment-section">
        <div className="container">
          <div className="commitment-content">
            <p className="section-subtitle">Our Commitment</p>
            <h2 className="section-title">Making Travel Accessible & Unforgettable</h2>
            <div className="title-divider"></div>
            <div className="commitment-text-wrapper">
              <p className="commitment-text">
                At ACE Destinations, we're committed to making travel accessible, enjoyable, and unforgettable. We understand that planning a trip can be overwhelming, which is why we handle all the details—from flight bookings and hotel reservations to airport transfers and custom itinerary planning.
              </p>
              <p className="commitment-text">
                Your satisfaction is our success. We measure our achievements not just by the number of trips we book, but by the smiles we create and the memories we help you build. Join us on a journey of discovery, and let us show you the world through our eyes.
              </p>
              <p className="commitment-text">
                With over a decade of experience, we've built partnerships with the finest hotels, airlines, and local operators worldwide. This network allows us to offer exclusive rates, priority bookings, and access to experiences that aren't available to the general public.
              </p>
            </div>
            <Link to="/get-quote" className="btn btn-primary btn-large">
              <span>Start Your Journey</span>
              <i className="fas fa-arrow-right"></i>
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}

export default About
