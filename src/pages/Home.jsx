import { useState, useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import { packagesData } from '../data/packagesData'
import { useLanguage } from '../context/LanguageContext'
import { homeTranslations } from '../translations/home'
import './Home.css'

const Home = () => {
  const { currentLanguage, t } = useLanguage()
  const [currentSlide, setCurrentSlide] = useState(0)
  const [packagesCurrentIndex, setPackagesCurrentIndex] = useState(0)
  const [cardsPerView, setCardsPerView] = useState(4)
  const packagesCarouselRef = useRef(null)
  
  // Get translations
  const translations = homeTranslations[currentLanguage] || homeTranslations.en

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
      // Mobile: 1 card, Tablet: 2 cards, Desktop: 4 cards
      const newCardsPerView = width <= 768 ? 1 : width <= 968 ? 2 : 4
      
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
      src: '/main-slider/hero-main.jpg',
      title: translations.discoverParadise,
      subtitle: translations.yourJourneyOurExpertise,
      description: translations.discoverParadiseDesc,
      buttonText: translations.explorePackages,
      buttonLink: '/travel-packages'
    },
    {
      type: 'image',
      src: '/main-slider/hero2.jpg',
      title: translations.luxuryTravelExperiences,
      subtitle: translations.premiumDestinations,
      description: translations.luxuryTravelDesc,
      buttonText: translations.viewDestinations,
      buttonLink: '/destinations'
    },
    {
      type: 'image',
      src: '/main-slider/hero3.jpg',
      title: translations.adventureAwaits,
      subtitle: translations.exploreTheWorld,
      description: translations.adventureDesc,
      buttonText: translations.getAQuote,
      buttonLink: '/get-quote'
    }
  ]

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length)
    }, 6000) // Change slide every 6 seconds

    return () => clearInterval(timer)
  }, [slides.length])

  // Initialize Trustpilot widget for mobile when component mounts
  useEffect(() => {
    const initTrustpilot = () => {
      if (window.Trustpilot && window.Trustpilot.loadFromElement) {
        const widgetElement = document.querySelector('.trustpilot-mobile')
        if (widgetElement) {
          window.Trustpilot.loadFromElement(widgetElement, true)
        }
      }
    }

    // Try multiple times as script loads asynchronously
    initTrustpilot()
    const timeout1 = setTimeout(initTrustpilot, 500)
    const timeout2 = setTimeout(initTrustpilot, 1500)
    const timeout3 = setTimeout(initTrustpilot, 3000)

    return () => {
      clearTimeout(timeout1)
      clearTimeout(timeout2)
      clearTimeout(timeout3)
    }
  }, [])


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
                        <span>{translations.premiumTravel}</span>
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
                          <span>{translations.learnMore}</span>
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
                            <h4>{translations.secureBooking}</h4>
                            <p>{translations.secureBookingDesc}</p>
                          </div>
                        </div>
                        <div className="feature-item">
                          <div className="feature-icon-wrapper">
                            <i className="fas fa-headset"></i>
                          </div>
                          <div className="feature-content">
                            <h4>{translations.support247}</h4>
                            <p>{translations.support247Desc}</p>
                          </div>
                        </div>
                        <div className="feature-item">
                          <div className="feature-icon-wrapper">
                            <i className="fas fa-award"></i>
                          </div>
                          <div className="feature-content">
                            <h4>{translations.bestPrice}</h4>
                            <p>{translations.bestPriceDesc}</p>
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
              <p className="about-subtitle">{translations.aboutUs}</p>
              <h2 className="section-title">{translations.yourTrustedTravelPartner}</h2>
              <p className="about-description">
                {translations.aboutDesc1}
              </p>
              <p className="about-description">
                {translations.aboutDesc2}
              </p>
              <p className="about-description">
                {translations.aboutDesc3}
              </p>
              <Link to="/about" className="btn btn-primary">
                {translations.learnMore} <i className="fas fa-arrow-right"></i>
              </Link>
            </div>
            <div className="about-image">
              <img src="/your-trusted-travel-partner.jpg" alt="About ACE Destinations" />
            </div>
          </div>
        </div>
      </section>

      <section className="features">
        <div className="container">
          <div className="features-header">
            <p className="features-subtitle">{translations.whyChooseUs}</p>
            <h2 className="section-title">{translations.aceDestinations}</h2>
            <div className="title-divider"></div>
            <p className="features-intro">
              {translations.featuresIntro}
            </p>
          </div>
          <div className="features-grid">
            <div 
              className="feature-card"
              style={{backgroundImage: 'url(/expert-planning.webp)'}}
            >
              <div className="feature-overlay"></div>
              <div className="feature-content-wrapper">
                <div className="feature-icon-wrapper">
                  <i className="fas fa-plane"></i>
                </div>
                <h3>{translations.expertPlanning}</h3>
                <p>{translations.expertPlanningDesc}</p>
              </div>
            </div>
            <div 
              className="feature-card"
              style={{backgroundImage: 'url(/luxury-accommodations.webp)'}}
            >
              <div className="feature-overlay"></div>
              <div className="feature-content-wrapper">
                <div className="feature-icon-wrapper">
                  <i className="fas fa-hotel"></i>
                </div>
                <h3>{translations.luxuryAccommodations}</h3>
                <p>{translations.luxuryAccommodationsDesc}</p>
              </div>
            </div>
            <div 
              className="feature-card"
              style={{backgroundImage: 'url(/global-reach.jpg)'}}
            >
              <div className="feature-overlay"></div>
              <div className="feature-content-wrapper">
                <div className="feature-icon-wrapper">
                  <i className="fas fa-globe-americas"></i>
                </div>
                <h3>{translations.globalReach}</h3>
                <p>{translations.globalReachDesc}</p>
              </div>
            </div>
            <div 
              className="feature-card"
              style={{backgroundImage: 'url(/premium-service.webp)'}}
            >
              <div className="feature-overlay"></div>
              <div className="feature-content-wrapper">
                <div className="feature-icon-wrapper">
                  <i className="fas fa-gem"></i>
                </div>
                <h3>{translations.premiumService}</h3>
                <p>{translations.premiumServiceDesc}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="packages-carousel-section">
        <div className="container">
          <div className="packages-carousel-header">
            <p className="packages-subtitle">{translations.travelPackages}</p>
            <h2 className="section-title">{translations.featuredPackages}</h2>
            <div className="title-divider"></div>
            <p className="packages-intro">
              {translations.packagesIntro}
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
                          <span className="package-price-from">{translations.from}</span>
                          <span className="package-price-value">{pkg.price}</span>
                          <span className="package-price-type">{pkg.priceType}</span>
                        </div>
                        <div className="package-cta-button">
                          {translations.viewDetails}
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
              {translations.viewAllPackages} <i className="fas fa-arrow-right"></i>
            </Link>
          </div>
        </div>
      </section>

      <section className="services-section">
        <div className="container">
          <div className="services-header">
            <p className="services-subtitle">{translations.ourServices}</p>
            <h2 className="section-title">{translations.completeTravelSolutions}</h2>
            <div className="title-divider"></div>
            <p className="services-intro">
              {translations.servicesIntro}
            </p>
          </div>
          <div className="services-list">
            <div className="service-card">
              <div className="service-card-image">
                <img src="/flight-booking.jpg" alt="Flight Booking" />
                <div className="service-card-overlay"></div>
              </div>
              <div className="service-card-content">
                <h3>{translations.flightBooking}</h3>
                <p>{translations.flightBookingDesc}</p>
                <div className="service-features">
                  <div className="service-feature">
                    <i className="fas fa-check"></i>
                    <span>{translations.bestPriceGuarantee}</span>
                  </div>
                  <div className="service-feature">
                    <i className="fas fa-check"></i>
                    <span>{translations.flexibleBookingOptions}</span>
                  </div>
                  <div className="service-feature">
                    <i className="fas fa-check"></i>
                    <span>{translations.multiCityItineraries}</span>
                  </div>
                </div>
                <Link to="/flights-hotels" className="service-view-btn">
                  {translations.viewDetails} <i className="fas fa-arrow-right"></i>
                </Link>
              </div>
            </div>
            <div className="service-card">
              <div className="service-card-image">
                <img src="/hotel-reservation.jpg" alt="Hotel Reservations" />
                <div className="service-card-overlay"></div>
              </div>
              <div className="service-card-content">
                <h3>{translations.hotelReservations}</h3>
                <p>{translations.hotelReservationsDesc}</p>
                <div className="service-features">
                  <div className="service-feature">
                    <i className="fas fa-check"></i>
                    <span>{translations.curatedSelection}</span>
                  </div>
                  <div className="service-feature">
                    <i className="fas fa-check"></i>
                    <span>{translations.bestLocationGuarantee}</span>
                  </div>
                  <div className="service-feature">
                    <i className="fas fa-check"></i>
                    <span>{translations.specialRatesDeals}</span>
                  </div>
                </div>
                <Link to="/flights-hotels" className="service-view-btn">
                  {translations.viewDetails} <i className="fas fa-arrow-right"></i>
                </Link>
              </div>
            </div>
            <div className="service-card">
              <div className="service-card-image">
                <img src="/airport-transfer.webp" alt="Airport Transfers" />
                <div className="service-card-overlay"></div>
              </div>
              <div className="service-card-content">
                <h3>{translations.airportTransfers}</h3>
                <p>{translations.airportTransfersDesc}</p>
                <div className="service-features">
                  <div className="service-feature">
                    <i className="fas fa-check"></i>
                    <span>{translations.privateTransfers}</span>
                  </div>
                  <div className="service-feature">
                    <i className="fas fa-check"></i>
                    <span>{translations.flightMonitoring}</span>
                  </div>
                  <div className="service-feature">
                    <i className="fas fa-check"></i>
                    <span>{translations.luggageAssistance}</span>
                  </div>
                </div>
                <Link to="/flights-hotels" className="service-view-btn">
                  {translations.viewDetails} <i className="fas fa-arrow-right"></i>
                </Link>
              </div>
            </div>
            <div className="service-card">
              <div className="service-card-image">
                <img src="/custom-planner.jpg" alt="Custom Itinerary" />
                <div className="service-card-overlay"></div>
              </div>
              <div className="service-card-content">
                <h3>{translations.customItinerary}</h3>
                <p>{translations.customItineraryDesc}</p>
                <div className="service-features">
                  <div className="service-feature">
                    <i className="fas fa-check"></i>
                    <span>{translations.personalisedPlanning}</span>
                  </div>
                  <div className="service-feature">
                    <i className="fas fa-check"></i>
                    <span>{translations.activityBookings}</span>
                  </div>
                  <div className="service-feature">
                    <i className="fas fa-check"></i>
                    <span>{translations.localGuideArrangements}</span>
                  </div>
                </div>
                <Link to="/flights-hotels" className="service-view-btn">
                  {translations.viewDetails} <i className="fas fa-arrow-right"></i>
                </Link>
              </div>
            </div>
          </div>
          <div className="services-cta">
            <Link to="/flights-hotels" className="btn btn-secondary">
              {translations.viewAllServices} <i className="fas fa-arrow-right"></i>
            </Link>
          </div>
        </div>
      </section>

      <section className="destinations-preview">
        <div className="container">
          <div className="destinations-header">
            <p className="destinations-subtitle">{translations.exploreTheWorld}</p>
            <h2 className="section-title">{translations.popularDestinations}</h2>
            <div className="title-divider"></div>
          </div>
          <div className="destinations-rows">
            <div className="destinations-row">
              <Link to="/destinations/europe" className="destination-card destination-large">
                <div className="destination-image">
                  <img src="/popular-destinations/europe.jpg" alt="Europe" />
                  <div className="destination-overlay"></div>
                </div>
                <div className="destination-content">
                  <h3>{translations.europe}</h3>
                  <p>{translations.europeDesc}</p>
                  <span className="destination-link">{translations.explore} <i className="fas fa-arrow-right"></i></span>
                </div>
              </Link>
              <Link to="/destinations/asia" className="destination-card destination-medium">
                <div className="destination-image">
                  <img src="/popular-destinations/asia.jpg" alt="Asia" />
                  <div className="destination-overlay"></div>
                </div>
                <div className="destination-content">
                  <h3>{translations.asia}</h3>
                  <p>{translations.asiaDesc}</p>
                  <span className="destination-link">{translations.explore} <i className="fas fa-arrow-right"></i></span>
                </div>
              </Link>
              <Link to="/destinations/middle-east" className="destination-card destination-medium">
                <div className="destination-image">
                  <img src="/popular-destinations/middle-east.jpg" alt="Middle East" />
                  <div className="destination-overlay"></div>
                </div>
                <div className="destination-content">
                  <h3>{translations.middleEast}</h3>
                  <p>{translations.middleEastDesc}</p>
                  <span className="destination-link">{translations.explore} <i className="fas fa-arrow-right"></i></span>
                </div>
              </Link>
            </div>
            <div className="destinations-row">
              <Link to="/destinations/africa" className="destination-card destination-medium">
                <div className="destination-image">
                  <img src="/popular-destinations/africa.jpg" alt="Africa" />
                  <div className="destination-overlay"></div>
                </div>
                <div className="destination-content">
                  <h3>{translations.africa}</h3>
                  <p>{translations.africaDesc}</p>
                  <span className="destination-link">{translations.explore} <i className="fas fa-arrow-right"></i></span>
                </div>
              </Link>
              <Link to="/destinations/usa" className="destination-card destination-medium">
                <div className="destination-image">
                  <img src="/popular-destinations/usa-hero.jpg" alt="USA" />
                  <div className="destination-overlay"></div>
                </div>
                <div className="destination-content">
                  <h3>{translations.usa}</h3>
                  <p>{translations.usaDesc}</p>
                  <span className="destination-link">{translations.explore} <i className="fas fa-arrow-right"></i></span>
                </div>
              </Link>
              <Link to="/destinations/island-getaways" className="destination-card destination-large">
                <div className="destination-image">
                  <img src="/popular-destinations/island-gateway.png" alt="Island Getaways" />
                  <div className="destination-overlay"></div>
                </div>
                <div className="destination-content">
                  <h3>{translations.islandGetaways}</h3>
                  <p>{translations.islandGetawaysDesc}</p>
                  <span className="destination-link">{translations.explore} <i className="fas fa-arrow-right"></i></span>
                </div>
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="cta-section">
        <div className="container">
          <h2>{translations.readyToStart}</h2>
          <p>{translations.readyToStartDesc}</p>
          <Link to="/get-quote" className="btn btn-primary btn-large">
            {translations.getYourCustomQuote}
          </Link>
        </div>
      </section>

      {/* Mobile Trustpilot Widget */}
      <section className="trustpilot-mobile-section">
        <div className="container">
          <div className="trustpilot-mobile-wrapper">
            <h3>{translations.customerReviews}</h3>
            <div 
              className="trustpilot-widget trustpilot-mobile" 
              data-locale="en-US" 
              data-template-id="56278e9abfbbba0bdcd568bc" 
              data-businessunit-id="674da8d34a42bb5131de47ca" 
              data-style-height="52px" 
              data-style-width="100%" 
              data-token="d9db7bc9-a51b-47fc-b6d1-8f02aa592971"
            >
              <a href="https://www.trustpilot.com/review/ace-destinations.com" target="_blank" rel="noopener">Trustpilot</a>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Home

