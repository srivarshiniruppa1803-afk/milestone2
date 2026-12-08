
import { Link, NavLink } from 'react-router-dom';
import { ShoppingBag, Search, Menu, X } from 'lucide-react';
import { useState } from 'react';
import { useCart } from '../context/CartContext';

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const { cartCount } = useCart();

  return (
    <nav className="navbar">
      <div className="navbar-container">

        <Link to="/" className="navbar-logo">
          LUXORA<span>.</span>
        </Link>

        <div className="nav-links">
          <NavLink to="/">Home</NavLink>
          <a href="#products">Shop</a>
          <a href="#categories">Categories</a>
          <a href="#about">About</a>
        </div>

        <div className="nav-actions">
          <button className="nav-icon" aria-label="Search">
            <Search size={20} />
          </button>

          <Link to="/cart" className="cart-icon">
            <ShoppingBag size={21} />

            <span className="cart-count">
              {cartCount}
            </span>
          </Link>

          <button
            className="menu-toggle"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
          >
            {menuOpen ? <X size={25} /> : <Menu size={25} />}
          </button>
        </div>

      </div>

      {menuOpen && (
        <div className="mobile-menu">
          <NavLink to="/" onClick={() => setMenuOpen(false)}>
            Home
          </NavLink>

          <a href="#products" onClick={() => setMenuOpen(false)}>
            Shop
          </a>

          <a href="#categories" onClick={() => setMenuOpen(false)}>
            Categories
          </a>

          <a href="#about" onClick={() => setMenuOpen(false)}>
            About
          </a>
        </div>
      )}
    </nav>
  );
}

export default Navbar;
