import { Link } from 'react-router-dom'
import { useLanguage } from '../context/LanguageContext'
import { aboutTranslations } from '../translations/about'
import './About.css'

const About = () => {
  const { currentLanguage } = useLanguage()
  const translations = aboutTranslations[currentLanguage] || aboutTranslations.en
  
  return (
    <div className="about">
      <section className="about-hero">
        <div className="hero-background">
          <img 
            src="https://images.unsplash.com/photo-1488646953014-85cb44e25828?w=1600&q=80" 
            alt="Travel destination" 
            className="hero-image"
          />
          <div className="hero-overlay"></div>
        </div>
        <div className="container">
          <div className="hero-content">
            <p className="hero-subtitle">{translations.aboutUs}</p>
            <h1 className="hero-title">{translations.yourTrustedTravelPartner}</h1>
            <p className="hero-description">
              {translations.heroDescription}
            </p>
          </div>
        </div>
      </section>

      <section className="about-story-section">
        <div className="container">
          <div className="story-content">
            <div className="story-text">
              <p className="section-subtitle">{translations.ourStory}</p>
              <h2 className="section-title">{translations.transformingTravelDreams}</h2>
              <div className="title-divider"></div>
              <p className="story-description">
                {translations.storyDesc1}
              </p>
              <p className="story-description">
                {translations.storyDesc2}
              </p>
              <p className="story-description">
                {translations.storyDesc3}
              </p>
            </div>
            <div className="story-image">
              <img 
                src="https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?w=1200&q=80" 
                alt="Travel experience" 
              />
            </div>
          </div>
        </div>
      </section>

      <section className="values-section">
        <div className="container">
          <div className="values-header">
            <p className="section-subtitle">{translations.ourValues}</p>
            <h2 className="section-title">{translations.whatDrivesUs}</h2>
            <div className="title-divider"></div>
            <p className="section-intro">
              {translations.valuesIntro}
            </p>
          </div>
          <div className="values-grid">
            <div 
              className="value-card"
              style={{backgroundImage: 'url(/about-page/excellence.jpg)'}}
            >
              <div className="value-overlay"></div>
              <div className="value-content-wrapper">
                <div className="value-icon-wrapper">
                  <i className="fas fa-bullseye"></i>
                </div>
                <h3>{translations.excellence}</h3>
                <p>{translations.excellenceDesc}</p>
              </div>
            </div>
            <div 
              className="value-card"
              style={{backgroundImage: 'url(/about-page/trust.jpg)'}}
            >
              <div className="value-overlay"></div>
              <div className="value-content-wrapper">
                <div className="value-icon-wrapper">
                  <i className="fas fa-handshake"></i>
                </div>
                <h3>{translations.trust}</h3>
                <p>{translations.trustDesc}</p>
              </div>
            </div>
            <div 
              className="value-card"
              style={{backgroundImage: 'url(/about-page/adventure.jpg)'}}
            >
              <div className="value-overlay"></div>
              <div className="value-content-wrapper">
                <div className="value-icon-wrapper">
                  <i className="fas fa-compass"></i>
                </div>
                <h3>{translations.adventure}</h3>
                <p>{translations.adventureDesc}</p>
              </div>
            </div>
            <div 
              className="value-card"
              style={{backgroundImage: 'url(/about-page/luxury.webp)'}}
            >
              <div className="value-overlay"></div>
              <div className="value-content-wrapper">
                <div className="value-icon-wrapper">
                  <i className="fas fa-gem"></i>
                </div>
                <h3>{translations.luxury}</h3>
                <p>{translations.luxuryDesc}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="why-choose-section">
        <div className="container">
          <div className="why-choose-header">
            <p className="section-subtitle">{translations.whyChooseUs}</p>
            <h2 className="section-title">{translations.yourJourneyOurExpertise}</h2>
            <div className="title-divider"></div>
            <p className="section-intro">
              {translations.whyChooseIntro}
            </p>
          </div>
          <div className="why-choose-grid">
            <div className="why-item">
              <h3>{translations.expertTravelPlanning}</h3>
              <p>
                {translations.expertTravelPlanningDesc}
              </p>
            </div>
            <div className="why-item">
              <h3>{translations.handpickedAccommodations}</h3>
              <p>
                {translations.handpickedAccommodationsDesc}
              </p>
            </div>
            <div className="why-item">
              <h3>{translations.customItineraries}</h3>
              <p>
                {translations.customItinerariesDesc}
              </p>
            </div>
            <div className="why-item">
              <h3>{translations.support247}</h3>
              <p>
                {translations.support247Desc}
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="commitment-section">
        <div className="container">
          <div className="commitment-content">
            <p className="section-subtitle">{translations.ourCommitment}</p>
            <h2 className="section-title">{translations.makingTravelAccessible}</h2>
            <div className="title-divider"></div>
            <div className="commitment-text-wrapper">
              <p className="commitment-text">
                {translations.commitmentDesc1}
              </p>
              <p className="commitment-text">
                {translations.commitmentDesc2}
              </p>
              <p className="commitment-text">
                {translations.commitmentDesc3}
              </p>
            </div>
            <Link to="/get-quote" className="btn btn-primary btn-large">
              <span>{translations.startYourJourney}</span>
              <i className="fas fa-arrow-right"></i>
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}

export default About
