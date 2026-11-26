import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import MaisonEdit from '../components/MaisonEdit';

export default function MaisonEditPage() {
  return (
    <div style={{ position: 'relative', width: '100vw', minHeight: '100vh', backgroundColor: '#efede9' }}>
      {/* Return to VELORA button */}
      <Link
        to="/"
        style={{
          position: 'fixed',
          top: '20px',
          left: '20px',
          zIndex: 9999,
          display: 'flex',
          alignItems: 'center',
          gap: '8px',
          padding: '8px 16px',
          borderRadius: '30px',
          backgroundColor: 'rgba(21, 21, 21, 0.08)',
          backdropFilter: 'blur(10px)',
          border: '1px solid rgba(21, 21, 21, 0.12)',
          color: '#151515',
          fontSize: '12px',
          fontWeight: 600,
          letterSpacing: '0.04em',
          textDecoration: 'none',
          transition: 'all 0.2s ease',
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.backgroundColor = 'rgba(21, 21, 21, 0.16)';
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.backgroundColor = 'rgba(21, 21, 21, 0.08)';
        }}
      >
        <ArrowLeft size={14} />
        <span>Return to Velora</span>
      </Link>

      <MaisonEdit isFullscreen={true} />
    </div>
  );
}
