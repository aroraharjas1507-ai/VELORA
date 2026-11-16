import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';

export default function CategoryCard({ category, featuredLarge = false }) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <Link
      to={`/category/${category.slug}`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      style={{
        position: 'relative',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'flex-end',
        borderRadius: '16px',
        overflow: 'hidden',
        minHeight: featuredLarge ? '420px' : '340px',
        backgroundColor: '#EAE6DF',
        textDecoration: 'none',
        boxShadow: isHovered
          ? '0 16px 36px -6px rgba(37, 40, 32, 0.18)'
          : '0 4px 16px -2px rgba(37, 40, 32, 0.05)',
        transition: 'all 0.4s cubic-bezier(0.16, 1, 0.3, 1)',
        transform: isHovered ? 'translateY(-4px)' : 'translateY(0)'
      }}
    >
      {/* Category Background Image */}
      <img
        src={category.image}
        alt={category.name}
        style={{
          position: 'absolute',
          inset: 0,
          width: '100%',
          height: '100%',
          objectFit: 'cover',
          transition: 'transform 0.7s cubic-bezier(0.16, 1, 0.3, 1)',
          transform: isHovered ? 'scale(1.08)' : 'scale(1)'
        }}
        loading="lazy"
      />

      {/* Rich Editorial Gradient Overlay */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background:
            'linear-gradient(to top, rgba(20, 22, 18, 0.88) 0%, rgba(20, 22, 18, 0.4) 45%, rgba(20, 22, 18, 0.08) 100%)',
          transition: 'background 0.3s ease'
        }}
      />

      {/* Item Count Pill at Top Right */}
      <div
        style={{
          position: 'absolute',
          top: '16px',
          right: '16px',
          backgroundColor: 'rgba(255, 255, 255, 0.92)',
          backdropFilter: 'blur(6px)',
          color: 'var(--color-charcoal)',
          padding: '4px 10px',
          borderRadius: '9999px',
          fontSize: '0.72rem',
          fontWeight: 700,
          letterSpacing: '0.04em',
          textTransform: 'uppercase'
        }}
      >
        {category.itemCount}
      </div>

      {/* Category Content (Bottom) */}
      <div
        style={{
          position: 'relative',
          zIndex: 2,
          padding: '1.75rem',
          color: '#FFFFFF'
        }}
      >
        <span
          style={{
            fontSize: '0.75rem',
            fontWeight: 600,
            textTransform: 'uppercase',
            letterSpacing: '0.12em',
            color: 'var(--color-soft-sage)',
            display: 'block',
            marginBottom: '0.4rem'
          }}
        >
          {category.tagline}
        </span>

        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '12px'
          }}
        >
          <h3
            style={{
              fontFamily: 'var(--font-serif)',
              fontSize: '1.65rem',
              fontWeight: 500,
              color: '#FFFFFF',
              letterSpacing: '-0.01em',
              lineHeight: 1.2
            }}
          >
            {category.name}
          </h3>

          <div
            style={{
              width: '40px',
              height: '40px',
              borderRadius: '50%',
              backgroundColor: isHovered ? 'var(--color-sage)' : 'rgba(255, 255, 255, 0.2)',
              backdropFilter: 'blur(4px)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: '#FFFFFF',
              transition: 'all 0.3s cubic-bezier(0.16, 1, 0.3, 1)',
              transform: isHovered ? 'rotate(45deg) scale(1.08)' : 'rotate(0) scale(1)',
              flexShrink: 0
            }}
          >
            <ArrowUpRight size={20} />
          </div>
        </div>

        <p
          style={{
            fontSize: '0.84rem',
            color: 'rgba(255, 255, 255, 0.85)',
            marginTop: '0.5rem',
            lineHeight: 1.5,
            display: '-webkit-box',
            WebkitLineClamp: 2,
            WebkitBoxOrient: 'vertical',
            overflow: 'hidden'
          }}
        >
          {category.description}
        </p>
      </div>
    </Link>
  );
}
