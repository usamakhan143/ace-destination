import { useState, useEffect } from 'react'
import { useParams, Link } from 'react-router-dom'
import { getPackages } from '../data/packagesData'
import { useLanguage } from '../context/LanguageContext'
import { packageDetailTranslations } from '../translations/packageDetail'
import axios from 'axios'
import { collection, addDoc } from 'firebase/firestore'
import { db } from '../config/firebase'
import { EMAIL_CONFIG } from '../config/emailConfig'
import DatePicker from 'react-datepicker'
import 'react-datepicker/dist/react-datepicker.css'
import PhoneInput from 'react-phone-number-input'
import 'react-phone-number-input/style.css'
import './PackageDetail.css'

const PackageDetail = () => {
  const { slug } = useParams()
  const { currentLanguage } = useLanguage()
  const t = packageDetailTranslations[currentLanguage] || packageDetailTranslations.en
  const [packageData, setPackageData] = useState(null)
  const [selectedImage, setSelectedImage] = useState(null)
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    travelDate: null,
    travelers: '',
    message: ''
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitStatus, setSubmitStatus] = useState(null)

  useEffect(() => {
    window.scrollTo(0, 0)
    const packages = getPackages(currentLanguage)
    const pkg = packages.find(p => p.slug === slug)
    
    if (pkg) {
      setPackageData(pkg)
      setSelectedImage(pkg.featuredImage || pkg.image)
    } else {
      setPackageData(null)
    }
  }, [slug, currentLanguage])

  const handleImageClick = (image) => {
    setSelectedImage(image)
  }

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const handleDateChange = (date) => {
    setFormData({
      ...formData,
      travelDate: date
    })
  }

  const handlePhoneChange = (value) => {
    setFormData({
      ...formData,
      phone: value || ''
    })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setIsSubmitting(true)
    setSubmitStatus(null)

    try {
      // Save to Firebase (optional - form will still work if this fails)
      try {
        await addDoc(collection(db, 'quotes'), {
          ...formData,
          travelDate: formData.travelDate ? formData.travelDate.toISOString() : null,
          package: packageData.title,
          destination: packageData.destination,
          duration: packageData.duration,
          price: packageData.price,
          timestamp: new Date(),
          status: 'new'
        })
      } catch (firebaseError) {
        // Log Firebase error but continue with email sending
        console.warn('Firebase save failed (this is optional):', firebaseError)
      }

      // Send email via PHP API
      const response = await axios.post('/api/send-email.php', {
        to: EMAIL_CONFIG.CONTACT_EMAIL,
        subject: `${EMAIL_CONFIG.SUBJECTS.PACKAGE_QUOTE}: ${packageData.title}`,
        message: `
          Package: ${packageData.title}
          Destination: ${packageData.destination}
          Duration: ${packageData.duration}
          Price: ${packageData.price} ${packageData.priceType}
          
          Contact Details:
          Name: ${formData.name}
          Email: ${formData.email}
          Phone: ${formData.phone}
          Travel Date: ${formData.travelDate ? formData.travelDate.toLocaleDateString() : 'Not specified'}
          Number of Travelers: ${formData.travelers}
          Message: ${formData.message}
        `
      })

      setSubmitStatus('success')
      setFormData({
        name: '',
        email: '',
        phone: '',
        travelDate: null,
        travelers: '',
        message: ''
      })
    } catch (error) {
      console.error('Error submitting quote:', error)
      setSubmitStatus('error')
    } finally {
      setIsSubmitting(false)
    }
  }

  if (!packageData) {
    return (
      <div className="package-detail">
        <div className="container">
          <div className="not-found">
            <h2>{t.packageNotFound}</h2>
            <p>{t.packageNotFoundDesc} {slug}</p>
            <Link to="/travel-packages" className="btn btn-primary">
              {t.viewAllPackages}
            </Link>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="package-detail">
      {/* Main Content */}
      <section className="package-main-content">
        <div className="container">
          <div className="content-layout">
            {/* Left Column - Gallery and Description */}
            <div className="content-left">
              {/* Package Info Section */}
              <div className="package-info-section">
                <div className="package-meta-row">
                  <div className="meta-item">
                    <i className="fas fa-map-marker-alt"></i>
                    <span>{packageData.destination}</span>
                  </div>
                  <div className="meta-item">
                    <i className="fas fa-clock"></i>
                    <span>{packageData.duration}</span>
                  </div>
                  <div className="package-category-badge">{packageData.category}</div>
                </div>
                <h1 className="package-title-main">{packageData.title}</h1>
              </div>

              {/* Gallery Section */}
              <div className="gallery-section">
                <div className="main-image">
                  <img src={selectedImage || packageData.featuredImage} alt={packageData.title} />
                </div>
                <div className="gallery-thumbnails">
                  {[packageData.featuredImage, ...packageData.galleryImages].slice(0, 6).map((image, index) => (
                    <div
                      key={index}
                      className={`thumbnail ${selectedImage === image ? 'active' : ''}`}
                      onClick={() => handleImageClick(image)}
                    >
                      <img src={image} alt={`${packageData.title} - Image ${index + 1}`} />
                    </div>
                  ))}
                </div>
              </div>

              {/* Description Section */}
              <div className="description-section">
                <h2 className="section-title">{t.packageOverview}</h2>
                <p className="short-description">{packageData.shortDescription}</p>
                <div className="long-description">
                  {packageData.longDescription.split('\n\n').map((paragraph, index) => (
                    <p key={index}>{paragraph}</p>
                  ))}
                </div>
              </div>
            </div>

            {/* Right Column - Price and Contact Form */}
            <div className="content-right">
              <div className="booking-card">
                <div className="price-section">
                  <div className="price-from">{t.from}</div>
                  <div className="price-amount">{packageData.price}</div>
                  <div className="price-type">{packageData.priceType}</div>
                </div>

                <div className="contact-form-section">
                  <h3>{t.contactUs}</h3>
                  
                  <form className="package-contact-form" onSubmit={handleSubmit}>
                    <div className="form-group">
                      <label htmlFor="name">{t.fullName}</label>
                      <input
                        type="text"
                        id="name"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                      />
                    </div>

                    <div className="form-group">
                      <label htmlFor="email">{t.emailAddress}</label>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                      />
                    </div>

                    <div className="form-group">
                      <label htmlFor="phone">{t.phoneNumber}</label>
                      <PhoneInput
                        international
                        defaultCountry="GB"
                        value={formData.phone}
                        onChange={handlePhoneChange}
                        className="phone-input-wrapper"
                        id="phone"
                        required
                      />
                    </div>

                    <div className="form-group">
                      <label htmlFor="travelDate">{t.preferredTravelDate}</label>
                      <DatePicker
                        selected={formData.travelDate}
                        onChange={handleDateChange}
                        minDate={new Date()}
                        dateFormat="dd/MM/yyyy"
                        placeholderText={t.selectDate}
                        className="date-picker-input"
                        id="travelDate"
                        showPopperArrow={false}
                        calendarClassName="custom-calendar"
                      />
                    </div>

                    <div className="form-group">
                      <label htmlFor="travelers">{t.numberOfTravelers}</label>
                      <input
                        type="number"
                        id="travelers"
                        name="travelers"
                        value={formData.travelers}
                        onChange={handleChange}
                        min="1"
                      />
                    </div>

                    <div className="form-group">
                      <label htmlFor="message">{t.additionalDetails}</label>
                      <textarea
                        id="message"
                        name="message"
                        value={formData.message}
                        onChange={handleChange}
                        rows="4"
                        placeholder={t.messagePlaceholder}
                      ></textarea>
                    </div>

                    {submitStatus === 'success' && (
                      <div className="form-message success">
                        <i className="fas fa-check-circle"></i>
                        {t.successMessage}
                      </div>
                    )}

                    {submitStatus === 'error' && (
                      <div className="form-message error">
                        <i className="fas fa-exclamation-circle"></i>
                        {t.errorMessage}
                      </div>
                    )}

                    <button type="submit" className="submit-btn" disabled={isSubmitting}>
                      {isSubmitting ? (
                        <>
                          <i className="fas fa-spinner fa-spin"></i>
                          {t.submitting}
                        </>
                      ) : (
                        <>
                          <span>{t.submitNow}</span>
                          <i className="fas fa-arrow-right"></i>
                        </>
                      )}
                    </button>
                  </form>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default PackageDetail
