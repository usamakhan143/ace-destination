import { createContext, useContext, useState, useEffect } from 'react'
import { DEFAULT_LANGUAGE } from '../config/languages'

const LanguageContext = createContext()

export const LanguageProvider = ({ children }) => {
  const [currentLanguage, setCurrentLanguage] = useState(() => {
    return localStorage.getItem('preferredLanguage') || DEFAULT_LANGUAGE
  })

  useEffect(() => {
    localStorage.setItem('preferredLanguage', currentLanguage)
    // Update HTML lang attribute
    document.documentElement.lang = currentLanguage
  }, [currentLanguage])

  // Translation helper function
  const t = (translations) => {
    return translations[currentLanguage] || translations[DEFAULT_LANGUAGE] || ''
  }

  return (
    <LanguageContext.Provider value={{ currentLanguage, setCurrentLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  )
}

export const useLanguage = () => {
  const context = useContext(LanguageContext)
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider')
  }
  return context
}
