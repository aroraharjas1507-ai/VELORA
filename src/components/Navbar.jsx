import React, { useState, useEffect } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Search,
  Heart,
  ShoppingBag,
  User,
  Menu,
  X,
  ChevronDown,
  ArrowRight,
  ShieldCheck,
  Sparkles
} from 'lucide-react';
import { useCartStore } from '../store/cartStore';
import { useWishlistStore } from '../store/wishlistStore';
import { useAuthStore } from '../store/authStore';
import { categories } from '../data/categories';
import SearchBar from './SearchBar';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isCategoriesDropdownOpen, setIsCategoriesDropdownOpen] = useState(false);
  const [mobileCategoriesExpanded, setMobileCategoriesExpanded] = useState(false);

  const cartCount = useCartStore((state) => state.getCartCount());
  const wishlistCount = useWishlistStore((state) => state.getWishlistCount());
  const { isAuthenticated, user } = useAuthStore();
  const location = useLocation();

  // Close menus on route change
  useEffect(() => {
    setIsMobileMenuOpen(false);
    setIsCategoriesDropdownOpen(false);
  }, [location.pathname]);

  // Scroll listener for sticky header styling
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 30) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      {/* Announcement Bar */}
      <div
        style={{
          backgroundColor: 'var(--color-charcoal)',
          color: 'var(--color-cream)',
          fontSize: '0.75rem',
          fontWeight: 500,
          letterSpacing: '0.1em',
          textTransform: 'uppercase',
          padding: '0.55rem 1rem',
          textAlign: 'center',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          gap: '8px',
          zIndex: 50,
          position: 'relative'
        }}
      >
        <Sparkles size={13} style={{ color: 'var(--color-sage)' }} />
        <span>FREE SHIPPING ON ORDERS ABOVE ₹999 | DISCOVER YOUR EVERYDAY FAVORITES</span>
        <Sparkles size={13} style={{ color: 'var(--color-sage)' }} />
      </div>

      {/* Main Sticky Navbar */}
      <header
        style={{
          position: 'sticky',
          top: 0,
          zIndex: 40,
          backgroundColor: isScrolled ? 'rgba(248, 245, 239, 0.94)' : 'var(--color-cream)',
          backdropFilter: isScrolled ? 'blur(12px)' : 'none',
          borderBottom: isScrolled
            ? '1px solid rgba(37, 40, 32, 0.1)'
            : '1px solid rgba(37, 40, 32, 0.05)',
          transition: 'all 0.3s ease',
          boxShadow: isScrolled ? '0 4px 20px rgba(37, 40, 32, 0.04)' : 'none'
        }}
      >
        <div
          className="container"
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            height: '74px'
          }}
        >
          {/* Left: Mobile Hamburger + Desktop Nav Links */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '2rem' }}>
            {/* Mobile Hamburger Button */}
            <button
              onClick={() => setIsMobileMenuOpen(true)}
              aria-label="Open navigation menu"
              style={{
                display: 'none',
                alignItems: 'center',
                justifyContent: 'center',
                padding: '8px',
                color: 'var(--color-charcoal)'
              }}
              className="mobile-menu-trigger"
            >
              <Menu size={24} />
            </button>

            {/* Desktop Navigation Links */}
            <nav
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '1.75rem'
              }}
              className="desktop-nav"
            >
              <NavLink
                to="/"
                style={({ isActive }) => ({
                  fontSize: '0.88rem',
                  fontWeight: isActive ? 700 : 500,
                  color: isActive ? 'var(--color-sage-dark)' : 'var(--color-charcoal)',
                  position: 'relative',
                  padding: '6px 0',
                  letterSpacing: '0.02em'
                })}
              >
                Home
              </NavLink>

              <NavLink
                to="/shop"
                style={({ isActive }) => ({
                  fontSize: '0.88rem',
                  fontWeight: isActive ? 700 : 500,
                  color: isActive ? 'var(--color-sage-dark)' : 'var(--color-charcoal)',
                  position: 'relative',
                  padding: '6px 0',
                  letterSpacing: '0.02em'
                })}
              >
                Shop
              </NavLink>

              {/* Categories Hover Dropdown */}
              <div
                style={{ position: 'relative' }}
                onMouseEnter={() => setIsCategoriesDropdownOpen(true)}
                onMouseLeave={() => setIsCategoriesDropdownOpen(false)}
              >
                <button
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '4px',
                    fontSize: '0.88rem',
                    fontWeight: 500,
                    color: 'var(--color-charcoal)',
                    padding: '6px 0',
                    letterSpacing: '0.02em'
                  }}
                >
                  <span>Categories</span>
                  <ChevronDown
                    size={14}
                    style={{
                      transform: isCategoriesDropdownOpen ? 'rotate(180deg)' : 'rotate(0)',
                      transition: 'transform 0.2s ease'
                    }}
                  />
                </button>

                {/* Dropdown Menu Panel */}
                <AnimatePresence>
                  {isCategoriesDropdownOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: 10, scale: 0.98 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 10, scale: 0.98 }}
                      transition={{ duration: 0.2 }}
                      style={{
                        position: 'absolute',
                        top: '100%',
                        left: '-20px',
                        width: '560px',
                        backgroundColor: '#FFFFFF',
                        borderRadius: '16px',
                        padding: '1.5rem',
                        boxShadow: '0 16px 40px rgba(37, 40, 32, 0.12)',
                        border: '1px solid var(--border-subtle)',
                        zIndex: 100,
                        display: 'grid',
                        gridTemplateColumns: 'repeat(2, 1fr)',
                        gap: '1rem'
                      }}
                    >
                      {categories.map((cat) => (
                        <Link
                          key={cat.id}
                          to={`/category/${cat.slug}`}
                          onClick={() => setIsCategoriesDropdownOpen(false)}
                          style={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: '12px',
                            padding: '8px',
                            borderRadius: '10px',
                            transition: 'background-color 0.15s ease'
                          }}
                          onMouseEnter={(e) => {
                            e.currentTarget.style.backgroundColor = 'var(--color-cream)';
                          }}
                          onMouseLeave={(e) => {
                            e.currentTarget.style.backgroundColor = 'transparent';
                          }}
                        >
                          <img
                            src={cat.image}
                            alt={cat.name}
                            style={{
                              width: '46px',
                              height: '46px',
                              borderRadius: '8px',
                              objectFit: 'cover',
                              flexShrink: 0
                            }}
                          />
                          <div>
                            <span
                              style={{
                                display: 'block',
                                fontSize: '0.88rem',
                                fontWeight: 600,
                                color: 'var(--color-charcoal)'
                              }}
                            >
                              {cat.name}
                            </span>
                            <span
                              style={{
                                display: 'block',
                                fontSize: '0.72rem',
                                color: 'var(--color-muted-gray)'
                              }}
                            >
                              {cat.itemCount}
                            </span>
                          </div>
                        </Link>
                      ))}

                      <div
                        style={{
                          gridColumn: 'span 2',
                          paddingTop: '0.85rem',
                          marginTop: '0.25rem',
                          borderTop: '1px solid var(--border-subtle)',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'space-between'
                        }}
                      >
                        <span style={{ fontSize: '0.78rem', color: 'var(--color-muted-gray)' }}>
                          Curated lifestyle collections
                        </span>
                        <Link
                          to="/shop"
                          onClick={() => setIsCategoriesDropdownOpen(false)}
                          style={{
                            fontSize: '0.8rem',
                            fontWeight: 600,
                            color: 'var(--color-sage-dark)',
                            display: 'flex',
                            alignItems: 'center',
                            gap: '4px'
                          }}
                        >
                          Browse All Collections <ArrowRight size={14} />
                        </Link>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              <NavLink
                to="/shop?filter=new"
                style={({ isActive }) => ({
                  fontSize: '0.88rem',
                  fontWeight: isActive ? 700 : 500,
                  color: isActive ? 'var(--color-sage-dark)' : 'var(--color-charcoal)',
                  position: 'relative',
                  padding: '6px 0',
                  letterSpacing: '0.02em'
                })}
              >
                New Arrivals
              </NavLink>

              <NavLink
                to="/shop?filter=bestseller"
                style={({ isActive }) => ({
                  fontSize: '0.88rem',
                  fontWeight: isActive ? 700 : 500,
                  color: isActive ? 'var(--color-sage-dark)' : 'var(--color-charcoal)',
                  position: 'relative',
                  padding: '6px 0',
                  letterSpacing: '0.02em'
                })}
              >
                Best Sellers
              </NavLink>

              <NavLink
                to="/atelier"
                style={({ isActive }) => ({
                  fontSize: '0.88rem',
                  fontWeight: 600,
                  color: isActive ? 'var(--color-terracotta)' : 'var(--color-charcoal)',
                  position: 'relative',
                  padding: '6px 12px',
                  borderRadius: 'var(--radius-full)',
                  backgroundColor: isActive ? 'var(--color-terracotta-soft)' : 'var(--color-cream-subtle)',
                  letterSpacing: '0.02em',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '6px'
                })}
              >
                <span>Atelier Rail</span>
                <span
                  style={{
                    fontSize: '9px',
                    backgroundColor: 'var(--color-terracotta)',
                    color: 'var(--color-white)',
                    padding: '2px 6px',
                    borderRadius: 'var(--radius-xs)',
                    textTransform: 'uppercase',
                    letterSpacing: '0.06em'
                  }}
                >
                  3D
                </span>
              </NavLink>

              <NavLink
                to="/fitting-room"
                style={({ isActive }) => ({
                  fontSize: '0.88rem',
                  fontWeight: 600,
                  color: isActive ? 'var(--color-sage-dark)' : 'var(--color-charcoal)',
                  position: 'relative',
                  padding: '6px 12px',
                  borderRadius: 'var(--radius-full)',
                  backgroundColor: 'var(--color-soft-sage-light)',
                  letterSpacing: '0.02em',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '5px'
                })}
              >
                <Sparkles size={13} style={{ color: 'var(--color-sage-dark)' }} />
                <span>Fitting Room</span>
              </NavLink>

              <NavLink
                to="/about"
                style={({ isActive }) => ({
                  fontSize: '0.88rem',
                  fontWeight: isActive ? 700 : 500,
                  color: isActive ? 'var(--color-sage-dark)' : 'var(--color-charcoal)',
                  position: 'relative',
                  padding: '6px 0',
                  letterSpacing: '0.02em'
                })}
              >
                About Us
              </NavLink>
            </nav>
          </div>

          {/* Center: Brand Logo */}
          <Link
            to="/"
            style={{
              fontFamily: 'var(--font-serif)',
              fontSize: '1.95rem',
              fontWeight: 600,
              letterSpacing: '0.12em',
              color: 'var(--color-charcoal)',
              textTransform: 'uppercase',
              userSelect: 'none'
            }}
          >
            VELORA
          </Link>

          {/* Right: Actions (Search, Account, Wishlist, Cart) */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
            {/* Search Trigger Button */}
            <button
              onClick={() => setIsSearchOpen(true)}
              aria-label="Open search dialog"
              style={{
                width: '40px',
                height: '40px',
                borderRadius: '50%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: 'var(--color-charcoal)',
                transition: 'background-color 0.2s ease'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor = 'rgba(37, 40, 32, 0.05)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = 'transparent';
              }}
            >
              <Search size={20} />
            </button>

            {/* User Account Link */}
            <Link
              to={isAuthenticated ? '/profile' : '/login'}
              aria-label="User Account"
              style={{
                width: '40px',
                height: '40px',
                borderRadius: '50%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: 'var(--color-charcoal)',
                transition: 'background-color 0.2s ease'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor = 'rgba(37, 40, 32, 0.05)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = 'transparent';
              }}
            >
              <User size={20} />
            </Link>

            {/* Wishlist Link with Badge */}
            <Link
              to="/wishlist"
              aria-label={`Wishlist with ${wishlistCount} items`}
              style={{
                width: '40px',
                height: '40px',
                borderRadius: '50%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: 'var(--color-charcoal)',
                position: 'relative',
                transition: 'background-color 0.2s ease'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor = 'rgba(37, 40, 32, 0.05)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = 'transparent';
              }}
            >
              <Heart size={20} />
              {wishlistCount > 0 && (
                <span
                  style={{
                    position: 'absolute',
                    top: '4px',
                    right: '4px',
                    backgroundColor: 'var(--color-terracotta)',
                    color: '#FFFFFF',
                    fontSize: '0.68rem',
                    fontWeight: 700,
                    width: '18px',
                    height: '18px',
                    borderRadius: '50%',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    lineHeight: 1
                  }}
                >
                  {wishlistCount}
                </span>
              )}
            </Link>

            {/* Cart Link with Badge */}
            <Link
              to="/cart"
              aria-label={`Shopping cart with ${cartCount} items`}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                padding: '6px 14px',
                borderRadius: '9999px',
                backgroundColor: 'var(--color-charcoal)',
                color: 'var(--color-cream)',
                fontSize: '0.84rem',
                fontWeight: 600,
                transition: 'transform 0.2s ease, background-color 0.2s ease',
                boxShadow: '0 2px 8px rgba(37, 40, 32, 0.15)'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateY(-1px)';
                e.currentTarget.style.backgroundColor = '#171914';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.backgroundColor = 'var(--color-charcoal)';
              }}
            >
              <ShoppingBag size={17} />
              <span className="cart-text-label">Bag</span>
              <span
                style={{
                  backgroundColor: 'var(--color-sage)',
                  color: '#FFFFFF',
                  borderRadius: '50%',
                  width: '20px',
                  height: '20px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '0.72rem',
                  fontWeight: 700
                }}
              >
                {cartCount}
              </span>
            </Link>
          </div>
        </div>
      </header>

      {/* Search Modal */}
      <SearchBar isOpen={isSearchOpen} onClose={() => setIsSearchOpen(false)} />

      {/* Mobile Drawer Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <div style={{ position: 'fixed', inset: 0, zIndex: 9999 }}>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsMobileMenuOpen(false)}
              style={{
                position: 'absolute',
                inset: 0,
                backgroundColor: 'rgba(37, 40, 32, 0.6)',
                backdropFilter: 'blur(4px)'
              }}
            />

            {/* Drawer */}
            <motion.div
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              style={{
                position: 'absolute',
                top: 0,
                bottom: 0,
                left: 0,
                width: '85%',
                maxWidth: '380px',
                backgroundColor: 'var(--color-cream)',
                boxShadow: '4px 0 24px rgba(0,0,0,0.15)',
                display: 'flex',
                flexDirection: 'column',
                overflowY: 'auto'
              }}
            >
              {/* Drawer Header */}
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  padding: '1.25rem 1.5rem',
                  borderBottom: '1px solid var(--border-subtle)'
                }}
              >
                <span
                  style={{
                    fontFamily: 'var(--font-serif)',
                    fontSize: '1.4rem',
                    fontWeight: 600,
                    letterSpacing: '0.1em'
                  }}
                >
                  VELORA
                </span>
                <button
                  onClick={() => setIsMobileMenuOpen(false)}
                  style={{
                    padding: '8px',
                    color: 'var(--color-charcoal)'
                  }}
                >
                  <X size={22} />
                </button>
              </div>

              {/* Drawer Navigation Links */}
              <div style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', gap: '1rem', flex: 1 }}>
                <NavLink
                  to="/"
                  onClick={() => setIsMobileMenuOpen(false)}
                  style={{
                    fontSize: '1.1rem',
                    fontWeight: 600,
                    color: 'var(--color-charcoal)',
                    padding: '0.5rem 0'
                  }}
                >
                  Home
                </NavLink>

                <NavLink
                  to="/shop"
                  onClick={() => setIsMobileMenuOpen(false)}
                  style={{
                    fontSize: '1.1rem',
                    fontWeight: 600,
                    color: 'var(--color-charcoal)',
                    padding: '0.5rem 0'
                  }}
                >
                  Shop All Products
                </NavLink>

                {/* Mobile Categories Accordion */}
                <div>
                  <button
                    onClick={() => setMobileCategoriesExpanded(!mobileCategoriesExpanded)}
                    style={{
                      width: '100%',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      fontSize: '1.1rem',
                      fontWeight: 600,
                      color: 'var(--color-charcoal)',
                      padding: '0.5rem 0'
                    }}
                  >
                    <span>Categories</span>
                    <ChevronDown
                      size={18}
                      style={{
                        transform: mobileCategoriesExpanded ? 'rotate(180deg)' : 'rotate(0)',
                        transition: 'transform 0.2s'
                      }}
                    />
                  </button>

                  {mobileCategoriesExpanded && (
                    <div
                      style={{
                        display: 'flex',
                        flexDirection: 'column',
                        gap: '0.75rem',
                        paddingLeft: '1rem',
                        marginTop: '0.5rem',
                        borderLeft: '2px solid var(--color-soft-sage)'
                      }}
                    >
                      {categories.map((c) => (
                        <Link
                          key={c.id}
                          to={`/category/${c.slug}`}
                          onClick={() => setIsMobileMenuOpen(false)}
                          style={{
                            fontSize: '0.95rem',
                            color: 'var(--color-charcoal-light)',
                            padding: '0.25rem 0'
                          }}
                        >
                          {c.name}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>

                <NavLink
                  to="/shop?filter=new"
                  onClick={() => setIsMobileMenuOpen(false)}
                  style={{
                    fontSize: '1.1rem',
                    fontWeight: 600,
                    color: 'var(--color-charcoal)',
                    padding: '0.5rem 0'
                  }}
                >
                  New Arrivals
                </NavLink>

                <NavLink
                  to="/shop?filter=bestseller"
                  onClick={() => setIsMobileMenuOpen(false)}
                  style={{
                    fontSize: '1.1rem',
                    fontWeight: 600,
                    color: 'var(--color-charcoal)',
                    padding: '0.5rem 0'
                  }}
                >
                  Customer Favorites
                </NavLink>

                <NavLink
                  to="/atelier"
                  onClick={() => setIsMobileMenuOpen(false)}
                  style={{
                    fontSize: '1.1rem',
                    fontWeight: 600,
                    color: 'var(--color-terracotta)',
                    padding: '0.5rem 0',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '8px'
                  }}
                >
                  <span>The Atelier Rail</span>
                  <span style={{ fontSize: '10px', backgroundColor: 'var(--color-terracotta)', color: 'var(--color-white)', padding: '2px 7px', borderRadius: 'var(--radius-xs)' }}>3D</span>
                </NavLink>

                <NavLink
                  to="/fitting-room"
                  onClick={() => setIsMobileMenuOpen(false)}
                  style={{
                    fontSize: '1.1rem',
                    fontWeight: 600,
                    color: 'var(--color-sage-dark)',
                    padding: '0.5rem 0',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '8px'
                  }}
                >
                  <Sparkles size={16} />
                  <span>Velora Fitting Room</span>
                </NavLink>

                <NavLink
                  to="/about"
                  onClick={() => setIsMobileMenuOpen(false)}
                  style={{
                    fontSize: '1.1rem',
                    fontWeight: 600,
                    color: 'var(--color-charcoal)',
                    padding: '0.5rem 0'
                  }}
                >
                  Our Story
                </NavLink>

                <NavLink
                  to="/contact"
                  onClick={() => setIsMobileMenuOpen(false)}
                  style={{
                    fontSize: '1.1rem',
                    fontWeight: 600,
                    color: 'var(--color-charcoal)',
                    padding: '0.5rem 0'
                  }}
                >
                  Customer Care
                </NavLink>
              </div>

              {/* Drawer Footer Account Info */}
              <div
                style={{
                  padding: '1.5rem',
                  borderTop: '1px solid var(--border-subtle)',
                  backgroundColor: '#FFFFFF'
                }}
              >
                {isAuthenticated ? (
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                      <img
                        src={user?.avatar}
                        alt={user?.name}
                        style={{ width: '38px', height: '38px', borderRadius: '50%', objectFit: 'cover' }}
                      />
                      <div>
                        <p style={{ fontWeight: 600, fontSize: '0.9rem' }}>{user?.name}</p>
                        <Link
                          to="/profile"
                          onClick={() => setIsMobileMenuOpen(false)}
                          style={{ fontSize: '0.78rem', color: 'var(--color-sage-dark)' }}
                        >
                          View Account →
                        </Link>
                      </div>
                    </div>
                  </div>
                ) : (
                  <div style={{ display: 'flex', gap: '10px' }}>
                    <Link
                      to="/login"
                      onClick={() => setIsMobileMenuOpen(false)}
                      className="btn btn-secondary btn-sm"
                      style={{ flex: 1 }}
                    >
                      Sign In
                    </Link>
                    <Link
                      to="/signup"
                      onClick={() => setIsMobileMenuOpen(false)}
                      className="btn btn-primary btn-sm"
                      style={{ flex: 1 }}
                    >
                      Join Us
                    </Link>
                  </div>
                )}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      <style>{`
        @media (max-width: 900px) {
          .desktop-nav {
            display: none !important;
          }
          .mobile-menu-trigger {
            display: flex !important;
          }
          .cart-text-label {
            display: none;
          }
        }
      `}</style>
    </>
  );
}
