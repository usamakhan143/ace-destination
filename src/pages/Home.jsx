import { useState, useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import { packagesData } from '../data/packagesData'
import './Home.css'

const Home = () => {
  const [currentSlide, setCurrentSlide] = useState(0)
  const [packagesCurrentIndex, setPackagesCurrentIndex] = useState(0)
  const [cardsPerView, setCardsPerView] = useState(4)
  const packagesCarouselRef = useRef(null)

  // Use first 8 packages from shared data
  const featuredPackages = packagesData.slice(0, 8).map(pkg => ({
    id: pkg.id,
    slug: pkg.slug,
    title: pkg.title,
    destination: pkg.destination,
    duration: pkg.duration,
    price: pkg.price,
    priceType: pkg.priceType,
    description: pkg.shortDescription || pkg.description,
    category: pkg.category,
    image: pkg.image || pkg.featuredImage
  }))

  /* Old featuredPackages array - now using shared data
  const featuredPackages = [
    {
      id: 1,
      title: 'Honeymoon in Maldives',
      destination: 'Maldives',
      duration: '7 nights / 8 days',
      price: '£2,150',
      priceType: 'per person',
      description: 'Experience ultimate luxury at a premium overwater villa resort with private infinity pools, romantic candlelit dinners on the beach, world-class snorkeling in crystal-clear waters, and exclusive spa treatments.',
      category: 'Romantic',
      image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800&q=80',
      rating: 4.8,
      reviews: 1247,
      isBestSeller: true,
      features: ['Free Cancellation', 'Breakfast Included', 'Airport Transfer'],
      originalPrice: '£2,450',
      photoCount: 5
    },
    {
      id: 2,
      title: 'Family Adventure in Thailand',
      destination: 'Thailand',
      duration: '10 nights / 11 days',
      price: '£1,800',
      priceType: '/adult, £1,200/child',
      description: 'Discover Thailand\'s vibrant culture with expert-guided city tours through Bangkok and Chiang Mai, an unforgettable visit to an ethical elephant sanctuary, and relaxing beach activities in Phuket for the whole family.',
      category: 'Family',
      image: 'https://images.unsplash.com/photo-1552465011-b4e21bf6e79a?w=800&q=80',
      rating: 4.6,
      reviews: 892,
      isBestSeller: true,
      features: ['Free Cancellation', 'Breakfast Included', 'Family Friendly'],
      photoCount: 8
    },
    {
      id: 3,
      title: 'European Highlights Tour',
      destination: 'Paris, Rome, Barcelona',
      duration: '12 nights / 13 days',
      price: '£2,500',
      priceType: 'per person',
      description: 'Journey through Europe\'s most iconic destinations including Paris, Rome, Barcelona, and Amsterdam with guided tours of world-renowned museums, architectural marvels, and cultural landmarks.',
      category: 'Cultural',
      image: 'https://images.unsplash.com/photo-1488646953014-85cb44e25828?w=800&q=80',
      rating: 4.7,
      reviews: 2156,
      isBestSeller: false,
      features: ['Free Cancellation', 'Guided Tours', 'Museum Passes'],
      photoCount: 12
    },
    {
      id: 4,
      title: 'Luxury Dubai Getaway',
      destination: 'Dubai',
      duration: '5 nights / 6 days',
      price: '£1,950',
      priceType: 'per person',
      description: 'Indulge in 5-star luxury accommodations, thrilling desert safari adventures with camel rides and traditional entertainment, and breathtaking views from the world\'s tallest building, Burj Khalifa.',
      category: 'Luxury',
      image: 'https://images.unsplash.com/photo-1519904981063-b0cf448d479e?w=800&q=80',
      rating: 4.9,
      reviews: 634,
      isBestSeller: true,
      features: ['Free Cancellation', '5-Star Hotel', 'Desert Safari'],
      originalPrice: '£2,200',
      photoCount: 6
    },
    {
      id: 5,
      title: 'Island Escape to Bali',
      destination: 'Bali',
      duration: '7 nights / 8 days',
      price: '£1,750',
      priceType: 'per person',
      description: 'Escape to Bali\'s tropical paradise with visits to stunning rice terraces, pristine beaches perfect for relaxation, ancient temples, and luxurious beachfront resorts with infinity pools.',
      category: 'Beach',
      image: 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=800&q=80',
      rating: 4.5,
      reviews: 1023,
      isBestSeller: false,
      features: ['Free Cancellation', 'Beachfront Villa', 'Snorkeling'],
      photoCount: 7
    },
    {
      id: 6,
      title: 'African Safari Adventure',
      destination: 'Kenya & Tanzania',
      duration: '9 nights / 10 days',
      price: '£3,200',
      priceType: 'per person',
      description: 'Embark on an extraordinary African safari adventure staying at luxury lodges, enjoy thrilling game drives to spot the Big Five, and experience authentic wildlife encounters in Kenya and Tanzania.',
      category: 'Adventure',
      image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&q=80',
      rating: 4.9,
      reviews: 445,
      isBestSeller: true,
      features: ['Free Cancellation', 'Game Drives', 'Luxury Lodges'],
      photoCount: 10
    },
    {
      id: 7,
      title: 'Romantic Paris Retreat',
      destination: 'Paris, France',
      duration: '4 nights / 5 days',
      price: '£1,400',
      priceType: 'per person',
      description: 'Experience the romance of Paris with visits to the iconic Eiffel Tower, romantic Seine River cruises, world-class dining, and stays at luxury hotels in the heart of the City of Light.',
      category: 'Romantic',
      image: 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=800&q=80',
      rating: 4.6,
      reviews: 756,
      isBestSeller: false,
      features: ['Free Cancellation', 'Romantic Dinner', 'Seine Cruise'],
      photoCount: 5
    },
    {
      id: 8,
      title: 'Caribbean Cruise',
      destination: 'Caribbean Islands',
      duration: '7 nights / 8 days',
      price: '£2,000',
      priceType: 'per person',
      description: 'Set sail on an all-inclusive Caribbean cruise featuring multiple island excursions, gourmet dining, world-class entertainment, spa facilities, and endless activities for the entire family.',
      category: 'Cruise',
      image: 'https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=800&q=80',
      rating: 4.7,
      reviews: 1123,
      isBestSeller: true,
      features: ['All-Inclusive', 'Island Excursions', 'On-Board Entertainment'],
      photoCount: 9
    }
  ] */

  // Update cards per view based on screen size
  useEffect(() => {
    const updateCardsPerView = () => {
      const width = window.innerWidth
      const newCardsPerView = width <= 480 ? 1 : width <= 768 ? 2 : 4
      
      if (newCardsPerView !== cardsPerView) {
        setCardsPerView(newCardsPerView)
        setPackagesCurrentIndex(0) // Reset index when screen size changes
      }
    }

    updateCardsPerView()
    window.addEventListener('resize', updateCardsPerView)
    return () => window.removeEventListener('resize', updateCardsPerView)
  }, [cardsPerView])

  const maxPackagesIndex = Math.max(0, Math.ceil(featuredPackages.length / cardsPerView) - 1)

  const handleNextPackages = () => {
    setPackagesCurrentIndex((prev) => (prev >= maxPackagesIndex ? 0 : prev + 1))
  }

  const handlePrevPackages = () => {
    setPackagesCurrentIndex((prev) => (prev <= 0 ? maxPackagesIndex : prev - 1))
  }

  const formatReviewCount = (count) => {
    if (count >= 1000) {
      return `${(count / 1000).toFixed(1)}k reviews`
    }
    return `${count.toLocaleString()} reviews`
  }

  const renderStars = (rating) => {
    const fullStars = Math.floor(rating)
    const hasHalfStar = rating % 1 >= 0.5
    const emptyStars = 5 - fullStars - (hasHalfStar ? 1 : 0)
    
    return (
      <div className="star-rating">
        {[...Array(fullStars)].map((_, i) => (
          <i key={`full-${i}`} className="fas fa-star"></i>
        ))}
        {hasHalfStar && <i className="fas fa-star-half-alt"></i>}
        {[...Array(emptyStars)].map((_, i) => (
          <i key={`empty-${i}`} className="far fa-star"></i>
        ))}
      </div>
    )
  }

  const slides = [
    {
      type: 'image',
      src: 'https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?w=1920&q=80',
      title: 'Discover Paradise',
      subtitle: 'Your Journey, Our Expertise',
      description: 'Experience the world\'s most beautiful destinations with luxury travel packages tailored just for you.',
      buttonText: 'Explore Packages',
      buttonLink: '/travel-packages'
    },
    {
      type: 'image',
      src: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=1920&q=80',
      title: 'Luxury Travel Experiences',
      subtitle: 'Premium Destinations',
      description: 'From romantic getaways to family adventures, we craft unforgettable journeys that exceed expectations.',
      buttonText: 'View Destinations',
      buttonLink: '/destinations'
    },
    {
      type: 'image',
      src: 'https://images.unsplash.com/photo-1488646953014-85cb44e25828?w=1920&q=80',
      title: 'Adventure Awaits',
      subtitle: 'Explore the World',
      description: 'Join thousands of satisfied travelers who have discovered their dream destinations with ACE Destinations.',
      buttonText: 'Get a Quote',
      buttonLink: '/get-quote'
    },
    {
      type: 'video',
      src: 'https://videos.pexels.com/video-files/3045163/3045163-hd_1920_1080_30fps.mp4',
      title: 'Your Dream Vacation',
      subtitle: 'Start Planning Today',
      description: 'Let our expert travel consultants create the perfect itinerary for your next adventure.',
      buttonText: 'Contact Us',
      buttonLink: '/get-quote'
    }
  ]

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length)
    }, 6000) // Change slide every 6 seconds

    return () => clearInterval(timer)
  }, [slides.length])

  const goToSlide = (index) => {
    setCurrentSlide(index)
  }

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length)
  }

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length)
  }

  return (
    <div className="home">
      <section className="hero-slider">
        <div className="slider-container">
          {slides.map((slide, index) => (
            <div
              key={index}
              className={`slide ${index === currentSlide ? 'active' : ''}`}
            >
              <div className="slide-background">
                {slide.type === 'video' ? (
                  <video
                    src={slide.src}
                    autoPlay
                    loop
                    muted
                    playsInline
                    className="slide-media"
                  />
                ) : (
                  <img
                    src={slide.src}
                    alt={slide.title}
                    className="slide-media"
                  />
                )}
                <div className="slide-overlay"></div>
              </div>
              <div className="slide-content">
                <div className="container">
                  <div className="slide-content-wrapper">
                    <div className="slide-content-left">
                      <div className="slide-badge">
                        <i className="fas fa-star"></i>
                        <span>Premium Travel</span>
                      </div>
                      <p className="slide-subtitle">{slide.subtitle}</p>
                      <h1 className="slide-title">{slide.title}</h1>
                      <div className="slide-divider"></div>
                      <p className="slide-description">{slide.description}</p>
                      <div className="slide-actions">
                        <Link to={slide.buttonLink} className="btn btn-primary btn-large">
                          <span>{slide.buttonText}</span>
                          <i className="fas fa-arrow-right"></i>
                        </Link>
                        <Link to="/about" className="btn-link">
                          <span>Learn More</span>
                          <i className="fas fa-chevron-right"></i>
                        </Link>
                      </div>
                    </div>
                    <div className="slide-content-right">
                      <div className="slide-features">
                        <div className="feature-item">
                          <div className="feature-icon-wrapper">
                            <i className="fas fa-shield-alt"></i>
                          </div>
                          <div className="feature-content">
                            <h4>Secure Booking</h4>
                            <p>100% Protected Transactions</p>
                          </div>
                        </div>
                        <div className="feature-item">
                          <div className="feature-icon-wrapper">
                            <i className="fas fa-headset"></i>
                          </div>
                          <div className="feature-content">
                            <h4>24/7 Support</h4>
                            <p>Always Here to Help</p>
                          </div>
                        </div>
                        <div className="feature-item">
                          <div className="feature-icon-wrapper">
                            <i className="fas fa-award"></i>
                          </div>
                          <div className="feature-content">
                            <h4>Best Price</h4>
                            <p>Guaranteed Best Rates</p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
          
          {/* Navigation Arrows */}
          <button className="slider-arrow slider-arrow-prev" onClick={prevSlide}>
            <i className="fas fa-chevron-left"></i>
          </button>
          <button className="slider-arrow slider-arrow-next" onClick={nextSlide}>
            <i className="fas fa-chevron-right"></i>
          </button>

          {/* Dots Navigation */}
          <div className="slider-dots">
            {slides.map((_, index) => (
              <button
                key={index}
                className={`dot ${index === currentSlide ? 'active' : ''}`}
                onClick={() => goToSlide(index)}
                aria-label={`Go to slide ${index + 1}`}
              ></button>
            ))}
          </div>
        </div>
      </section>

      <section className="about-section">
        <div className="container">
          <div className="about-content">
            <div className="about-text">
              <p className="about-subtitle">About Us</p>
              <h2 className="section-title">Your Trusted Travel Partner</h2>
              <p className="about-description">
                At ACE Destinations, we are passionate about creating extraordinary travel experiences that exceed expectations. With years of expertise in the travel industry, we specialize in crafting personalized journeys that reflect your unique style and preferences.
              </p>
              <p className="about-description">
                Our team of travel experts works tirelessly to ensure every detail of your trip is perfectly planned, from luxury accommodations to seamless transportation. We believe that travel should be effortless, memorable, and truly transformative.
              </p>
              <p className="about-description">
                Whether you're seeking a romantic getaway, a family adventure, or a solo exploration, we're here to turn your travel dreams into reality. Trust us to handle every aspect of your journey with the care and attention you deserve.
              </p>
              <Link to="/about" className="btn btn-primary">
                Learn More <i className="fas fa-arrow-right"></i>
              </Link>
            </div>
            <div className="about-image">
              <img src="https://images.unsplash.com/photo-1488646953014-85cb44e25828?w=1200&q=80" alt="About ACE Destinations" />
            </div>
          </div>
        </div>
      </section>

      <section className="features">
        <div className="container">
          <div className="features-header">
            <p className="features-subtitle">Why Choose Us</p>
            <h2 className="section-title">ACE Destinations</h2>
            <div className="title-divider"></div>
            <p className="features-intro">
              Experience the difference of premium travel planning with our expert team
            </p>
          </div>
          <div className="features-grid">
            <div 
              className="feature-card"
              style={{backgroundImage: 'url(https://images.unsplash.com/photo-1436491865332-7a61a109cc05?w=800&q=80)'}}
            >
              <div className="feature-overlay"></div>
              <div className="feature-content-wrapper">
                <div className="feature-icon-wrapper">
                  <i className="fas fa-plane"></i>
                </div>
                <h3>Expert Planning</h3>
                <p>Customized itineraries designed by travel experts who understand your unique preferences and create seamless journeys tailored to your dreams.</p>
              </div>
            </div>
            <div 
              className="feature-card"
              style={{backgroundImage: 'url(https://images.unsplash.com/photo-1516026672322-bc52d61a55d5?w=800&q=80)'}}
            >
              <div className="feature-overlay"></div>
              <div className="feature-content-wrapper">
                <div className="feature-icon-wrapper">
                  <i className="fas fa-hotel"></i>
                </div>
                <h3>Luxury Accommodations</h3>
                <p>Handpicked hotels and resorts for your comfort. We personally vet every property to ensure it meets our high standards for luxury and service.</p>
              </div>
            </div>
            <div 
              className="feature-card"
              style={{backgroundImage: 'url(https://images.unsplash.com/photo-1488646953014-85cb44e25828?w=800&q=80)'}}
            >
              <div className="feature-overlay"></div>
              <div className="feature-content-wrapper">
                <div className="feature-icon-wrapper">
                  <i className="fas fa-globe-americas"></i>
                </div>
                <h3>Global Reach</h3>
                <p>Destinations across Europe, Asia, Africa, and more. Our extensive network allows us to craft experiences in over 50 countries worldwide.</p>
              </div>
            </div>
            <div 
              className="feature-card"
              style={{backgroundImage: 'url(https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800&q=80)'}}
            >
              <div className="feature-overlay"></div>
              <div className="feature-content-wrapper">
                <div className="feature-icon-wrapper">
                  <i className="fas fa-gem"></i>
                </div>
                <h3>Premium Service</h3>
                <p>24/7 support throughout your journey. Our dedicated team is always available to assist you, ensuring peace of mind from booking to return.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="packages-carousel-section">
        <div className="container">
          <div className="packages-carousel-header">
            <p className="packages-subtitle">Travel Packages</p>
            <h2 className="section-title">Featured Packages</h2>
            <div className="title-divider"></div>
            <p className="packages-intro">
              Discover our handpicked travel packages designed for unforgettable experiences
            </p>
          </div>
          <div className="packages-carousel-wrapper">
            <button className="carousel-arrow carousel-arrow-prev" onClick={handlePrevPackages}>
              <i className="fas fa-chevron-left"></i>
            </button>
            <div className="packages-carousel-container">
              <div 
                className="packages-carousel-track" 
                ref={packagesCarouselRef}
                style={{ 
                  transform: `translateX(calc(-${packagesCurrentIndex * (100 / cardsPerView)}% ${cardsPerView === 1 ? '' : `- ${packagesCurrentIndex * (cardsPerView === 2 ? 0.75 : 1.5)}rem`}))` 
                }}
              >
                {featuredPackages.map((pkg) => (
                  <Link key={pkg.id} to={`/travel-packages/${pkg.slug}`} className="package-card">
                    <div className="package-image-section">
                      <img src={pkg.image} alt={pkg.title} />
                    </div>
                    <div className="package-content-section">
                      <div className="package-meta-section">
                        <div className="package-meta-item">
                          <i className="fas fa-map-marker-alt"></i>
                          <span className="package-meta-text">{pkg.destination}</span>
                        </div>
                        <div className="package-meta-item">
                          <i className="fas fa-clock"></i>
                          <span className="package-meta-text">{pkg.duration}</span>
                        </div>
                      </div>
                      <h3 className="package-title">{pkg.title}</h3>
                      <p className="package-description">{pkg.description}</p>
                      <div className="package-footer">
                        <div className="package-price-section">
                          <span className="package-price-value">{pkg.price}</span>
                          <span className="package-price-type">{pkg.priceType}</span>
                        </div>
                        <div className="package-cta-button">
                          View Details
                        </div>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
            <button className="carousel-arrow carousel-arrow-next" onClick={handleNextPackages}>
              <i className="fas fa-chevron-right"></i>
            </button>
          </div>
          <div className="packages-carousel-cta">
            <Link to="/travel-packages" className="btn btn-primary">
              View All Packages <i className="fas fa-arrow-right"></i>
            </Link>
          </div>
        </div>
      </section>

      <section className="services-section">
        <div className="container">
          <div className="services-header">
            <p className="services-subtitle">Our Services</p>
            <h2 className="section-title">Complete Travel Solutions</h2>
            <div className="title-divider"></div>
            <p className="services-intro">
              From flight bookings to custom itineraries, we handle every aspect of your journey
            </p>
          </div>
          <div className="services-list">
            <div className="service-card">
              <div className="service-card-image">
                <img src="https://images.unsplash.com/photo-1436491865332-7a61a109cc05?w=1200&q=80" alt="Flight Booking" />
                <div className="service-card-overlay"></div>
              </div>
              <div className="service-card-content">
                <h3>Flight Booking</h3>
                <p>Find the best flights at competitive prices with our expert booking assistance and 24/7 support.</p>
                <div className="service-features">
                  <div className="service-feature">
                    <i className="fas fa-check"></i>
                    <span>Best price guarantee</span>
                  </div>
                  <div className="service-feature">
                    <i className="fas fa-check"></i>
                    <span>Flexible booking options</span>
                  </div>
                  <div className="service-feature">
                    <i className="fas fa-check"></i>
                    <span>Multi-city itineraries</span>
                  </div>
                </div>
                <Link to="/flights-hotels" className="service-view-btn">
                  View Details <i className="fas fa-arrow-right"></i>
                </Link>
              </div>
            </div>
            <div className="service-card">
              <div className="service-card-image">
                <img src="https://images.unsplash.com/photo-1516026672322-bc52d61a55d5?w=1200&q=80" alt="Hotel Reservations" />
                <div className="service-card-overlay"></div>
              </div>
              <div className="service-card-content">
                <h3>Hotel Reservations</h3>
                <p>Handpicked accommodations that match your preferences, from luxury resorts to boutique hotels.</p>
                <div className="service-features">
                  <div className="service-feature">
                    <i className="fas fa-check"></i>
                    <span>Curated selection</span>
                  </div>
                  <div className="service-feature">
                    <i className="fas fa-check"></i>
                    <span>Best location guarantee</span>
                  </div>
                  <div className="service-feature">
                    <i className="fas fa-check"></i>
                    <span>Special rates & deals</span>
                  </div>
                </div>
                <Link to="/flights-hotels" className="service-view-btn">
                  View Details <i className="fas fa-arrow-right"></i>
                </Link>
              </div>
            </div>
            <div className="service-card">
              <div className="service-card-image">
                <img src="https://images.unsplash.com/photo-1449824913935-59a10b8d2000?w=1200&q=80" alt="Airport Transfers" />
                <div className="service-card-overlay"></div>
              </div>
              <div className="service-card-content">
                <h3>Airport Transfers</h3>
                <p>Stress-free transportation to and from airports worldwide with meet and greet service.</p>
                <div className="service-features">
                  <div className="service-feature">
                    <i className="fas fa-check"></i>
                    <span>Private transfers</span>
                  </div>
                  <div className="service-feature">
                    <i className="fas fa-check"></i>
                    <span>Flight monitoring</span>
                  </div>
                  <div className="service-feature">
                    <i className="fas fa-check"></i>
                    <span>Luggage assistance</span>
                  </div>
                </div>
                <Link to="/flights-hotels" className="service-view-btn">
                  View Details <i className="fas fa-arrow-right"></i>
                </Link>
              </div>
            </div>
            <div className="service-card">
              <div className="service-card-image">
                <img src="https://images.unsplash.com/photo-1488646953014-85cb44e25828?w=1200&q=80" alt="Custom Itinerary" />
                <div className="service-card-overlay"></div>
              </div>
              <div className="service-card-content">
                <h3>Custom Itinerary</h3>
                <p>Personalized travel plans tailored to your interests, budget, and schedule by our experts.</p>
                <div className="service-features">
                  <div className="service-feature">
                    <i className="fas fa-check"></i>
                    <span>Personalized planning</span>
                  </div>
                  <div className="service-feature">
                    <i className="fas fa-check"></i>
                    <span>Activity bookings</span>
                  </div>
                  <div className="service-feature">
                    <i className="fas fa-check"></i>
                    <span>Local guide arrangements</span>
                  </div>
                </div>
                <Link to="/flights-hotels" className="service-view-btn">
                  View Details <i className="fas fa-arrow-right"></i>
                </Link>
              </div>
            </div>
          </div>
          <div className="services-cta">
            <Link to="/flights-hotels" className="btn btn-secondary">
              View All Services <i className="fas fa-arrow-right"></i>
            </Link>
          </div>
        </div>
      </section>

      <section className="destinations-preview">
        <div className="container">
          <div className="destinations-header">
            <p className="destinations-subtitle">Explore the World</p>
            <h2 className="section-title">Popular Destinations</h2>
            <div className="title-divider"></div>
          </div>
          <div className="destinations-rows">
            <div className="destinations-row">
              <Link to="/destinations/europe" className="destination-card destination-large">
                <div className="destination-image">
                  <img src="https://images.unsplash.com/photo-1488646953014-85cb44e25828?w=1200&q=80" alt="Europe" />
                  <div className="destination-overlay"></div>
                </div>
                <div className="destination-content">
                  <h3>Europe</h3>
                  <p>Historic cities, stunning architecture, and rich culture</p>
                  <span className="destination-link">Explore <i className="fas fa-arrow-right"></i></span>
                </div>
              </Link>
              <Link to="/destinations/asia" className="destination-card destination-medium">
                <div className="destination-image">
                  <img src="https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?w=1200&q=80" alt="Asia" />
                  <div className="destination-overlay"></div>
                </div>
                <div className="destination-content">
                  <h3>Asia</h3>
                  <p>Vibrant cultures and ancient traditions</p>
                  <span className="destination-link">Explore <i className="fas fa-arrow-right"></i></span>
                </div>
              </Link>
              <Link to="/destinations/middle-east" className="destination-card destination-medium">
                <div className="destination-image">
                  <img src="https://images.unsplash.com/photo-1519904981063-b0cf448d479e?w=1200&q=80" alt="Middle East" />
                  <div className="destination-overlay"></div>
                </div>
                <div className="destination-content">
                  <h3>Middle East</h3>
                  <p>Ancient history meets modern luxury</p>
                  <span className="destination-link">Explore <i className="fas fa-arrow-right"></i></span>
                </div>
              </Link>
            </div>
            <div className="destinations-row">
              <Link to="/destinations/africa" className="destination-card destination-medium">
                <div className="destination-image">
                  <img src="https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1200&q=80" alt="Africa" />
                  <div className="destination-overlay"></div>
                </div>
                <div className="destination-content">
                  <h3>Africa</h3>
                  <p>Wildlife safaris and natural wonders</p>
                  <span className="destination-link">Explore <i className="fas fa-arrow-right"></i></span>
                </div>
              </Link>
              <Link to="/destinations/usa" className="destination-card destination-medium">
                <div className="destination-image">
                  <img src="https://images.unsplash.com/photo-1501594907352-04cda38ebc29?w=1200&q=80" alt="USA" />
                  <div className="destination-overlay"></div>
                </div>
                <div className="destination-content">
                  <h3>USA</h3>
                  <p>Diverse landscapes and iconic cities</p>
                  <span className="destination-link">Explore <i className="fas fa-arrow-right"></i></span>
                </div>
              </Link>
              <Link to="/destinations/island-getaways" className="destination-card destination-large">
                <div className="destination-image">
                  <img src="https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=1200&q=80" alt="Island Getaways" />
                  <div className="destination-overlay"></div>
                </div>
                <div className="destination-content">
                  <h3>Island Getaways</h3>
                  <p>Pristine beaches and tropical paradise</p>
                  <span className="destination-link">Explore <i className="fas fa-arrow-right"></i></span>
                </div>
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="cta-section">
        <div className="container">
          <h2>Ready to Start Your Journey?</h2>
          <p>Let us create the perfect travel experience for you</p>
          <Link to="/get-quote" className="btn btn-primary btn-large">
            Get Your Custom Quote
          </Link>
        </div>
      </section>
    </div>
  )
}

export default Home

