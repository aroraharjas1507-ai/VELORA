import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Mail, ArrowLeft, CheckCircle2 } from 'lucide-react';
import { toast } from '../store/toastStore';

export default function ForgotPassword() {
  const [email, setEmail] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email || !email.includes('@')) {
      toast.error('Invalid Email', 'Please enter a valid email address');
      return;
    }

    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      setIsSubmitted(true);
      toast.success('Reset Link Sent', `Password reset instructions sent to ${email}`);
    }, 600);
  };

  return (
    <div
      style={{
        backgroundColor: 'var(--color-cream)',
        minHeight: '75vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '3rem 1.5rem'
      }}
    >
      <div
        style={{
          width: '100%',
          maxWidth: '460px',
          backgroundColor: '#FFFFFF',
          borderRadius: '24px',
          padding: 'clamp(2rem, 5vw, 3rem)',
          border: '1px solid var(--border-subtle)',
          boxShadow: '0 16px 40px rgba(37, 40, 32, 0.08)'
        }}
      >
        <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
          <span className="section-label">PASSWORD RECOVERY</span>
          <h1
            style={{
              fontFamily: 'var(--font-serif)',
              fontSize: '2rem',
              fontWeight: 500,
              color: 'var(--color-charcoal)',
              marginBottom: '0.5rem'
            }}
          >
            Reset Your Password
          </h1>
          <p style={{ fontSize: '0.92rem', color: 'var(--color-muted-gray)' }}>
            Enter your email to receive a secure recovery code.
          </p>
        </div>

        {isSubmitted ? (
          <div style={{ textAlign: 'center' }}>
            <div
              style={{
                width: '60px',
                height: '60px',
                borderRadius: '50%',
                backgroundColor: 'var(--color-soft-sage)',
                color: 'var(--color-sage-dark)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                margin: '0 auto 1.25rem auto'
              }}
            >
              <CheckCircle2 size={32} />
            </div>
            <h3 style={{ fontSize: '1.2rem', marginBottom: '0.5rem' }}>Instructions Dispatched</h3>
            <p style={{ fontSize: '0.88rem', color: 'var(--color-muted-gray)', marginBottom: '1.75rem' }}>
              We have dispatched a reset link to <strong>{email}</strong>. Please check your inbox
              and spam folders.
            </p>
            <Link to="/login" className="btn btn-secondary" style={{ width: '100%' }}>
              <ArrowLeft size={16} /> Back to Sign In
            </Link>
          </div>
        ) : (
          <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
            <div className="form-group" style={{ margin: 0 }}>
              <label className="form-label">Email Address</label>
              <div style={{ position: 'relative' }}>
                <input
                  type="email"
                  placeholder="name@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="form-input"
                  style={{ paddingLeft: '2.5rem' }}
                />
                <Mail
                  size={18}
                  style={{
                    position: 'absolute',
                    left: '12px',
                    top: '50%',
                    transform: 'translateY(-50%)',
                    color: 'var(--color-muted-gray)'
                  }}
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className="btn btn-primary btn-lg"
              style={{ width: '100%', marginTop: '0.5rem' }}
            >
              {isLoading ? 'Sending...' : 'Send Recovery Instructions'}
            </button>

            <Link
              to="/login"
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '6px',
                fontSize: '0.86rem',
                color: 'var(--color-charcoal-light)',
                marginTop: '0.5rem'
              }}
            >
              <ArrowLeft size={15} /> Back to Sign In
            </Link>
          </form>
        )}
      </div>
    </div>
  );
}
