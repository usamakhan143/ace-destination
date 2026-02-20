import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { useLanguage } from '../context/LanguageContext'
import { flightsHotelsTranslations } from '../translations/flightsHotels'
import './FlightsHotels.css'

const FlightsHotels = () => {
  const { currentLanguage } = useLanguage()
  const translations = flightsHotelsTranslations[currentLanguage] || flightsHotelsTranslations.en
  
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
      title: translations.flightBooking,
      subtitle: translations.expertFlightAssistance,
      description: translations.flightBookingDesc,
      features: [
        translations.bestPriceGuarantee,
        translations.flexibleBookingOptions,
        translations.flightSupport247,
        translations.multiCityItineraries,
        translations.seatSelectionAssistance
      ],
      image: '/flight-booking.jpg',
      icon: 'fas fa-plane'
    },
    {
      id: 'hotel-reservations',
      title: translations.hotelReservations,
      subtitle: translations.handpickedAccommodations,
      description: translations.hotelReservationsDesc,
      features: [
        translations.curatedHotelSelection,
        translations.bestLocationGuarantee,
        translations.specialRatesDeals,
        translations.roomUpgradeOptions,
        translations.cancellationFlexibility
      ],
      image: '/hotel-reservation.jpg',
      icon: 'fas fa-hotel'
    },
    {
      id: 'airport-transfers',
      title: translations.airportTransfers,
      subtitle: translations.seamlessTransportation,
      description: translations.airportTransfersDesc,
      features: [
        translations.privateAndSharedOptions,
        translations.meetAndGreetService,
        translations.realTimeFlightMonitoring,
        translations.luggageAssistance,
        translations.multipleVehicleOptions
      ],
      image: '/airport-transfer.webp',
      icon: 'fas fa-car'
    },
    {
      id: 'custom-itinerary',
      title: translations.customItineraryPlanning,
      subtitle: translations.personalisedTravelPlans,
      description: translations.customItineraryDesc,
      features: [
        translations.personalisedRecommendations,
        translations.activityAndExperienceBookings,
        translations.restaurantReservations,
        translations.localGuideArrangements,
        translations.flexibleScheduling
      ],
      image: '/custom-planner.jpg',
      icon: 'fas fa-route'
    },
    {
      id: 'travel-insurance',
      title: translations.travelInsurance,
      subtitle: translations.comprehensiveProtection,
      description: translations.travelInsuranceDesc,
      features: [
        translations.medicalEmergencyCoverage,
        translations.tripCancellationProtection,
        translations.lostLuggageCoverage,
        translations.travelDelayCoverage,
        translations.emergencyAssistance247
      ],
      image: '/travel-insurance.jpg',
      icon: 'fas fa-shield-alt'
    },
    {
      id: 'visa-assistance',
      title: translations.visaAssistance,
      subtitle: translations.simplifiedVisaProcessing,
      description: translations.visaAssistanceDesc,
      features: [
        translations.visaRequirementAssessment,
        translations.documentPreparation,
        translations.applicationAssistance,
        translations.expeditedProcessing,
        translations.multiCountryCoordination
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
          <img src="/flights-hotels/complete-travel-agency-solutions.jpg" alt="Services" className="hero-image flights-hero-image" />
          <div className="hero-overlay"></div>
        </div>
        <div className="container">
          <div className="hero-content">
            <p className="hero-subtitle">{translations.ourServices}</p>
            <h1 className="hero-title">{translations.completeTravelSolutions}</h1>
            <p className="hero-description">
              {translations.heroDescription}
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
                    <span>{translations.getAQuote}</span>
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
            <h2>{translations.readyToPlan}</h2>
            <p>{translations.readyToPlanDesc}</p>
            <Link to="/get-quote" className="btn btn-primary btn-large">
              <span>{translations.getYourCustomQuote}</span>
              <i className="fas fa-arrow-right"></i>
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}

export default FlightsHotels
