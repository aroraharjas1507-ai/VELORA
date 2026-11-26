import React, { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import {
  Heart,
  Search,
  RotateCcw,
  Sparkles,
  Shirt,
  Scissors,
  Footprints,
  ShoppingBag,
  User,
  Check,
  ChevronRight,
  ExternalLink,
  Info,
  Maximize2
} from 'lucide-react';
import {
  MODEL_IMAGES,
  PRODUCT_SHEET_URL,
  AR_ROOM_URL,
  MAISON_PRODUCTS,
  AI_LOOKS,
  getThumbStyle
} from '../data/maisonData';
import { useCartStore } from '../store/cartStore';

export default function MaisonEdit({ isFullscreen = false }) {
  // Current worn look: t (t1..t3), k (k1..k3), s (s1..s3), g (g1..g3)
  const [look, setLook] = useState({ t: 't1', k: 'k1', s: 's1', g: 'g1' });
  const [history, setHistory] = useState([]);
  const [lastChangedCat, setLastChangedCat] = useState('t');

  // Filters & Tabs
  const [activeCategory, setActiveCategory] = useState('all');
  const [activeStore, setActiveStore] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [savedKeys, setSavedKeys] = useState(new Set(['k2']));
  const [activeBottomTab, setActiveBottomTab] = useState('explore');

  // Turntable & AR
  const [isAR, setIsAR] = useState(false);
  const [rotY, setRotY] = useState(0);
  const isDragging = useRef(false);
  const startX = useRef(0);
  const startRot = useRef(0);
  const animFrame = useRef(null);

  // Sweep Animation
  const [sweepY, setSweepY] = useState(100);
  const [isSweeping, setIsSweeping] = useState(false);

  // Toast
  const [toastMessage, setToastMessage] = useState(null);
  const toastTimeout = useRef(null);

  const addItem = useCartStore((state) => state.addItem);

  const showToast = (msg) => {
    if (toastTimeout.current) clearTimeout(toastTimeout.current);
    setToastMessage(msg);
    toastTimeout.current = setTimeout(() => setToastMessage(null), 2400);
  };

  // Turntable Drag Handlers
  const handlePointerDown = (e) => {
    isDragging.current = true;
    startX.current = e.clientX || (e.touches && e.touches[0].clientX) || 0;
    startRot.current = rotY;
  };

  const handlePointerMove = (e) => {
    if (!isDragging.current) return;
    const clientX = e.clientX || (e.touches && e.touches[0].clientX) || 0;
    const dx = clientX - startX.current;
    const nextRot = Math.max(-34, Math.min(34, startRot.current + dx * 0.22));
    setRotY(nextRot);
  };

  const handlePointerUp = () => {
    isDragging.current = false;
    const springBack = () => {
      setRotY((prev) => {
        if (Math.abs(prev) < 0.2) return 0;
        animFrame.current = requestAnimationFrame(springBack);
        return prev * 0.92;
      });
    };
    animFrame.current = requestAnimationFrame(springBack);
  };

  useEffect(() => {
    return () => {
      if (animFrame.current) cancelAnimationFrame(animFrame.current);
    };
  }, []);

  // Wear an item
  const wear = (key) => {
    const product = MAISON_PRODUCTS.find((p) => p.key === key);
    if (!product) return;
    const cat = key[0]; // 't', 'k', 's', 'g'

    if (look[cat] === key) return; // already wearing

    setHistory((prev) => [...prev, look]);
    setLastChangedCat(cat);
    setLook((prev) => ({ ...prev, [cat]: key }));

    // Trigger 720ms sweep line
    setIsSweeping(true);
    setSweepY(0);
    const start = performance.now();
    const duration = 720;

    const runSweep = (now) => {
      const elapsed = now - start;
      const progress = Math.min(1, elapsed / duration);
      // ease-in-out quad
      const eased = progress < 0.5 ? 2 * progress * progress : -1 + (4 - 2 * progress) * progress;
      setSweepY(eased * 100);
      if (progress < 1) {
        requestAnimationFrame(runSweep);
      } else {
        setIsSweeping(false);
      }
    };
    requestAnimationFrame(runSweep);

    showToast(`Trying on · ${product.name}`);
  };

  const cycleCategory = (cat) => {
    const current = look[cat];
    const currentIndex = parseInt(current[1], 10);
    const nextIndex = (currentIndex % 3) + 1;
    wear(`${cat}${nextIndex}`);
  };

  const undo = () => {
    if (history.length === 0) return;
    const previous = history[history.length - 1];
    setHistory((prev) => prev.slice(0, -1));
    setLook(previous);
    showToast('Undo · previous look restored');
  };

  const toggleHeart = (e, key) => {
    e.stopPropagation();
    setSavedKeys((prev) => {
      const next = new Set(prev);
      if (next.has(key)) next.delete(key);
      else next.add(key);
      return next;
    });
  };

  const triggerAIStylist = () => {
    const randomLook = AI_LOOKS[Math.floor(Math.random() * AI_LOOKS.length)];
    setHistory((prev) => [...prev, look]);
    setLook(randomLook.look);
    showToast(`AI Stylist · ${randomLook.name}`);
  };

  // Filter products
  const filteredProducts = MAISON_PRODUCTS.filter((p) => {
    if (activeBottomTab === 'saved') {
      return savedKeys.has(p.key);
    }
    if (activeCategory !== 'all') {
      if (activeCategory === 'tops' && p.cat !== 'tops') return false;
      if (activeCategory === 'bottoms' && p.cat !== 'bottoms') return false;
      if (activeCategory === 'shoes' && p.cat !== 'shoes') return false;
      if (activeCategory === 'bags' && p.cat !== 'bags') return false;
    }
    if (activeStore && p.store !== activeStore) return false;
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      return p.name.toLowerCase().includes(q) || p.store.toLowerCase().includes(q) || p.tags.some((t) => t.includes(q));
    }
    return true;
  });

  // Calculate Look Total
  const wornPieces = [
    MAISON_PRODUCTS.find((p) => p.key === look.t),
    MAISON_PRODUCTS.find((p) => p.key === look.k),
    MAISON_PRODUCTS.find((p) => p.key === look.s),
    MAISON_PRODUCTS.find((p) => p.key === look.g),
  ].filter(Boolean);

  const totalUSD = wornPieces.reduce((acc, p) => acc + p.price, 0);
  const totalINR = wornPieces.reduce((acc, p) => acc + p.priceINR, 0);

  // Style & Fit scores
  const allWornTags = wornPieces.flatMap((p) => p.tags);
  const tagCounts = allWornTags.reduce((acc, t) => {
    acc[t] = (acc[t] || 0) + 1;
    return acc;
  }, {});
  const maxTagCount = Math.max(0, ...Object.values(tagCounts));
  const styleScore = Math.min(99, 56 + 9 * maxTagCount);
  const bodyScore = 78 + (look.k === 'k1' ? 14 : look.k === 'k3' ? 10 : 6) + (look.s !== 's2' ? 4 : 0);

  // Recommendations (pieces not worn)
  const currentTop = MAISON_PRODUCTS.find((p) => p.key === look.t);
  const topMood = currentTop ? currentTop.tags[0] : 'minimal';
  const recommendations = MAISON_PRODUCTS.filter(
    (p) => !Object.values(look).includes(p.key) && p.tags.includes(topMood)
  ).slice(0, 3);

  // "Shop the Look" - Add 4 pieces to Cart
  const handleShopTheLook = () => {
    wornPieces.forEach((p) => {
      addItem(
        {
          id: p.id,
          name: `Maison ${p.name}`,
          price: p.priceINR,
          images: [PRODUCT_SHEET_URL],
          category: 'fashion',
        },
        1
      );
    });
    showToast(`4 pieces added to bag · ₹${totalINR.toLocaleString()}`);
  };

  // Determine active model visual variant
  // In the 81 model combinations, the base model is t1-k1-s1-g1
  // If top is t2, use t2 photo; if t3 use t3; if k2 use k2, etc.
  const getDisplayPhoto = () => {
    if (look.t !== 't1') return MODEL_IMAGES[look.t];
    if (look.k !== 'k1') return MODEL_IMAGES[look.k];
    if (look.s !== 's1') return MODEL_IMAGES[look.s];
    if (look.g !== 'g1') return MODEL_IMAGES[look.g];
    return MODEL_IMAGES.base;
  };

  return (
    <div
      className="maison-edit-wrap"
      style={{
        position: 'relative',
        width: '100%',
        minHeight: isFullscreen ? '100vh' : '860px',
        backgroundColor: '#efede9',
        color: '#151515',
        fontFamily: '"Inter", "Helvetica Neue", Arial, sans-serif',
        overflow: 'hidden',
        userSelect: 'none',
      }}
    >
      {/* Toast Notification */}
      {toastMessage && (
        <div
          style={{
            position: 'fixed',
            top: '24px',
            left: '50%',
            transform: 'translateX(-50%)',
            zIndex: 9999,
            backgroundColor: '#151515',
            color: '#fdfcfb',
            padding: '10px 24px',
            borderRadius: '40px',
            fontSize: '12px',
            fontWeight: 500,
            letterSpacing: '0.04em',
            boxShadow: '0 8px 24px rgba(0,0,0,0.18)',
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            animation: 'maisonToastIn 0.3s cubic-bezier(0.2, 0.8, 0.2, 1)',
          }}
        >
          <Sparkles size={14} color="#b3121b" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Main 3-Column Grid */}
      <div
        className="maison-grid"
        style={{
          display: 'grid',
          gridTemplateColumns: 'minmax(320px, 357fr) minmax(400px, 500fr) minmax(280px, 310fr)',
          height: isFullscreen ? '100vh' : '860px',
          padding: '0 3.5vw',
          gap: '2vw',
          boxSizing: 'border-box',
        }}
      >
        {/* ================= COLUMN 1: SHOP PANEL (LEFT) ================= */}
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            padding: '2.4vh 0 2vh',
            height: '100%',
            overflow: 'hidden',
          }}
        >
          {/* Header Row */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              height: '5vh',
              marginBottom: '1.2vh',
            }}
          >
            <h1
              style={{
                fontFamily: '"Bodoni Moda", "Didot", serif',
                fontSize: 'clamp(20px, 2vw, 28px)',
                fontWeight: 600,
                letterSpacing: '0.035em',
                margin: 0,
              }}
            >
              MAISON EDIT
            </h1>
            <span
              style={{
                fontSize: '11px',
                fontWeight: 600,
                letterSpacing: '0.1em',
                textTransform: 'uppercase',
                color: '#5e5c58',
                backgroundColor: '#ebe9e5',
                padding: '4px 10px',
                borderRadius: '12px',
              }}
            >
              Try-On Lab
            </span>
          </div>

          {/* Shop Card Wrapper */}
          <div
            style={{
              flex: 1,
              backgroundColor: '#f7f6f3',
              borderRadius: '16px',
              boxShadow: '0 1px 1px rgba(0,0,0,.02), 0 10px 30px -18px rgba(40,30,20,.18)',
              border: '1px solid #e4e1dc',
              display: 'flex',
              flexDirection: 'column',
              overflow: 'hidden',
            }}
          >
            {/* Search Pill */}
            <div style={{ padding: '1.2vh 1vw 0' }}>
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  backgroundColor: '#ffffff',
                  borderRadius: '22px',
                  padding: '8px 14px',
                  boxShadow: '0 2px 6px rgba(0,0,0,0.03)',
                  border: '1px solid #e4e1dc',
                }}
              >
                <Search size={14} color="#9b9892" style={{ marginRight: '8px' }} />
                <input
                  type="text"
                  placeholder="Search products, brands or styles..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  style={{
                    border: 'none',
                    outline: 'none',
                    width: '100%',
                    fontSize: '12px',
                    backgroundColor: 'transparent',
                    color: '#151515',
                  }}
                />
              </div>
            </div>

            {/* Category Tabs */}
            <div
              style={{
                display: 'flex',
                gap: '14px',
                padding: '1.2vh 1vw 0',
                borderBottom: '1px solid #e4e1dc',
                overflowX: 'auto',
              }}
            >
              {['all', 'tops', 'bottoms', 'shoes', 'bags'].map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  style={{
                    backgroundColor: 'transparent',
                    border: 'none',
                    paddingBottom: '8px',
                    fontSize: '12px',
                    fontWeight: activeCategory === cat ? 600 : 400,
                    color: activeCategory === cat ? '#151515' : '#5e5c58',
                    cursor: 'pointer',
                    textTransform: 'capitalize',
                    borderBottom: activeCategory === cat ? '2px solid #151515' : '2px solid transparent',
                    transition: 'all 0.2s',
                  }}
                >
                  {cat}
                </button>
              ))}
            </div>

            {/* Scrollable Products & Stores */}
            <div
              style={{
                flex: 1,
                overflowY: 'auto',
                padding: '1.2vh 1vw',
              }}
            >
              {/* Store Tiles */}
              <div style={{ marginBottom: '1.5vh' }}>
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    marginBottom: '8px',
                  }}
                >
                  <span style={{ fontSize: '11px', fontWeight: 600, letterSpacing: '0.06em', color: '#5e5c58' }}>
                    SHOP BY STORE
                  </span>
                  {activeStore && (
                    <button
                      onClick={() => setActiveStore(null)}
                      style={{ fontSize: '11px', color: '#9b9892', background: 'none', border: 'none', cursor: 'pointer' }}
                    >
                      Clear
                    </button>
                  )}
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '6px' }}>
                  {[
                    { id: 'norra', label: 'NORRA' },
                    { id: 'lune', label: 'Lune&Co' },
                    { id: 'meridian', label: 'MERIDIAN' },
                    { id: 'ode', label: 'ODE' },
                  ].map((store) => (
                    <button
                      key={store.id}
                      onClick={() => setActiveStore(activeStore === store.id ? null : store.id)}
                      style={{
                        padding: '8px 4px',
                        borderRadius: '8px',
                        backgroundColor: activeStore === store.id ? '#ffffff' : '#ebe9e5',
                        border: activeStore === store.id ? '1.5px solid #151515' : '1px solid transparent',
                        fontSize: '10px',
                        fontWeight: 600,
                        cursor: 'pointer',
                        textAlign: 'center',
                      }}
                    >
                      {store.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Product Grid */}
              <div style={{ marginBottom: '1vh' }}>
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    marginBottom: '10px',
                  }}
                >
                  <span style={{ fontSize: '11px', fontWeight: 600, letterSpacing: '0.06em', color: '#151515' }}>
                    {activeBottomTab === 'saved'
                      ? 'SAVED PIECES'
                      : activeStore
                      ? `${activeStore.toUpperCase()} PICKS`
                      : 'POPULAR IN YOUR STYLE'}
                  </span>
                  <span style={{ fontSize: '11px', color: '#9b9892' }}>{filteredProducts.length} items</span>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '12px' }}>
                  {filteredProducts.map((p) => {
                    const isWorn = Object.values(look).includes(p.key);
                    const isSaved = savedKeys.has(p.key);

                    return (
                      <div
                        key={p.key}
                        onClick={() => wear(p.key)}
                        style={{
                          backgroundColor: '#ffffff',
                          borderRadius: '10px',
                          padding: '8px',
                          border: isWorn ? '1.5px solid #151515' : '1px solid #e4e1dc',
                          cursor: 'pointer',
                          position: 'relative',
                          transition: 'all 0.2s ease',
                        }}
                      >
                        {/* Thumbnail */}
                        <div
                          style={{
                            width: '100%',
                            aspectRatio: '523/400',
                            borderRadius: '6px',
                            marginBottom: '6px',
                            position: 'relative',
                            overflow: 'hidden',
                            ...getThumbStyle(p.c, p.r, 400),
                          }}
                        >
                          {/* Heart Icon */}
                          <button
                            onClick={(e) => toggleHeart(e, p.key)}
                            style={{
                              position: 'absolute',
                              top: '6px',
                              right: '6px',
                              width: '24px',
                              height: '24px',
                              borderRadius: '50%',
                              backgroundColor: 'rgba(255,255,255,0.85)',
                              border: 'none',
                              display: 'grid',
                              placeItems: 'center',
                              cursor: 'pointer',
                            }}
                          >
                            <Heart size={12} fill={isSaved ? '#151515' : 'none'} color="#151515" />
                          </button>

                          {/* Wearing Tag */}
                          {isWorn && (
                            <span
                              style={{
                                position: 'absolute',
                                bottom: '6px',
                                left: '6px',
                                backgroundColor: '#151515',
                                color: '#fdfcfb',
                                fontSize: '9px',
                                fontWeight: 600,
                                letterSpacing: '0.08em',
                                padding: '2px 6px',
                                borderRadius: '4px',
                              }}
                            >
                              WEARING
                            </span>
                          )}
                        </div>

                        {/* Title & Price */}
                        <div style={{ fontSize: '10px', fontWeight: 600, color: '#9b9892', textTransform: 'uppercase' }}>
                          {p.store}
                        </div>
                        <div
                          style={{
                            fontSize: '12px',
                            fontWeight: 500,
                            color: '#151515',
                            whiteSpace: 'nowrap',
                            overflow: 'hidden',
                            textOverflow: 'ellipsis',
                          }}
                        >
                          {p.name}
                        </div>
                        <div style={{ fontSize: '11px', fontWeight: 600, color: '#5e5c58', marginTop: '2px' }}>
                          ${p.price.toFixed(2)} · ₹{p.priceINR.toLocaleString()}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Bottom Tab Bar */}
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-around',
                padding: '10px 0',
                borderTop: '1px solid #e4e1dc',
                backgroundColor: '#ffffff',
              }}
            >
              {[
                { id: 'home', label: 'Home', icon: <Shirt size={14} /> },
                { id: 'explore', label: 'Explore', icon: <ShoppingBag size={14} /> },
                { id: 'outfits', label: 'AI Stylist', icon: <Sparkles size={14} />, action: triggerAIStylist },
                { id: 'saved', label: 'Saved', icon: <Heart size={14} /> },
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => {
                    if (tab.action) tab.action();
                    else setActiveBottomTab(tab.id);
                  }}
                  style={{
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    gap: '2px',
                    background: 'none',
                    border: 'none',
                    cursor: 'pointer',
                    color: activeBottomTab === tab.id ? '#151515' : '#9b9892',
                    fontSize: '10px',
                    fontWeight: activeBottomTab === tab.id ? 600 : 400,
                  }}
                >
                  {tab.icon}
                  <span>{tab.label}</span>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* ================= COLUMN 2: CENTRE STAGE (THE MODEL) ================= */}
        <div
          style={{
            position: 'relative',
            height: '100%',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          {/* 3D / AR Toggle Pill */}
          <div
            style={{
              position: 'absolute',
              top: '3vh',
              right: '2vw',
              zIndex: 30,
              backgroundColor: '#f7f6f3',
              borderRadius: '24px',
              padding: '3px',
              border: '1px solid #e4e1dc',
              display: 'flex',
              gap: '2px',
              boxShadow: '0 2px 8px rgba(0,0,0,0.06)',
            }}
          >
            <button
              onClick={() => setIsAR(false)}
              style={{
                padding: '4px 12px',
                borderRadius: '20px',
                border: 'none',
                backgroundColor: !isAR ? '#151515' : 'transparent',
                color: !isAR ? '#ffffff' : '#5e5c58',
                fontSize: '11px',
                fontWeight: 600,
                cursor: 'pointer',
                transition: 'all 0.2s',
              }}
            >
              3D
            </button>
            <button
              onClick={() => setIsAR(true)}
              style={{
                padding: '4px 12px',
                borderRadius: '20px',
                border: 'none',
                backgroundColor: isAR ? '#151515' : 'transparent',
                color: isAR ? '#ffffff' : '#5e5c58',
                fontSize: '11px',
                fontWeight: 600,
                cursor: 'pointer',
                transition: 'all 0.2s',
              }}
            >
              AR
            </button>
          </div>

          {/* AR Background View */}
          {isAR && (
            <div
              style={{
                position: 'absolute',
                inset: '2vh 1vw',
                borderRadius: '20px',
                backgroundImage: `url("${AR_ROOM_URL}")`,
                backgroundSize: 'cover',
                backgroundPosition: 'center',
                zIndex: 5,
                border: '1px solid rgba(255,255,255,0.4)',
                boxShadow: '0 12px 36px rgba(0,0,0,0.12)',
              }}
            >
              {/* AR Corner Brackets */}
              <div
                style={{
                  position: 'absolute',
                  top: '16px',
                  left: '16px',
                  width: '24px',
                  height: '24px',
                  borderTop: '2px solid white',
                  borderLeft: '2px solid white',
                }}
              />
              <div
                style={{
                  position: 'absolute',
                  top: '16px',
                  right: '16px',
                  width: '24px',
                  height: '24px',
                  borderTop: '2px solid white',
                  borderRight: '2px solid white',
                }}
              />
              <div
                style={{
                  position: 'absolute',
                  bottom: '16px',
                  left: '16px',
                  width: '24px',
                  height: '24px',
                  borderBottom: '2px solid white',
                  borderLeft: '2px solid white',
                }}
              />
              <div
                style={{
                  position: 'absolute',
                  bottom: '16px',
                  right: '16px',
                  width: '24px',
                  height: '24px',
                  borderBottom: '2px solid white',
                  borderRight: '2px solid white',
                }}
              />

              <div
                style={{
                  position: 'absolute',
                  bottom: '20px',
                  left: '50%',
                  transform: 'translateX(-50%)',
                  backgroundColor: 'rgba(21,21,21,0.85)',
                  color: 'white',
                  padding: '6px 14px',
                  borderRadius: '20px',
                  fontSize: '11px',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '6px',
                }}
              >
                <div style={{ width: '8px', height: '8px', borderRadius: '50%', backgroundColor: '#b3121b' }} />
                <span>AR preview · your room</span>
              </div>
            </div>
          )}

          {/* Model Figure & Turntable */}
          <div
            id="body"
            onMouseDown={handlePointerDown}
            onMouseMove={handlePointerMove}
            onMouseUp={handlePointerUp}
            onTouchStart={handlePointerDown}
            onTouchMove={handlePointerMove}
            onTouchEnd={handlePointerUp}
            style={{
              position: 'relative',
              height: '84vh',
              aspectRatio: '1360/2048',
              perspective: '1600px',
              cursor: isDragging.current ? 'grabbing' : 'grab',
              zIndex: 10,
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
            }}
          >
            {/* Spinning Model Container */}
            <div
              id="spin"
              style={{
                position: 'relative',
                width: '100%',
                height: '100%',
                transform: `rotateY(${rotY}deg)`,
                transformOrigin: '50% 100%',
                transition: isDragging.current ? 'none' : 'transform 0.1s ease-out',
              }}
            >
              {/* Photoreal Model Image */}
              <img
                src={getDisplayPhoto()}
                alt="Maison Virtual Model"
                crossOrigin="anonymous"
                style={{
                  width: '100%',
                  height: '100%',
                  objectFit: 'contain',
                  pointerEvents: 'none',
                }}
              />

              {/* Sweep Line Glint */}
              {isSweeping && (
                <div
                  style={{
                    position: 'absolute',
                    left: 0,
                    right: 0,
                    top: `${sweepY}%`,
                    height: '2px',
                    backgroundColor: '#ffffff',
                    boxShadow: '0 0 12px 2px rgba(255,255,255,0.9), 0 0 24px 4px rgba(200,180,160,0.6)',
                    pointerEvents: 'none',
                  }}
                />
              )}
            </div>

            {/* Turntable 360 Platform */}
            <div
              id="tt"
              style={{
                position: 'absolute',
                bottom: '1%',
                width: '110%',
                height: '54px',
                borderRadius: '50%',
                background: 'radial-gradient(ellipse at 50% 38%, #fdfcfb, #f3f1ee 60%, #e7e4df)',
                boxShadow: '0 18px 24px rgba(0,0,0,0.14)',
                border: '1px solid #dcd8d1',
                zIndex: -1,
                display: 'grid',
                placeItems: 'center',
              }}
            >
              <span
                style={{
                  fontSize: '10px',
                  fontWeight: 600,
                  letterSpacing: '0.14em',
                  color: '#9b9892',
                }}
              >
                ⟲ 360° ⟳
              </span>
            </div>
          </div>

          {/* Left Floating Action Rail */}
          <div
            style={{
              position: 'absolute',
              left: '1vw',
              top: '12vh',
              zIndex: 20,
              display: 'flex',
              flexDirection: 'column',
              gap: '10px',
            }}
          >
            <button
              onClick={undo}
              disabled={history.length === 0}
              title="Undo change"
              style={{
                width: '38px',
                height: '38px',
                borderRadius: '50%',
                backgroundColor: '#fbfaf8',
                border: '1px solid #e4e1dc',
                display: 'grid',
                placeItems: 'center',
                cursor: history.length > 0 ? 'pointer' : 'default',
                opacity: history.length > 0 ? 1 : 0.4,
                boxShadow: '0 2px 8px rgba(0,0,0,0.06)',
              }}
            >
              <RotateCcw size={15} color="#151515" />
            </button>
            <button
              onClick={() => showToast('Size M · 165 cm · fit profile saved')}
              title="Size & Fit Profile"
              style={{
                width: '38px',
                height: '38px',
                borderRadius: '50%',
                backgroundColor: '#fbfaf8',
                border: '1px solid #e4e1dc',
                display: 'grid',
                placeItems: 'center',
                cursor: 'pointer',
                boxShadow: '0 2px 8px rgba(0,0,0,0.06)',
              }}
            >
              <User size={15} color="#151515" />
            </button>
            <button
              onClick={() => cycleCategory('t')}
              title="Cycle Top"
              style={{
                width: '38px',
                height: '38px',
                borderRadius: '50%',
                backgroundColor: '#fbfaf8',
                border: '1px solid #e4e1dc',
                display: 'grid',
                placeItems: 'center',
                cursor: 'pointer',
                boxShadow: '0 2px 8px rgba(0,0,0,0.06)',
              }}
            >
              <Shirt size={15} color="#151515" />
            </button>
            <button
              onClick={() => cycleCategory('k')}
              title="Cycle Skirt"
              style={{
                width: '38px',
                height: '38px',
                borderRadius: '50%',
                backgroundColor: '#fbfaf8',
                border: '1px solid #e4e1dc',
                display: 'grid',
                placeItems: 'center',
                cursor: 'pointer',
                boxShadow: '0 2px 8px rgba(0,0,0,0.06)',
              }}
            >
              <Scissors size={15} color="#151515" />
            </button>
            <button
              onClick={() => cycleCategory('s')}
              title="Cycle Shoes"
              style={{
                width: '38px',
                height: '38px',
                borderRadius: '50%',
                backgroundColor: '#fbfaf8',
                border: '1px solid #e4e1dc',
                display: 'grid',
                placeItems: 'center',
                cursor: 'pointer',
                boxShadow: '0 2px 8px rgba(0,0,0,0.06)',
              }}
            >
              <Footprints size={15} color="#151515" />
            </button>
            <button
              onClick={() => cycleCategory('g')}
              title="Cycle Bag"
              style={{
                width: '38px',
                height: '38px',
                borderRadius: '50%',
                backgroundColor: '#fbfaf8',
                border: '1px solid #e4e1dc',
                display: 'grid',
                placeItems: 'center',
                cursor: 'pointer',
                boxShadow: '0 2px 8px rgba(0,0,0,0.06)',
              }}
            >
              <ShoppingBag size={15} color="#151515" />
            </button>
            <button
              onClick={triggerAIStylist}
              title="AI Stylist · surprise me"
              style={{
                width: '38px',
                height: '38px',
                borderRadius: '50%',
                backgroundColor: '#151515',
                border: 'none',
                display: 'grid',
                placeItems: 'center',
                cursor: 'pointer',
                boxShadow: '0 4px 12px rgba(0,0,0,0.18)',
              }}
            >
              <Sparkles size={15} color="#fdfcfb" />
            </button>
          </div>

          {/* Right Floating Worn Strip */}
          <div
            style={{
              position: 'absolute',
              right: '1vw',
              top: '12vh',
              zIndex: 20,
              backgroundColor: '#fbfaf8',
              borderRadius: '12px',
              padding: '6px',
              border: '1px solid #e4e1dc',
              display: 'flex',
              flexDirection: 'column',
              gap: '6px',
              boxShadow: '0 4px 16px rgba(0,0,0,0.06)',
            }}
          >
            {['t', 'k', 's', 'g'].map((cat) => {
              const p = MAISON_PRODUCTS.find((item) => item.key === look[cat]);
              if (!p) return null;
              return (
                <div
                  key={cat}
                  onClick={() => cycleCategory(cat)}
                  title={`${p.name} · Click to cycle`}
                  style={{
                    width: '42px',
                    height: '42px',
                    borderRadius: '8px',
                    cursor: 'pointer',
                    border: '1px solid #e4e1dc',
                    ...getThumbStyle(p.c, p.r, 537),
                    transition: 'transform 0.15s ease',
                  }}
                  onMouseEnter={(e) => (e.currentTarget.style.transform = 'scale(1.08)')}
                  onMouseLeave={(e) => (e.currentTarget.style.transform = 'scale(1)')}
                />
              );
            })}
          </div>
        </div>

        {/* ================= COLUMN 3: LOOK PANELS (RIGHT) ================= */}
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            padding: '2.4vh 0 2vh',
            height: '100%',
            overflow: 'hidden',
            gap: '1.4vh',
          }}
        >
          {/* "YOUR LOOK" Panel */}
          <div
            style={{
              flex: 1,
              backgroundColor: '#f7f6f3',
              borderRadius: '16px',
              boxShadow: '0 1px 1px rgba(0,0,0,.02), 0 10px 30px -18px rgba(40,30,20,.18)',
              border: '1px solid #e4e1dc',
              padding: '1.6vh 1.2vw',
              display: 'flex',
              flexDirection: 'column',
              overflowY: 'auto',
            }}
          >
            {/* Header: YOUR LOOK + Live Total */}
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'baseline',
                marginBottom: '1.2vh',
              }}
            >
              <span
                style={{
                  fontSize: '11px',
                  fontWeight: 600,
                  letterSpacing: '0.2em',
                  color: '#151515',
                }}
              >
                YOUR LOOK
              </span>
              <span style={{ fontSize: '13px', fontWeight: 600, color: '#151515' }}>
                ${totalUSD.toFixed(2)} · ₹{totalINR.toLocaleString()}
              </span>
            </div>

            {/* The 4 Worn Items Rows */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', marginBottom: '1.4vh' }}>
              {['t', 'k', 's', 'g'].map((cat) => {
                const p = MAISON_PRODUCTS.find((item) => item.key === look[cat]);
                if (!p) return null;

                return (
                  <div
                    key={cat}
                    onClick={() => cycleCategory(cat)}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '10px',
                      padding: '6px',
                      borderRadius: '8px',
                      backgroundColor: '#ffffff',
                      border: '1px solid #e4e1dc',
                      cursor: 'pointer',
                      transition: 'background 0.15s ease',
                    }}
                    onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = '#faf9f7')}
                    onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = '#ffffff')}
                  >
                    <div
                      style={{
                        width: '42px',
                        height: '42px',
                        borderRadius: '6px',
                        ...getThumbStyle(p.c, p.r, 450),
                      }}
                    />
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <div style={{ fontSize: '9px', fontWeight: 600, color: '#9b9892', textTransform: 'uppercase' }}>
                        {p.store}
                      </div>
                      <div
                        style={{
                          fontSize: '11px',
                          fontWeight: 500,
                          color: '#151515',
                          whiteSpace: 'nowrap',
                          overflow: 'hidden',
                          textOverflow: 'ellipsis',
                        }}
                      >
                        {p.name}
                      </div>
                    </div>
                    <div style={{ fontSize: '11px', fontWeight: 600, color: '#5e5c58' }}>${p.price.toFixed(2)}</div>
                    <ChevronRight size={14} color="#9b9892" />
                  </div>
                );
              })}
            </div>

            {/* STYLE & FIT Checks */}
            <div
              style={{
                borderTop: '1px solid #e4e1dc',
                paddingTop: '1vh',
                marginBottom: '1.4vh',
              }}
            >
              <div
                style={{
                  fontSize: '10px',
                  fontWeight: 600,
                  letterSpacing: '0.12em',
                  color: '#9b9892',
                  marginBottom: '8px',
                }}
              >
                STYLE & FIT CHECKS
              </div>

              {[
                { label: 'Fits your size', score: 100, note: 'Size M fits your saved measurements' },
                { label: 'Matches your style', score: styleScore, note: 'Based on 4 pieces and your saved styles' },
                { label: 'Complements body shape', score: bodyScore, note: 'Mini length + knee boots balance your frame' },
              ].map((check, idx) => (
                <div
                  key={idx}
                  title={check.note}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    fontSize: '11px',
                    padding: '4px 0',
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                    <div
                      style={{
                        width: '14px',
                        height: '14px',
                        borderRadius: '50%',
                        backgroundColor: check.score >= 80 ? '#151515' : '#e4e1dc',
                        display: 'grid',
                        placeItems: 'center',
                      }}
                    >
                      <Check size={9} color="#fdfcfb" />
                    </div>
                    <span style={{ color: '#5e5c58' }}>{check.label}</span>
                  </div>
                  <span style={{ fontWeight: 600, color: '#151515' }}>{check.score}%</span>
                </div>
              ))}
            </div>

            {/* "Shop the Look" Button */}
            <button
              onClick={handleShopTheLook}
              style={{
                marginTop: 'auto',
                width: '100%',
                padding: '12px 0',
                backgroundColor: '#151515',
                color: '#fdfcfb',
                border: 'none',
                borderRadius: '10px',
                fontSize: '12px',
                fontWeight: 600,
                letterSpacing: '0.08em',
                textTransform: 'uppercase',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '8px',
                cursor: 'pointer',
                transition: 'opacity 0.2s',
              }}
              onMouseEnter={(e) => (e.currentTarget.style.opacity = '0.9')}
              onMouseLeave={(e) => (e.currentTarget.style.opacity = '1')}
            >
              <ExternalLink size={14} />
              <span>Shop the Look · ₹{totalINR.toLocaleString()}</span>
            </button>
          </div>

          {/* "Recommended for you" Card */}
          <div
            style={{
              backgroundColor: '#f7f6f3',
              borderRadius: '16px',
              boxShadow: '0 1px 1px rgba(0,0,0,.02), 0 10px 30px -18px rgba(40,30,20,.18)',
              border: '1px solid #e4e1dc',
              padding: '1.2vh 1.2vw',
            }}
          >
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '6px',
                fontSize: '11px',
                fontWeight: 600,
                color: '#151515',
                marginBottom: '8px',
              }}
            >
              <Sparkles size={13} color="#b3121b" />
              <span>Recommended for you</span>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '8px' }}>
              {recommendations.map((p) => (
                <div
                  key={p.key}
                  onClick={() => wear(p.key)}
                  style={{
                    backgroundColor: '#ffffff',
                    borderRadius: '8px',
                    padding: '6px',
                    border: '1px solid #e4e1dc',
                    cursor: 'pointer',
                    textAlign: 'center',
                  }}
                >
                  <div
                    style={{
                      width: '100%',
                      aspectRatio: '523/450',
                      borderRadius: '4px',
                      marginBottom: '4px',
                      ...getThumbStyle(p.c, p.r, 450),
                    }}
                  />
                  <div
                    style={{
                      fontSize: '10px',
                      fontWeight: 500,
                      color: '#151515',
                      whiteSpace: 'nowrap',
                      overflow: 'hidden',
                      textOverflow: 'ellipsis',
                    }}
                  >
                    {p.name}
                  </div>
                  <div style={{ fontSize: '10px', fontWeight: 600, color: '#5e5c58' }}>${p.price.toFixed(2)}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes maisonToastIn {
          0% { opacity: 0; transform: translate(-50%, -10px); }
          100% { opacity: 1; transform: translate(-50%, 0); }
        }
        @media (max-width: 1024px) {
          .maison-grid {
            grid-template-columns: 1fr !important;
            height: auto !important;
            padding: 16px !important;
          }
        }
      `}</style>
    </div>
  );
}
