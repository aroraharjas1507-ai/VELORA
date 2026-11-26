import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { useCartStore } from '../store/cartStore';

export const OFFCUT_ITEMS = [
  { id: 'offcut-1', name: 'Raw Hem Boxy Overshirt', price: '$190', priceNum: 15490 },
  { id: 'offcut-2', name: 'Heavyweight Loopback Hoodie', price: '$140', priceNum: 11490 },
  { id: 'offcut-3', name: 'Double-Pleat Wide Leg Trouser', price: '$220', priceNum: 17990 },
  { id: 'offcut-4', name: 'Distressed Denim Chore Jacket', price: '$310', priceNum: 24990 },
  { id: 'offcut-5', name: 'Acid Wash Graphic Tee', price: '$85', priceNum: 6990 },
  { id: 'offcut-6', name: 'Waxed Cotton Bomber', price: '$260', priceNum: 21490 },
  { id: 'offcut-7', name: 'Ribbed Wool Knit Beanie & Zip', price: '$175', priceNum: 14290 },
  { id: 'offcut-8', name: 'Thermal Waffle Longsleeve', price: '$95', priceNum: 7790 },
  { id: 'offcut-9', name: 'Structured Trench Coat', price: '$240', priceNum: 19990 },
  { id: 'offcut-10', name: 'Vintage Tint Relaxed Denim', price: '$160', priceNum: 12990 },
];

export const OFFCUT_POLYGONS = [
  'polygon(14% 0%, 86% 0%, 98% 34%, 82% 100%, 18% 100%, 2% 34%)',
  'polygon(20% 0%, 80% 0%, 96% 30%, 84% 100%, 16% 100%, 4% 30%)',
  'polygon(18% 0%, 82% 0%, 94% 28%, 80% 100%, 20% 100%, 6% 28%)',
  'polygon(15% 0%, 85% 0%, 97% 32%, 85% 100%, 15% 100%, 3% 32%)',
  'polygon(22% 0%, 78% 0%, 92% 26%, 82% 100%, 18% 100%, 8% 26%)',
  'polygon(16% 0%, 84% 0%, 95% 35%, 83% 100%, 17% 100%, 5% 35%)',
  'polygon(19% 0%, 81% 0%, 93% 29%, 81% 100%, 19% 100%, 7% 29%)',
  'polygon(21% 0%, 79% 0%, 96% 27%, 86% 100%, 14% 100%, 4% 27%)',
  'polygon(17% 0%, 83% 0%, 95% 33%, 82% 100%, 18% 100%, 5% 33%)',
  'polygon(18% 0%, 82% 0%, 94% 31%, 84% 100%, 16% 100%, 6% 31%)',
];

export const SPRITE_URL = 'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20261107_130252_7b1b8485-d5c5-440c-8921-f5ae01054c6a.png&w=2048&q=90';

// Constants
const SW = 2048;
const SH = 1360;
const CW = 409.6;
const CH = 530;
const PAD = 50;
const BW = CW + PAD * 2; // 509.6
const ROWY = [80, 700];
const XPOS = [220, 326, 433, 540, 646, 753, 860, 966, 1073, 1180];

function getSpriteBg(index, targetW, targetH) {
  const col = index % 5;
  const row = Math.floor(index / 5);
  const sx = col * CW - PAD;
  const sy = ROWY[row] - PAD;
  const scale = targetW / BW;
  const bgW = SW * scale;
  const bgH = SH * scale;
  const bgX = -sx * scale;
  const bgY = -sy * scale;
  return {
    backgroundImage: `url("${SPRITE_URL}")`,
    backgroundSize: `${bgW}px ${bgH}px`,
    backgroundPosition: `${bgX}px ${bgY}px`,
  };
}

