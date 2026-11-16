import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import { CheckCircle2, AlertCircle, Info, X, ShoppingBag } from 'lucide-react';
import { useToastStore } from '../store/toastStore';
import { formatPrice } from '../utils/formatPrice';

export default function Toast() {
  const { toasts, removeToast } = useToastStore();

  return (
    <div
      style={{
        position: 'fixed',
        bottom: '24px',
        right: '24px',
        zIndex: 9999,
        display: 'flex',
        flexDirection: 'column',
        gap: '12px',
        maxWidth: '380px',
        width: 'calc(100vw - 48px)',
        pointerEvents: 'none'
      }}
    >
      <AnimatePresence>
        {toasts.map((toast) => {
          const isCart = toast.type === 'cart';

          return (
            <motion.div
              key={toast.id}
              initial={{ opacity: 0, y: 30, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 20, scale: 0.9 }}
              transition={{ duration: 0.25, ease: 'easeOut' }}
              style={{
                pointerEvents: 'auto',
                background: '#FFFFFF',
                borderRadius: '12px',
                padding: '14px 16px',
                boxShadow: '0 12px 32px rgba(37, 40, 32, 0.14), 0 2px 6px rgba(37, 40, 32, 0.06)',
                border: '1px solid rgba(37, 40, 32, 0.08)',
                display: 'flex',
                alignItems: 'flex-start',
                gap: '12px',
                position: 'relative'
              }}
            >
              {/* Icon / Thumbnail */}
              {isCart && toast.product ? (
                <div
                  style={{
                    width: '48px',
                    height: '56px',
                    borderRadius: '6px',
                    overflow: 'hidden',
                    backgroundColor: '#F3EFE7',
                    flexShrink: 0
                  }}
                >
                  <img
                    src={toast.product.images?.[0] || toast.product.image}
                    alt={toast.product.name}
                    style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                  />
                </div>
              ) : (
                <div
                  style={{
                    width: '32px',
                    height: '32px',
                    borderRadius: '50%',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexShrink: 0,
                    backgroundColor:
                      toast.type === 'success'
                        ? 'var(--color-soft-sage)'
                        : toast.type === 'error'
                        ? 'var(--color-terracotta-soft)'
                        : 'var(--color-cream-subtle)',
                    color:
                      toast.type === 'success'
                        ? 'var(--color-sage-dark)'
                        : toast.type === 'error'
                        ? 'var(--color-terracotta)'
                        : 'var(--color-charcoal)'
                  }}
                >
                  {toast.type === 'success' ? (
                    <CheckCircle2 size={18} />
                  ) : toast.type === 'error' ? (
                    <AlertCircle size={18} />
                  ) : (
                    <Info size={18} />
                  )}
                </div>
              )}

              {/* Content */}
              <div style={{ flex: 1, minWidth: 0 }}>
                <p
                  style={{
                    fontWeight: 600,
                    fontSize: '0.88rem',
                    color: 'var(--color-charcoal)',
                    marginBottom: '2px',
                    lineHeight: 1.3
                  }}
                >
                  {toast.message}
                </p>
                {toast.description && (
                  <p
                    style={{
                      fontSize: '0.78rem',
                      color: 'var(--color-muted-gray)',
                      lineHeight: 1.4,
                      whiteSpace: 'nowrap',
                      overflow: 'hidden',
                      textOverflow: 'ellipsis'
                    }}
                  >
                    {toast.description}
                  </p>
                )}

                {/* Quick actions for cart */}
                {isCart && (
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '8px',
                      marginTop: '8px'
                    }}
                  >
                    <Link
                      to="/cart"
                      onClick={() => removeToast(toast.id)}
                      style={{
                        fontSize: '0.76rem',
                        fontWeight: 600,
                        color: 'var(--color-sage-dark)',
                        textDecoration: 'underline',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '4px'
                      }}
                    >
                      <ShoppingBag size={13} />
                      View Bag
                    </Link>
                    <span style={{ color: 'var(--color-border)', fontSize: '0.7rem' }}>•</span>
                    <Link
                      to="/checkout"
                      onClick={() => removeToast(toast.id)}
                      style={{
                        fontSize: '0.76rem',
                        fontWeight: 600,
                        color: 'var(--color-charcoal)'
                      }}
                    >
                      Checkout →
                    </Link>
                  </div>
                )}
              </div>

              {/* Close Button */}
              <button
                onClick={() => removeToast(toast.id)}
                aria-label="Dismiss notification"
                style={{
                  color: 'var(--color-muted-gray)',
                  padding: '4px',
                  borderRadius: '4px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  marginLeft: 'auto'
                }}
              >
                <X size={16} />
              </button>
            </motion.div>
          );
        })}
      </AnimatePresence>
    </div>
  );
}
