import { useState } from 'react'
import './Gallery.css'

const Gallery = () => {
  const [selectedImage, setSelectedImage] = useState(null)

  const galleryImages = [
    // Destinations
    { id: 1, category: 'Destinations', url: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=1200&q=80', title: 'Maldives Paradise' },
    { id: 2, category: 'Destinations', url: 'https://images.unsplash.com/photo-1488646953014-85cb44e25828?w=1200&q=80', title: 'European Charm' },
    { id: 3, category: 'Destinations', url: 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=1200&q=80', title: 'Paris Romance' },
    { id: 4, category: 'Destinations', url: 'https://images.unsplash.com/photo-1519904981063-b0cf448d479e?w=1200&q=80', title: 'Dubai Luxury' },
    { id: 5, category: 'Destinations', url: 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=1200&q=80', title: 'Bali Beauty' },
    { id: 6, category: 'Destinations', url: 'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?w=1200&q=80', title: 'Tokyo Culture' },
    { id: 7, category: 'Destinations', url: 'https://images.unsplash.com/photo-1613395877344-13d4a8e0d49e?w=1200&q=80', title: 'Greek Islands' },
    { id: 8, category: 'Destinations', url: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1200&q=80', title: 'African Safari' },
    
    // Hotels
    { id: 9, category: 'Hotels', url: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=1200&q=80', title: 'Luxury Resort' },
    { id: 10, category: 'Hotels', url: 'https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=1200&q=80', title: 'Beachfront Villa' },
    { id: 11, category: 'Hotels', url: 'https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=1200&q=80', title: 'Overwater Bungalow' },
    { id: 12, category: 'Hotels', url: 'https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?w=1200&q=80', title: 'Mountain Lodge' },
    { id: 13, category: 'Hotels', url: 'https://images.unsplash.com/photo-1552733407-5d5c46c3bb3b?w=1200&q=80', title: 'City Hotel' },
    { id: 14, category: 'Hotels', url: 'https://images.unsplash.com/photo-1520250497591-112f2f9a13b1?w=1200&q=80', title: 'Desert Resort' },
    
    // Activities
    { id: 15, category: 'Activities', url: 'https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=1200&q=80', title: 'Cruise Adventure' },
    { id: 16, category: 'Activities', url: 'https://images.unsplash.com/photo-1552465011-b4e21bf6e79a?w=1200&q=80', title: 'Snorkeling' },
    { id: 17, category: 'Activities', url: 'https://images.unsplash.com/photo-1526137844794-45f1041f397a?w=1200&q=80', title: 'Hiking Trail' },
    { id: 18, category: 'Activities', url: 'https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?w=1200&q=80', title: 'Safari Tour' },
    { id: 19, category: 'Activities', url: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1200&q=80', title: 'Wildlife Viewing' },
    { id: 20, category: 'Activities', url: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=1200&q=80', title: 'Water Sports' },
    
    // Nature
    { id: 21, category: 'Nature', url: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1200&q=80', title: 'Mountain Vista' },
    { id: 22, category: 'Nature', url: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=1200&q=80', title: 'Tropical Beach' },
    { id: 23, category: 'Nature', url: 'https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?w=1200&q=80', title: 'Forest Trail' },
    { id: 24, category: 'Nature', url: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1200&q=80', title: 'Desert Landscape' },
    { id: 25, category: 'Nature', url: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=1200&q=80', title: 'Ocean View' },
    { id: 26, category: 'Nature', url: 'https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?w=1200&q=80', title: 'Sunset Paradise' },
    
    // Culture
    { id: 27, category: 'Culture', url: 'https://images.unsplash.com/photo-1488646953014-85cb44e25828?w=1200&q=80', title: 'Historic Architecture' },
    { id: 28, category: 'Culture', url: 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=1200&q=80', title: 'Local Traditions' },
    { id: 29, category: 'Culture', url: 'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?w=1200&q=80', title: 'Temple Visit' },
    { id: 30, category: 'Culture', url: 'https://images.unsplash.com/photo-1526137844794-45f1041f397a?w=1200&q=80', title: 'Cultural Festival' },
    { id: 31, category: 'Culture', url: 'https://images.unsplash.com/photo-1488646953014-85cb44e25828?w=1200&q=80', title: 'Art & Heritage' },
    { id: 32, category: 'Culture', url: 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=1200&q=80', title: 'Local Markets' }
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
            src="https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?w=1600&q=80" 
            alt="Gallery" 
            className="hero-image"
          />
          <div className="hero-overlay"></div>
        </div>
        <div className="container">
          <div className="hero-content">
            <p className="hero-subtitle">Visual Journey</p>
            <h1 className="hero-title">Our Gallery</h1>
            <p className="hero-description">
              Explore stunning destinations, luxurious accommodations, and unforgettable experiences through our curated collection of travel moments.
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
