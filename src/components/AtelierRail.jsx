import React, { useEffect, useRef, useState, useCallback, useMemo } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { Heart, ShoppingBag, ExternalLink, Sparkles, X, ChevronLeft, ChevronRight } from 'lucide-react';
import { products } from '../data/products';
import { useCartStore } from '../store/cartStore';
import { useWishlistStore } from '../store/wishlistStore';
import { toast } from '../store/toastStore';
import { formatPrice } from '../utils/formatPrice';
import { OFFCUT_SPRITE_URL, OFFCUT_POLYGONS } from './ProductMedia';

const SHEET_W = 2048;
const SHEET_H = 1360;
const CELL_W = 409.6;
const CELL_H = 530;
const PAD = 50;
const BOX_W = CELL_W + PAD * 2;
const ROW_Y = [80, 700];

const SLOT = 118;
const OPEN = 112;
const CX = 750;
const RAIL_COUNT = 10;
const RAIL_W = 404;
const RAIL_H = 420;
const BIG_W = 530;
const BIG_H = 551;
const LIFT_SCALE = (RAIL_W / BIG_W).toFixed(3);
const SMOOTH_EASE = [0.16, 1, 0.3, 1];

function computeX(k, hov) {
  const base = CX + (k - (RAIL_COUNT - 1) / 2) * SLOT;
  if (hov >= 0 && k !== hov) {
    return base + Math.sign(k - hov) * OPEN;
  }
  return base;
}

function paintStyle(k, ew, eh) {
  const col = k % 5;
  const row = Math.floor(k / 5);
  const xBox = col * CELL_W - PAD;
  const yBox = ROW_Y[row];
  const sx = ew / BOX_W;
  const sy = eh / CELL_H;
  return {
    backgroundImage: `url("${OFFCUT_SPRITE_URL}")`,
    backgroundRepeat: 'no-repeat',
    backgroundSize: `${(SHEET_W * sx).toFixed(2)}px ${(SHEET_H * sy).toFixed(2)}px`,
    backgroundPosition: `${(-xBox * sx).toFixed(2)}px ${(-yBox * sy).toFixed(2)}px`,
    clipPath: OFFCUT_POLYGONS[k],
    WebkitClipPath: OFFCUT_POLYGONS[k],
  };
}

