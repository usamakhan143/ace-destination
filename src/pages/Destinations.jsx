import { useParams, Link } from 'react-router-dom'
import { useLanguage } from '../context/LanguageContext'
import { destinationsTranslations, getEuropeDestinationData, getAsiaDestinationData, getMiddleEastDestinationData, getAfricaDestinationData, getUSADestinationData, getIslandGetawaysDestinationData } from '../translations/destinations'
import './Destinations.css'

const Destinations = () => {
  const { region } = useParams()
  const { currentLanguage } = useLanguage()
  const translations = destinationsTranslations[currentLanguage] || destinationsTranslations.en

  // Get Europe destination data with translations
  const europeData = getEuropeDestinationData(currentLanguage)
  
  // Original country images (preserved)
  const europeCountryImages = [
    'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=800&q=80', // France
    'https://images.unsplash.com/photo-1515542622106-78bda8ba0e5b?w=800&q=80', // Italy
    '/destinations-page/europe/spain.webp', // Spain
    'https://images.unsplash.com/photo-1508009603885-50cf7c579365?w=800&q=80', // Greece
    'https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?w=800&q=80', // United Kingdom
    'https://images.unsplash.com/photo-1467269204594-9661b134dd2b?w=800&q=80', // Germany
    'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&q=80', // Switzerland
    '/destinations-page/europe/netherlands.avif' // Netherlands
  ]
  
  // Merge translated countries with original images
  const europeCountriesWithImages = europeData.countries.map((country, index) => ({
    ...country,
    image: europeCountryImages[index] || 'https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?w=800&q=80'
  }))

  // Get Asia destination data with translations
  const asiaData = getAsiaDestinationData(currentLanguage)
  
  // Original Asia country images (preserved)
  const asiaCountryImages = [
    'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?w=800&q=80', // Japan
    'https://images.unsplash.com/photo-1552465011-b4e21bf6e79a?w=800&q=80', // Thailand
    'https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=800&q=80', // Bali
    'https://images.unsplash.com/photo-1525625293386-3f8f99389edd?w=800&q=80', // Singapore
    'https://images.unsplash.com/photo-1528181304800-259b08848526?w=800&q=80', // Vietnam
    '/destinations-page/asia/south-korea.jpeg', // South Korea
    'https://images.unsplash.com/photo-1524492412937-b28074a5d7da?w=800&q=80', // India
    'https://images.unsplash.com/photo-1596422846543-75c6fc197f07?w=800&q=80' // Malaysia
  ]
  
  // Merge translated Asia countries with original images
  const asiaCountriesWithImages = asiaData.countries.map((country, index) => ({
    ...country,
    image: asiaCountryImages[index] || 'https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?w=800&q=80'
  }))

  // Get Middle East destination data with translations
  const middleEastData = getMiddleEastDestinationData(currentLanguage)
  
  // Original Middle East country images (preserved)
  const middleEastCountryImages = [
    '/destinations-page/middle-east/Dubai.jpg', // Dubai
    '/destinations-page/middle-east/Abu-Dhabi.jpg', // Abu Dhabi
    '/destinations-page/middle-east/Qatar.jpg', // Qatar
    '/destinations-page/middle-east/Jordan.jpg', // Jordan
    '/destinations-page/middle-east/Egypt.jpg', // Egypt
    '/destinations-page/middle-east/Turkey.jpg', // Turkey
    '/destinations-page/middle-east/Oman.jpg', // Oman
    '/destinations-page/middle-east/Qatar.jpg' // Bahrain
  ]
  
  // Merge translated Middle East countries with original images
  const middleEastCountriesWithImages = middleEastData.countries.map((country, index) => ({
    ...country,
    image: middleEastCountryImages[index] || 'https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?w=800&q=80'
  }))

  // Get Africa destination data with translations
  const africaData = getAfricaDestinationData(currentLanguage)
  
  // Original Africa country images (preserved)
  const africaCountryImages = [
    '/destinations-page/africa/Kenya.jpg', // Kenya
    '/destinations-page/africa/Tanzania.jpg', // Tanzania
    '/destinations-page/africa/South-Africa.jpg', // South Africa
    '/destinations-page/africa/Morocco.jpg', // Morocco
    '/destinations-page/africa/Egypt.jpg', // Egypt
    '/destinations-page/africa/Botswana.jpg', // Botswana
    '/destinations-page/africa/Namibia.jpg', // Namibia
    '/destinations-page/africa/Rwanda.jpg' // Rwanda
  ]
  
  // Merge translated Africa countries with original images
  const africaCountriesWithImages = africaData.countries.map((country, index) => ({
    ...country,
    image: africaCountryImages[index] || 'https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?w=800&q=80'
  }))

  // Get USA destination data with translations
  const usaData = getUSADestinationData(currentLanguage)
  
  // Original USA country images (preserved)
  const usaCountryImages = [
    '/destinations-page/usa/New-York.jpg', // New York
    '/destinations-page/usa/California.jpg', // California
    '/destinations-page/usa/Florida.jpg', // Florida
    '/destinations-page/usa/Hawaii.jpg', // Hawaii
    '/destinations-page/usa/Las-Vegas.jpg', // Las Vegas
    '/destinations-page/usa/Grand-Canyon.jpg', // Grand Canyon
    '/destinations-page/usa/Alaska.jpg', // Alaska
    '/destinations-page/usa/Washington-DC.jpg' // Washington DC
  ]
  
  // Merge translated USA countries with original images
  const usaCountriesWithImages = usaData.countries.map((country, index) => ({
    ...country,
    image: usaCountryImages[index] || 'https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?w=800&q=80'
  }))

  // Get Island Getaways destination data with translations
  const islandGetawaysData = getIslandGetawaysDestinationData(currentLanguage)
  
  // Original Island Getaways country images (preserved)
  const islandGetawaysCountryImages = [
    '/destinations-page/island-getaways/Maldives.jpg', // Maldives
    '/destinations-page/island-getaways/Mauritius.jpg', // Mauritius
    '/destinations-page/island-getaways/Seychelles.jpg', // Seychelles
    '/destinations-page/island-getaways/Caribbean Islands.jpg', // Caribbean Islands
    '/destinations-page/island-getaways/Bali.jpg', // Bali
    '/destinations-page/island-getaways/Fiji.jpg', // Fiji
    '/destinations-page/island-getaways/Bora-Bora.jpg', // Bora Bora
    '/destinations-page/island-getaways/Santorini.jpg' // Santorini
  ]
  
  // Merge translated Island Getaways countries with original images
  const islandGetawaysCountriesWithImages = islandGetawaysData.countries.map((country, index) => ({
    ...country,
    image: islandGetawaysCountryImages[index] || 'https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?w=800&q=80'
  }))

  const destinationsData = {
    europe: {
      name: europeData.name,
      description: europeData.description,
      heroImage: '/popular-destinations/europe.jpg',
      overview: europeData.overview,
      highlights: europeData.highlights,
      countries: europeCountriesWithImages,
      bestTime: europeData.bestTime,
      travelTips: europeData.travelTips
    },
    asia: {
      name: asiaData.name,
      description: asiaData.description,
      heroImage: '/popular-destinations/asia.jpg',
      overview: asiaData.overview,
      highlights: asiaData.highlights,
      countries: asiaCountriesWithImages,
      bestTime: asiaData.bestTime,
      travelTips: asiaData.travelTips
    },
    'middle-east': {
      name: middleEastData.name,
      description: middleEastData.description,
      heroImage: '/popular-destinations/middle-east-hero.jpg',
      overview: middleEastData.overview,
      highlights: middleEastData.highlights,
      countries: middleEastCountriesWithImages,
      bestTime: middleEastData.bestTime,
      travelTips: middleEastData.travelTips
    },
    africa: {
      name: africaData.name,
      description: africaData.description,
      heroImage: '/destinations-page/africa/Africa-(banner).jpg',
      overview: africaData.overview,
      highlights: africaData.highlights,
      countries: africaCountriesWithImages,
      bestTime: africaData.bestTime,
      travelTips: africaData.travelTips
    },
    usa: {
      name: usaData.name,
      description: usaData.description,
      heroImage: '/popular-destinations/usa-hero.jpg',
      overview: usaData.overview,
      highlights: usaData.highlights,
      countries: usaCountriesWithImages,
      bestTime: usaData.bestTime,
      travelTips: usaData.travelTips
    },
    'island-getaways': {
      name: islandGetawaysData.name,
      description: islandGetawaysData.description,
      heroImage: '/destinations-page/island-getaways/Island-Getaways-(banner).jpg',
      overview: islandGetawaysData.overview,
      highlights: islandGetawaysData.highlights,
      countries: islandGetawaysCountriesWithImages,
      bestTime: islandGetawaysData.bestTime,
      travelTips: islandGetawaysData.travelTips
    }
  }

  const currentDestination = region ? destinationsData[region] : null

  if (currentDestination) {
    return (
      <div className="destination-page">
        {/* Hero Section */}
        <section className="destination-hero">
          <div className="hero-background">
            <img src={currentDestination.heroImage} alt={currentDestination.name} className="hero-image" />
            <div className="hero-overlay"></div>
          </div>
          <div className="container">
            <div className="hero-content">
              <p className="hero-subtitle">{region === 'europe' ? translations.exploreEurope : region === 'asia' ? translations.exploreAsia : region === 'middle-east' ? translations.exploreMiddleEast : region === 'africa' ? translations.exploreAfrica : region === 'usa' ? translations.exploreUSA : region === 'island-getaways' ? translations.exploreIslandGetaways : `Explore ${currentDestination.name}`}</p>
              <h1 className="hero-title">{currentDestination.name}</h1>
              <p className="hero-description">{currentDestination.description}</p>
            </div>
          </div>
        </section>

        {/* Overview Section */}
        <section className="destination-overview">
          <div className="container">
            <div className="overview-content">
              <div className="overview-text">
                <p className="section-subtitle">{region === 'europe' ? translations.aboutEurope : region === 'asia' ? translations.aboutAsia : region === 'middle-east' ? translations.aboutMiddleEast : region === 'africa' ? translations.aboutAfrica : region === 'usa' ? translations.aboutUSA : region === 'island-getaways' ? translations.aboutIslandGetaways : `About ${currentDestination.name}`}</p>
                <h2 className="section-title">{region === 'europe' || region === 'asia' || region === 'middle-east' || region === 'africa' || region === 'usa' || region === 'island-getaways' ? translations.discoverTheMagic : 'Discover the Magic'}</h2>
                <div className="title-divider"></div>
                <p className="overview-description">{currentDestination.overview}</p>
              </div>
            </div>
          </div>
        </section>

        {/* Highlights Section */}
        <section className="destination-highlights">
          <div className="container">
            <div className="highlights-header">
              <p className="section-subtitle">{region === 'europe' || region === 'asia' || region === 'middle-east' || region === 'africa' || region === 'usa' || region === 'island-getaways' ? translations.highlights : 'Highlights'}</p>
              <h2 className="section-title">{region === 'europe' || region === 'asia' || region === 'middle-east' || region === 'africa' || region === 'usa' || region === 'island-getaways' ? translations.whatMakesItSpecial : 'What Makes It Special'}</h2>
              <div className="title-divider"></div>
            </div>
            <div className="highlights-grid">
              {currentDestination.highlights.map((highlight, index) => {
                // Get images based on region and highlight title
                const getHighlightImage = (region, highlightTitle) => {
                  if (region === 'europe') {
                    const imageMap = {
                      'Historic Landmarks': '/destinations-page/europe/historical-landmarks.webp',
                      'Culinary Excellence': '/destinations-page/europe/culinary-excellence.jpg',
                      'Art & Culture': '/destinations-page/europe/art-and-culture.jpg',
                      'Scenic Landscapes': '/destinations-page/europe/scenic-landscapes.jpg'
                    }
                    return imageMap[highlightTitle] || 'https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?w=800&q=80'
                  }
                  if (region === 'asia') {
                    const imageMap = {
                      'Ancient Temples': '/destinations-page/asia/ancient-temples.jpeg',
                      'Exotic Cuisine': '/destinations-page/asia/exotic-cuisine.webp',
                      'Rich Traditions': '/destinations-page/asia/rich-traditions.jpg',
                      'Modern Metropolises': '/destinations-page/asia/modern-metropolises.jpg'
                    }
                    return imageMap[highlightTitle] || 'https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?w=800&q=80'
                  }
                  if (region === 'middle-east') {
                    const imageMap = {
                      'Historic Sites': '/destinations-page/middle-east/Historic-Sites.jpg',
                      'Luxury Experiences': '/destinations-page/middle-east/Luxury-Experiences.jpg',
                      'Desert Adventures': '/destinations-page/middle-east/Desert-Adventures.jpg',
                      'Year-Round Sunshine': '/destinations-page/middle-east/Year-Round-Sunshine.jpg'
                    }
                    return imageMap[highlightTitle] || 'https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?w=800&q=80'
                  }
                  if (region === 'africa') {
                    const imageMap = {
                      'Wildlife Safaris': '/destinations-page/africa/Wildlife-Safaris.jpg',
                      'Natural Wonders': '/destinations-page/africa/Natural-Wonders.jpg',
                      'Rich Culture': '/destinations-page/africa/Rich-Culture.jpg',
                      'Adventure Activities': '/destinations-page/africa/Adventure-Activities.jpg'
                    }
                    return imageMap[highlightTitle] || 'https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?w=800&q=80'
                  }
                  if (region === 'usa') {
                    const imageMap = {
                      'Iconic Cities': '/destinations-page/usa/Iconic-Cities.jpg',
                      'National Parks': '/destinations-page/usa/National-Parks.jpg',
                      'Diverse Cuisine': '/destinations-page/usa/Diverse-Cuisine.jpg',
                      'Entertainment': '/destinations-page/usa/Entertainment.jpg'
                    }
                    return imageMap[highlightTitle] || 'https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?w=800&q=80'
                  }
                  if (region === 'island-getaways') {
                    const imageMap = {
                      'Pristine Beaches': '/destinations-page/island-getaways/Pristine-Beaches.jpg',
                      'Marine Life': '/destinations-page/island-getaways/Marine-Life.jpg',
                      'Luxury Resorts': '/destinations-page/island-getaways/Luxury-Resorts.jpg',
                      'Tropical Paradise': '/destinations-page/island-getaways/Tropical-Paradise.jpg'
                    }
                    return imageMap[highlightTitle] || 'https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?w=800&q=80'
                  }
                  // Fallback for other regions
                const highlightImages = [
                  'https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?w=800&q=80',
                  'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&q=80',
                  'https://images.unsplash.com/photo-1488646953014-85cb44e25828?w=800&q=80',
                  'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800&q=80'
                ]
                  return highlightImages[index] || highlightImages[0]
                }
                
                const imageUrl = getHighlightImage(region, highlight.title)
                return (
                  <div 
                    key={index} 
                    className="highlight-card"
                    style={{backgroundImage: `url(${imageUrl})`}}
                  >
                    <div className="highlight-overlay"></div>
                    <div className="highlight-content-wrapper">
                      <div className="highlight-icon-wrapper">
                        <i className={highlight.icon}></i>
                      </div>
                      <h3>{highlight.title}</h3>
                      <p>{highlight.description}</p>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        </section>

        {/* Countries/Destinations Grid */}
        <section className="destination-countries">
          <div className="container">
            <div className="countries-header">
              <p className="section-subtitle">{region === 'europe' || region === 'asia' || region === 'middle-east' || region === 'africa' || region === 'usa' || region === 'island-getaways' ? translations.popularDestinations : 'Popular Destinations'}</p>
              <h2 className="section-title">{region === 'europe' ? translations.exploreEuropeTitle : region === 'asia' ? translations.exploreAsiaTitle : region === 'middle-east' ? translations.exploreMiddleEastTitle : region === 'africa' ? translations.exploreAfricaTitle : region === 'usa' ? translations.exploreUSATitle : region === 'island-getaways' ? translations.exploreIslandGetawaysTitle : `Explore ${currentDestination.name}`}</h2>
              <div className="title-divider"></div>
              <p className="section-intro">
                {region === 'europe' ? translations.discoverMostCaptivating : region === 'asia' ? translations.discoverMostCaptivatingAsia : region === 'middle-east' ? translations.discoverMostCaptivatingMiddleEast : region === 'africa' ? translations.discoverMostCaptivatingAfrica : region === 'usa' ? translations.discoverMostCaptivatingUSA : region === 'island-getaways' ? translations.discoverMostCaptivatingIslandGetaways : `Discover the most captivating destinations within ${currentDestination.name}`}
              </p>
            </div>
            <div className="countries-grid">
              {currentDestination.countries.map((country, index) => (
                <div 
                  key={index} 
                  className="country-card"
                  style={{backgroundImage: `url(${country.image})`}}
                >
                  <div className="country-overlay"></div>
                  <div className="country-content">
                    <h3>{country.name}</h3>
                    <p>{country.description}</p>
                    <Link to="/get-quote" className="country-link">
                      {region === 'europe' || region === 'asia' || region === 'middle-east' || region === 'africa' || region === 'usa' || region === 'island-getaways' ? translations.planYourTrip : 'Plan Your Trip'} <i className="fas fa-arrow-right"></i>
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Travel Info Section */}
        <section className="destination-info">
          <div className="container">
            <div className="info-header">
              <p className="section-subtitle">{region === 'europe' || region === 'asia' || region === 'middle-east' || region === 'africa' || region === 'usa' || region === 'island-getaways' ? translations.travelInformation : 'Travel Information'}</p>
              <h2 className="section-title">{region === 'europe' || region === 'asia' || region === 'middle-east' || region === 'africa' || region === 'usa' || region === 'island-getaways' ? translations.planYourJourney : 'Plan Your Journey'}</h2>
              <div className="title-divider"></div>
            </div>
            <div className="info-grid">
              <div className="info-card best-time-card">
                <div className="info-card-header">
                  <div className="info-icon-wrapper">
                    <i className="fas fa-calendar-alt"></i>
                  </div>
                  <h3>{region === 'europe' || region === 'asia' || region === 'middle-east' || region === 'africa' || region === 'usa' || region === 'island-getaways' ? translations.bestTimeToVisit : 'Best Time to Visit'}</h3>
                </div>
                <div className="info-card-content">
                  <div className="best-time-badge">
                    <i className="fas fa-check-circle"></i>
                    <span>{currentDestination.bestTime}</span>
                  </div>
                  <p className="best-time-description">
                    {region === 'europe' ? translations.bestTimeDescription : region === 'asia' ? translations.bestTimeDescriptionAsia : region === 'middle-east' ? translations.bestTimeDescriptionMiddleEast : region === 'africa' ? translations.bestTimeDescriptionAfrica : region === 'usa' ? translations.bestTimeDescriptionUSA : region === 'island-getaways' ? translations.bestTimeDescriptionIslandGetaways : `Plan your visit during these optimal months for the best weather, fewer crowds, and ideal conditions for exploring ${currentDestination.name}.`}
                  </p>
                </div>
              </div>
              <div className="info-card tips-card">
                <div className="info-card-header">
                  <div className="info-icon-wrapper">
                    <i className="fas fa-lightbulb"></i>
                  </div>
                  <h3>{region === 'europe' || region === 'asia' || region === 'middle-east' || region === 'africa' || region === 'usa' || region === 'island-getaways' ? translations.travelTips : 'Travel Tips'}</h3>
                </div>
                <div className="info-card-content">
                  <ul className="tips-list">
                    {currentDestination.travelTips.map((tip, index) => (
                      <li key={index}>
                        <div className="tip-icon">
                          <i className="fas fa-check"></i>
                        </div>
                        <span>{tip}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="destination-cta">
          <div className="container">
            <div className="cta-content">
              <h2>{region === 'europe' ? translations.readyToExploreEurope : region === 'asia' ? translations.readyToExploreAsia : region === 'middle-east' ? translations.readyToExploreMiddleEast : region === 'africa' ? translations.readyToExploreAfrica : region === 'usa' ? translations.readyToExploreUSA : region === 'island-getaways' ? translations.readyToExploreIslandGetaways : `Ready to Explore ${currentDestination.name}?`}</h2>
              <p>{region === 'europe' || region === 'asia' || region === 'middle-east' || region === 'africa' || region === 'usa' || region === 'island-getaways' ? translations.readyToExploreDesc : 'Let our travel experts create a customised itinerary perfect for you'}</p>
              <Link to="/get-quote" className="btn btn-primary btn-large">
                <span>{region === 'europe' || region === 'asia' || region === 'middle-east' || region === 'africa' || region === 'usa' || region === 'island-getaways' ? translations.getAQuote : 'Get a Quote'}</span>
                <i className="fas fa-arrow-right"></i>
              </Link>
            </div>
          </div>
        </section>
      </div>
    )
  }

  // Main destinations listing page
  return (
    <div className="destinations">
      <section className="destinations-hero">
        <div className="hero-background">
          <img 
            src="https://images.unsplash.com/photo-1488646953014-85cb44e25828?w=1600&q=80" 
            alt="Destinations" 
            className="hero-image"
          />
          <div className="hero-overlay"></div>
        </div>
        <div className="container">
          <div className="hero-content">
            <p className="hero-subtitle">{translations.exploreTheWorld}</p>
            <h1 className="hero-title">{translations.ourDestinations}</h1>
            <p className="hero-description">{translations.yourJourneyOurExpertise}</p>
          </div>
        </div>
      </section>

      <section className="destinations-content">
        <div className="container">
          <p className="intro-text">
            {translations.introText}
          </p>
          <div className="regions-grid">
            {Object.entries(destinationsData).map(([key, region]) => (
              <Link key={key} to={`/destinations/${key}`} className="region-card">
                <div className="region-image">
                  <img src={region.heroImage} alt={region.name} />
                  <div className="region-overlay"></div>
                </div>
                <div className="region-content">
                  <h3>{region.name}</h3>
                  <p>{region.description}</p>
                  <span className="region-link">{translations.explore} <i className="fas fa-arrow-right"></i></span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}

export default Destinations
