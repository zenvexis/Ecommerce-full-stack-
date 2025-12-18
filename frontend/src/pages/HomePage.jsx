import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import axios from 'axios'
import GlobalSearchBar from '../components/common/GlobalSearchBar'
import { useCart } from '../cart/CartContext'

const API_BASE = import.meta.env.VITE_API_BASE || 'http://localhost:8080'

const HERO_SLIDES = [
  {
    id: 1,
    image:
      'https://images.pexels.com/photos/5632371/pexels-photo-5632371.jpeg?auto=compress&cs=tinysrgb&w=1600',
    title: 'Elevate Your Shopping Experience',
    subtitle: 'Discover a world of premium products curated just for you. Quality meets style in every item.',
    ctaText: 'Shop Now',
    ctaLink: '/products',
  },
  {
    id: 2,
    image:
      'https://images.pexels.com/photos/3965545/pexels-photo-3965545.jpeg?auto=compress&cs=tinysrgb&w=1600',
    title: 'Manage Your Business with Ease',
    subtitle: 'Powerful admin tools to track sales, manage inventory, and grow your ecommerce empire.',
    ctaText: 'Admin Dashboard',
    ctaLink: '/admin',
  },
  {
    id: 3,
    image:
      'https://images.pexels.com/photos/3183150/pexels-photo-3183150.jpeg?auto=compress&cs=tinysrgb&w=1600',
    title: 'Secure & Seamless Transactions',
    subtitle: 'Experience peace of mind with our secure payment and authentication systems.',
    ctaText: 'Join Us',
    ctaLink: '/register',
  },
]

export default function HomePage() {
  const [products, setProducts] = useState([])
  const [categories, setCategories] = useState([])
  const [search, setSearch] = useState('')
  const [activeSlide, setActiveSlide] = useState(0)
  const { addItem } = useCart()

  useEffect(() => {
    async function load() {
      try {
        console.log('Fetching products and categories from:', API_BASE)
        const [prodRes, catRes] = await Promise.all([
          axios.get(`${API_BASE}/api/products`),
          axios.get(`${API_BASE}/api/categories`),
        ])
        console.log('Products fetched:', prodRes.data)
        console.log('Categories fetched:', catRes.data)
        setProducts(prodRes.data || [])
        setCategories(catRes.data || [])
      } catch (e) {
        console.error("Failed to load data", e)
        console.error("Error details:", e.response?.data || e.message)
      }
    }
    load()
  }, [])

  useEffect(() => {
    const handle = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % HERO_SLIDES.length)
    }, 5000)
    return () => clearInterval(handle)
  }, [])

  // Show more products (up to 12) and ensure we show the latest ones
  const featured = products.slice(0, 12)
  const filteredFeatured =
    search.trim().length === 0
      ? featured
      : featured.filter((p) => {
        const term = search.toLowerCase()
        return (
          p.name?.toLowerCase().includes(term) ||
          p.description?.toLowerCase().includes(term) ||
          String(p.price).includes(term)
        )
      })

  const currentSlide = HERO_SLIDES[activeSlide]

  return (
    <div className="home-page">
      {/* Hero Section */}
      <section className="hero-section" style={{ backgroundImage: `url(${currentSlide.image})` }}>
        <div className="hero-overlay">
          <div className="hero-content fade-in-up">
            <h1>{currentSlide.title}</h1>
            <p>{currentSlide.subtitle}</p>
            <div className="hero-actions">
              <Link to={currentSlide.ctaLink} className="btn btn-primary btn-lg">
                {currentSlide.ctaText}
              </Link>
              <Link to="/products" className="btn btn-outline btn-lg text-white border-white hover:bg-white hover:text-black">
                Explore Collection
              </Link>
            </div>
          </div>
          <div className="hero-dots">
            {HERO_SLIDES.map((slide, index) => (
              <button
                key={slide.id}
                type="button"
                className={`hero-dot ${index === activeSlide ? 'active' : ''}`}
                onClick={() => setActiveSlide(index)}
                aria-label={`Go to slide ${index + 1}`}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Main content band under hero, above footer */}
      <section className="home-main">
        <div className="home-main-inner">
          <GlobalSearchBar value={search} onChange={setSearch} />

          <section className="home-section">
            <header className="home-section-header">
              <h2>Browse by Category</h2>
              <p>Explore our wide range of collections.</p>
            </header>
            <div className="category-grid">
              {categories.map((c) => (
                <div key={c.id} className="category-card">
                  <div className="category-icon">
                    {c.name.charAt(0).toUpperCase()}
                  </div>
                  <span className="category-name">{c.name}</span>
                </div>
              ))}
              {categories.length === 0 && (
                <div className="col-span-full text-center py-8 text-gray-500">
                  No categories found.
                </div>
              )}
            </div>
          </section>

          <section className="home-section">
            <header className="home-section-header">
              <h2>Featured Products</h2>
              <p>Hand-picked items loaded from your backend.</p>
            </header>
            <div className="card-grid">
              {filteredFeatured.map((p) => (
                <article key={p.id} className="product-card">
                  <div className="product-thumb">
                    {p.imageUrl ? (
                      <>
                        {console.log('Product:', p.name, 'ImageURL:', p.imageUrl, 'Full URL:', `${API_BASE}${p.imageUrl}`)}
                        <img
                          src={`${API_BASE}${p.imageUrl}`}
                          alt={p.name}
                          onError={(e) => {
                            console.error('Image failed to load:', `${API_BASE}${p.imageUrl}`)
                            e.target.style.display = 'none'
                          }}
                        />
                      </>
                    ) : (
                      <div style={{ width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', fontSize: '2rem', fontWeight: 'bold', opacity: 0.5 }}>
                        {p.name.charAt(0)}
                      </div>
                    )}
                  </div>
                  <div className="product-body">
                    <h3>{p.name}</h3>
                    <p className="product-price">${p.price}</p>
                    <p className="product-description">{p.description}</p>
                    <div className="product-actions">
                      <Link to={`/products/${p.id}`} className="btn btn-outline">
                        View
                      </Link>
                      <button
                        type="button"
                        className="btn btn-primary"
                        onClick={() => addItem(p, 1)}
                      >
                        Add to Cart
                      </button>
                    </div>
                  </div>
                </article>
              ))}
              {filteredFeatured.length === 0 && (
                <div className="col-span-full text-center py-12">
                  <p className="text-xl text-gray-500">No products match your search.</p>
                </div>
              )}
            </div>
          </section>
        </div>
      </section>
    </div>
  )
}



