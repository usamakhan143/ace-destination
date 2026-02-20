import { Link } from 'react-router-dom'
import { useLanguage } from '../context/LanguageContext'
import { getBlogPosts } from '../data/blogData'
import { blogTranslations } from '../translations/blog'
import './Blog.css'

const Blog = () => {
  const { currentLanguage } = useLanguage()
  const translations = blogTranslations[currentLanguage] || blogTranslations.en
  
  // Get translated blog posts
  const translatedPosts = getBlogPosts(currentLanguage).map(post => {
    // Get translated category (fallback)
    const categoryKey = post.category.toLowerCase().replace(/\s+/g, '')
    const translatedCategory = translations[categoryKey] || post.category
    
    // Get translated read time
    const translatedReadTime = post.readTime.replace('min read', translations.minRead)
    
    return {
      ...post,
      category: translatedCategory,
      readTime: translatedReadTime
    }
  })

  return (
    <div className="blog">
      <section className="blog-hero">
        <div className="hero-background">
          <img 
            src="/blog-page.jpg" 
            alt="Travel Blog" 
            className="hero-image"
          />
          <div className="hero-overlay"></div>
        </div>
        <div className="container">
          <div className="hero-content">
            <p className="hero-subtitle">{translations.travelInsights}</p>
            <h1 className="hero-title">{translations.travelBlog}</h1>
            <p className="hero-description">{translations.blogDescription}</p>
          </div>
        </div>
      </section>

      <section className="blog-content">
        <div className="container">
          <div className="blog-intro">
            <h2>{translations.latestTravelInsights}</h2>
            <p>
              {translations.blogIntro}
            </p>
          </div>

          <div className="blog-grid">
            {translatedPosts.map(post => (
              <article key={post.id} className="blog-card">
                <div className="blog-image">
                  <img src={post.image} alt={post.title} />
                  <div className="blog-category">{post.category}</div>
                </div>
                <div className="blog-content-inner">
                  <div className="blog-meta">
                    <span className="blog-date">{post.date}</span>
                    <span className="blog-read-time">{post.readTime}</span>
                  </div>
                  <h3>{post.title}</h3>
                  <p className="blog-excerpt">{post.excerpt}</p>
                  <Link to={`/blog/${post.slug}`} className="blog-link">
                    {translations.readMore} →
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}

export default Blog

