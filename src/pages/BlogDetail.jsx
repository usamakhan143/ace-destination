import { useEffect, useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { useLanguage } from '../context/LanguageContext'
import { getBlogPosts } from '../data/blogData'
import { blogTranslations } from '../translations/blog'
import './BlogDetail.css'

const BlogDetail = () => {
  const { slug } = useParams()
  const { currentLanguage } = useLanguage()
  const translations = blogTranslations[currentLanguage] || blogTranslations.en
  const [blogPost, setBlogPost] = useState(null)

  useEffect(() => {
    window.scrollTo(0, 0)
    const posts = getBlogPosts(currentLanguage)
    const post = posts.find(p => p.slug === slug)
    if (post) {
      // Get translated category and read time
      const categoryKey = post.category.toLowerCase().replace(/\s+/g, '')
      const translatedCategory = translations[categoryKey] || post.category
      const translatedReadTime = post.readTime.replace('min read', translations.minRead)
      setBlogPost({
        ...post,
        category: translatedCategory,
        readTime: translatedReadTime
      })
    } else {
      setBlogPost(null)
    }
  }, [slug, currentLanguage])

  if (!blogPost) {
    return (
      <div className="blog-detail-page">
        <div className="container">
          <div className="not-found">
            <h2>{currentLanguage === 'ar' ? 'المقال غير موجود' : currentLanguage === 'fr' ? 'Article Non Trouvé' : currentLanguage === 'es' ? 'Artículo No Encontrado' : currentLanguage === 'de' ? 'Artikel Nicht Gefunden' : currentLanguage === 'it' ? 'Articolo Non Trovato' : 'Blog Post Not Found'}</h2>
            <p>{currentLanguage === 'ar' ? 'لم نتمكن من العثور على مقال بهذا العنوان.' : currentLanguage === 'fr' ? 'Nous n\'avons pas pu trouver d\'article avec ce titre.' : currentLanguage === 'es' ? 'No pudimos encontrar un artículo con ese título.' : currentLanguage === 'de' ? 'Wir konnten keinen Artikel mit diesem Titel finden.' : currentLanguage === 'it' ? 'Non siamo riusciti a trovare un articolo con quel titolo.' : 'We couldn\'t find a blog post with that title.'}</p>
            <Link to="/blog" className="btn btn-primary">
              {currentLanguage === 'ar' ? 'العودة إلى المدونة' : currentLanguage === 'fr' ? 'Retour au Blog' : currentLanguage === 'es' ? 'Volver al Blog' : currentLanguage === 'de' ? 'Zurück zum Blog' : currentLanguage === 'it' ? 'Torna al Blog' : 'Back to Blog'}
            </Link>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="blog-detail-page">
      {/* Hero Section */}
      <section className="blog-detail-hero">
        <div className="hero-background">
          <img src={blogPost.featuredImage} alt={blogPost.title} className="hero-image" />
          <div className="hero-overlay"></div>
        </div>
        <div className="container">
          <div className="hero-content">
            <div className="blog-category-badge">{blogPost.category}</div>
            <h1 className="hero-title">{blogPost.title}</h1>
            <div className="blog-meta-hero">
              <span className="blog-date-hero">{blogPost.date}</span>
              <span className="blog-read-time-hero">{blogPost.readTime}</span>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="blog-detail-content">
        <div className="container">
          <div className="blog-content-wrapper">
            {/* Main Article */}
            <article className="blog-article">
              <div 
                className="blog-content-text"
                dangerouslySetInnerHTML={{ __html: blogPost.content }}
              />
              
              {/* Social Share Section */}
              <div className="social-share-section">
                <h4>{currentLanguage === 'ar' ? 'شارك هذه المقالة' : currentLanguage === 'fr' ? 'Partager cet article' : currentLanguage === 'es' ? 'Compartir este artículo' : currentLanguage === 'de' ? 'Diesen Artikel teilen' : currentLanguage === 'it' ? 'Condividi questo articolo' : 'Share this article'}</h4>
                <div className="social-share-buttons">
                  <a
                    href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(window.location.href)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="social-share-btn facebook"
                    aria-label="Share on Facebook"
                  >
                    <i className="fab fa-facebook-f"></i>
                    <span>Facebook</span>
                  </a>
                  <a
                    href={`https://www.linkedin.com/shareArticle?mini=true&url=${encodeURIComponent(window.location.href)}&title=${encodeURIComponent(blogPost.title)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="social-share-btn linkedin"
                    aria-label="Share on LinkedIn"
                  >
                    <i className="fab fa-linkedin-in"></i>
                    <span>LinkedIn</span>
                  </a>
                  <a
                    href={`https://wa.me/?text=${encodeURIComponent(blogPost.title + ' ' + window.location.href)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="social-share-btn whatsapp"
                    aria-label="Share on WhatsApp"
                  >
                    <i className="fab fa-whatsapp"></i>
                    <span>WhatsApp</span>
                  </a>
                  <button
                    onClick={() => {
                      navigator.clipboard.writeText(window.location.href)
                      alert('Link copied to clipboard!')
                    }}
                    className="social-share-btn copy-link"
                    aria-label="Copy link"
                  >
                    <i className="fas fa-link"></i>
                    <span>Copy Link</span>
                  </button>
                </div>
              </div>
            </article>

            {/* Sidebar */}
            <aside className="blog-sidebar">
              <div className="sidebar-widget">
                <h3>{currentLanguage === 'ar' ? 'روابط سريعة' : currentLanguage === 'fr' ? 'Liens Rapides' : currentLanguage === 'es' ? 'Enlaces Rápidos' : currentLanguage === 'de' ? 'Schnelllinks' : currentLanguage === 'it' ? 'Link Rapidi' : 'Quick Links'}</h3>
                <div className="quick-links">
                  <Link to="/travel-packages" className="quick-link-item">
                    <i className="fas fa-suitcase"></i>
                    <span>{currentLanguage === 'ar' ? 'حزم السفر' : currentLanguage === 'fr' ? 'Forfaits de Voyage' : currentLanguage === 'es' ? 'Paquetes de Viaje' : currentLanguage === 'de' ? 'Reisepakete' : currentLanguage === 'it' ? 'Pacchetti di Viaggio' : 'Travel Packages'}</span>
                  </Link>
                  <Link to="/destinations" className="quick-link-item">
                    <i className="fas fa-map-marker-alt"></i>
                    <span>{currentLanguage === 'ar' ? 'الوجهات' : currentLanguage === 'fr' ? 'Destinations' : currentLanguage === 'es' ? 'Destinos' : currentLanguage === 'de' ? 'Reiseziele' : currentLanguage === 'it' ? 'Destinazioni' : 'Destinations'}</span>
                  </Link>
                  <Link to="/flights-hotels" className="quick-link-item">
                    <i className="fas fa-plane"></i>
                    <span>{currentLanguage === 'ar' ? 'الرحلات والفنادق' : currentLanguage === 'fr' ? 'Vols et Hôtels' : currentLanguage === 'es' ? 'Vuelos y Hoteles' : currentLanguage === 'de' ? 'Flüge & Hotels' : currentLanguage === 'it' ? 'Voli e Hotel' : 'Flights & Hotels'}</span>
                  </Link>
                  <Link to="/gallery" className="quick-link-item">
                    <i className="fas fa-images"></i>
                    <span>{currentLanguage === 'ar' ? 'المعرض' : currentLanguage === 'fr' ? 'Galerie' : currentLanguage === 'es' ? 'Galería' : currentLanguage === 'de' ? 'Galerie' : currentLanguage === 'it' ? 'Galleria' : 'Gallery'}</span>
                  </Link>
                  <Link to="/contact" className="quick-link-item">
                    <i className="fas fa-envelope"></i>
                    <span>{currentLanguage === 'ar' ? 'اتصل بنا' : currentLanguage === 'fr' ? 'Contactez-Nous' : currentLanguage === 'es' ? 'Contáctenos' : currentLanguage === 'de' ? 'Kontaktieren Sie Uns' : currentLanguage === 'it' ? 'Contattaci' : 'Contact Us'}</span>
                  </Link>
                </div>
              </div>

              <div className="sidebar-widget">
                <h3>{currentLanguage === 'ar' ? 'مقالات ذات صلة' : currentLanguage === 'fr' ? 'Articles Connexes' : currentLanguage === 'es' ? 'Artículos Relacionados' : currentLanguage === 'de' ? 'Verwandte Artikel' : currentLanguage === 'it' ? 'Articoli Correlati' : 'Related Posts'}</h3>
                <div className="related-posts">
                  {getBlogPosts(currentLanguage)
                    .filter(post => post.id !== blogPost.id)
                    .slice(0, 2)
                    .map(post => (
                      <Link key={post.id} to={`/blog/${post.slug}`} className="related-post-card">
                        <img src={post.image} alt={post.title} />
                        <div className="related-post-content">
                          <h4>{post.title}</h4>
                          <span className="related-post-date">{post.date}</span>
                        </div>
                      </Link>
                    ))}
                </div>
              </div>

              <div className="sidebar-widget">
                <h3>{currentLanguage === 'ar' ? 'احصل على عرض سعر' : currentLanguage === 'fr' ? 'Obtenir un Devis' : currentLanguage === 'es' ? 'Obtener Cotización' : currentLanguage === 'de' ? 'Angebot Erhalten' : currentLanguage === 'it' ? 'Ottieni un Preventivo' : 'Get a Quote'}</h3>
                <p>{currentLanguage === 'ar' ? 'هل أنت مستعد لتخطيط مغامرتك القادمة؟ دع خبراء السفر لدينا ينشئون خط سير مخصص لك.' : currentLanguage === 'fr' ? 'Prêt à planifier votre prochaine aventure? Laissez nos experts en voyage créer un itinéraire personnalisé pour vous.' : currentLanguage === 'es' ? '¿Listo para planificar tu próxima aventura? Deja que nuestros expertos en viajes creen un itinerario personalizado para ti.' : currentLanguage === 'de' ? 'Bereit, Ihr nächstes Abenteuer zu planen? Lassen Sie unsere Reiseexperten ein personalisiertes Reiseprogramm für Sie erstellen.' : currentLanguage === 'it' ? 'Pronto a pianificare la tua prossima avventura? Lascia che i nostri esperti di viaggio creino un itinerario personalizzato per te.' : 'Ready to plan your next adventure? Let our travel experts create a customized itinerary for you.'}</p>
                <Link to="/get-quote" className="btn btn-primary btn-full">
                  {currentLanguage === 'ar' ? 'طلب عرض سعر' : currentLanguage === 'fr' ? 'Demander un Devis' : currentLanguage === 'es' ? 'Solicitar Cotización' : currentLanguage === 'de' ? 'Angebot Anfordern' : currentLanguage === 'it' ? 'Richiedi un Preventivo' : 'Request a Quote'}
                </Link>
              </div>
            </aside>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="blog-cta-section">
        <div className="container">
          <div className="cta-content">
            <h2>{currentLanguage === 'ar' ? 'هل أنت مستعد لبدء رحلتك؟' : currentLanguage === 'fr' ? 'Prêt à Commencer Votre Voyage?' : currentLanguage === 'es' ? '¿Listo para Comenzar Tu Viaje?' : currentLanguage === 'de' ? 'Bereit, Ihre Reise Zu Beginnen?' : currentLanguage === 'it' ? 'Pronto a Iniziare Il Tuo Viaggio?' : 'Ready to Start Your Journey?'}</h2>
            <p>{currentLanguage === 'ar' ? 'دع خبراء السفر لدينا يساعدونك في تخطيط الرحلة المثالية' : currentLanguage === 'fr' ? 'Laissez nos experts en voyage vous aider à planifier le voyage parfait' : currentLanguage === 'es' ? 'Deja que nuestros expertos en viajes te ayuden a planificar el viaje perfecto' : currentLanguage === 'de' ? 'Lassen Sie unsere Reiseexperten Ihnen helfen, die perfekte Reise zu planen' : currentLanguage === 'it' ? 'Lascia che i nostri esperti di viaggio ti aiutino a pianificare il viaggio perfetto' : 'Let our travel experts help you plan the perfect trip'}</p>
            <div className="cta-buttons">
              <Link to="/get-quote" className="btn btn-primary btn-large">
                {currentLanguage === 'ar' ? 'احصل على عرض سعر' : currentLanguage === 'fr' ? 'Obtenir un Devis' : currentLanguage === 'es' ? 'Obtener Cotización' : currentLanguage === 'de' ? 'Angebot Erhalten' : currentLanguage === 'it' ? 'Ottieni un Preventivo' : 'Get a Quote'}
              </Link>
              <Link to="/travel-packages" className="btn btn-secondary btn-large">
                {currentLanguage === 'ar' ? 'عرض الحزم' : currentLanguage === 'fr' ? 'Voir les Forfaits' : currentLanguage === 'es' ? 'Ver Paquetes' : currentLanguage === 'de' ? 'Pakete Ansehen' : currentLanguage === 'it' ? 'Vedi Pacchetti' : 'View Packages'}
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default BlogDetail

