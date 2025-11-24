import { Link } from 'react-router-dom'
import { blogPosts } from '../data/blogData'
import './Blog.css'

const Blog = () => {

  return (
    <div className="blog">
      <section className="blog-hero">
        <div className="hero-background">
          <img 
            src="https://images.unsplash.com/photo-1488646953014-85cb44e25828?w=1600&q=80" 
            alt="Travel Blog" 
            className="hero-image"
          />
          <div className="hero-overlay"></div>
        </div>
        <div className="container">
          <div className="hero-content">
            <p className="hero-subtitle">Travel Insights</p>
            <h1 className="hero-title">Travel Blog</h1>
            <p className="hero-description">Discover travel tips, destination guides, and inspiring stories from our travel experts</p>
          </div>
        </div>
      </section>

      <section className="blog-content">
        <div className="container">
          <div className="blog-intro">
            <h2>Latest Travel Insights</h2>
            <p>
              Stay updated with the latest travel trends, destination guides, and expert tips 
              from our travel consultants. Whether you're planning your first trip or your 
              hundredth, our blog has something for every traveler.
            </p>
          </div>

          <div className="blog-grid">
            {blogPosts.map(post => (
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
                    Read More →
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

