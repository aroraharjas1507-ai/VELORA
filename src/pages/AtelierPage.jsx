import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import AtelierRail from '../components/AtelierRail';

export default function AtelierPage() {
  return (
    <div
      style={{
        position: 'relative',
        width: '100vw',
        minHeight: '100vh',
        backgroundColor: 'var(--color-cream)',
        overflowX: 'hidden',
        overflowY: 'auto',
      }}
    >
      <Link
        to="/"
        className="btn btn-secondary btn-sm"
        style={{
          position: 'fixed',
          top: '18px',
          left: '18px',
          zIndex: 9999,
          borderRadius: 'var(--radius-full)',
          backgroundColor: 'rgba(253, 252, 250, 0.92)',
          backdropFilter: 'blur(10px)',
          boxShadow: 'var(--shadow-sm)',
        }}
      >
        <ArrowLeft size={14} />
        <span>Return to Velora</span>
      </Link>

      <AtelierRail isFullscreen={true} />
    </div>
  );
}
