import axios from 'axios'

const TRANSLATION_API = '/api/translate.php'

// Cache for translations to avoid repeated API calls
const translationCache = new Map()

// Generate cache key
const getCacheKey = (text, source, target) => `${source}_${target}_${text}`

/**
 * Translate text using Google Translate API
 * @param {string} text - Text to translate
 * @param {string} targetLanguage - Target language code (e.g., 'fr', 'es')
 * @param {string} sourceLanguage - Source language code (default: 'en')
 * @returns {Promise<string>} Translated text
 */
export const translateText = async (text, targetLanguage, sourceLanguage = 'en') => {
  if (!text || !text.trim()) {
    return text
  }

  if (sourceLanguage === targetLanguage) {
    return text
  }

  // Check cache first
  const cacheKey = getCacheKey(text, sourceLanguage, targetLanguage)
  if (translationCache.has(cacheKey)) {
    return translationCache.get(cacheKey)
  }

  try {
    const response = await axios.post(TRANSLATION_API, {
      text: text,
      source: sourceLanguage,
      target: targetLanguage
    })

    if (response.data.success && response.data.translatedText) {
      const translatedText = response.data.translatedText
      
      // Cache the translation
      translationCache.set(cacheKey, translatedText)
      
      return translatedText
    } else {
      console.error('Translation error:', response.data)
      return text // Return original text on error
    }
  } catch (error) {
    console.error('Translation API error:', error)
    return text // Return original text on error
  }
}

/**
 * Translate multiple texts
 * @param {string[]} texts - Array of texts to translate
 * @param {string} targetLanguage - Target language code
 * @param {string} sourceLanguage - Source language code
 * @returns {Promise<string[]>} Array of translated texts
 */
export const translateMultiple = async (texts, targetLanguage, sourceLanguage = 'en') => {
  const translations = await Promise.all(
    texts.map(text => translateText(text, targetLanguage, sourceLanguage))
  )
  return translations
}

/**
 * Clear translation cache
 */
export const clearTranslationCache = () => {
  translationCache.clear()
}

