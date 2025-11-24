import React, { useState, useEffect } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { packagesData } from '../data/packagesData'
import './TravelPackages.css'

const TravelPackages = () => {
  const [searchParams, setSearchParams] = useSearchParams()
  const categoryFromUrl = searchParams.get('category')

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
            src="https://images.unsplash.com/photo-1488646953014-85cb44e25828?w=1600&q=80" 
            alt="Travel Packages" 
            className="hero-image"
          />
          <div className="hero-overlay"></div>
        </div>
        <div className="container">
          <div className="hero-content">
            <p className="hero-subtitle">Curated Experiences</p>
            <h1 className="hero-title">Travel Packages</h1>
            <p className="hero-description">Discover our handpicked travel experiences designed for every type of traveler</p>
          </div>
        </div>
      </section>

      <section className="packages-content">
        <div className="container">
          <div className="filter-section">
            <h3>Filter by Category</h3>
            <div className="category-filters">
              {categories.map(category => (
                <button
                  key={category}
                  className={`filter-btn ${selectedCategory === category ? 'active' : ''}`}
                  onClick={() => handleCategoryChange(category)}
                >
                  {category}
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
      </section>
    </div>
  )
}

export default TravelPackages

