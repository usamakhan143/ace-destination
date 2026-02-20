import { useState } from 'react'
import { useLanguage } from '../context/LanguageContext'
import { galleryTranslations } from '../translations/gallery'
import './Gallery.css'

const Gallery = () => {
  const { currentLanguage } = useLanguage()
  const translations = galleryTranslations[currentLanguage] || galleryTranslations.en
  
  const [selectedImage, setSelectedImage] = useState(null)

  const galleryImages = [
    // Destinations
    { id: 1, category: 'Destinations', url: '/honeymoon.jpg', title: 'Maldives Paradise' },
    { id: 2, category: 'Destinations', url: '/popular-destinations/europe.jpg', title: 'European Charm' },
    { id: 3, category: 'Destinations', url: '/destinations-page/europe/spain.webp', title: 'Paris Romance' },
    { id: 4, category: 'Destinations', url: '/travel-packages/dubai-package/dubai-luxury-gateway.jpg', title: 'Dubai Luxury' },
    { id: 5, category: 'Destinations', url: '/popular-destinations/asia.jpg', title: 'Bali Beauty' },
    { id: 6, category: 'Destinations', url: '/destinations-page/asia/south-korea.jpeg', title: 'Tokyo Culture' },
    { id: 7, category: 'Destinations', url: '/popular-destinations/island-gateway.png', title: 'Greek Islands' },
    { id: 8, category: 'Destinations', url: '/popular-destinations/africa.jpg', title: 'African Safari' },
    
    // Hotels
    { id: 9, category: 'Hotels', url: '/hotel-reservation.jpg', title: 'Luxury Resort' },
    { id: 10, category: 'Hotels', url: '/about-page/luxury.webp', title: 'Beachfront Villa' },
    { id: 11, category: 'Hotels', url: '/luxury-accommodations.webp', title: 'Overwater Bungalow' },
    { id: 12, category: 'Hotels', url: '/destinations-page/europe/netherlands.avif', title: 'Mountain Lodge' },
    { id: 13, category: 'Hotels', url: '/premium-service.webp', title: 'City Hotel' },
    { id: 14, category: 'Hotels', url: '/expert-planning.webp', title: 'Desert Resort' },
    
    // Activities
    { id: 15, category: 'Activities', url: '/travel-packages/caribbean-cruise/caribbean-cruise.avif', title: 'Cruise Adventure' },
    { id: 16, category: 'Activities', url: '/about-page/adventure.jpg', title: 'Snorkeling' },
    { id: 17, category: 'Activities', url: '/travel-packages/african-package/african-safari-gallery-2.webp', title: 'Hiking Trail' },
    { id: 18, category: 'Activities', url: '/travel-packages/african-package/african-safari-adventure.jpg', title: 'Safari Tour' },
    { id: 19, category: 'Activities', url: '/travel-packages/african-package/african-safari-gallery-1.jpg', title: 'Wildlife Viewing' },
    { id: 20, category: 'Activities', url: '/travel-packages/african-package/african-safari-gallery-3.avif', title: 'Water Sports' },
    
    // Nature
    { id: 21, category: 'Nature', url: '/travel-packages/canadian-rockies/canadian-rockies.jpg', title: 'Mountain Vista' },
    { id: 22, category: 'Nature', url: '/discover-paradise.avif', title: 'Tropical Beach' },
    { id: 23, category: 'Nature', url: '/destinations-page/europe/scenic-landscapes.jpg', title: 'Forest Trail' },
    { id: 24, category: 'Nature', url: '/popular-destinations/middle-east.jpg', title: 'Desert Landscape' },
    { id: 25, category: 'Nature', url: '/travel-packages/australia-package/australian-outback-adventure.jpg', title: 'Ocean View' },
    { id: 26, category: 'Nature', url: '/luxury-travel-experiences.avif', title: 'Sunset Paradise' },
    
    // Culture
    { id: 27, category: 'Culture', url: '/destinations-page/europe/historical-landmarks.webp', title: 'Historic Architecture' },
    { id: 28, category: 'Culture', url: '/destinations-page/asia/rich-traditions.jpg', title: 'Local Traditions' },
    { id: 29, category: 'Culture', url: '/destinations-page/asia/ancient-temples.jpeg', title: 'Temple Visit' },
    { id: 30, category: 'Culture', url: '/destinations-page/europe/art-and-culture.jpg', title: 'Cultural Festival' },
    { id: 31, category: 'Culture', url: '/destinations-page/europe/culinary-excellence.jpg', title: 'Art & Heritage' },
    { id: 32, category: 'Culture', url: '/destinations-page/asia/exotic-cuisine.webp', title: 'Local Markets' }
  ]

  const openLightbox = (image) => {
    setSelectedImage(image)
  }

  const closeLightbox = () => {
    setSelectedImage(null)
  }

  const navigateImage = (direction) => {
    const currentIndex = galleryImages.findIndex(img => img.id === selectedImage.id)
    let newIndex
    
    if (direction === 'next') {
      newIndex = (currentIndex + 1) % galleryImages.length
    } else {
      newIndex = (currentIndex - 1 + galleryImages.length) % galleryImages.length
    }
    
    setSelectedImage(galleryImages[newIndex])
  }

  return (
    <div className="gallery-page">
      {/* Hero Section */}
      <section className="gallery-hero">
        <div className="hero-background">
          <img 
            src="/gallery-page/gallery-banner.jpg" 
            alt="Gallery" 
            className="hero-image"
          />
          <div className="hero-overlay"></div>
        </div>
        <div className="container">
          <div className="hero-content">
            <p className="hero-subtitle">{translations.visualJourney}</p>
            <h1 className="hero-title">{translations.ourGallery}</h1>
            <p className="hero-description">
              {translations.heroDescription}
            </p>
          </div>
        </div>
      </section>

      {/* Gallery Content */}
      <section className="gallery-content">
        <div className="container">
          {/* Gallery Grid */}
          <div className="gallery-grid">
            {galleryImages.map((image) => (
              <div
                key={image.id}
                className="gallery-item"
                onClick={() => openLightbox(image)}
              >
                <div className="gallery-image-wrapper">
                  <img src={image.url} alt={image.title} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Lightbox Modal */}
      {selectedImage && (
        <div className="lightbox" onClick={closeLightbox}>
          <button className="lightbox-close" onClick={closeLightbox}>
            <i className="fas fa-times"></i>
          </button>
          <button 
            className="lightbox-nav lightbox-prev"
            onClick={(e) => {
              e.stopPropagation()
              navigateImage('prev')
            }}
          >
            <i className="fas fa-chevron-left"></i>
          </button>
          <div className="lightbox-content" onClick={(e) => e.stopPropagation()}>
            <img src={selectedImage.url} alt={selectedImage.title} />
          </div>
          <button 
            className="lightbox-nav lightbox-next"
            onClick={(e) => {
              e.stopPropagation()
              navigateImage('next')
            }}
          >
            <i className="fas fa-chevron-right"></i>
          </button>
        </div>
      )}
    </div>
  )
}

export default Gallery
