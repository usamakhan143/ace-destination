import { useParams, Link } from 'react-router-dom'
import './Destinations.css'

const Destinations = () => {
  const { region } = useParams()

  const destinationsData = {
    europe: {
      name: 'Europe',
      description: 'Discover the rich history, stunning architecture, and diverse cultures of Europe.',
      heroImage: 'https://images.unsplash.com/photo-1531572753322-ad063cecc140?w=1600&q=80',
      overview: 'Europe offers an unparalleled travel experience with its blend of ancient history, world-class art, and modern sophistication. From the romantic streets of Paris to the historic ruins of Rome, Europe captivates travelers with its diverse landscapes, rich cultural heritage, and culinary excellence.',
      highlights: [
        { icon: 'fas fa-landmark', title: 'Historic Landmarks', description: 'Explore iconic monuments, castles, and UNESCO World Heritage sites' },
        { icon: 'fas fa-utensils', title: 'Culinary Excellence', description: 'Savor world-renowned cuisine from Michelin-starred restaurants to local markets' },
        { icon: 'fas fa-palette', title: 'Art & Culture', description: 'Visit world-famous museums, galleries, and cultural festivals' },
        { icon: 'fas fa-mountain', title: 'Scenic Landscapes', description: 'From Alpine peaks to Mediterranean coastlines, discover breathtaking natural beauty' }
      ],
      countries: [
        { name: 'France', image: 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=800&q=80', description: 'The City of Light and romantic countryside' },
        { name: 'Italy', image: 'https://images.unsplash.com/photo-1515542622106-78bda8ba0e5b?w=800&q=80', description: 'Ancient history meets modern luxury' },
        { name: 'Spain', image: 'https://images.unsplash.com/photo-1539037116277-4b2080081612?w=800&q=80', description: 'Vibrant culture and stunning coastlines' },
        { name: 'Greece', image: 'https://images.unsplash.com/photo-1508009603885-50cf7c579365?w=800&q=80', description: 'Ancient ruins and idyllic islands' },
        { name: 'United Kingdom', image: 'https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?w=800&q=80', description: 'Royal heritage and modern sophistication' },
        { name: 'Germany', image: 'https://images.unsplash.com/photo-1467269204594-9661b134dd2b?w=800&q=80', description: 'Medieval castles and vibrant cities' },
        { name: 'Switzerland', image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&q=80', description: 'Alpine beauty and pristine lakes' },
        { name: 'Netherlands', image: 'https://images.unsplash.com/photo-1539650116574-75c0c6d73a6e?w=800&q=80', description: 'Charming canals and tulip fields' }
      ],
      bestTime: 'April to October',
      travelTips: [
        'Purchase a Eurail pass for convenient train travel across multiple countries',
        'Learn basic phrases in local languages - it enhances your experience',
        'Book accommodations in advance, especially during peak summer months',
        'Carry cash as some smaller establishments don\'t accept cards',
        'Respect local customs and dress codes when visiting religious sites'
      ]
    },
    asia: {
      name: 'Asia',
      description: 'Experience the vibrant cultures, ancient traditions, and modern marvels of Asia.',
      heroImage: 'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?w=1600&q=80',
      overview: 'Asia is a continent of contrasts, where ancient temples stand alongside futuristic skyscrapers, and traditional markets coexist with luxury shopping malls. From the bustling streets of Tokyo to the serene beaches of Thailand, Asia offers an incredible diversity of experiences that will captivate every traveler.',
      highlights: [
        { icon: 'fas fa-torii-gate', title: 'Ancient Temples', description: 'Discover thousands of years of spiritual heritage and architectural marvels' },
        { icon: 'fas fa-drumstick-bite', title: 'Exotic Cuisine', description: 'Experience diverse flavors from street food to fine dining' },
        { icon: 'fas fa-yin-yang', title: 'Rich Traditions', description: 'Immerse yourself in age-old customs and cultural practices' },
        { icon: 'fas fa-city', title: 'Modern Metropolises', description: 'Explore cutting-edge cities with world-class infrastructure' }
      ],
      countries: [
        { name: 'Japan', image: 'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?w=800&q=80', description: 'Cherry blossoms, ancient temples, and cutting-edge technology' },
        { name: 'Thailand', image: 'https://images.unsplash.com/photo-1552465011-b4e21bf6e79a?w=800&q=80', description: 'Golden temples, tropical beaches, and vibrant street life' },
        { name: 'Bali', image: 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=800&q=80', description: 'Tropical paradise with rich culture and stunning rice terraces' },
        { name: 'Singapore', image: 'https://images.unsplash.com/photo-1525625293386-3f8f99389edd?w=800&q=80', description: 'Modern city-state with diverse culture and world-class attractions' },
        { name: 'Vietnam', image: 'https://images.unsplash.com/photo-1528181304800-259b08848526?w=800&q=80', description: 'Stunning landscapes, rich history, and delicious cuisine' },
        { name: 'South Korea', image: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=800&q=80', description: 'K-pop culture, ancient palaces, and modern innovation' },
        { name: 'India', image: 'https://images.unsplash.com/photo-1524492412937-b28074a5d7da?w=800&q=80', description: 'Incredible diversity, ancient history, and vibrant festivals' },
        { name: 'Malaysia', image: 'https://images.unsplash.com/photo-1596422846543-75c6fc197f07?w=800&q=80', description: 'Tropical rainforests, modern cities, and diverse culture' }
      ],
      bestTime: 'November to March',
      travelTips: [
        'Research visa requirements well in advance for each country',
        'Pack light, breathable clothing suitable for tropical climates',
        'Try local street food but be cautious with hygiene',
        'Respect religious sites and dress modestly when required',
        'Learn basic greetings - locals appreciate the effort'
      ]
    },
    'middle-east': {
      name: 'Middle East',
      description: 'Explore the blend of ancient history and modern luxury in the Middle East.',
      heroImage: 'https://images.unsplash.com/photo-1519904981063-b0cf448d479e?w=1600&q=80',
      overview: 'The Middle East is a region where ancient civilizations meet ultra-modern luxury. From the futuristic skyline of Dubai to the historic wonders of Egypt, this region offers a unique blend of tradition and innovation, desert adventures and opulent resorts.',
      highlights: [
        { icon: 'fas fa-mosque', title: 'Historic Sites', description: 'Explore ancient civilizations and architectural wonders' },
        { icon: 'fas fa-gem', title: 'Luxury Experiences', description: 'World-class hotels, shopping, and entertainment' },
        { icon: 'fas fa-camel', title: 'Desert Adventures', description: 'Camel rides, dune bashing, and Bedouin experiences' },
        { icon: 'fas fa-sun', title: 'Year-Round Sunshine', description: 'Perfect weather for outdoor activities and beach relaxation' }
      ],
      countries: [
        { name: 'Dubai', image: 'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=800&q=80', description: 'Ultra-modern city with world-record attractions' },
        { name: 'Abu Dhabi', image: 'https://images.unsplash.com/photo-1581067814473-932399b2c0e6?w=800&q=80', description: 'Cultural capital with stunning architecture' },
        { name: 'Qatar', image: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=800&q=80', description: 'Modern luxury meets traditional heritage' },
        { name: 'Jordan', image: 'https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=800&q=80', description: 'Ancient Petra and stunning desert landscapes' },
        { name: 'Egypt', image: 'https://images.unsplash.com/photo-1539650116574-75c0c6d73a6e?w=800&q=80', description: 'Pyramids, pharaohs, and timeless wonders' },
        { name: 'Turkey', image: 'https://images.unsplash.com/photo-1524231757912-21f4fe3a7200?w=800&q=80', description: 'Where Europe meets Asia with rich history' },
        { name: 'Oman', image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&q=80', description: 'Authentic Arabian culture and natural beauty' },
        { name: 'Bahrain', image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800&q=80', description: 'Island nation with modern attractions' }
      ],
      bestTime: 'October to April',
      travelTips: [
        'Dress modestly, especially when visiting religious sites',
        'Respect local customs and traditions',
        'Stay hydrated - the desert climate can be challenging',
        'Book desert safaris and tours in advance',
        'Try traditional Arabic cuisine and hospitality'
      ]
    },
    africa: {
      name: 'Africa',
      description: 'Embark on unforgettable safaris and discover the natural beauty of Africa.',
      heroImage: 'https://images.unsplash.com/photo-1502920917128-1aa500764cbd?w=1600&q=80',
      overview: 'Africa is a continent of extraordinary diversity, from the vast savannas of the Serengeti to the vibrant cultures of South Africa. Experience the thrill of wildlife safaris, discover ancient civilizations, and immerse yourself in the rich traditions of this magnificent continent.',
      highlights: [
        { icon: 'fas fa-paw', title: 'Wildlife Safaris', description: 'Witness the Big Five and incredible wildlife in their natural habitat' },
        { icon: 'fas fa-mountain', title: 'Natural Wonders', description: 'From Victoria Falls to Mount Kilimanjaro, discover breathtaking landscapes' },
        { icon: 'fas fa-drum', title: 'Rich Culture', description: 'Experience diverse cultures, music, and traditions' },
        { icon: 'fas fa-sun', title: 'Adventure Activities', description: 'Hot air ballooning, hiking, and water sports' }
      ],
      countries: [
        { name: 'Kenya', image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&q=80', description: 'Iconic safaris and the Great Migration' },
        { name: 'Tanzania', image: 'https://images.unsplash.com/photo-1502920917128-1aa500764cbd?w=800&q=80', description: 'Serengeti, Zanzibar, and Mount Kilimanjaro' },
        { name: 'South Africa', image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&q=80', description: 'Cape Town, wine regions, and wildlife reserves' },
        { name: 'Morocco', image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800&q=80', description: 'Vibrant souks, Atlas Mountains, and Sahara Desert' },
        { name: 'Egypt', image: 'https://images.unsplash.com/photo-1539650116574-75c0c6d73a6e?w=800&q=80', description: 'Ancient pyramids and Nile River cruises' },
        { name: 'Botswana', image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&q=80', description: 'Okavango Delta and luxury safari experiences' },
        { name: 'Namibia', image: 'https://images.unsplash.com/photo-1502920917128-1aa500764cbd?w=800&q=80', description: 'Desert landscapes and unique wildlife' },
        { name: 'Rwanda', image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&q=80', description: 'Mountain gorillas and lush rainforests' }
      ],
      bestTime: 'June to October',
      travelTips: [
        'Pack neutral-colored clothing for safaris',
        'Get necessary vaccinations and malaria prophylaxis',
        'Book safari lodges well in advance',
        'Respect wildlife and follow guide instructions',
        'Bring binoculars and a good camera for wildlife viewing'
      ]
    },
    usa: {
      name: 'USA',
      description: 'Explore the diverse landscapes and iconic cities of the United States.',
      heroImage: 'https://images.unsplash.com/photo-1501594907352-04cda38ebc29?w=1600&q=80',
      overview: 'The United States offers an incredible variety of experiences, from the bright lights of New York City to the natural wonders of the Grand Canyon. Discover world-class cities, stunning national parks, beautiful coastlines, and diverse cultures across this vast and fascinating country.',
      highlights: [
        { icon: 'fas fa-city', title: 'Iconic Cities', description: 'Explore world-famous metropolises with unique character' },
        { icon: 'fas fa-tree', title: 'National Parks', description: 'Discover breathtaking natural wonders and protected wilderness' },
        { icon: 'fas fa-utensils', title: 'Diverse Cuisine', description: 'Experience food from every corner of the world' },
        { icon: 'fas fa-theater-masks', title: 'Entertainment', description: 'Broadway shows, music festivals, and world-class museums' }
      ],
      countries: [
        { name: 'New York', image: 'https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?w=800&q=80', description: 'The city that never sleeps with endless attractions' },
        { name: 'California', image: 'https://images.unsplash.com/photo-1501594907352-04cda38ebc29?w=800&q=80', description: 'Golden beaches, wine country, and Hollywood glamour' },
        { name: 'Florida', image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800&q=80', description: 'Theme parks, beaches, and year-round sunshine' },
        { name: 'Hawaii', image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800&q=80', description: 'Tropical paradise with volcanoes and pristine beaches' },
        { name: 'Las Vegas', image: 'https://images.unsplash.com/photo-1515542622106-78bda8ba0e5b?w=800&q=80', description: 'Entertainment capital with world-class shows and casinos' },
        { name: 'Grand Canyon', image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&q=80', description: 'One of the world\'s most spectacular natural wonders' },
        { name: 'Alaska', image: 'https://images.unsplash.com/photo-1502920917128-1aa500764cbd?w=800&q=80', description: 'Wilderness, glaciers, and incredible wildlife' },
        { name: 'Washington DC', image: 'https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?w=800&q=80', description: 'Historic monuments and world-class museums' }
      ],
      bestTime: 'April to October',
      travelTips: [
        'Rent a car for exploring national parks and rural areas',
        'Book accommodations early, especially in popular destinations',
        'Tipping is expected in restaurants and for services',
        'Check weather conditions for your specific destinations',
        'Consider purchasing a National Parks pass for multiple visits'
      ]
    },
    'island-getaways': {
      name: 'Island Getaways',
      description: 'Escape to paradise with our selection of stunning island destinations.',
      heroImage: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=1600&q=80',
      overview: 'Discover the world\'s most beautiful island destinations, where crystal-clear waters meet pristine beaches, and luxury resorts offer the ultimate escape. From the overwater bungalows of the Maldives to the volcanic beauty of Santorini, these islands promise unforgettable experiences.',
      highlights: [
        { icon: 'fas fa-water', title: 'Pristine Beaches', description: 'Powder-soft sand and turquoise waters perfect for relaxation' },
        { icon: 'fas fa-fish', title: 'Marine Life', description: 'World-class snorkeling and diving in vibrant coral reefs' },
        { icon: 'fas fa-umbrella-beach', title: 'Luxury Resorts', description: 'Overwater villas and exclusive beachfront properties' },
        { icon: 'fas fa-sun', title: 'Tropical Paradise', description: 'Year-round sunshine and perfect weather for island escapes' }
      ],
      countries: [
        { name: 'Maldives', image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800&q=80', description: 'Overwater bungalows and world-class diving' },
        { name: 'Mauritius', image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800&q=80', description: 'Tropical paradise with diverse culture' },
        { name: 'Seychelles', image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800&q=80', description: 'Pristine beaches and unique wildlife' },
        { name: 'Caribbean Islands', image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800&q=80', description: 'Vibrant culture and stunning coastlines' },
        { name: 'Bali', image: 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=800&q=80', description: 'Tropical beauty with rich cultural heritage' },
        { name: 'Fiji', image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800&q=80', description: 'Friendly locals and pristine natural beauty' },
        { name: 'Bora Bora', image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800&q=80', description: 'Ultimate luxury in French Polynesia' },
        { name: 'Santorini', image: 'https://images.unsplash.com/photo-1508009603885-50cf7c579365?w=800&q=80', description: 'Stunning sunsets and white-washed architecture' }
      ],
      bestTime: 'Year-round (varies by destination)',
      travelTips: [
        'Book overwater villas and popular resorts months in advance',
        'Pack reef-safe sunscreen to protect marine life',
        'Consider all-inclusive packages for better value',
        'Research local customs and respect island cultures',
        'Bring waterproof camera for underwater photography'
      ]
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
              <p className="hero-subtitle">Explore {currentDestination.name}</p>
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
                <p className="section-subtitle">About {currentDestination.name}</p>
                <h2 className="section-title">Discover the Magic</h2>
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
              <p className="section-subtitle">Highlights</p>
              <h2 className="section-title">What Makes It Special</h2>
              <div className="title-divider"></div>
            </div>
            <div className="highlights-grid">
              {currentDestination.highlights.map((highlight, index) => {
                const highlightImages = [
                  'https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?w=800&q=80',
                  'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&q=80',
                  'https://images.unsplash.com/photo-1488646953014-85cb44e25828?w=800&q=80',
                  'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800&q=80'
                ]
                return (
                  <div 
                    key={index} 
                    className="highlight-card"
                    style={{backgroundImage: `url(${highlightImages[index]})`}}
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
              <p className="section-subtitle">Popular Destinations</p>
              <h2 className="section-title">Explore {currentDestination.name}</h2>
              <div className="title-divider"></div>
              <p className="section-intro">
                Discover the most captivating destinations within {currentDestination.name}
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
                      Plan Your Trip <i className="fas fa-arrow-right"></i>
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
              <p className="section-subtitle">Travel Information</p>
              <h2 className="section-title">Plan Your Journey</h2>
              <div className="title-divider"></div>
            </div>
            <div className="info-grid">
              <div className="info-card best-time-card">
                <div className="info-card-header">
                  <div className="info-icon-wrapper">
                    <i className="fas fa-calendar-alt"></i>
                  </div>
                  <h3>Best Time to Visit</h3>
                </div>
                <div className="info-card-content">
                  <div className="best-time-badge">
                    <i className="fas fa-check-circle"></i>
                    <span>{currentDestination.bestTime}</span>
                  </div>
                  <p className="best-time-description">
                    Plan your visit during these optimal months for the best weather, fewer crowds, and ideal conditions for exploring {currentDestination.name}.
                  </p>
                </div>
              </div>
              <div className="info-card tips-card">
                <div className="info-card-header">
                  <div className="info-icon-wrapper">
                    <i className="fas fa-lightbulb"></i>
                  </div>
                  <h3>Travel Tips</h3>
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
              <h2>Ready to Explore {currentDestination.name}?</h2>
              <p>Let our travel experts create a customized itinerary perfect for you</p>
              <Link to="/get-quote" className="btn btn-primary btn-large">
                <span>Get a Quote</span>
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
            <p className="hero-subtitle">Explore the World</p>
            <h1 className="hero-title">Our Destinations</h1>
            <p className="hero-description">Your Journey, Our Expertise</p>
          </div>
        </div>
      </section>

      <section className="destinations-content">
        <div className="container">
          <p className="intro-text">
            From the romantic streets of Paris to the exotic beaches of the Maldives, 
            we offer carefully curated destinations across the globe. Choose your dream 
            destination and let us craft the perfect journey for you.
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
                  <span className="region-link">Explore <i className="fas fa-arrow-right"></i></span>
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