export default function OffcutRail({ isFullscreen = false, onOpenProduct }) {
  const containerRef = useRef(null);
  const artboardRef = useRef(null);
  const [scale, setScale] = useState(1);
  const [offset, setOffset] = useState({ left: 0, top: 0 });

  const [activeGarment, setActiveGarment] = useState(null); // index on hover
  const [detailIndex, setDetailIndex] = useState(null); // index when opened
  const [prevDetailIndex, setPrevDetailIndex] = useState(null);
  const [isDetailOpen, setIsDetailOpen] = useState(false);
  const [isCrossfading, setIsCrossfading] = useState(false);

  const addItem = useCartStore((state) => state.addItem);

  // Resize handler: fit 1500x1000 into container
  useEffect(() => {
    const handleResize = () => {
      if (!containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      const w = isFullscreen ? window.innerWidth : rect.width || window.innerWidth;
      const h = isFullscreen ? window.innerHeight : (rect.height > 200 ? rect.height : 680);
      const k = Math.min(w / 1500, h / 1000);
      setScale(k);
      setOffset({
        left: (w - 1500 * k) / 2,
        top: (h - 1000 * k) / 2,
      });
    };

    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, [isFullscreen]);

  // Closet debug hook
  useEffect(() => {
    window.__closet = {
      open: (i) => openDetail(i),
      close: () => closeDetail(),
      next: () => nextDetail(),
      prev: () => prevDetail(),
    };
    return () => {
      delete window.__closet;
    };
  }, [detailIndex]);

  const openDetail = (i) => {
    setPrevDetailIndex(null);
    setDetailIndex(i);
    setIsDetailOpen(true);
  };

  const closeDetail = () => {
    setIsDetailOpen(false);
    setTimeout(() => {
      setDetailIndex(null);
      setPrevDetailIndex(null);
    }, 400);
  };

  const nextDetail = (e) => {
    if (e) e.stopPropagation();
    if (detailIndex === null) return;
    setPrevDetailIndex(detailIndex);
    const next = (detailIndex + 1) % OFFCUT_ITEMS.length;
    setDetailIndex(next);
    setIsCrossfading(true);
    setTimeout(() => setIsCrossfading(false), 300);
  };

  const prevDetail = (e) => {
    if (e) e.stopPropagation();
    if (detailIndex === null) return;
    setPrevDetailIndex(detailIndex);
    const prev = (detailIndex - 1 + OFFCUT_ITEMS.length) % OFFCUT_ITEMS.length;
    setDetailIndex(prev);
    setIsCrossfading(true);
    setTimeout(() => setIsCrossfading(false), 300);
  };

  const handleAddToCart = (e, item) => {
    e.stopPropagation();
    addItem(
      {
        id: item.id,
        name: item.name,
        price: item.priceNum,
        images: [SPRITE_URL],
        category: 'fashion',
      },
      1
    );
  };

  return (
    <div
      ref={containerRef}
      className={`offcut-rail-wrap ${isDetailOpen ? 'open' : ''}`}
      style={{
        position: 'relative',
        width: '100%',
        height: isFullscreen ? '100vh' : '720px',
        backgroundColor: '#0b0b0c',
        overflow: 'hidden',
        userSelect: 'none',
        WebkitUserSelect: 'none',
        fontFamily: '"Inter", "Helvetica Neue", Arial, sans-serif',
        WebkitFontSmoothing: 'antialiased',
        color: '#f1efec',
      }}
    >
      {/* 1500x1000 Artboard */}
      <div
        id="art"
        ref={artboardRef}
        style={{
          position: 'absolute',
          width: '1500px',
          height: '1000px',
          left: `${offset.left}px`,
          top: `${offset.top}px`,
          transform: `scale(${scale})`,
          transformOrigin: '0 0',
          background: 'radial-gradient(ellipse 70% 55% at 50% 40%, #18181a, #0b0b0c)',
        }}
      >
        {/* Header Elements */}
        <div
          id="about"
          className="ui dim"
          style={{
            position: 'absolute',
            left: '46px',
            top: '46px',
            fontSize: '12px',
            fontWeight: 500,
            letterSpacing: '0.12em',
            textTransform: 'uppercase',
            opacity: isDetailOpen ? 0.08 : 1,
            transition: 'opacity .5s',
            pointerEvents: 'none',
          }}
        >
          About
        </div>

        <div
          id="logo"
          className="dim"
          style={{
            position: 'absolute',
            left: '50%',
            top: '26px',
            transform: 'translateX(-50%)',
            fontFamily: '"UnifrakturMaguntia", serif',
            fontSize: '64px',
            lineHeight: 1,
            letterSpacing: '0.01em',
            color: '#f1efec',
            opacity: isDetailOpen ? 0.08 : 1,
            transition: 'opacity .5s',
            pointerEvents: 'none',
          }}
        >
          Offcut
        </div>

        <div
          id="contact"
          className="ui dim dimmer"
          style={{
            position: 'absolute',
            right: '46px',
            top: '46px',
            fontSize: '12px',
            fontWeight: 500,
            letterSpacing: '0.12em',
            textTransform: 'uppercase',
            opacity: isDetailOpen ? 0.03 : 1,
            transition: 'opacity .5s',
            pointerEvents: 'none',
          }}
        >
          Contact
        </div>

        {/* Polished Chrome Clothing Rail */}
        <div
          id="rail"
          className="dim"
          style={{
            position: 'absolute',
            left: '150px',
            right: '150px',
            top: '254px',
            height: '12px',
            borderRadius: '6px',
            background: 'linear-gradient(180deg, #fafafa 0%, #b9bcc1 28%, #5d6066 55%, #a9adb3 78%, #e6e7e9 100%)',
            boxShadow: '0 10px 18px rgba(0,0,0,.45)',
            opacity: isDetailOpen ? 0.08 : 1,
            transition: 'opacity .5s',
          }}
        >
          {/* Left End Cap */}
          <div
            style={{
              position: 'absolute',
              left: '-14px',
              top: '-9px',
              width: '16px',
              height: '30px',
              borderRadius: '5px',
              background: 'linear-gradient(90deg, #8d9096, #f3f3f4 45%, #7a7d83)',
            }}
          />
          {/* Right End Cap */}
          <div
            style={{
              position: 'absolute',
              right: '-14px',
              top: '-9px',
              width: '16px',
              height: '30px',
              borderRadius: '5px',
              background: 'linear-gradient(90deg, #8d9096, #f3f3f4 45%, #7a7d83)',
            }}
          />
        </div>

        {/* Rack with 10 Garments */}
        <div
          id="rack"
          className="dim"
          style={{
            position: 'absolute',
            inset: 0,
            opacity: isDetailOpen ? 0.08 : 1,
            transition: 'opacity .5s',
          }}
        >
          {OFFCUT_ITEMS.map((item, idx) => {
            const isFaced = activeGarment === idx;
            const spriteBg = getSpriteBg(idx, 100, 260);

            return (
              <div
                key={item.id}
                className="garment-slot"
                onMouseEnter={() => setActiveGarment(idx)}
                onMouseLeave={() => setActiveGarment(null)}
                onClick={() => openDetail(idx)}
                style={{
                  position: 'absolute',
                  left: `${XPOS[idx]}px`,
                  top: '258px',
                  width: '100px',
                  height: '260px',
                  perspective: '900px',
                  cursor: 'pointer',
                  transformOrigin: '50% 0',
                }}
              >
                <div
                  className="garment-card"
                  style={{
                    width: '100%',
                    height: '100%',
                    transformOrigin: '50% 0',
                    transform: isFaced ? 'rotateY(0deg)' : 'rotateY(-74deg)',
                    transition: 'transform .75s cubic-bezier(.2,.8,.2,1)',
                    clipPath: OFFCUT_POLYGONS[idx],
                    filter: isFaced
                      ? 'drop-shadow(0 20px 25px rgba(0,0,0,.6))'
                      : 'drop-shadow(0 12px 14px rgba(0,0,0,.4))',
                    ...spriteBg,
                    backgroundRepeat: 'no-repeat',
                  }}
                />
              </div>
            );
          })}
        </div>

        {/* Caption under Faced Garment */}
        <div
          id="cap"
          className="dimmer"
          style={{
            position: 'absolute',
            top: '552px',
            left: activeGarment !== null ? `${XPOS[activeGarment] + 50}px` : '50%',
            transform: 'translateX(-50%)',
            textAlign: 'center',
            fontSize: '11px',
            letterSpacing: '0.12em',
            textTransform: 'uppercase',
            color: '#8d8a86',
            whiteSpace: 'nowrap',
            pointerEvents: 'none',
            opacity: activeGarment !== null && !isDetailOpen ? 1 : 0,
            transition: 'left .75s cubic-bezier(.2,.8,.2,1), opacity .35s ease',
          }}
        >
          {activeGarment !== null && (
            <>
              <b
                style={{
                  display: 'block',
                  color: '#f1efec',
                  fontWeight: 500,
                  marginBottom: '4px',
                }}
              >
                {OFFCUT_ITEMS[activeGarment].name}
              </b>
              <span>{OFFCUT_ITEMS[activeGarment].price}</span>
            </>
          )}
        </div>

        {/* "See availability" Pill */}
        <div
          style={{
            position: 'absolute',
            left: '50%',
            top: '790px',
            transform: 'translateX(-50%)',
            opacity: isDetailOpen ? 0.03 : 1,
            transition: 'opacity .5s',
          }}
        >
          <button
            id="avail"
            className="pill ui"
            onClick={() => openDetail(activeGarment !== null ? activeGarment : 0)}
            style={{
              height: '34px',
              padding: '0 20px',
              border: '1px solid rgba(241,239,236,.6)',
              borderRadius: '40px',
              display: 'inline-grid',
              placeItems: 'center',
              backgroundColor: 'transparent',
              color: '#f1efec',
              fontSize: '12px',
              fontWeight: 500,
              letterSpacing: '0.12em',
              textTransform: 'uppercase',
              cursor: 'pointer',
              transition: 'background .25s, color .25s',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.backgroundColor = '#f1efec';
              e.currentTarget.style.color = '#0b0b0c';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.backgroundColor = 'transparent';
              e.currentTarget.style.color = '#f1efec';
            }}
          >
            See availability
          </button>
        </div>

        {/* Red Marquee Band */}
        <div
          id="band"
          className="dimmer"
          style={{
            position: 'absolute',
            left: 0,
            right: 0,
            bottom: 0,
            height: '46px',
            backgroundColor: '#b3121b',
            overflow: 'hidden',
            display: 'flex',
            alignItems: 'center',
            opacity: isDetailOpen ? 0.03 : 1,
            transition: 'opacity .5s',
          }}
        >
          <div
            className="marquee-track"
            style={{
              display: 'flex',
              whiteSpace: 'nowrap',
              fontSize: '13px',
              fontWeight: 600,
              letterSpacing: '0.14em',
              color: '#f1efec',
              animation: 'offcutMarquee 22s linear infinite',
            }}
          >
            {Array.from({ length: 16 }).map((_, i) => (
              <React.Fragment key={i}>
                <span style={{ paddingRight: '22px' }}>OFFCUT</span>
                <span style={{ paddingRight: '22px' }}>•</span>
                <span style={{ paddingRight: '22px' }}>LIMITED RUN</span>
                <span style={{ paddingRight: '22px' }}>•</span>
                <span style={{ paddingRight: '22px' }}>NO RESTOCKS</span>
                <span style={{ paddingRight: '22px' }}>•</span>
              </React.Fragment>
            ))}
          </div>
        </div>

        {/* Detail Layer (#det) */}
        <div
          id="det"
          style={{
            position: 'absolute',
            inset: 0,
            pointerEvents: isDetailOpen ? 'auto' : 'none',
          }}
        >
          {/* Backdrop Hit Area */}
          <div
            className="hit"
            onClick={closeDetail}
            style={{
              position: 'absolute',
              inset: 0,
              cursor: isDetailOpen ? 'pointer' : 'default',
            }}
          />

          {/* Big Garment 2 (outgoing ghost during prev/next) */}
          {prevDetailIndex !== null && (
            <div
              id="big2"
              style={{
                position: 'absolute',
                left: '50%',
                top: '244px',
                width: '473px',
                height: '492px',
                marginLeft: '-236.5px',
                backgroundRepeat: 'no-repeat',
                pointerEvents: 'none',
                opacity: isCrossfading ? 0 : 0,
                transition: 'opacity .25s',
                clipPath: OFFCUT_POLYGONS[prevDetailIndex],
                ...getSpriteBg(prevDetailIndex, 473, 492),
              }}
            />
          )}

          {/* Big Garment (#big) */}
          {detailIndex !== null && (
            <div
              id="big"
              style={{
                position: 'absolute',
                left: '50%',
                top: '244px',
                width: '473px',
                height: '492px',
                marginLeft: '-236.5px',
                backgroundRepeat: 'no-repeat',
                transformOrigin: '50% 4%',
                filter: 'drop-shadow(0 30px 40px rgba(0,0,0,.6))',
                opacity: isDetailOpen ? 1 : 0,
                transform: isDetailOpen ? 'scale(1)' : 'scale(0.85)',
                transition: 'opacity .4s ease, transform .6s cubic-bezier(.2,.8,.2,1)',
                clipPath: OFFCUT_POLYGONS[detailIndex],
                ...getSpriteBg(detailIndex, 473, 492),
              }}
            />
          )}

          {/* Prev Arrow */}
          <button
            id="prev"
            aria-label="Previous"
            onClick={prevDetail}
            style={{
              position: 'absolute',
              top: '452px',
              left: 'calc(50% - 300px)',
              width: '46px',
              height: '46px',
              borderRadius: '50%',
              border: '1px solid rgba(241,239,236,.5)',
              display: 'grid',
              placeItems: 'center',
              backgroundColor: 'transparent',
              color: '#f1efec',
              cursor: 'pointer',
              opacity: isDetailOpen ? 1 : 0,
              transition: 'opacity .4s ease .25s, background .2s, color .2s',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.backgroundColor = '#f1efec';
              e.currentTarget.style.color = '#0b0b0c';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.backgroundColor = 'transparent';
              e.currentTarget.style.color = '#f1efec';
            }}
          >
            ←
          </button>

          {/* Next Arrow */}
          <button
            id="next"
            aria-label="Next"
            onClick={nextDetail}
            style={{
              position: 'absolute',
              top: '452px',
              left: 'calc(50% + 254px)',
              width: '46px',
              height: '46px',
              borderRadius: '50%',
              border: '1px solid rgba(241,239,236,.5)',
              display: 'grid',
              placeItems: 'center',
              backgroundColor: 'transparent',
              color: '#f1efec',
              cursor: 'pointer',
              opacity: isDetailOpen ? 1 : 0,
              transition: 'opacity .4s ease .25s, background .2s, color .2s',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.backgroundColor = '#f1efec';
              e.currentTarget.style.color = '#0b0b0c';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.backgroundColor = 'transparent';
              e.currentTarget.style.color = '#f1efec';
            }}
          >
            →
          </button>

          {/* Product Info Block */}
          {detailIndex !== null && (
            <div
              id="info"
              style={{
                position: 'absolute',
                left: '50%',
                top: '768px',
                transform: 'translateX(-50%)',
                textAlign: 'center',
                opacity: isDetailOpen ? 1 : 0,
                transition: 'opacity .4s ease .2s',
              }}
            >
              <div
                id="count"
                style={{
                  fontSize: '11px',
                  letterSpacing: '0.12em',
                  color: '#8d8a86',
                  marginBottom: '6px',
                }}
              >
                {String(detailIndex + 1).padStart(2, '0')} / {String(OFFCUT_ITEMS.length).padStart(2, '0')}
              </div>
              <div
                id="name"
                style={{
                  fontFamily: '"Instrument Serif", serif',
                  fontStyle: 'italic',
                  fontSize: '32px',
                  color: '#f1efec',
                  marginBottom: '4px',
                }}
              >
                {OFFCUT_ITEMS[detailIndex].name}
              </div>
              <div
                id="price"
                style={{
                  fontSize: '13px',
                  letterSpacing: '0.08em',
                  color: '#8d8a86',
                  marginBottom: '16px',
                }}
              >
                {OFFCUT_ITEMS[detailIndex].price} &nbsp;·&nbsp; ₹{OFFCUT_ITEMS[detailIndex].priceNum.toLocaleString()}
              </div>

              {/* Action Buttons: Add to Cart & Full Details */}
              <div style={{ display: 'flex', gap: '12px', justifyContent: 'center' }}>
                <button
                  onClick={(e) => handleAddToCart(e, OFFCUT_ITEMS[detailIndex])}
                  style={{
                    height: '36px',
                    padding: '0 24px',
                    backgroundColor: '#f1efec',
                    color: '#0b0b0c',
                    borderRadius: '40px',
                    fontSize: '12px',
                    fontWeight: 600,
                    letterSpacing: '0.1em',
                    textTransform: 'uppercase',
                    cursor: 'pointer',
                    border: 'none',
                    transition: 'transform 0.15s, opacity 0.15s',
                  }}
                  onMouseEnter={(e) => (e.currentTarget.style.opacity = '0.9')}
                  onMouseLeave={(e) => (e.currentTarget.style.opacity = '1')}
                >
                  Add to Cart
                </button>
                <Link
                  to={`/product/${OFFCUT_ITEMS[detailIndex].id}`}
                  style={{
                    height: '36px',
                    padding: '0 20px',
                    backgroundColor: 'transparent',
                    color: '#f1efec',
                    borderRadius: '40px',
                    fontSize: '12px',
                    fontWeight: 500,
                    letterSpacing: '0.1em',
                    textTransform: 'uppercase',
                    border: '1px solid rgba(241,239,236,.4)',
                    display: 'inline-grid',
                    placeItems: 'center',
                    textDecoration: 'none',
                    transition: 'border-color 0.2s',
                  }}
                >
                  View Garment
                </Link>
              </div>
            </div>
          )}

          {/* Close Button */}
          <button
            id="close"
            aria-label="Close"
            onClick={closeDetail}
            style={{
              position: 'absolute',
              top: '46px',
              right: '46px',
              fontSize: '12px',
              fontWeight: 500,
              letterSpacing: '0.12em',
              textTransform: 'uppercase',
              color: '#f1efec',
              backgroundColor: 'transparent',
              border: 'none',
              cursor: 'pointer',
              opacity: isDetailOpen ? 1 : 0,
              transition: 'opacity .4s ease .2s',
            }}
          >
            Close
          </button>
        </div>
      </div>

      <style>{`
        @keyframes offcutMarquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
      `}</style>
    </div>
  );
}