export default function AtelierRail({ isFullscreen = false }) {
  const [searchParams] = useSearchParams();
  const containerRef = useRef(null);
  const bigRef = useRef(null);
  const big2Ref = useRef(null);
  const closeTimerRef = useRef(null);
  const prefersReducedMotion = useReducedMotion();

  // Damped spring refs for pointer + scroll velocity hanger sway
  const swayInnerRefs = useRef([]);
  const pointerXRef = useRef(null);
  const scrollYRef = useRef(typeof window !== 'undefined' ? window.scrollY : 0);
  const springStatesRef = useRef(
    Array.from({ length: RAIL_COUNT }, () => ({ angle: 0, vel: 0 }))
  );

  // Pull Atelier Rail garments directly from website catalog
  const railProducts = useMemo(() => {
    return products
      .filter((p) => p.collection === 'offcut')
      .sort((a, b) => (a.offcutIndex ?? 0) - (b.offcutIndex ?? 0));
  }, []);

  const [scale, setScale] = useState(1);
  const [offset, setOffset] = useState({ left: 0, top: 0 });
  const [hov, setHov] = useState(-1);
  const [openIdx, setOpenIdx] = useState(-1);
  const [bigIdx, setBigIdx] = useState(-1);
  const [big2Idx, setBig2Idx] = useState(-1);
  const [hiddenRailIdx, setHiddenRailIdx] = useState(-1);
  const [lastHovInfo, setLastHovInfo] = useState({
    name: '',
    price: '',
    sub: '',
    left: CX,
  });

  const addToCart = useCartStore((state) => state.addToCart);
  const toggleWishlist = useWishlistStore((state) => state.toggleWishlist);
  const wishlistItems = useWishlistStore((state) => state.items);

  // Fit 1500x1000 studio artboard proportionally inside container
  useEffect(() => {
    const updateFit = () => {
      if (!containerRef.current) return;
      const w = isFullscreen
        ? window.innerWidth
        : containerRef.current.clientWidth || window.innerWidth;
      const h = isFullscreen
        ? window.innerHeight
        : containerRef.current.clientHeight || 620;
      const k = Math.min(w / 1500, h / 1000);
      setScale(k);
      setOffset({
        left: (w - 1500 * k) / 2,
        top: (h - 1000 * k) / 2,
      });
    };
    updateFit();
    window.addEventListener('resize', updateFit);
    return () => window.removeEventListener('resize', updateFit);
  }, [isFullscreen]);

  // Spring physics loop for gentle hanger sway driven by scroll velocity & pointer speed
  useEffect(() => {
    if (prefersReducedMotion) {
      swayInnerRefs.current.forEach((el) => {
        if (el) el.style.transform = 'rotateZ(0deg)';
      });
      return;
    }

    const injectImpulse = (impulse, centerIndex = null) => {
      springStatesRef.current.forEach((st, idx) => {
        const proximity =
          centerIndex === null ? 1 : Math.max(0.25, 1 - Math.abs(idx - centerIndex) * 0.16);
        st.vel = Math.max(-18, Math.min(18, st.vel + impulse * proximity));
      });
    };

    const onScroll = () => {
      const currY = window.scrollY;
      const dy = currY - scrollYRef.current;
      scrollYRef.current = currY;
      const impulse = Math.max(-6, Math.min(6, dy * 0.08));
      if (Math.abs(impulse) > 0.08) {
        injectImpulse(impulse);
      }
    };

    let rafId;
    let lastTime = performance.now();
    const stiffness = 62;
    const damping = 5.4;

    const tick = (now) => {
      const dt = Math.min(0.032, (now - lastTime) / 1000);
      lastTime = now;

      springStatesRef.current.forEach((st, idx) => {
        const accel = -stiffness * st.angle - damping * st.vel;
        st.vel += accel * dt;
        st.angle += st.vel * dt;
        const clamped = Math.max(-4.8, Math.min(4.8, st.angle));
        const el = swayInnerRefs.current[idx];
        if (el) {
          el.style.transform =
            Math.abs(clamped) < 0.02 ? 'rotateZ(0deg)' : `rotateZ(${clamped.toFixed(2)}deg)`;
        }
      });

      rafId = requestAnimationFrame(tick);
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    rafId = requestAnimationFrame(tick);
    return () => {
      window.removeEventListener('scroll', onScroll);
      cancelAnimationFrame(rafId);
    };
  }, [prefersReducedMotion]);

  const handleArtPointerMove = useCallback(
    (e) => {
      if (prefersReducedMotion || openIdx >= 0) return;
      const x = e.clientX;
      if (pointerXRef.current !== null) {
        const dx = x - pointerXRef.current;
        const impulse = Math.max(-5.5, Math.min(5.5, dx * 0.14));
        if (Math.abs(impulse) > 0.15) {
          const focusIdx = hov >= 0 ? hov : null;
          springStatesRef.current.forEach((st, idx) => {
            const proximity =
              focusIdx === null ? 0.65 : Math.max(0.2, 1 - Math.abs(idx - focusIdx) * 0.18);
            st.vel = Math.max(-18, Math.min(18, st.vel + impulse * proximity));
          });
        }
      }
      pointerXRef.current = x;
    },
    [prefersReducedMotion, openIdx, hov]
  );

  // Keep caption info in sync with currently faced garment
  useEffect(() => {
    if (hov >= 0 && railProducts[hov]) {
      const p = railProducts[hov];
      setLastHovInfo({
        name: p.name,
        price: formatPrice(p.price),
        sub: p.specifications?.Collection || 'Velora Atelier',
        left: computeX(hov, hov),
      });
    }
  }, [hov, railProducts]);

  const openGarment = useCallback(
    (k) => {
      if (openIdx >= 0 || k < 0 || k >= railProducts.length) return;
      if (closeTimerRef.current) clearTimeout(closeTimerRef.current);

      const gx = computeX(k, k);
      setOpenIdx(k);
      setHov(k);
      setBigIdx(k);
      setHiddenRailIdx(k);

      requestAnimationFrame(() => {
        const bigEl = bigRef.current;
        if (!bigEl) return;
        bigEl.getAnimations().forEach((a) => a.cancel());
        bigEl.animate(
          [
            { transform: `translate(${gx - CX}px, 8px) scale(${LIFT_SCALE})`, opacity: 1 },
            { transform: 'none', opacity: 1 },
          ],
          {
            duration: prefersReducedMotion ? 1 : 720,
            easing: 'cubic-bezier(.16, 1, .3, 1)',
            fill: 'forwards',
          }
        );
      });
    },
    [openIdx, railProducts.length, prefersReducedMotion]
  );

  const step = useCallback(
    (d) => {
      if (openIdx < 0) return;
      const from = openIdx;
      const next = (openIdx + d + RAIL_COUNT) % RAIL_COUNT;
      setOpenIdx(next);
      setHov(next);
      setHiddenRailIdx(next);
      setBig2Idx(from);
      setBigIdx(next);

      requestAnimationFrame(() => {
        const big2El = big2Ref.current;
        const bigEl = bigRef.current;
        const dur = prefersReducedMotion ? 1 : 580;
        if (big2El) {
          big2El.getAnimations().forEach((a) => a.cancel());
          big2El.animate(
            [
              { transform: 'none', opacity: 1, filter: 'blur(0)' },
              {
                transform: `translateX(${-d * 110}px) scale(.94)`,
                opacity: 0,
                filter: 'blur(6px)',
              },
            ],
            { duration: dur, easing: 'cubic-bezier(.16, 1, .3, 1)' }
          );
        }
        if (bigEl) {
          bigEl.getAnimations().forEach((a) => a.cancel());
          bigEl.animate(
            [
              {
                transform: `translateX(${d * 110}px) scale(.94)`,
                opacity: 0,
                filter: 'blur(6px)',
              },
              { transform: 'none', opacity: 1, filter: 'blur(0)' },
            ],
            { duration: dur, easing: 'cubic-bezier(.16, 1, .3, 1)', fill: 'forwards' }
          );
        }
      });
    },
    [openIdx, prefersReducedMotion]
  );

  const closeGarment = useCallback(() => {
    if (openIdx < 0) return;
    const k = openIdx;
    const gx = computeX(k, k);
    const bigEl = bigRef.current;
    const dur = prefersReducedMotion ? 1 : 620;

    if (bigEl) {
      bigEl.getAnimations().forEach((a) => a.cancel());
      bigEl.animate(
        [
          { transform: 'none', opacity: 1 },
          { transform: `translate(${gx - CX}px, 8px) scale(${LIFT_SCALE})`, opacity: 1 },
        ],
        { duration: dur, easing: 'cubic-bezier(.16, 1, .3, 1)', fill: 'forwards' }
      );
    }

    setOpenIdx(-1);

    closeTimerRef.current = setTimeout(() => {
      if (bigRef.current) {
        bigRef.current.getAnimations().forEach((a) => a.cancel());
      }
      setHiddenRailIdx(-1);
      setBigIdx(-1);
      setBig2Idx(-1);
      setHov(-1);
    }, dur);
  }, [openIdx, prefersReducedMotion]);

  // Support ?item=k deep links from product pages
  useEffect(() => {
    const itemParam = searchParams.get('item');
    if (itemParam !== null && isFullscreen) {
      const idx = parseInt(itemParam, 10);
      if (!isNaN(idx) && idx >= 0 && idx < RAIL_COUNT) {
        const timer = setTimeout(() => openGarment(idx), 120);
        return () => clearTimeout(timer);
      }
    }
  }, [searchParams, isFullscreen, openGarment]);

  // Keyboard shortcuts
  useEffect(() => {
    const onKeyDown = (e) => {
      if (['INPUT', 'TEXTAREA', 'SELECT'].includes(document.activeElement?.tagName)) return;

      if (openIdx < 0) {
        if (e.key === 'ArrowRight') {
          setHov((prev) => Math.min(RAIL_COUNT - 1, prev + 1));
        } else if (e.key === 'ArrowLeft') {
          setHov((prev) => (prev < 0 ? RAIL_COUNT - 1 : Math.max(0, prev - 1)));
        } else if (e.key === 'Enter' && hov >= 0) {
          openGarment(hov);
        }
      } else {
        if (e.key === 'ArrowRight') step(1);
        else if (e.key === 'ArrowLeft') step(-1);
        else if (e.key === 'Escape') closeGarment();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [openIdx, hov, openGarment, step, closeGarment]);

  const activeProduct = bigIdx >= 0 ? railProducts[bigIdx] : null;
  const mobilePreviewProduct =
    activeProduct || (hov >= 0 ? railProducts[hov] : railProducts[0]);
  const isDetailOpen = openIdx >= 0;
  const isWishlisted = activeProduct
    ? wishlistItems.some((item) => item.id === activeProduct.id)
    : false;

  const handleAddToCart = (e, productOverride = null) => {
    e?.stopPropagation();
    const target = productOverride || activeProduct;
    if (!target) return;
    addToCart(target, 1);
    toast.cart(target, 1);
  };

  const handleToggleWishlist = (e, productOverride = null) => {
    e?.stopPropagation();
    const target = productOverride || activeProduct;
    if (!target) return;
    const added = toggleWishlist(target);
    if (added) toast.success('Saved to Wishlist', target.name, target);
    else toast.info('Removed from Wishlist', target.name);
  };

  return (
    <div>
      <div
        ref={containerRef}
        className={`atelier-scope ${isFullscreen ? 'atelier-fullscreen' : ''} ${isDetailOpen ? 'open' : ''}`}
        onPointerMove={handleArtPointerMove}
        onPointerLeave={() => {
          pointerXRef.current = null;
        }}
      >
        {/* 1500 x 1000 Warm Atelier Artboard */}
        <div
          className="atelier-art"
          style={{
            left: `${offset.left}px`,
            top: `${offset.top}px`,
            transform: `scale(${scale})`,
          }}
        >
          <div className="atelier-paper-grain" />
          <div className="atelier-light-shaft" />

          {/* Studio Header Markers */}
          <Link to="/about" className="atelier-ui atelier-header-link atelier-dim" style={{ left: '46px' }}>
            Conscious Craft
          </Link>

          <div className="atelier-logo atelier-dim">Velora Atelier</div>
          <div className="atelier-logo-sub atelier-dim">Small-Batch Studio Capsule</div>

          <Link
            to="/category/fashion"
            className="atelier-ui atelier-header-link atelier-dim atelier-dimmer"
            style={{ right: '46px' }}
          >
            All Fashion
          </Link>

          {/* Soft Ground Floor Shadow */}
          <div className="atelier-floor-shadow atelier-dim" />

          {/* Charcoal Rail with Sage End Caps */}
          <div className="atelier-rail atelier-dim" />

          {/* 10 Hanging Garments */}
          <div
            className="atelier-rack atelier-dim"
            onPointerLeave={() => {
              if (openIdx < 0) setHov(-1);
            }}
          >
            {railProducts.map((product, k) => {
              const x = computeX(k, hov);
              const isFaced = hov === k;
              const bgStyle = paintStyle(k, RAIL_W, RAIL_H);

              return (
                <div
                  key={product.id}
                  className={`atelier-garment ${isFaced ? 'face' : ''}`}
                  onPointerEnter={() => {
                    if (openIdx < 0) setHov(k);
                  }}
                  onClick={() => openGarment(k)}
                  style={{
                    left: `${x}px`,
                    width: `${RAIL_W}px`,
                    height: `${RAIL_H}px`,
                    marginLeft: `${-RAIL_W / 2}px`,
                    visibility: hiddenRailIdx === k ? 'hidden' : 'visible',
                  }}
                >
                  <div
                    className="atelier-garment-sway"
                    ref={(el) => {
                      swayInnerRefs.current[k] = el;
                    }}
                  >
                    <span className="atelier-hanger-tab" aria-hidden="true" />
                    <i style={bgStyle} />
                  </div>
                </div>
              );
            })}
          </div>

          {/* Kraft-Paper Hang Tag Caption in Sage & Terracotta */}
          <div
            className={`atelier-hang-tag atelier-dimmer ${hov >= 0 && !isDetailOpen ? 'on' : ''}`}
            style={{ left: `${lastHovInfo.left}px` }}
          >
            <b className="atelier-hang-tag-name">{lastHovInfo.name}</b>
            <span className="atelier-hang-tag-meta">
              <span>{lastHovInfo.price}</span>
              <span className="atelier-hang-tag-dot" />
              <span>{lastHovInfo.sub}</span>
            </span>
          </div>

          {/* Lift Off Rail Trigger Pill */}
          <button
            className="atelier-pill atelier-ui atelier-dim atelier-dimmer"
            onClick={() => openGarment(hov >= 0 ? hov : 0)}
            style={{
              position: 'absolute',
              left: '50%',
              top: '830px',
              transform: 'translateX(-50%)',
            }}
          >
            Take piece off rail
          </button>

          {/* Warm Terracotta Marquee Band */}
          <div className="atelier-band atelier-dimmer">
            <div className="atelier-track">
              {Array.from({ length: 12 }).map((_, i) => (
                <React.Fragment key={i}>
                  <span>VELORA ATELIER</span>
                  <span>•</span>
                  <span>CONSCIOUS SOURCING</span>
                  <span>•</span>
                  <span>SMALL-BATCH TEXTILES</span>
                  <span>•</span>
                  <span>MADE TO LAST</span>
                  <span>•</span>
                </React.Fragment>
              ))}
            </div>
          </div>

          {/* Lifted Detail View Overlay */}
          <div className="atelier-det">
            <div className="atelier-hit" onClick={closeGarment} />

            <div
              className="atelier-big2"
              ref={big2Ref}
              style={big2Idx >= 0 ? paintStyle(big2Idx, BIG_W, BIG_H) : undefined}
            />

            <div
              className="atelier-big"
              ref={bigRef}
              style={{
                ...(bigIdx >= 0 ? paintStyle(bigIdx, BIG_W, BIG_H) : {}),
                opacity: bigIdx >= 0 && isDetailOpen ? 1 : 0,
              }}
            />

            <button className="atelier-arr atelier-prev" aria-label="Previous piece" onClick={() => step(-1)}>
              <ChevronLeft size={18} />
            </button>

            <button className="atelier-arr atelier-next" aria-label="Next piece" onClick={() => step(1)}>
              <ChevronRight size={18} />
            </button>

            {/* Material Story Card */}
            <AnimatePresence>
              {isDetailOpen && activeProduct && (
                <motion.div
                  key={`story-${activeProduct.id}`}
                  className="atelier-story-card"
                  initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 18, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 12, scale: 0.98 }}
                  transition={{ duration: prefersReducedMotion ? 0 : 0.4, ease: SMOOTH_EASE }}
                >
                  <span className="atelier-story-eyebrow">Material Story</span>
                  <h3 className="atelier-story-title">Craft & Provenance</h3>

                  <div className="atelier-story-row">
                    <div className="atelier-story-label">Fabric</div>
                    <div className="atelier-story-value">
                      {activeProduct.specifications?.Fabric || 'Heavyweight combed organic cotton'}
                    </div>
                  </div>

                  <div className="atelier-story-row">
                    <div className="atelier-story-label">Origin</div>
                    <div className="atelier-story-value">
                      {activeProduct.specifications?.Origin || 'Crafted in small-batch partner mills'}
                    </div>
                  </div>

                  <div className="atelier-story-row">
                    <div className="atelier-story-label">Care</div>
                    <div className="atelier-story-value">
                      {activeProduct.specifications?.Care || 'Cold gentle wash, air dry away from sun'}
                    </div>
                  </div>

                  <div className="atelier-story-row" style={{ paddingBottom: 0 }}>
                    <Link
                      to="/fitting-room"
                      style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '6px',
                        fontSize: '12px',
                        fontWeight: 600,
                        color: 'var(--color-terracotta-hover)',
                        textDecoration: 'none',
                      }}
                    >
                      <Sparkles size={13} />
                      <span>Pair a look in the Fitting Room →</span>
                    </Link>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Product Details & ProductCard-aligned Actions */}
            <div className="atelier-info">
              <div className="atelier-num">
                {bigIdx >= 0
                  ? `${String(bigIdx + 1).padStart(2, '0')} / ${String(RAIL_COUNT).padStart(2, '0')}  ·  ${activeProduct?.specifications?.Collection || 'Velora Atelier'}`
                  : ''}
              </div>
              <div className="atelier-name">{activeProduct?.name || ''}</div>
              {activeProduct && (
                <div className="atelier-price-row">
                  <span className="atelier-price-main">{formatPrice(activeProduct.price)}</span>
                  {activeProduct.originalPrice > activeProduct.price && (
                    <span className="atelier-price-orig">
                      {formatPrice(activeProduct.originalPrice)}
                    </span>
                  )}
                  <span className="atelier-stock-pill">{activeProduct.stock} in stock</span>
                </div>
              )}

              {activeProduct && (
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '10px' }}>
                  <button
                    className="atelier-pill atelier-pill-terracotta atelier-ui"
                    onClick={handleAddToCart}
                  >
                    <ShoppingBag size={13} />
                    <span>Add to Bag</span>
                  </button>

                  <button
                    className="atelier-pill atelier-ui"
                    onClick={handleToggleWishlist}
                    aria-label={isWishlisted ? 'Saved in Wishlist' : 'Save to Wishlist'}
                    style={{
                      padding: '0 14px',
                      color: isWishlisted ? 'var(--color-terracotta)' : 'var(--color-charcoal)',
                    }}
                  >
                    <Heart size={13} fill={isWishlisted ? 'var(--color-terracotta)' : 'none'} />
                  </button>

                  <Link
                    to={`/product/${activeProduct.id}`}
                    className="atelier-pill atelier-ui"
                    style={{ textDecoration: 'none' }}
                  >
                    <span>Details</span>
                    <ExternalLink size={12} />
                  </Link>
                </div>
              )}
            </div>

            <button className="atelier-close atelier-ui" onClick={closeGarment}>
              <X size={14} />
              <span>Return to Rail</span>
            </button>
          </div>
        </div>
      </div>

      {/* Responsive Mobile Control & Material Story Strip (< 768px) */}
      {mobilePreviewProduct && (
        <div className="atelier-mobile-strip">
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: '10px',
              width: '100%',
            }}
          >
            <div style={{ minWidth: 0, flex: 1 }}>
              <div
                style={{
                  fontSize: '0.68rem',
                  fontWeight: 700,
                  letterSpacing: '0.1em',
                  textTransform: 'uppercase',
                  color: 'var(--color-sage-dark)',
                }}
              >
                {isDetailOpen ? 'Off the Rail' : 'On the Rail'} ·{' '}
                {mobilePreviewProduct.specifications?.Collection || 'Velora Atelier'}
              </div>
              <div
                style={{
                  fontFamily: 'var(--font-serif)',
                  fontStyle: 'italic',
                  fontSize: '1.1rem',
                  color: 'var(--color-charcoal)',
                  whiteSpace: 'nowrap',
                  overflow: 'hidden',
                  textOverflow: 'ellipsis',
                }}
              >
                {mobilePreviewProduct.name}
              </div>
              <div style={{ fontSize: '0.82rem', fontWeight: 700, color: 'var(--color-charcoal)' }}>
                {formatPrice(mobilePreviewProduct.price)}
              </div>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '6px', flexShrink: 0 }}>
              <button
                onClick={() => {
                  if (isDetailOpen) step(-1);
                  else setHov(hov <= 0 ? RAIL_COUNT - 1 : hov - 1);
                }}
                aria-label="Previous piece"
                className="btn-secondary"
                style={{
                  width: '34px',
                  height: '34px',
                  borderRadius: 'var(--radius-full)',
                  display: 'grid',
                  placeItems: 'center',
                }}
              >
                <ChevronLeft size={16} />
              </button>
              <button
                onClick={() => {
                  if (isDetailOpen) step(1);
                  else setHov(hov < 0 ? 0 : (hov + 1) % RAIL_COUNT);
                }}
                aria-label="Next piece"
                className="btn-secondary"
                style={{
                  width: '34px',
                  height: '34px',
                  borderRadius: 'var(--radius-full)',
                  display: 'grid',
                  placeItems: 'center',
                }}
              >
                <ChevronRight size={16} />
              </button>
              <button
                onClick={(e) => handleAddToCart(e, mobilePreviewProduct)}
                className="btn btn-primary btn-sm"
                style={{ borderRadius: 'var(--radius-full)' }}
              >
                <ShoppingBag size={13} />
                <span>Add</span>
              </button>
            </div>
          </div>

          <div
            style={{
              backgroundColor: 'var(--color-cream-light)',
              border: '1px solid var(--border-subtle)',
              borderRadius: 'var(--radius-sm)',
              padding: '10px 12px',
              display: 'grid',
              gap: '4px',
              fontSize: '0.78rem',
              color: 'var(--color-charcoal-light)',
            }}
          >
            <div>
              <strong style={{ color: 'var(--color-sage-dark)' }}>Fabric:</strong>{' '}
              {mobilePreviewProduct.specifications?.Fabric}
            </div>
            <div>
              <strong style={{ color: 'var(--color-sage-dark)' }}>Origin:</strong>{' '}
              {mobilePreviewProduct.specifications?.Origin}
            </div>
            <div>
              <strong style={{ color: 'var(--color-sage-dark)' }}>Care:</strong>{' '}
              {mobilePreviewProduct.specifications?.Care}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
