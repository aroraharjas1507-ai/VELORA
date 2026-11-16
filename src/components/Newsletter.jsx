import React, { useState } from 'react';
import { Mail, CheckCircle2, ArrowRight } from 'lucide-react';
import { toast } from '../store/toastStore';

export default function Newsletter() {
  const [email, setEmail] = useState('');
  const [isSubscribed, setIsSubscribed] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email || !email.includes('@') || !email.includes('.')) {
      toast.error('Invalid email address', 'Please enter a valid email to subscribe.');
      return;
    }

    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setIsSubscribed(true);
      toast.success('Welcome to VELORA', 'You have been subscribed to our weekly newsletter.');
    }, 600);
  };

  return (
    <section
      className="section-padding"
      style={{
        backgroundColor: 'var(--color-cream)',
        position: 'relative',
        overflow: 'hidden'
      }}
    >
      <div className="container">
        <div
          style={{
            maxWidth: '820px',
            margin: '0 auto',
            backgroundColor: '#FFFFFF',
            borderRadius: '24px',
            padding: 'clamp(2.5rem, 6vw, 4.5rem)',
            textAlign: 'center',
            boxShadow: '0 16px 40px rgba(37, 40, 32, 0.07)',
            border: '1px solid var(--border-subtle)',
            position: 'relative'
          }}
        >
          {/* Subtle Decorative Icon */}
          <div
            style={{
              width: '54px',
              height: '54px',
              borderRadius: '50%',
              backgroundColor: 'var(--color-soft-sage)',
              color: 'var(--color-sage-dark)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              margin: '0 auto 1.5rem auto'
            }}
          >
            <Mail size={24} />
          </div>

          <span className="section-label">THE VELORA DISPATCH</span>

          <h2
            style={{
              fontFamily: 'var(--font-serif)',
              fontSize: 'clamp(2rem, 4vw, 2.8rem)',
              fontWeight: 500,
              color: 'var(--color-charcoal)',
              lineHeight: 1.2,
              marginBottom: '1rem',
              letterSpacing: '-0.02em'
            }}
          >
            A Little VELORA in Your Inbox.
          </h2>

          <p
            style={{
              fontSize: '1.05rem',
              color: 'var(--color-charcoal-light)',
              lineHeight: 1.65,
              maxWidth: '520px',
              margin: '0 auto 2.25rem auto'
            }}
          >
            Be the first to discover new collections, exclusive offers, and everyday inspiration. No
            spam, just thoughtful notes.
          </p>

          {isSubscribed ? (
            <div
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '10px',
                backgroundColor: 'var(--color-soft-sage-light)',
                border: '1px solid var(--color-sage)',
                padding: '1rem 2rem',
                borderRadius: '12px',
                color: 'var(--color-sage-dark)',
                fontWeight: 600
              }}
            >
              <CheckCircle2 size={20} />
              <span>Thank you! We have sent a welcome gift code to your inbox.</span>
            </div>
          ) : (
            <form
              onSubmit={handleSubmit}
              style={{
                display: 'flex',
                gap: '10px',
                maxWidth: '480px',
                margin: '0 auto',
                flexWrap: 'wrap'
              }}
            >
              <input
                type="email"
                placeholder="Enter your email address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                style={{
                  flex: '1 1 260px',
                  padding: '0.85rem 1.25rem',
                  borderRadius: '10px',
                  border: '1.5px solid var(--border-medium)',
                  fontSize: '0.95rem',
                  outline: 'none',
                  backgroundColor: 'var(--color-cream-light)'
                }}
              />
              <button
                type="submit"
                disabled={loading}
                className="btn btn-primary"
                style={{
                  flex: '0 0 auto',
                  padding: '0.85rem 1.75rem',
                  letterSpacing: '0.08em',
                  textTransform: 'uppercase',
                  fontWeight: 700
                }}
              >
                {loading ? 'Subscribing...' : 'SUBSCRIBE'} <ArrowRight size={16} />
              </button>
            </form>
          )}

          <p
            style={{
              fontSize: '0.78rem',
              color: 'var(--color-muted-gray)',
              marginTop: '1.25rem'
            }}
          >
            By subscribing, you agree to receive marketing communications. You may unsubscribe at
            any time.
          </p>
        </div>
      </div>
    </section>
  );
}
