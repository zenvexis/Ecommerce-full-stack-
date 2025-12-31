import { Link, NavLink, useNavigate } from 'react-router-dom'
import { useAuth } from '../../auth/AuthContext'
import { useCart } from '../../cart/CartContext'
import GlobalSearchBar from '../common/GlobalSearchBar'

export default function Navbar() {
  const { user, logout } = useAuth()
  const { items } = useCart()
  const navigate = useNavigate()

  const handleLogout = () => {
    logout()
    navigate('/')
  }

  const cartItemCount = items.reduce((sum, item) => sum + item.quantity, 0)

  return (
    <header className="navbar">
      <div className="navbar-left">
        <Link to="/" className="navbar-logo">
          <span className="logo-dot" />
          <span className="logo-text">MidTerm Shop</span>
        </Link>
        <nav className="navbar-links">
          <NavLink to="/" end>
            Home
          </NavLink>
          <NavLink to="/products">Products</NavLink>
          {user && !user.roles?.includes('ADMIN') && <NavLink to="/orders">My Orders</NavLink>}
          {user && user.roles?.includes('ADMIN') && <NavLink to="/admin">Admin</NavLink>}
        </nav>
      </div>
      <div className="navbar-right">
        <div style={{ flex: 1, maxWidth: '600px', margin: '0 1.5rem' }}>
          <GlobalSearchBar />
        </div>
        <NavLink to="/cart" className="cart-link">
          <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="9" cy="21" r="1"></circle>
            <circle cx="20" cy="21" r="1"></circle>
            <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path>
          </svg>
          Cart
          {cartItemCount > 0 && <span className="cart-badge">{cartItemCount}</span>}
        </NavLink>
        {!user && (
          <>
            <NavLink to="/login" className="btn btn-outline">
              Login
            </NavLink>
            <NavLink to="/register" className="btn btn-primary">
              Sign up
            </NavLink>
          </>
        )}
        {user && (
          <div className="navbar-user">
            <span className="navbar-username">{user.username}</span>
            <button type="button" className="btn btn-outline" onClick={handleLogout}>
              Logout
            </button>
          </div>
        )}
      </div>
    </header>
  )
}





