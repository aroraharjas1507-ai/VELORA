import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { Eye, EyeOff, Lock, Mail, ArrowRight, Sparkles } from 'lucide-react';
import { useAuthStore } from '../store/authStore';
import { toast } from '../store/toastStore';

export default function Login() {
  const navigate = useNavigate();
  const location = useLocation();
  const { login } = useAuthStore();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email.trim() || !email.includes('@')) {
      setError('Please enter a valid email address');
      return;
    }
    if (!password || password.length < 6) {
      setError('Password must be at least 6 characters');
      return;
    }

    setError('');
    setIsLoading(true);

    setTimeout(() => {
      login(email, password);
      setIsLoading(false);
      toast.success('Welcome back', `Logged in as ${email}`);
      const returnTo = location.state?.from || '/profile';
      navigate(returnTo);
    }, 600);
  };

  const handleDemoLogin = () => {
    setEmail('aria.sharma@example.com');
    setPassword('velora2026');
    setError('');
  };

  return (
    <div
      style={{
        backgroundColor: 'var(--color-cream)',
        minHeight: '80vh',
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
        {/* Brand Header */}
        <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
          <span className="section-label">ACCOUNT ACCESS</span>
          <h1
            style={{
              fontFamily: 'var(--font-serif)',
              fontSize: '2.1rem',
              fontWeight: 500,
              color: 'var(--color-charcoal)',
              marginBottom: '0.5rem'
            }}
          >
            Welcome Back
          </h1>
          <p style={{ fontSize: '0.92rem', color: 'var(--color-muted-gray)' }}>
            Enter your credentials to access your saved orders & bag.
          </p>
        </div>

        {/* Demo Account Quick-Fill Pill */}
        <div
          onClick={handleDemoLogin}
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            backgroundColor: 'var(--color-soft-sage-light)',
            border: '1px dashed var(--color-sage)',
            padding: '10px 14px',
            borderRadius: '10px',
            marginBottom: '1.5rem',
            cursor: 'pointer'
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Sparkles size={16} style={{ color: 'var(--color-sage-dark)' }} />
            <span style={{ fontSize: '0.8rem', color: 'var(--color-charcoal)', fontWeight: 600 }}>
              Click here to fill Demo Account
            </span>
          </div>
          <span style={{ fontSize: '0.74rem', color: 'var(--color-sage-dark)', fontWeight: 700 }}>
            Auto-fill
          </span>
        </div>

        {error && (
          <div
            style={{
              backgroundColor: 'var(--color-terracotta-soft)',
              color: 'var(--color-terracotta)',
              padding: '10px 14px',
              borderRadius: '8px',
              fontSize: '0.84rem',
              marginBottom: '1.25rem',
              fontWeight: 500
            }}
          >
            {error}
          </div>
        )}

        {/* Login Form */}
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

          <div className="form-group" style={{ margin: 0 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <label className="form-label">Password</label>
              <Link
                to="/forgot-password"
                style={{ fontSize: '0.78rem', color: 'var(--color-sage-dark)', fontWeight: 600 }}
              >
                Forgot Password?
              </Link>
            </div>
            <div style={{ position: 'relative' }}>
              <input
                type={showPassword ? 'text' : 'password'}
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="form-input"
                style={{ paddingLeft: '2.5rem', paddingRight: '2.5rem' }}
              />
              <Lock
                size={18}
                style={{
                  position: 'absolute',
                  left: '12px',
                  top: '50%',
                  transform: 'translateY(-50%)',
                  color: 'var(--color-muted-gray)'
                }}
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                style={{
                  position: 'absolute',
                  right: '12px',
                  top: '50%',
                  transform: 'translateY(-50%)',
                  color: 'var(--color-muted-gray)'
                }}
              >
                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>
          </div>

          <button
            type="submit"
            disabled={isLoading}
            className="btn btn-primary btn-lg"
            style={{ width: '100%', marginTop: '0.5rem' }}
          >
            {isLoading ? 'Signing In...' : 'Sign In'} <ArrowRight size={18} />
          </button>
        </form>

        <div
          style={{
            textAlign: 'center',
            marginTop: '1.75rem',
            paddingTop: '1.5rem',
            borderTop: '1px solid var(--border-subtle)',
            fontSize: '0.88rem',
            color: 'var(--color-charcoal-light)'
          }}
        >
          Don't have a VELORA account?{' '}
          <Link to="/signup" style={{ color: 'var(--color-sage-dark)', fontWeight: 700 }}>
            Create one here
          </Link>
        </div>
      </div>
    </div>
  );
}
