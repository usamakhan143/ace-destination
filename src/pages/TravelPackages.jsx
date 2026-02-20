import React, { useState, useEffect } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { getPackages } from '../data/packagesData'
import { useLanguage } from '../context/LanguageContext'
import { travelPackagesTranslations } from '../translations/travelPackages'
import './TravelPackages.css'

const TravelPackages = () => {
  const { currentLanguage } = useLanguage()
  const translations = travelPackagesTranslations[currentLanguage] || travelPackagesTranslations.en
  
  const [searchParams, setSearchParams] = useSearchParams()
  const categoryFromUrl = searchParams.get('category')

  // Get translated packages
  const packagesData = getPackages(currentLanguage)

  // Map packages to match home page structure
  const packages = packagesData.map(pkg => ({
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

  // Categories with translations
  const categoryMap = {
    'All': translations.all,
    'Romantic': translations.romantic,
    'Family': translations.family,
    'Cultural': translations.cultural,
    'Luxury': translations.luxury,
    'Beach': translations.beach,
    'Adventure': translations.adventure,
    'Cruise': translations.cruise
  }
  
  const categories = ['All', 'Romantic', 'Family', 'Cultural', 'Luxury', 'Beach', 'Adventure', 'Cruise']
  const [selectedCategory, setSelectedCategory] = useState(categoryFromUrl || 'All')

  // Update selected category when URL parameter changes
  useEffect(() => {
    if (categoryFromUrl) {
      const capitalizedCategory = categoryFromUrl.charAt(0).toUpperCase() + categoryFromUrl.slice(1)
      if (categories.includes(capitalizedCategory)) {
        setSelectedCategory(capitalizedCategory)
      } else {
        setSelectedCategory('All')
      }
    } else {
      setSelectedCategory('All')
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [categoryFromUrl])

  // Update URL when category changes
  const handleCategoryChange = (category) => {
    setSelectedCategory(category)
    if (category === 'All') {
      setSearchParams({})
    } else {
      setSearchParams({ category: category.toLowerCase() })
    }
  }

  const filteredPackages = selectedCategory === 'All' 
    ? packages 
    : packages.filter(pkg => pkg.category === selectedCategory)

  return (
    <div className="travel-packages">
      <section className="packages-hero">
        <div className="hero-background">
          <img 
            src="/travel-packages-page.jpg" 
            alt="Travel Packages" 
            className="hero-image"
          />
          <div className="hero-overlay"></div>
        </div>
        <div className="container">
          <div className="hero-content">
            <p className="hero-subtitle">{translations.curatedExperiences}</p>
            <h1 className="hero-title">{translations.travelPackages}</h1>
            <p className="hero-description">{translations.heroDescription}</p>
          </div>
        </div>
      </section>

      <section className="packages-content">
        <div className="container">
          <div className="filter-section">
            <h3>{translations.filterByCategory}</h3>
            <div className="category-filters">
              {categories.map(category => (
                <button
                  key={category}
                  className={`filter-btn ${selectedCategory === category ? 'active' : ''}`}
                  onClick={() => handleCategoryChange(category)}
                >
                  {categoryMap[category]}
                </button>
              ))}
            </div>
          </div>

          <div className="packages-grid">
            {filteredPackages.map(pkg => (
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
      </section>
    </div>
  )
}

export default TravelPackages

