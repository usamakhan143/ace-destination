import { useEffect, useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { blogPosts } from '../data/blogData'
import './BlogDetail.css'

const BlogDetail = () => {
  const { slug } = useParams()
  const [blogPost, setBlogPost] = useState(null)

  useEffect(() => {
    window.scrollTo(0, 0)
    const post = blogPosts.find(p => p.slug === slug)
    setBlogPost(post)
  }, [slug])

  if (!blogPost) {
    return (
      <div className="blog-detail-page">
        <div className="container">
          <div className="not-found">
            <h2>Blog Post Not Found</h2>
            <p>We couldn't find a blog post with that title.</p>
            <Link to="/blog" className="btn btn-primary">
              Back to Blog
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
                <h4>Share this article</h4>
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
                    href={`https://twitter.com/intent/tweet?url=${encodeURIComponent(window.location.href)}&text=${encodeURIComponent(blogPost.title)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="social-share-btn twitter"
                    aria-label="Share on Twitter"
                  >
                    <i className="fab fa-twitter"></i>
                    <span>Twitter</span>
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
                <h3>Quick Links</h3>
                <div className="quick-links">
                  <Link to="/travel-packages" className="quick-link-item">
                    <i className="fas fa-suitcase"></i>
                    <span>Travel Packages</span>
                  </Link>
                  <Link to="/destinations" className="quick-link-item">
                    <i className="fas fa-map-marker-alt"></i>
                    <span>Destinations</span>
                  </Link>
                  <Link to="/flights-hotels" className="quick-link-item">
                    <i className="fas fa-plane"></i>
                    <span>Flights & Hotels</span>
                  </Link>
                  <Link to="/gallery" className="quick-link-item">
                    <i className="fas fa-images"></i>
                    <span>Gallery</span>
                  </Link>
                  <Link to="/contact" className="quick-link-item">
                    <i className="fas fa-envelope"></i>
                    <span>Contact Us</span>
                  </Link>
                </div>
              </div>

              <div className="sidebar-widget">
                <h3>Related Posts</h3>
                <div className="related-posts">
                  {blogPosts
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
                <h3>Get a Quote</h3>
                <p>Ready to plan your next adventure? Let our travel experts create a customized itinerary for you.</p>
                <Link to="/get-quote" className="btn btn-primary btn-full">
                  Request a Quote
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
            <h2>Ready to Start Your Journey?</h2>
            <p>Let our travel experts help you plan the perfect trip</p>
            <div className="cta-buttons">
              <Link to="/get-quote" className="btn btn-primary btn-large">
                Get a Quote
              </Link>
              <Link to="/travel-packages" className="btn btn-secondary btn-large">
                View Packages
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default BlogDetail

