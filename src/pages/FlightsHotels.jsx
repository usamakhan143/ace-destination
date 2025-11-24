import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import './FlightsHotels.css'

const FlightsHotels = () => {
  useEffect(() => {
    // Handle hash navigation on mount and when hash changes
    const handleHashNavigation = () => {
      if (window.location.hash) {
        const hash = window.location.hash.substring(1)
        const element = document.getElementById(hash)
        if (element) {
          setTimeout(() => {
            const headerOffset = 100
            const elementPosition = element.getBoundingClientRect().top
            const offsetPosition = elementPosition + window.pageYOffset - headerOffset

            window.scrollTo({
              top: offsetPosition,
              behavior: 'smooth'
            })
          }, 100)
        }
      }
    }

    // Handle initial hash
    handleHashNavigation()

    // Handle hash changes
    window.addEventListener('hashchange', handleHashNavigation)

    return () => {
      window.removeEventListener('hashchange', handleHashNavigation)
    }
  }, [])
  const services = [
    {
      id: 'flight-booking',
      title: 'Flight Booking',
      subtitle: 'Expert Flight Assistance',
      description: 'Our expert team helps you find the best flights at competitive prices. We work with major airlines and travel partners to secure the most convenient routes and schedules for your journey.',
      features: [
        'Best price guarantee',
        'Flexible booking options',
        '24/7 flight support',
        'Multi-city itineraries',
        'Seat selection assistance'
      ],
      image: 'https://images.unsplash.com/photo-1436491865332-7a61a109cc05?w=1600&q=80',
      icon: 'fas fa-plane'
    },
    {
      id: 'hotel-reservations',
      title: 'Hotel Reservations',
      subtitle: 'Handpicked Accommodations',
      description: 'We handpick accommodations that match your preferences and budget. From luxury resorts to boutique hotels, we ensure you stay in comfort and style.',
      features: [
        'Curated hotel selection',
        'Best location guarantee',
        'Special rates & deals',
        'Room upgrade options',
        'Cancellation flexibility'
      ],
      image: 'https://images.unsplash.com/photo-1516026672322-bc52d61a55d5?w=1600&q=80',
      icon: 'fas fa-hotel'
    },
    {
      id: 'airport-transfers',
      title: 'Airport Transfers',
      subtitle: 'Seamless Transportation',
      description: 'Start and end your journey stress-free with our reliable airport transfer services. We arrange comfortable transportation to and from airports worldwide.',
      features: [
        'Private and shared options',
        'Meet and greet service',
        'Real-time flight monitoring',
        'Luggage assistance',
        'Multiple vehicle options'
      ],
      image: 'https://images.unsplash.com/photo-1449824913935-59a10b8d2000?w=1600&q=80',
      icon: 'fas fa-car'
    },
    {
      id: 'custom-itinerary',
      title: 'Custom Itinerary Planning',
      subtitle: 'Personalized Travel Plans',
      description: 'Let us create a personalized travel plan tailored to your interests, budget, and schedule. Our travel experts design unique experiences just for you.',
      features: [
        'Personalized recommendations',
        'Activity and experience bookings',
        'Restaurant reservations',
        'Local guide arrangements',
        'Flexible scheduling'
      ],
      image: 'https://images.unsplash.com/photo-1488646953014-85cb44e25828?w=1600&q=80',
      icon: 'fas fa-route'
    },
    {
      id: 'travel-insurance',
      title: 'Travel Insurance',
      subtitle: 'Comprehensive Protection',
      description: 'Protect your investment and travel with peace of mind. Our comprehensive travel insurance plans cover medical emergencies, trip cancellations, and lost luggage.',
      features: [
        'Medical emergency coverage',
        'Trip cancellation protection',
        'Lost luggage coverage',
        'Travel delay coverage',
        '24/7 emergency assistance'
      ],
      image: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=1600&q=80',
      icon: 'fas fa-shield-alt'
    },
    {
      id: 'visa-assistance',
      title: 'Visa Assistance',
      subtitle: 'Simplified Visa Processing',
      description: 'Navigate the complex world of visa requirements with ease. Our visa assistance service helps you understand requirements and prepare documentation.',
      features: [
        'Visa requirement assessment',
        'Document preparation',
        'Application assistance',
        'Expedited processing',
        'Multi-country coordination'
      ],
      image: 'https://images.unsplash.com/photo-1450101499163-c8848c66ca85?w=1600&q=80',
      icon: 'fas fa-passport'
    }
  ]

  return (
    <div className="flights-hotels">
      {/* Hero Section */}
      <section className="services-hero">
        <div className="hero-background">
          <img src="https://images.unsplash.com/photo-1436491865332-7a61a109cc05?w=1600&q=80" alt="Services" className="hero-image" />
          <div className="hero-overlay"></div>
        </div>
        <div className="container">
          <div className="hero-content">
            <p className="hero-subtitle">Our Services</p>
            <h1 className="hero-title">Complete Travel Solutions</h1>
            <p className="hero-description">
              From booking flights and hotels to arranging transfers and creating custom itineraries, 
              we handle every aspect of your journey with expertise and care.
            </p>
          </div>
        </div>
      </section>

      {/* Services Sections */}
      {services.map((service, index) => (
        <section id={service.id} key={service.id} className={`service-detail-section ${index % 2 === 0 ? 'service-section-left' : 'service-section-right'}`}>
          <div className="container">
            <div className={`service-detail-content ${index % 2 === 0 ? 'content-normal' : 'content-reverse'}`}>
              <div className="service-detail-image">
                <div className="service-image-wrapper">
                  <img src={service.image} alt={service.title} />
                  <div className="service-image-overlay"></div>
                </div>
              </div>
              <div className="service-detail-text">
                <div className="service-icon-wrapper">
                  <i className={service.icon}></i>
                </div>
                <p className="service-subtitle">{service.subtitle}</p>
                <h2 className="service-title">{service.title}</h2>
                <div className="title-divider"></div>
                <p className="service-description">{service.description}</p>
                <div className="service-features-grid">
                  {service.features.map((feature, idx) => (
                    <div key={idx} className="service-feature-item">
                      <i className="fas fa-check"></i>
                      <span>{feature}</span>
                    </div>
                  ))}
                </div>
                <div className="service-cta">
                  <Link to="/get-quote" className="btn btn-primary">
                    <span>Get a Quote</span>
                    <i className="fas fa-arrow-right"></i>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>
      ))}

      {/* Final CTA Section */}
      <section className="services-cta-section">
        <div className="container">
          <div className="cta-content">
            <h2>Ready to Plan Your Perfect Trip?</h2>
            <p>Contact our travel experts today and let us create an unforgettable journey tailored just for you</p>
            <Link to="/get-quote" className="btn btn-primary btn-large">
              <span>Get Your Custom Quote</span>
              <i className="fas fa-arrow-right"></i>
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}

export default FlightsHotels
