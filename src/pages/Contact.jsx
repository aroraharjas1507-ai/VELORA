import React, { useState } from 'react';
import { Mail, Phone, MapPin, Clock, Send, ChevronDown, CheckCircle2 } from 'lucide-react';
import { toast } from '../store/toastStore';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const [submitted, setSubmitted] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [openFaq, setOpenFaq] = useState(0);

  const faqs = [
    {
      q: 'How long does delivery take across India?',
      a: 'Standard orders are dispatched within 24 hours from our fulfillment hub and delivered within 3–5 business days. Express delivery arrives within 1–2 business days in major tier-1 cities (Delhi NCR, Mumbai, Bengaluru, Hyderabad, Chennai, Kolkata).'
    },
    {
      q: 'What is your return & exchange policy?',
      a: 'We offer a 15-day complimentary return window for all unwashed, undamaged items with original tags and packaging intact. We arrange free doorstep pickup and issue full refunds within 48 hours of inspection.'
    },
    {
      q: 'Is VELORA packaging plastic-free?',
      a: 'Yes, 100%. We ship using FSC-certified recycled corrugated boxes, water-activated gummed paper tape, and compostable cornstarch cushioning.'
    },
    {
      q: 'Do you offer Cash on Delivery (COD)?',
      a: 'Yes, COD is available for all eligible orders across 19,000+ Indian PIN codes. You can pay via Cash or UPI at your doorstep upon arrival.'
    },
    {
      q: 'How can I track my existing parcel?',
      a: 'Once your order is dispatched, you will receive a tracking link via email and WhatsApp. You can also view live tracking updates directly in your Orders page.'
    }
  ];

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.email.trim() || !formData.message.trim()) {
      toast.error('Required fields', 'Please provide your name, email, and message.');
      return;
    }

    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      setSubmitted(true);
      toast.success('Message Received', 'Our concierge team will respond within 4 business hours.');
      setFormData({ name: '', email: '', subject: '', message: '' });
    }, 700);
  };

  return (
    <div style={{ backgroundColor: 'var(--color-cream)', minHeight: '100vh', paddingBottom: '6rem' }}>
      {/* Header Banner */}
      <div
        style={{
          backgroundColor: '#FFFFFF',
          paddingTop: '3.5rem',
          paddingBottom: '3.5rem',
          borderBottom: '1px solid var(--border-subtle)',
          textAlign: 'center'
        }}
      >
        <div className="container-narrow">
          <span className="section-label">AT YOUR SERVICE</span>
          <h1
            style={{
              fontFamily: 'var(--font-serif)',
              fontSize: 'clamp(2.2rem, 4vw, 3.4rem)',
              fontWeight: 500,
              color: 'var(--color-charcoal)',
              marginBottom: '0.75rem'
            }}
          >
            Connect With Concierge
          </h1>
          <p style={{ fontSize: '1.05rem', color: 'var(--color-charcoal-light)', maxWidth: '540px', margin: '0 auto' }}>
            Have a question regarding our artisanal products, custom orders, or shipping? We are here
            to help every day of the week.
          </p>
        </div>
      </div>

      <div className="container" style={{ marginTop: '3rem' }}>
        {/* Contact Form & Info Grid */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(12, 1fr)',
            gap: '3rem',
            alignItems: 'start'
          }}
          className="contact-layout-grid"
        >
          {/* Left: Contact Form (Span 7) */}
          <div
            style={{
              gridColumn: 'span 7',
              backgroundColor: '#FFFFFF',
              borderRadius: '20px',
              padding: '2.5rem',
              border: '1px solid var(--border-subtle)',
              boxShadow: '0 4px 20px rgba(37, 40, 32, 0.05)'
            }}
            className="contact-form-col"
          >
            <h2
              style={{
                fontFamily: 'var(--font-serif)',
                fontSize: '1.6rem',
                marginBottom: '0.5rem',
                color: 'var(--color-charcoal)'
              }}
            >
              Send Us a Message
            </h2>
            <p style={{ fontSize: '0.9rem', color: 'var(--color-muted-gray)', marginBottom: '1.75rem' }}>
              We typically respond within 2 to 4 hours during studio hours.
            </p>

            {submitted ? (
              <div
                style={{
                  padding: '2rem',
                  backgroundColor: 'var(--color-soft-sage-light)',
                  borderRadius: '12px',
                  border: '1px solid var(--color-sage)',
                  textAlign: 'center'
                }}
              >
                <CheckCircle2 size={36} style={{ color: 'var(--color-sage-dark)', margin: '0 auto 1rem auto' }} />
                <h3 style={{ fontSize: '1.2rem', marginBottom: '0.5rem' }}>Thank You!</h3>
                <p style={{ fontSize: '0.9rem', color: 'var(--color-charcoal-light)', marginBottom: '1.25rem' }}>
                  Your inquiry has been received. Our concierge will follow up with you at your email.
                </p>
                <button onClick={() => setSubmitted(false)} className="btn btn-secondary btn-sm">
                  Send Another Inquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.25rem' }} className="contact-inputs-row">
                  <div className="form-group" style={{ margin: 0 }}>
                    <label className="form-label">Your Name *</label>
                    <input
                      type="text"
                      placeholder="e.g. Aria Sharma"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="form-input"
                    />
                  </div>

                  <div className="form-group" style={{ margin: 0 }}>
                    <label className="form-label">Email Address *</label>
                    <input
                      type="email"
                      placeholder="aria@example.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="form-input"
                    />
                  </div>
                </div>

                <div className="form-group" style={{ margin: 0 }}>
                  <label className="form-label">Subject</label>
                  <input
                    type="text"
                    placeholder="Inquiry regarding order or product advice..."
                    value={formData.subject}
                    onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                    className="form-input"
                  />
                </div>

                <div className="form-group" style={{ margin: 0 }}>
                  <label className="form-label">Message *</label>
                  <textarea
                    rows={5}
                    placeholder="Tell us how we can assist you..."
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="form-textarea"
                  />
                </div>

                <button
                  type="submit"
                  disabled={isLoading}
                  className="btn btn-primary btn-lg"
                  style={{ alignSelf: 'flex-start', marginTop: '0.5rem' }}
                >
                  {isLoading ? 'Sending Message...' : 'Send Message'} <Send size={16} />
                </button>
              </form>
            )}
          </div>

          {/* Right: Contact Direct Channels & Hours (Span 5) */}
          <div
            style={{
              gridColumn: 'span 5',
              display: 'flex',
              flexDirection: 'column',
              gap: '1.5rem'
            }}
            className="contact-info-col"
          >
            {/* Info Box */}
            <div
              style={{
                backgroundColor: '#FFFFFF',
                borderRadius: '20px',
                padding: '2rem',
                border: '1px solid var(--border-subtle)'
              }}
            >
              <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.25rem', marginBottom: '1.25rem' }}>
                Direct Channels
              </h3>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
                <div style={{ display: 'flex', alignItems: 'flex-start', gap: '12px' }}>
                  <div
                    style={{
                      width: '38px',
                      height: '38px',
                      borderRadius: '50%',
                      backgroundColor: 'var(--color-soft-sage)',
                      color: 'var(--color-sage-dark)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      flexShrink: 0
                    }}
                  >
                    <Mail size={18} />
                  </div>
                  <div>
                    <strong style={{ display: 'block', fontSize: '0.9rem' }}>Email Concierge</strong>
                    <span style={{ fontSize: '0.86rem', color: 'var(--color-charcoal-light)' }}>
                      concierge@velora.in
                    </span>
                  </div>
                </div>

                <div style={{ display: 'flex', alignItems: 'flex-start', gap: '12px' }}>
                  <div
                    style={{
                      width: '38px',
                      height: '38px',
                      borderRadius: '50%',
                      backgroundColor: 'var(--color-soft-sage)',
                      color: 'var(--color-sage-dark)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      flexShrink: 0
                    }}
                  >
                    <Phone size={18} />
                  </div>
                  <div>
                    <strong style={{ display: 'block', fontSize: '0.9rem' }}>Toll-Free Phone</strong>
                    <span style={{ fontSize: '0.86rem', color: 'var(--color-charcoal-light)' }}>
                      +91 (800) 180-8900
                    </span>
                  </div>
                </div>

                <div style={{ display: 'flex', alignItems: 'flex-start', gap: '12px' }}>
                  <div
                    style={{
                      width: '38px',
                      height: '38px',
                      borderRadius: '50%',
                      backgroundColor: 'var(--color-soft-sage)',
                      color: 'var(--color-sage-dark)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      flexShrink: 0
                    }}
                  >
                    <Clock size={18} />
                  </div>
                  <div>
                    <strong style={{ display: 'block', fontSize: '0.9rem' }}>Concierge Hours</strong>
                    <span style={{ fontSize: '0.84rem', color: 'var(--color-muted-gray)' }}>
                      Monday – Saturday: 9:00 AM – 7:00 PM IST
                      <br />
                      Sunday: 10:00 AM – 4:00 PM IST
                    </span>
                  </div>
                </div>

                <div style={{ display: 'flex', alignItems: 'flex-start', gap: '12px' }}>
                  <div
                    style={{
                      width: '38px',
                      height: '38px',
                      borderRadius: '50%',
                      backgroundColor: 'var(--color-soft-sage)',
                      color: 'var(--color-sage-dark)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      flexShrink: 0
                    }}
                  >
                    <MapPin size={18} />
                  </div>
                  <div>
                    <strong style={{ display: 'block', fontSize: '0.9rem' }}>Studio Headquarters</strong>
                    <span style={{ fontSize: '0.84rem', color: 'var(--color-muted-gray)', lineHeight: 1.5 }}>
                      VELORA Studio, Indiranagar 100ft Road,
                      <br />
                      Bengaluru, Karnataka 560038, India
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* FAQ Accordion Section */}
        <div style={{ marginTop: '5rem' }}>
          <div className="section-header">
            <span className="section-label">FREQUENT QUESTIONS</span>
            <h2 className="section-title">Answers to Everyday Questions</h2>
          </div>

          <div style={{ maxWidth: '820px', margin: '0 auto', display: 'flex', flexDirection: 'column', gap: '12px' }}>
            {faqs.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={idx}
                  style={{
                    backgroundColor: '#FFFFFF',
                    borderRadius: '14px',
                    border: '1px solid var(--border-subtle)',
                    overflow: 'hidden'
                  }}
                >
                  <button
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    style={{
                      width: '100%',
                      padding: '1.25rem 1.5rem',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      textAlign: 'left',
                      fontWeight: 600,
                      fontSize: '1rem',
                      color: 'var(--color-charcoal)'
                    }}
                  >
                    <span>{faq.q}</span>
                    <ChevronDown
                      size={18}
                      style={{
                        transform: isOpen ? 'rotate(180deg)' : 'rotate(0)',
                        transition: 'transform 0.2s',
                        color: 'var(--color-sage-dark)',
                        flexShrink: 0
                      }}
                    />
                  </button>

                  {isOpen && (
                    <div
                      style={{
                        padding: '0 1.5rem 1.25rem 1.5rem',
                        fontSize: '0.92rem',
                        color: 'var(--color-charcoal-light)',
                        lineHeight: 1.65,
                        borderTop: '1px solid var(--border-subtle)',
                        paddingTop: '1rem'
                      }}
                    >
                      {faq.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 900px) {
          .contact-layout-grid {
            grid-template-columns: 1fr !important;
          }
          .contact-form-col, .contact-info-col {
            grid-column: span 12 !important;
          }
        }
        @media (max-width: 580px) {
          .contact-inputs-row {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </div>
  );
}
