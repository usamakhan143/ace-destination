import { useState, useRef, useEffect } from 'react'
import { LANGUAGES, DEFAULT_LANGUAGE } from '../config/languages'
import { useLanguage } from '../context/LanguageContext'
import './LanguageSelector.css'

const LanguageSelector = ({ placement = 'desktop' }) => {
  const { currentLanguage, setCurrentLanguage } = useLanguage()
  const [isOpen, setIsOpen] = useState(false)
  const [dropdownPosition, setDropdownPosition] = useState({ right: 0, left: 'auto' })
  const containerRef = useRef(null)
  const buttonRef = useRef(null)
  const dropdownRef = useRef(null)

  const currentLang = LANGUAGES.find(lang => lang.code === currentLanguage) || LANGUAGES[0]

  // Center dropdown for both desktop and mobile
  useEffect(() => {
    if (isOpen) {
      setDropdownPosition({ right: '50%', left: 'auto', transform: 'translateX(50%)' })
    }
  }, [isOpen])

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (containerRef.current && !containerRef.current.contains(event.target)) {
        setIsOpen(false)
      }
    }

    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside)
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside)
    }
  }, [isOpen])

  const handleLanguageChange = (languageCode) => {
    setCurrentLanguage(languageCode)
    setIsOpen(false)
    // Store in localStorage
    localStorage.setItem('preferredLanguage', languageCode)
  }

  return (
    <div 
      className={`language-selector language-selector-${placement}`}
      ref={containerRef}
    >
      <button
        ref={buttonRef}
        className="language-selector-button"
        onClick={() => setIsOpen(!isOpen)}
        aria-label="Select language"
        aria-expanded={isOpen}
      >
        <span className="language-flag">{currentLang.flag}</span>
        <span className="language-code">{currentLang.code.toUpperCase()}</span>
        <i className={`fas fa-chevron-${isOpen ? 'up' : 'down'}`}></i>
      </button>

      {isOpen && (
        <div 
          ref={dropdownRef}
          className="language-dropdown"
          style={{
            ...dropdownPosition,
            maxWidth: placement === 'mobile' 
              ? `min(180px, calc(100vw - 2rem))` 
              : '280px'
          }}
        >
          {LANGUAGES.map((lang) => (
            <button
              key={lang.code}
              className={`language-option ${currentLanguage === lang.code ? 'active' : ''}`}
              onClick={() => handleLanguageChange(lang.code)}
            >
              <span className="language-flag">{lang.flag}</span>
              <span className="language-name">{lang.name}</span>
              <span className="language-native">{lang.nativeName}</span>
            </button>
          ))}
        </div>
      )}
    </div>
  )
}

export default LanguageSelector

