import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  User,
  Package,
  Heart,
  MapPin,
  LogOut,
  Edit2,
  Check,
  ShieldCheck,
  CreditCard,
  Plus
} from 'lucide-react';
import { useAuthStore } from '../store/authStore';
import { useWishlistStore } from '../store/wishlistStore';
import { toast } from '../store/toastStore';

export default function Profile() {
  const navigate = useNavigate();
  const { user, isAuthenticated, logout, updateUser, orders } = useAuthStore();
  const wishlistCount = useWishlistStore((state) => state.getWishlistCount());

  if (!isAuthenticated || !user) {
    navigate('/login');
    return null;
  }

  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({
    name: user.name || '',
    email: user.email || '',
    phone: user.phone || ''
  });

  const handleSaveProfile = (e) => {
    e.preventDefault();
    updateUser(formData);
    setIsEditing(false);
    toast.success('Profile Updated', 'Your personal details have been saved.');
  };

  const handleLogout = () => {
    logout();
    toast.info('Signed Out', 'You have been logged out of your account.');
    navigate('/');
  };

  return (
    <div style={{ backgroundColor: 'var(--color-cream)', minHeight: '100vh', paddingBottom: '6rem' }}>
      {/* Profile Header Banner */}
      <div
        style={{
          backgroundColor: '#FFFFFF',
          padding: '3rem 0',
          borderBottom: '1px solid var(--border-subtle)'
        }}
      >
        <div className="container">
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              flexWrap: 'wrap',
              gap: '1.5rem'
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '1.25rem' }}>
              <img
                src={user.avatar}
                alt={user.name}
                style={{
                  width: '74px',
                  height: '74px',
                  borderRadius: '50%',
                  objectFit: 'cover',
                  border: '3px solid var(--color-soft-sage)'
                }}
              />
              <div>
                <span className="section-label">MEMBER ACCOUNT</span>
                <h1
                  style={{
                    fontFamily: 'var(--font-serif)',
                    fontSize: 'clamp(1.8rem, 3.5vw, 2.4rem)',
                    fontWeight: 500,
                    color: 'var(--color-charcoal)',
                    margin: 0
                  }}
                >
                  {user.name}
                </h1>
                <p style={{ fontSize: '0.86rem', color: 'var(--color-muted-gray)', margin: 0 }}>
                  {user.email} • Member since {user.joinedDate}
                </p>
              </div>
            </div>

            <button
              onClick={handleLogout}
              className="btn btn-secondary btn-sm"
              style={{ display: 'flex', alignItems: 'center', gap: '6px' }}
            >
              <LogOut size={16} /> Sign Out
            </button>
          </div>
        </div>
      </div>

      <div className="container" style={{ marginTop: '2.5rem' }}>
        {/* Profile Overview Stats */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(3, 1fr)',
            gap: '1.5rem',
            marginBottom: '2.5rem'
          }}
          className="profile-stats-grid"
        >
          <Link
            to="/orders"
            style={{
              backgroundColor: '#FFFFFF',
              borderRadius: '16px',
              padding: '1.5rem',
              border: '1px solid var(--border-subtle)',
              boxShadow: '0 2px 8px rgba(0,0,0,0.03)',
              display: 'flex',
              alignItems: 'center',
              gap: '1rem'
            }}
          >
            <div
              style={{
                width: '46px',
                height: '46px',
                borderRadius: '50%',
                backgroundColor: 'var(--color-soft-sage)',
                color: 'var(--color-sage-dark)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                flexShrink: 0
              }}
            >
              <Package size={22} />
            </div>
            <div>
              <span style={{ fontSize: '0.8rem', color: 'var(--color-muted-gray)' }}>Total Orders</span>
              <h3 style={{ fontSize: '1.4rem', fontFamily: 'var(--font-serif)' }}>{orders.length}</h3>
            </div>
          </Link>

          <Link
            to="/wishlist"
            style={{
              backgroundColor: '#FFFFFF',
              borderRadius: '16px',
              padding: '1.5rem',
              border: '1px solid var(--border-subtle)',
              boxShadow: '0 2px 8px rgba(0,0,0,0.03)',
              display: 'flex',
              alignItems: 'center',
              gap: '1rem'
            }}
          >
            <div
              style={{
                width: '46px',
                height: '46px',
                borderRadius: '50%',
                backgroundColor: 'var(--color-terracotta-soft)',
                color: 'var(--color-terracotta)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                flexShrink: 0
              }}
            >
              <Heart size={22} />
            </div>
            <div>
              <span style={{ fontSize: '0.8rem', color: 'var(--color-muted-gray)' }}>Saved Pieces</span>
              <h3 style={{ fontSize: '1.4rem', fontFamily: 'var(--font-serif)' }}>{wishlistCount}</h3>
            </div>
          </Link>

          <div
            style={{
              backgroundColor: '#FFFFFF',
              borderRadius: '16px',
              padding: '1.5rem',
              border: '1px solid var(--border-subtle)',
              boxShadow: '0 2px 8px rgba(0,0,0,0.03)',
              display: 'flex',
              alignItems: 'center',
              gap: '1rem'
            }}
          >
            <div
              style={{
                width: '46px',
                height: '46px',
                borderRadius: '50%',
                backgroundColor: 'var(--color-cream)',
                color: 'var(--color-charcoal)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                flexShrink: 0
              }}
            >
              <ShieldCheck size={22} />
            </div>
            <div>
              <span style={{ fontSize: '0.8rem', color: 'var(--color-muted-gray)' }}>Tier Status</span>
              <h3 style={{ fontSize: '1.4rem', fontFamily: 'var(--font-serif)' }}>Velora Circle</h3>
            </div>
          </div>
        </div>

        {/* 2-Column: Edit Profile & Address Book */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(12, 1fr)',
            gap: '2.5rem'
          }}
          className="profile-layout-grid"
        >
          {/* Personal Details (Span 6) */}
          <div
            style={{
              gridColumn: 'span 6',
              backgroundColor: '#FFFFFF',
              borderRadius: '20px',
              padding: '2rem',
              border: '1px solid var(--border-subtle)'
            }}
            className="profile-col"
          >
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                marginBottom: '1.5rem',
                paddingBottom: '1rem',
                borderBottom: '1px solid var(--border-subtle)'
              }}
            >
              <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.3rem' }}>Personal Info</h3>
              <button
                onClick={() => setIsEditing(!isEditing)}
                style={{
                  fontSize: '0.82rem',
                  fontWeight: 600,
                  color: 'var(--color-sage-dark)',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '4px'
                }}
              >
                <Edit2 size={14} /> {isEditing ? 'Cancel' : 'Edit'}
              </button>
            </div>

            {isEditing ? (
              <form onSubmit={handleSaveProfile} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                <div className="form-group" style={{ margin: 0 }}>
                  <label className="form-label">Full Name</label>
                  <input
                    type="text"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="form-input"
                  />
                </div>
                <div className="form-group" style={{ margin: 0 }}>
                  <label className="form-label">Email</label>
                  <input
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="form-input"
                  />
                </div>
                <div className="form-group" style={{ margin: 0 }}>
                  <label className="form-label">Phone</label>
                  <input
                    type="tel"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="form-input"
                  />
                </div>
                <button type="submit" className="btn btn-primary btn-sm" style={{ alignSelf: 'flex-start' }}>
                  <Check size={16} /> Save Changes
                </button>
              </form>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                <div>
                  <span style={{ fontSize: '0.78rem', color: 'var(--color-muted-gray)', display: 'block' }}>
                    Full Name
                  </span>
                  <p style={{ fontWeight: 600, color: 'var(--color-charcoal)', margin: 0 }}>
                    {user.name}
                  </p>
                </div>
                <div>
                  <span style={{ fontSize: '0.78rem', color: 'var(--color-muted-gray)', display: 'block' }}>
                    Email Address
                  </span>
                  <p style={{ fontWeight: 600, color: 'var(--color-charcoal)', margin: 0 }}>
                    {user.email}
                  </p>
                </div>
                <div>
                  <span style={{ fontSize: '0.78rem', color: 'var(--color-muted-gray)', display: 'block' }}>
                    Phone Number
                  </span>
                  <p style={{ fontWeight: 600, color: 'var(--color-charcoal)', margin: 0 }}>
                    {user.phone || 'Not provided'}
                  </p>
                </div>
              </div>
            )}
          </div>

          {/* Saved Addresses (Span 6) */}
          <div
            style={{
              gridColumn: 'span 6',
              backgroundColor: '#FFFFFF',
              borderRadius: '20px',
              padding: '2rem',
              border: '1px solid var(--border-subtle)'
            }}
            className="profile-col"
          >
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                marginBottom: '1.5rem',
                paddingBottom: '1rem',
                borderBottom: '1px solid var(--border-subtle)'
              }}
            >
              <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.3rem' }}>Address Book</h3>
              <span style={{ fontSize: '0.8rem', color: 'var(--color-muted-gray)' }}>
                {user.addresses?.length || 1} Saved
              </span>
            </div>

            {user.addresses?.length > 0 ? (
              user.addresses.map((addr) => (
                <div
                  key={addr.id}
                  style={{
                    padding: '1.25rem',
                    borderRadius: '12px',
                    backgroundColor: 'var(--color-cream-light)',
                    border: '1px solid var(--border-subtle)',
                    marginBottom: '1rem'
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '6px' }}>
                    <MapPin size={16} style={{ color: 'var(--color-sage-dark)' }} />
                    <strong style={{ fontSize: '0.92rem' }}>{addr.type || 'Default Address'}</strong>
                    {addr.isDefault && (
                      <span className="badge badge-category" style={{ fontSize: '0.68rem' }}>
                        Default
                      </span>
                    )}
                  </div>
                  <p style={{ fontSize: '0.85rem', color: 'var(--color-charcoal)', margin: 0, lineHeight: 1.5 }}>
                    {addr.name}
                    <br />
                    {addr.street}
                    <br />
                    {addr.city}, {addr.state} - {addr.pincode}
                    <br />
                    Phone: {addr.phone}
                  </p>
                </div>
              ))
            ) : (
              <p style={{ color: 'var(--color-muted-gray)', fontSize: '0.88rem' }}>No addresses saved yet.</p>
            )}

            <button
              onClick={() => toast.info('Address Book', 'You can update address during checkout.')}
              className="btn btn-secondary btn-sm"
              style={{ width: '100%', marginTop: '0.5rem' }}
            >
              <Plus size={16} /> Add New Address
            </button>
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 900px) {
          .profile-stats-grid {
            grid-template-columns: 1fr !important;
          }
          .profile-layout-grid {
            grid-template-columns: 1fr !important;
          }
          .profile-col {
            grid-column: span 12 !important;
          }
        }
      `}</style>
    </div>
  );
}
