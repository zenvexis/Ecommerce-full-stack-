import { Link } from 'react-router-dom'

export default function Footer() {
  return (
    <footer className="app-footer">
      <div className="footer-content">
        <div className="footer-col">
          <div className="footer-brand">MidTerm Shop</div>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', lineHeight: '1.6', maxWidth: '250px' }}>
            Your premium destination for quality products. Experience shopping like never before.
          </p>
        </div>

        <div className="footer-col">
          <h4>Shop</h4>
          <div className="footer-links">
            <Link to="/products">All Products</Link>
            <Link to="/products?category=new">New Arrivals</Link>
            <Link to="/products?category=featured">Featured</Link>
          </div>
        </div>

        <div className="footer-col">
          <h4>Company</h4>
          <div className="footer-links">
            <Link to="/about">About Us</Link>
            <Link to="/contact">Contact</Link>
            <Link to="/privacy">Privacy Policy</Link>
            <Link to="/terms">Terms of Service</Link>
          </div>
        </div>

        <div className="footer-col">
          <h4>Stay Connected</h4>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginBottom: '1rem' }}>
            Subscribe to our newsletter for updates and exclusive offers.
          </p>
          <div style={{ display: 'flex', gap: '0.5rem' }}>
            <input
              type="email"
              placeholder="Enter your email"
              className="input"
              style={{ padding: '0.5rem 1rem', fontSize: '0.85rem' }}
            />
            <button className="btn btn-primary" style={{ padding: '0.5rem 1rem' }}>
              Subscribe
            </button>
          </div>
        </div>
      </div>

      <div style={{
        borderTop: '1px solid var(--border-light)',
        marginTop: '3rem',
        paddingTop: '1.5rem',
        textAlign: 'center',
        color: 'var(--text-muted)',
        fontSize: '0.85rem'
      }}>
        © {new Date().getFullYear()} MidTerm Shop. All rights reserved.
      </div>
    </footer>
  )
}





