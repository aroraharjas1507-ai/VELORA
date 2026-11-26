import React, { useState, useEffect, useRef, useMemo, useCallback } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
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
  ChevronRight,
  ExternalLink,
  Info,
  Home as HomeIcon,
  Compass,
  Layers
} from 'lucide-react';
import { products } from '../data/products';
import {
  MODEL_IMAGES,
  MASKS,
  AR_ROOM_URL,
  REGION_BANDS,
  AI_LOOKS,
  getThumbStyle
} from '../data/maisonData';
import ProductMedia from './ProductMedia';
import { useCartStore } from '../store/cartStore';
import { useWishlistStore } from '../store/wishlistStore';
import { toast as globalToast } from '../store/toastStore';
import { formatPrice } from '../utils/formatPrice';

const CAT_BY_TAB = {
  all: null,
  tops: 'tops',
  bottoms: 'bottoms',
  shoes: 'shoes',
  bags: 'bags',
  accessories: 'accessories',
  catalog: 'catalog',
};

const EDIT_COLLECTIONS = [
  {
    id: 'norra',
    label: 'Velora Atelier',
    style: { fontFamily: 'var(--font-serif)', fontWeight: 500, fontSize: '11px' },
  },
  {
    id: 'lune',
    label: 'Linen & Light',
    style: { fontFamily: 'var(--font-serif)', fontStyle: 'italic', fontSize: '11.5px' },
  },
  {
    id: 'meridian',
    label: 'Everyday Edit',
    style: { fontWeight: 600, letterSpacing: '0.02em', fontSize: '10.5px' },
  },
  {
    id: 'ode',
    label: 'Earth & Loom',
    style: { fontWeight: 600, fontSize: '10.5px', lineHeight: 1.15 },
  },
];

const EDIT_LABEL_BY_ID = Object.fromEntries(EDIT_COLLECTIONS.map((c) => [c.id, c.label]));
const SMOOTH_EASE = [0.16, 1, 0.3, 1];

export default function FittingRoom({ isFullscreen = false }) {
  const [searchParams] = useSearchParams();
  const prefersReducedMotion = useReducedMotion();

  // Pull fitting-room pieces directly from website catalog (src/data/products.js)
  const fittingCatalog = useMemo(() => {
    return products
      .filter((p) => p.collection === 'maison')
      .map((p) => ({
        ...p,
        key: p.maisonKey,
        store: p.maisonStore,
        storeLabel: EDIT_LABEL_BY_ID[p.maisonStore] || 'Velora Atelier',
        c: p.sheetCrop.c,
        r: p.sheetCrop.r,
        tryOnCat:
          p.maisonKey.startsWith('t')
            ? 'tops'
            : p.maisonKey.startsWith('k')
            ? 'bottoms'
            : p.maisonKey.startsWith('s')
            ? 'shoes'
            : 'bags',
      }));
  }, []);

  // Pull broader Fashion & Accessories products for Accessories / Catalog tabs
  const storeExtras = useMemo(() => {
    return products.filter(
      (p) => (p.category === 'accessories' || p.category === 'fashion') && p.collection !== 'maison'
    );
  }, []);

  // Canvas compositor refs
  const cOldRef = useRef(null);
  const cNewRef = useRef(null);
  const offCanvasRef = useRef(null);
  const imgsRef = useRef({});
  const masksRef = useRef({});
  const [assetsReady, setAssetsReady] = useState(false);
  const [corsError, setCorsError] = useState(false);
  const [compositeFallbackUrl, setCompositeFallbackUrl] = useState(MODEL_IMAGES.base);

  // Active look state
  const [look, setLook] = useState({ t: 't1', k: 'k1', s: 's1', g: 'g1' });
  const lookRef = useRef({ t: 't1', k: 'k1', s: 's1', g: 'g1' });
  const prevRenderedLookRef = useRef({ t: 't1', k: 'k1', s: 's1', g: 'g1' });
  const [history, setHistory] = useState([]);
  const [changedKeyTick, setChangedKeyTick] = useState({ t: 0, k: 0, s: 0, g: 0 });
  const sweepAnimRef = useRef(null);
  const [sweepPct, setSweepPct] = useState(null);

  // Filter / navigation state
  const [activeTab, setActiveTab] = useState('all');
  const [activeStore, setActiveStore] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [bottomTab, setBottomTab] = useState('explore');
  const [hoveredStripCat, setHoveredStripCat] = useState(null);

  // Sliding underline ref
  const tabsWrapRef = useRef(null);
  const tabRefs = useRef({});
  const [underlineStyle, setUnderlineStyle] = useState({ left: 0, width: 24 });

  // 360 turntable drag & room backdrop mode
  const [rotY, setRotY] = useState(0);
  const isDraggingRef = useRef(false);
  const dragStartXRef = useRef(0);
  const dragStartRotRef = useRef(0);
  const dragVelRef = useRef(0);
  const springRafRef = useRef(null);
  const [dashOffset, setDashOffset] = useState(0);
  const [isAR, setIsAR] = useState(false);
  const [arScanActive, setArScanActive] = useState(false);

  // Toast & cart confirmation
  const [studioToast, setStudioToast] = useState(null);
  const toastTimerRef = useRef(null);
  const [shoppedCount, setShoppedCount] = useState(0);
  const [justShopped, setJustShopped] = useState(false);
  const stylistRunningRef = useRef(false);

  // Animated look total
  const [animatedTotal, setAnimatedTotal] = useState(0);
  const prevTotalRef = useRef(0);

  // Store integrations
  const addToCart = useCartStore((state) => state.addToCart);
  const wishlistItems = useWishlistStore((state) => state.items);
  const toggleWishlist = useWishlistStore((state) => state.toggleWishlist);

  const showToast = useCallback((msg) => {
    if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    setStudioToast(msg);
    toastTimerRef.current = setTimeout(() => setStudioToast(null), 1900);
  }, []);

  // Preload compositor model frames and soft region masks
  useEffect(() => {
    let cancelled = false;
    offCanvasRef.current = document.createElement('canvas');
    offCanvasRef.current.width = 1000;
    offCanvasRef.current.height = 1506;

    const loadImg = (src, useCors = true) =>
      new Promise((resolve) => {
        const img = new Image();
        if (useCors) img.crossOrigin = 'anonymous';
        img.onload = () => resolve(img);
        img.onerror = () => resolve(null);
        img.src = src;
      });

    Promise.all([
      Promise.all(
        Object.entries(MODEL_IMAGES).map(async ([k, url]) => [k, await loadImg(url, true)])
      ),
      Promise.all(
        Object.entries(MASKS).map(async ([k, uri]) => [k, await loadImg(uri, false)])
      ),
    ]).then(([imgEntries, maskEntries]) => {
      if (cancelled) return;
      imgEntries.forEach(([k, img]) => {
        if (img) imgsRef.current[k] = img;
      });
      maskEntries.forEach(([k, mask]) => {
        if (mask) masksRef.current[k] = mask;
      });
      setAssetsReady(true);
    });

    return () => {
      cancelled = true;
    };
  }, []);

  // Canvas compositor
  const drawState = useCallback((canvas, state) => {
    if (!canvas || !offCanvasRef.current) return false;
    const ctx = canvas.getContext('2d');
    const imgs = imgsRef.current;
    const masks = masksRef.current;
    const W = 1000;
    const H = 1506;

    if (!imgs.base) return false;

    try {
      ctx.globalCompositeOperation = 'source-over';
      ctx.clearRect(0, 0, W, H);
      ctx.drawImage(imgs.base, 0, 0, W, H);

      const off = offCanvasRef.current;
      const offCtx = off.getContext('2d');
      const order = ['s', 'k', 't', 'g'];

      for (const cat of order) {
        const key = state[cat];
        if (!key || key.endsWith('1')) continue;
        const vImg = imgs[key];
        const mImg = masks[key];
        if (!vImg || !mImg) continue;

        offCtx.globalCompositeOperation = 'source-over';
        offCtx.clearRect(0, 0, W, H);
        offCtx.drawImage(mImg, 0, 0, W, H);
        offCtx.globalCompositeOperation = 'source-in';
        offCtx.drawImage(vImg, 0, 0, W, H);

        ctx.globalCompositeOperation = 'destination-out';
        ctx.drawImage(mImg, 0, 0, W, H);
        ctx.globalCompositeOperation = 'lighter';
        ctx.drawImage(off, 0, 0, W, H);
        ctx.globalCompositeOperation = 'source-over';
      }
      return true;
    } catch (err) {
      setCorsError(true);
      return false;
    }
  }, []);

  useEffect(() => {
    if (assetsReady && cOldRef.current && cNewRef.current) {
      drawState(cOldRef.current, lookRef.current);
      drawState(cNewRef.current, lookRef.current);
    }
  }, [assetsReady, drawState]);

  const renderLookChange = useCallback(
    (nextLook, changedCat = 't') => {
      if (sweepAnimRef.current) {
        cancelAnimationFrame(sweepAnimRef.current);
        sweepAnimRef.current = null;
        if (cOldRef.current) {
          drawState(cOldRef.current, prevRenderedLookRef.current);
        }
      }

      prevRenderedLookRef.current = nextLook;

      const fbKey =
        nextLook.t !== 't1'
          ? nextLook.t
          : nextLook.k !== 'k1'
          ? nextLook.k
          : nextLook.s !== 's1'
          ? nextLook.s
          : nextLook.g !== 'g1'
          ? nextLook.g
          : 'base';
      setCompositeFallbackUrl(MODEL_IMAGES[fbKey] || MODEL_IMAGES.base);

      if (!assetsReady || !cNewRef.current || !cOldRef.current) return;

      const ok = drawState(cNewRef.current, nextLook);
      if (!ok) return;

      if (prefersReducedMotion) {
        const oldCtx = cOldRef.current.getContext('2d');
        oldCtx.clearRect(0, 0, 1000, 1506);
        oldCtx.drawImage(cNewRef.current, 0, 0, 1000, 1506);
        cNewRef.current.style.clipPath = 'none';
        cOldRef.current.style.clipPath = 'none';
        return;
      }

      const [bandTop, bandBottom] = REGION_BANDS[changedCat] || [0.07, 0.95];
      const startTopPct = bandTop * 100;
      const endBottomPct = bandBottom * 100;
      const startTime = performance.now();
      const duration = 700;

      const tick = (now) => {
        const raw = Math.min(1, (now - startTime) / duration);
        const eased = raw < 0.5 ? 2 * raw * raw : -1 + (4 - 2 * raw) * raw;
        const yPct = startTopPct + (endBottomPct - startTopPct) * eased;

        setSweepPct(yPct);
        if (cNewRef.current && cOldRef.current) {
          cNewRef.current.style.clipPath = `inset(0 0 ${(100 - yPct).toFixed(2)}% 0)`;
          cOldRef.current.style.clipPath = `inset(${yPct.toFixed(2)}% 0 0 0)`;
        }

        if (raw < 1) {
          sweepAnimRef.current = requestAnimationFrame(tick);
        } else {
          sweepAnimRef.current = null;
          setSweepPct(null);
          if (cOldRef.current && cNewRef.current) {
            const oldCtx = cOldRef.current.getContext('2d');
            oldCtx.clearRect(0, 0, 1000, 1506);
            oldCtx.drawImage(cNewRef.current, 0, 0, 1000, 1506);
            cNewRef.current.style.clipPath = 'none';
            cOldRef.current.style.clipPath = 'none';
          }
        }
      };
      sweepAnimRef.current = requestAnimationFrame(tick);
    },
    [assetsReady, drawState, prefersReducedMotion]
  );

  const wear = useCallback(
    (key, silent = false) => {
      const cat = key[0];
      const item = fittingCatalog.find((p) => p.key === key);
      if (!item || lookRef.current[cat] === key) return;

      setHistory((prev) => [...prev, lookRef.current]);
      const nextLook = { ...lookRef.current, [cat]: key };
      lookRef.current = nextLook;
      setLook(nextLook);
      setChangedKeyTick((prev) => ({ ...prev, [cat]: prev[cat] + 1 }));
      renderLookChange(nextLook, cat);

      if (!silent) {
        showToast(`Trying on · ${item.name}`);
      }
    },
    [fittingCatalog, renderLookChange, showToast]
  );

  // Support deep link ?wear=key from ProductDetails page
  useEffect(() => {
    const wearKey = searchParams.get('wear');
    if (wearKey && isFullscreen && fittingCatalog.some((m) => m.key === wearKey)) {
      const timer = setTimeout(() => wear(wearKey, true), 250);
      return () => clearTimeout(timer);
    }
  }, [searchParams, isFullscreen, fittingCatalog, wear]);

  const cycleCat = useCallback(
    (cat) => {
      const curr = lookRef.current[cat];
      const num = parseInt(curr[1], 10);
      const nextKey = `${cat}${(num % 3) + 1}`;
      wear(nextKey);
      const tabMap = { t: 'tops', k: 'bottoms', s: 'shoes', g: 'bags' };
      setActiveTab(tabMap[cat]);
    },
    [wear]
  );

  const undoLook = useCallback(() => {
    if (history.length === 0) return;
    const prevLook = history[history.length - 1];
    setHistory((h) => h.slice(0, -1));

    const changedCat = ['t', 'k', 's', 'g'].find((c) => prevLook[c] !== lookRef.current[c]) || 't';
    lookRef.current = prevLook;
    setLook(prevLook);
    setChangedKeyTick((prev) => ({ ...prev, [changedCat]: prev[changedCat] + 1 }));
    renderLookChange(prevLook, changedCat);
    showToast('Undo · previous look restored');
  }, [history, renderLookChange, showToast]);

  // Curated Stylist's pick sequence
  const runStylistsPick = useCallback(() => {
    if (stylistRunningRef.current) return;
    stylistRunningRef.current = true;
    const pick = AI_LOOKS[Math.floor(Math.random() * AI_LOOKS.length)];
    showToast(`Stylist's pick · ${pick.name}`);

    const cats = ['t', 'k', 's', 'g'];
    const steps = cats.map((c) => pick.look[c]).filter((k, idx) => k !== lookRef.current[cats[idx]]);

    if (steps.length === 0) {
      const alt = AI_LOOKS.find((l) => l.name !== pick.name) || AI_LOOKS[0];
      showToast(`Stylist's pick · ${alt.name}`);
      cats.forEach((c, i) => {
        setTimeout(() => {
          wear(alt.look[c], true);
          if (i === cats.length - 1) stylistRunningRef.current = false;
        }, i * (prefersReducedMotion ? 10 : 500));
      });
      return;
    }

    steps.forEach((k, idx) => {
      setTimeout(() => {
        wear(k, true);
        if (idx === steps.length - 1) {
          stylistRunningRef.current = false;
        }
      }, idx * (prefersReducedMotion ? 10 : 500));
    });
  }, [wear, showToast, prefersReducedMotion]);

  // Sliding underline alignment
  useEffect(() => {
    const el = tabRefs.current[activeTab];
    const parent = tabsWrapRef.current;
    if (el && parent) {
      setUnderlineStyle({
        left: el.offsetLeft,
        width: el.offsetWidth,
      });
    }
  }, [activeTab]);

  // Turntable ring rotation
  useEffect(() => {
    if (prefersReducedMotion) return;
    let raf;
    let last = performance.now();
    const loop = (now) => {
      const dt = (now - last) / 1000;
      last = now;
      const baseSpeed = 8;
      const velBoost = Math.abs(dragVelRef.current) * 0.45;
      dragVelRef.current *= 0.92;
      setDashOffset((prev) => (prev - (baseSpeed + velBoost) * dt) % 300);
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, [prefersReducedMotion]);

  const onPointerDown = (e) => {
    if (springRafRef.current) cancelAnimationFrame(springRafRef.current);
    isDraggingRef.current = true;
    dragStartXRef.current = e.clientX ?? e.touches?.[0]?.clientX ?? 0;
    dragStartRotRef.current = rotY;
  };

  const onPointerMove = (e) => {
    if (!isDraggingRef.current) return;
    const x = e.clientX ?? e.touches?.[0]?.clientX ?? 0;
    const dx = x - dragStartXRef.current;
    dragVelRef.current = dx * 0.6;
    const next = Math.max(-34, Math.min(34, dragStartRotRef.current + dx * 0.22));
    setRotY(next);
  };

  const onPointerUp = () => {
    if (!isDraggingRef.current) return;
    isDraggingRef.current = false;
    if (prefersReducedMotion) {
      setRotY(0);
      return;
    }
    const spring = () => {
      setRotY((prev) => {
        if (Math.abs(prev) < 0.25) return 0;
        springRafRef.current = requestAnimationFrame(spring);
        return prev * 0.92;
      });
    };
    springRafRef.current = requestAnimationFrame(spring);
  };

  const handleToggleAR = (nextVal) => {
    setIsAR(nextVal);
    if (nextVal && !prefersReducedMotion) {
      setArScanActive(true);
      setTimeout(() => setArScanActive(false), 1100);
    }
  };

  // Filtered product grid items
  const displayedItems = useMemo(() => {
    const wishIds = new Set(wishlistItems.map((w) => w.id));

    if (activeTab === 'accessories' || activeTab === 'catalog') {
      return storeExtras
        .filter((p) => {
          if (activeTab === 'accessories' && p.category !== 'accessories') return false;
          if (bottomTab === 'saved' && !wishIds.has(p.id)) return false;
          if (searchQuery.trim()) {
            const q = searchQuery.toLowerCase();
            return (
              p.name.toLowerCase().includes(q) ||
              p.subcategory.toLowerCase().includes(q) ||
              p.tags?.some((t) => t.toLowerCase().includes(q))
            );
          }
          return true;
        })
        .slice(0, 16)
        .map((p) => ({ ...p, isTryOn: false }));
    }

    let list = fittingCatalog
      .filter((p) => {
        if (bottomTab === 'saved' && !wishIds.has(p.id)) return false;
        if (activeTab !== 'all' && p.tryOnCat !== CAT_BY_TAB[activeTab]) return false;
        if (activeStore && p.store !== activeStore) return false;
        if (searchQuery.trim()) {
          const q = searchQuery.toLowerCase();
          return (
            p.name.toLowerCase().includes(q) ||
            p.storeLabel.toLowerCase().includes(q) ||
            p.tags?.some((t) => t.toLowerCase().includes(q))
          );
        }
        return true;
      })
      .map((p) => ({ ...p, isTryOn: true }));

    if (activeTab === 'all' && !activeStore && bottomTab !== 'saved') {
      const extraMatches = storeExtras
        .filter((p) => {
          if (!searchQuery.trim()) return true;
          const q = searchQuery.toLowerCase();
          return (
            p.name.toLowerCase().includes(q) ||
            p.subcategory.toLowerCase().includes(q) ||
            p.tags?.some((t) => t.toLowerCase().includes(q))
          );
        })
        .slice(0, 6)
        .map((p) => ({ ...p, isTryOn: false }));
      list = [...list, ...extraMatches];
    }

    return list;
  }, [fittingCatalog, storeExtras, activeTab, activeStore, bottomTab, searchQuery, wishlistItems]);

  const wornMap = useMemo(() => {
    return {
      t: fittingCatalog.find((p) => p.key === look.t),
      k: fittingCatalog.find((p) => p.key === look.k),
      s: fittingCatalog.find((p) => p.key === look.s),
      g: fittingCatalog.find((p) => p.key === look.g),
    };
  }, [fittingCatalog, look]);

  const wornList = useMemo(
    () => ['t', 'k', 's', 'g'].map((c) => wornMap[c]).filter(Boolean),
    [wornMap]
  );
  const lookTotal = useMemo(() => wornList.reduce((sum, p) => sum + p.price, 0), [wornList]);

  useEffect(() => {
    const startVal = prevTotalRef.current;
    const endVal = lookTotal;
    if (startVal === endVal || prefersReducedMotion) {
      setAnimatedTotal(endVal);
      prevTotalRef.current = endVal;
      return;
    }
    const startTime = performance.now();
    const duration = 550;
    let raf;
    const tick = (now) => {
      const t = Math.min(1, (now - startTime) / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      const val = Math.round(startVal + (endVal - startVal) * eased);
      setAnimatedTotal(val);
      if (t < 1) {
        raf = requestAnimationFrame(tick);
      } else {
        prevTotalRef.current = endVal;
      }
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [lookTotal, prefersReducedMotion]);

  // Fit notes score computation
  const tagCounts = {};
  wornList.forEach((p) =>
    p.tags?.forEach((t) => {
      if (t !== 'Velora Fitting Room' && t !== 'Try-On' && t !== 'Maison Edit') {
        tagCounts[t] = (tagCounts[t] || 0) + 1;
      }
    })
  );
  const maxTagCount = Math.max(1, ...Object.values(tagCounts));
  const styleScore = Math.min(99, 56 + 9 * maxTagCount);
  const bodyScore =
    78 + (look.k === 'k1' ? 14 : look.k === 'k3' ? 10 : 6) + (look.s !== 's2' ? 4 : 0);

  // Recommended pairings
  const recommended = useMemo(() => {
    const topMood = wornMap.t?.tags?.[0] || 'minimal';
    const notWorn = fittingCatalog.filter((p) => !Object.values(look).includes(p.key));
    const preferred = notWorn.filter((p) => p.tags?.includes(topMood));
    const others = notWorn.filter((p) => !p.tags?.includes(topMood));
    return [...preferred, ...others].slice(0, 3);
  }, [fittingCatalog, wornMap.t, look]);

  const handleShopTheLook = () => {
    wornList.forEach((p) => {
      addToCart(p, 1);
    });
    setShoppedCount((c) => c + wornList.length);
    setJustShopped(true);
    globalToast.success(
      'Look Added to Bag',
      `${wornList.length} curated pieces (${formatPrice(lookTotal)})`
    );
    showToast(`${wornList.length} pieces added · ${formatPrice(lookTotal)}`);
    setTimeout(() => setJustShopped(false), 2600);
  };

  const handleToggleHeart = (e, product) => {
    e.stopPropagation();
    const added = toggleWishlist(product);
    if (added) {
      globalToast.success('Saved to Wishlist', product.name, product);
    } else {
      globalToast.info('Removed from Wishlist', product.name);
    }
  };

  return (
    <div className={`fitting-root ${isFullscreen ? 'fitting-fullscreen' : ''}`}>
      {/* Animated Toast Banner */}
      <AnimatePresence>
        {studioToast && (
          <motion.div
            key="fitting-toast"
            className="fitting-toast"
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -10 }}
            transition={{ duration: prefersReducedMotion ? 0 : 0.25, ease: SMOOTH_EASE }}
          >
            <Sparkles size={13} style={{ color: 'var(--color-terracotta)' }} />
            <span>{studioToast}</span>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="fitting-app">
        {/* 1. LEFT COLUMN: CURATED RACK */}
        <div className="fitting-col-left">
          <div className="fitting-header-row">
            <span className="fitting-wordmark">Velora Fitting Room</span>
            <Link to="/shop" className="fitting-catalog-link">
              <span>All {products.length} pieces</span>
              <ExternalLink size={12} />
            </Link>
          </div>

          <div
            className="fitting-panel"
            style={{ flex: 1, display: 'flex', flexDirection: 'column', minHeight: 0, overflow: 'hidden' }}
          >
            {/* Search Input */}
            <div style={{ padding: '1.8vh 1.1vw 0' }}>
              <div className="fitting-search-wrap">
                <Search size={14} style={{ color: 'var(--color-muted-light)' }} />
                <input
                  type="text"
                  className="fitting-search-input"
                  placeholder="Search silhouettes, labels, or fabrics..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </div>
            </div>

            {/* Category Tabs */}
            <div ref={tabsWrapRef} className="fitting-tabs-wrap">
              {[
                { id: 'all', label: 'All' },
                { id: 'tops', label: 'Tops' },
                { id: 'bottoms', label: 'Bottoms' },
                { id: 'shoes', label: 'Shoes' },
                { id: 'bags', label: 'Bags' },
                { id: 'accessories', label: 'Accessories' },
                { id: 'catalog', label: 'Catalog' },
              ].map((t) => (
                <button
                  key={t.id}
                  ref={(el) => (tabRefs.current[t.id] = el)}
                  onClick={() => {
                    setActiveTab(t.id);
                    setBottomTab('explore');
                  }}
                  className={`fitting-tab-btn ${activeTab === t.id ? 'active' : ''}`}
                >
                  {t.label}
                </button>
              ))}
              <div
                className="fitting-tab-underline"
                style={{
                  left: `${underlineStyle.left}px`,
                  width: `${underlineStyle.width}px`,
                }}
              />
            </div>

            {/* Scrollable Rack Area with Framer Motion panel transition */}
            <div className="fitting-scroll">
              {activeTab !== 'accessories' && activeTab !== 'catalog' && (
                <div style={{ marginBottom: '2vh' }}>
                  <div
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      marginBottom: '1vh',
                    }}
                  >
                    <span style={{ fontSize: '11px', fontWeight: 600, color: 'var(--color-charcoal)' }}>
                      Browse by Edit
                    </span>
                    <button
                      onClick={() => setActiveStore(null)}
                      style={{ fontSize: '11px', color: 'var(--color-sage-dark)', fontWeight: 500 }}
                    >
                      See all
                    </button>
                  </div>
                  <div className="fitting-labels-grid">
                    {EDIT_COLLECTIONS.map((st) => {
                      const isSelected = activeStore === st.id;
                      return (
                        <button
                          key={st.id}
                          className={`fitting-label-tile ${isSelected ? 'selected' : ''}`}
                          onClick={() => setActiveStore(isSelected ? null : st.id)}
                          style={st.style}
                        >
                          {st.label}
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* Heading + Count */}
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  marginBottom: '1.2vh',
                }}
              >
                <span style={{ fontSize: '11px', fontWeight: 600, color: 'var(--color-charcoal)' }}>
                  {bottomTab === 'saved'
                    ? 'Saved pieces'
                    : activeTab === 'accessories'
                    ? 'Velora Accessories'
                    : activeTab === 'catalog'
                    ? 'Velora Collection'
                    : activeStore
                    ? `${EDIT_LABEL_BY_ID[activeStore]} picks`
                    : 'Curated in your style'}
                </span>
                <span style={{ fontSize: '11px', color: 'var(--color-muted-gray)' }}>
                  {displayedItems.length} pieces
                </span>
              </div>

              <AnimatePresence mode="wait">
                <motion.div
                  key={`${activeTab}-${activeStore || 'all'}-${bottomTab}`}
                  initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -6 }}
                  transition={{ duration: prefersReducedMotion ? 0 : 0.4, ease: SMOOTH_EASE }}
                  style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '1.8vh 1vw' }}
                >
                  {displayedItems.map((p) => {
                    const isWorn = p.isTryOn && Object.values(look).includes(p.key);
                    const isSaved = wishlistItems.some((w) => w.id === p.id);

                    return (
                      <div
                        key={p.id}
                        onClick={() => {
                          if (p.isTryOn) {
                            wear(p.key);
                          } else {
                            addToCart(p, 1);
                            globalToast.cart(p, 1);
                          }
                        }}
                        className="fitting-card"
                      >
                        <div
                          className={`fitting-card-thumb ${isWorn ? 'worn' : ''}`}
                          style={p.isTryOn ? getThumbStyle(p.c, p.r, 400) : undefined}
                        >
                          {!p.isTryOn && <ProductMedia product={p} alt={p.name} />}

                          <button
                            onClick={(e) => handleToggleHeart(e, p)}
                            aria-label="Save piece"
                            className="fitting-heart-btn"
                          >
                            <Heart
                              size={12}
                              fill={isSaved ? 'var(--color-terracotta)' : 'none'}
                              style={{
                                color: isSaved ? 'var(--color-terracotta)' : 'var(--color-charcoal)',
                              }}
                            />
                          </button>

                          {isWorn && <span className="fitting-wearing-badge">Wearing</span>}

                          {!isWorn && (
                            <span className="fitting-try-chip">
                              {p.isTryOn ? 'Try on' : '+ Add to Bag'}
                            </span>
                          )}
                        </div>

                        <div
                          style={{
                            display: 'flex',
                            justifyContent: 'space-between',
                            alignItems: 'center',
                            marginBottom: '2px',
                          }}
                        >
                          <span
                            style={{
                              fontSize: '9px',
                              fontWeight: 700,
                              letterSpacing: '0.08em',
                              color: 'var(--color-sage-dark)',
                              textTransform: 'uppercase',
                            }}
                          >
                            {p.isTryOn ? p.storeLabel : p.subcategory}
                          </span>
                          <Link
                            to={`/product/${p.id}`}
                            onClick={(e) => e.stopPropagation()}
                            title="Open product page"
                            style={{ color: 'var(--color-muted-gray)' }}
                          >
                            <ExternalLink size={10} />
                          </Link>
                        </div>

                        <div
                          style={{
                            fontSize: '11.5px',
                            fontWeight: 500,
                            color: 'var(--color-charcoal)',
                            whiteSpace: 'nowrap',
                            overflow: 'hidden',
                            textOverflow: 'ellipsis',
                          }}
                        >
                          {p.name}
                        </div>

                        <div style={{ display: 'flex', alignItems: 'baseline', gap: '5px', marginTop: '1px' }}>
                          <span style={{ fontSize: '12px', fontWeight: 700, color: 'var(--color-charcoal)' }}>
                            {formatPrice(p.price)}
                          </span>
                          {p.originalPrice > p.price && (
                            <span
                              style={{
                                fontSize: '10px',
                                color: 'var(--color-muted-gray)',
                                textDecoration: 'line-through',
                              }}
                            >
                              {formatPrice(p.originalPrice)}
                            </span>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Bottom Tab Bar */}
            <div className="fitting-bottom-nav">
              {[
                {
                  id: 'home',
                  label: 'Reset',
                  icon: <HomeIcon size={14} />,
                  action: () => {
                    setActiveTab('all');
                    setActiveStore(null);
                    setSearchQuery('');
                    setBottomTab('explore');
                  },
                },
                {
                  id: 'explore',
                  label: 'Explore',
                  icon: <Compass size={14} />,
                  action: () => setBottomTab('explore'),
                },
                {
                  id: 'outfits',
                  label: "Stylist's pick",
                  icon: <Sparkles size={14} />,
                  action: runStylistsPick,
                },
                {
                  id: 'saved',
                  label: 'Saved',
                  icon: <Heart size={14} />,
                  action: () => setBottomTab('saved'),
                },
                {
                  id: 'catalog',
                  label: 'All Store',
                  icon: <Layers size={14} />,
                  action: () => {
                    setBottomTab('explore');
                    setActiveTab('catalog');
                  },
                },
              ].map((b) => (
                <button
                  key={b.id}
                  onClick={b.action}
                  className={`fitting-bottom-btn ${bottomTab === b.id ? 'active' : ''}`}
                >
                  {b.icon}
                  <span>{b.label}</span>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* 2. CENTRE COLUMN: SAGE & CREAM FITTING ROOM STAGE */}
        <div className="fitting-stage">
          {/* Studio / Room Mode Toggle */}
          <div className="fitting-mode-switch">
            <button
              onClick={() => handleToggleAR(false)}
              className={`fitting-mode-pill ${!isAR ? 'active' : ''}`}
            >
              Studio
            </button>
            <button
              onClick={() => handleToggleAR(true)}
              className={`fitting-mode-pill ${isAR ? 'active' : ''}`}
            >
              Room View
            </button>
          </div>

          {/* Room Backdrop Layer */}
          <div
            style={{
              position: 'absolute',
              left: '4%',
              right: '4%',
              top: '2.6vh',
              bottom: '3.4vh',
              borderRadius: 'var(--radius-lg)',
              backgroundImage: `url("${AR_ROOM_URL}")`,
              backgroundSize: 'cover',
              backgroundPosition: 'center',
              opacity: isAR ? 1 : 0,
              transform: isAR ? 'scale(1)' : 'scale(0.96)',
              pointerEvents: 'none',
              transition: 'opacity 0.4s var(--transition-smooth), transform 0.4s var(--transition-smooth)',
              overflow: 'hidden',
              zIndex: 2,
              boxShadow: 'var(--shadow-lg)',
            }}
          >
            {isAR && (
              <>
                <div
                  style={{
                    position: 'absolute',
                    top: 18,
                    left: 18,
                    width: 22,
                    height: 22,
                    borderTop: '2px solid var(--color-cream-light)',
                    borderLeft: '2px solid var(--color-cream-light)',
                  }}
                />
                <div
                  style={{
                    position: 'absolute',
                    top: 18,
                    right: 18,
                    width: 22,
                    height: 22,
                    borderTop: '2px solid var(--color-cream-light)',
                    borderRight: '2px solid var(--color-cream-light)',
                  }}
                />
                <div
                  style={{
                    position: 'absolute',
                    bottom: 18,
                    left: 18,
                    width: 22,
                    height: 22,
                    borderBottom: '2px solid var(--color-cream-light)',
                    borderLeft: '2px solid var(--color-cream-light)',
                  }}
                />
                <div
                  style={{
                    position: 'absolute',
                    bottom: 18,
                    right: 18,
                    width: 22,
                    height: 22,
                    borderBottom: '2px solid var(--color-cream-light)',
                    borderRight: '2px solid var(--color-cream-light)',
                  }}
                />

                {arScanActive && <div className="fitting-ar-scan" />}

                <div
                  style={{
                    position: 'absolute',
                    bottom: 20,
                    left: '50%',
                    transform: 'translateX(-50%)',
                    backgroundColor: 'rgba(37, 40, 32, 0.85)',
                    color: 'var(--color-cream)',
                    padding: '6px 14px',
                    borderRadius: 'var(--radius-full)',
                    fontSize: '11px',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '7px',
                  }}
                >
                  <span className="fitting-ar-dot" />
                  <span>Room preview · natural daylight</span>
                </div>
              </>
            )}
          </div>

          {/* Left Category & Utility Control Rail */}
          <div className="fitting-rail-controls">
            {[
              {
                id: 'undo',
                icon: <RotateCcw size={14} />,
                tip: 'Undo last swap',
                disabled: history.length === 0,
                action: undoLook,
              },
              {
                id: 'fit',
                icon: <User size={14} />,
                tip: 'Size M · 165 cm · fit notes active',
                action: () => showToast('Size M · 165 cm · fit notes active'),
              },
              {
                id: 't',
                icon: <Shirt size={14} />,
                tip: `Tops · ${wornMap.t?.name}`,
                active: activeTab === 'tops',
                action: () => cycleCat('t'),
              },
              {
                id: 'k',
                icon: <Scissors size={14} />,
                tip: `Bottoms · ${wornMap.k?.name}`,
                active: activeTab === 'bottoms',
                action: () => cycleCat('k'),
              },
              {
                id: 's',
                icon: <Footprints size={14} />,
                tip: `Footwear · ${wornMap.s?.name}`,
                active: activeTab === 'shoes',
                action: () => cycleCat('s'),
              },
              {
                id: 'g',
                icon: <ShoppingBag size={14} />,
                tip: `Bags · ${wornMap.g?.name}`,
                active: activeTab === 'bags',
                action: () => cycleCat('g'),
              },
              {
                id: 'stylist',
                icon: <Sparkles size={14} />,
                tip: "Stylist's pick",
                stylist: true,
                action: runStylistsPick,
              },
            ].map((btn) => (
              <div key={btn.id} className="fitting-rail-btn-wrap">
                <button
                  onClick={btn.action}
                  disabled={btn.disabled}
                  className={`fitting-rail-btn ${btn.active ? 'active' : ''} ${btn.stylist ? 'stylist' : ''}`}
                >
                  {btn.icon}
                </button>
                <span className="fitting-rail-tooltip">{btn.tip}</span>
              </div>
            ))}
          </div>

          {/* Right Worn-Items Strip */}
          <div className="fitting-worn-strip">
            {['t', 'k', 's', 'g'].map((cat) => {
              const p = wornMap[cat];
              if (!p) return null;
              const isOut = hoveredStripCat === cat;
              return (
                <div
                  key={`${cat}-${changedKeyTick[cat]}`}
                  onClick={() => cycleCat(cat)}
                  onMouseEnter={() => setHoveredStripCat(cat)}
                  onMouseLeave={() => setHoveredStripCat(null)}
                  title={`${p.name} · Click to swap`}
                  style={{
                    width: 'clamp(36px, 3.8vw, 52px)',
                    aspectRatio: '523 / 537',
                    borderRadius: 'var(--radius-sm)',
                    cursor: 'pointer',
                    border: isOut
                      ? '1.5px solid var(--color-sage-dark)'
                      : '1px solid var(--border-subtle)',
                    animation:
                      !prefersReducedMotion && changedKeyTick[cat] > 0
                        ? 'fittingPopScale 0.35s var(--transition-smooth)'
                        : 'none',
                    ...getThumbStyle(p.c, p.r, 537),
                  }}
                />
              );
            })}
          </div>

          {/* Model Compositor & 360 Turntable on Sage Plinth with Terracotta Glow */}
          <div
            className="fitting-figure"
            onMouseDown={onPointerDown}
            onMouseMove={onPointerMove}
            onMouseUp={onPointerUp}
            onMouseLeave={onPointerUp}
            onTouchStart={onPointerDown}
            onTouchMove={onPointerMove}
            onTouchEnd={onPointerUp}
            style={{
              cursor: isDraggingRef.current ? 'grabbing' : 'grab',
            }}
          >
            {/* Dynamic Foot Shadow */}
            <div
              style={{
                position: 'absolute',
                top: '96.6%',
                left: '50%',
                width: '46%',
                height: '18px',
                transform: `translate(calc(-50% + ${(-rotY * 0.45).toFixed(1)}px), -50%)`,
                background: 'radial-gradient(rgba(37, 40, 32, 0.24), transparent 72%)',
                filter: 'blur(3px)',
                pointerEvents: 'none',
                zIndex: 1,
              }}
            />

            {/* Soft Terracotta Floor Glow */}
            <div className="fitting-terracotta-glow" />

            {/* Soft Round Sage-Cream Plinth */}
            <div className="fitting-plinth">
              <div className="fitting-plinth-bevel" />
              <div className="fitting-plinth-top">
                <svg
                  viewBox="0 0 200 60"
                  style={{ position: 'absolute', inset: '8%', width: '84%', height: '84%' }}
                >
                  <ellipse
                    cx="100"
                    cy="30"
                    rx="94"
                    ry="24"
                    fill="none"
                    stroke="rgba(88, 104, 74, 0.25)"
                    strokeWidth="1.2"
                    strokeDasharray="3 5"
                    pathLength="300"
                    strokeDashoffset={dashOffset}
                  />
                </svg>
                <span
                  style={{
                    fontSize: '10px',
                    fontWeight: 600,
                    letterSpacing: '0.14em',
                    color: 'var(--color-sage-dark)',
                    marginTop: '24%',
                  }}
                >
                  ⟲ DRAG TO TURN ⟳
                </span>
              </div>
            </div>

            {/* Canvas Compositor Layer */}
            <div
              style={{
                position: 'relative',
                width: '100%',
                height: '100%',
                transformOrigin: '50% 100%',
                transform: `rotateY(${rotY}deg)`,
                zIndex: 5,
              }}
            >
              {!corsError ? (
                <>
                  <canvas
                    ref={cOldRef}
                    width={1000}
                    height={1506}
                    style={{
                      position: 'absolute',
                      inset: 0,
                      width: '100%',
                      height: '100%',
                      pointerEvents: 'none',
                    }}
                  />
                  <canvas
                    ref={cNewRef}
                    width={1000}
                    height={1506}
                    style={{
                      position: 'absolute',
                      inset: 0,
                      width: '100%',
                      height: '100%',
                      pointerEvents: 'none',
                    }}
                  />
                </>
              ) : (
                <img
                  src={compositeFallbackUrl}
                  alt="Model Look"
                  style={{ width: '100%', height: '100%', objectFit: 'contain', pointerEvents: 'none' }}
                />
              )}

              {!assetsReady && !corsError && (
                <img
                  src={MODEL_IMAGES.base}
                  alt="Model Loading"
                  style={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'contain',
                    opacity: 0.9,
                    pointerEvents: 'none',
                  }}
                />
              )}

              {sweepPct !== null && (
                <div
                  style={{
                    position: 'absolute',
                    left: '8%',
                    right: '8%',
                    top: `${sweepPct}%`,
                    height: '2px',
                    backgroundColor: 'var(--color-cream-light)',
                    boxShadow:
                      '0 0 12px 2px rgba(253, 252, 250, 0.95), 0 0 24px 4px rgba(200, 121, 91, 0.45)',
                    pointerEvents: 'none',
                    zIndex: 12,
                  }}
                />
              )}
            </div>
          </div>
        </div>

        {/* 3. RIGHT COLUMN: YOUR LOOK, YOUR FIT NOTES & PAIRS WELL */}
        <div className="fitting-col-right">
          {/* Your Look Card */}
          <motion.div
            className="fitting-panel"
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: prefersReducedMotion ? 0 : 0.4, ease: SMOOTH_EASE }}
            style={{
              flex: 1,
              padding: '1.8vh 1.2vw',
              display: 'flex',
              flexDirection: 'column',
              minHeight: 0,
              overflowY: 'auto',
            }}
          >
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
                  fontWeight: 700,
                  letterSpacing: '0.16em',
                  color: 'var(--color-sage-dark)',
                  textTransform: 'uppercase',
                }}
              >
                Your Look
              </span>
              <span style={{ fontSize: '15px', fontWeight: 700, color: 'var(--color-charcoal)' }}>
                {formatPrice(animatedTotal)}
              </span>
            </div>

            {/* 4 Active Look Pieces */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', marginBottom: '1.4vh' }}>
              {['t', 'k', 's', 'g'].map((cat) => {
                const p = wornMap[cat];
                if (!p) return null;

                return (
                  <div
                    key={cat}
                    className={`fitting-look-row ${hoveredStripCat === cat ? 'active' : ''}`}
                    onClick={() => cycleCat(cat)}
                    onMouseEnter={() => setHoveredStripCat(cat)}
                    onMouseLeave={() => setHoveredStripCat(null)}
                  >
                    <div
                      key={`${cat}-thumb-${changedKeyTick[cat]}`}
                      style={{
                        width: '44px',
                        aspectRatio: '523 / 450',
                        borderRadius: 'var(--radius-xs)',
                        flexShrink: 0,
                        animation:
                          !prefersReducedMotion && changedKeyTick[cat] > 0
                            ? 'fittingSwapIn 0.55s var(--transition-smooth)'
                            : 'none',
                        ...getThumbStyle(p.c, p.r, 450),
                      }}
                    />
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <div
                        style={{
                          fontSize: '9px',
                          fontWeight: 700,
                          color: 'var(--color-sage-dark)',
                          textTransform: 'uppercase',
                          letterSpacing: '0.06em',
                        }}
                      >
                        {p.storeLabel}
                      </div>
                      <div
                        style={{
                          fontSize: '11.5px',
                          fontWeight: 600,
                          color: 'var(--color-charcoal)',
                          whiteSpace: 'nowrap',
                          overflow: 'hidden',
                          textOverflow: 'ellipsis',
                        }}
                      >
                        {p.name}
                      </div>
                    </div>
                    <div style={{ fontSize: '11.5px', fontWeight: 600, color: 'var(--color-charcoal)' }}>
                      {formatPrice(p.price)}
                    </div>
                    <ChevronRight
                      className="fitting-look-chev"
                      size={14}
                      style={{ color: 'var(--color-muted-gray)', transition: 'transform 0.2s' }}
                    />
                  </div>
                );
              })}
            </div>

            {/* YOUR FIT NOTES Card with Sage Progress Bars */}
            <div className="fitting-fit-notes-card">
              <div
                style={{
                  fontSize: '10px',
                  fontWeight: 700,
                  letterSpacing: '0.14em',
                  color: 'var(--color-sage-dark)',
                  textTransform: 'uppercase',
                  marginBottom: '6px',
                }}
              >
                Your Fit Notes
              </div>
              {[
                {
                  label: 'Fits your size',
                  score: 100,
                  note: 'Size M aligns with your saved measurements',
                },
                {
                  label: 'Matches your style',
                  score: styleScore,
                  note: 'Harmonized tone across selected garments',
                },
                {
                  label: 'Silhouette balance',
                  score: bodyScore,
                  note: 'Hemline & footwear proportions frame the look',
                },
              ].map((row, i) => (
                <div key={i} className="fitting-fit-row">
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                    }}
                  >
                    <span
                      style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '5px',
                        color: 'var(--color-charcoal-light)',
                        fontWeight: 500,
                      }}
                    >
                      <span>{row.label}</span>
                      <Info size={11} style={{ color: 'var(--color-muted-gray)' }} />
                    </span>
                    <span style={{ fontWeight: 700, color: 'var(--color-sage-dark)' }}>
                      {row.score}%
                    </span>
                  </div>
                  <div className="fitting-fit-bar-track">
                    <div
                      className="fitting-fit-bar-fill"
                      style={{ width: `${row.score}%` }}
                    />
                  </div>
                  <div className="fitting-fit-bubble">{row.note}</div>
                </div>
              ))}
            </div>

            {/* Add Look to Bag CTA */}
            <div style={{ marginTop: 'auto', display: 'flex', flexDirection: 'column', gap: '6px' }}>
              <button
                onClick={handleShopTheLook}
                className="btn btn-dark"
                style={{ width: '100%', padding: '0.8rem 1.2rem' }}
              >
                <ShoppingBag size={14} />
                <span>{justShopped ? 'Added · View Bag' : 'Add Full Look to Bag'}</span>
                {shoppedCount > 0 && (
                  <span
                    style={{
                      backgroundColor: 'var(--color-cream)',
                      color: 'var(--color-charcoal)',
                      fontSize: '10px',
                      fontWeight: 700,
                      borderRadius: 'var(--radius-full)',
                      padding: '1px 7px',
                    }}
                  >
                    {shoppedCount}
                  </span>
                )}
              </button>
              {justShopped && (
                <Link
                  to="/cart"
                  style={{
                    textAlign: 'center',
                    fontSize: '11px',
                    fontWeight: 600,
                    color: 'var(--color-sage-dark)',
                    textDecoration: 'underline',
                  }}
                >
                  Open your Velora bag →
                </Link>
              )}
            </div>
          </motion.div>

          {/* Pairs Well With Card */}
          <motion.div
            className="fitting-panel"
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: prefersReducedMotion ? 0 : 0.4,
              delay: prefersReducedMotion ? 0 : 0.08,
              ease: SMOOTH_EASE,
            }}
            style={{ padding: '1.3vh 1.1vw' }}
          >
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '6px',
                marginBottom: '8px',
                fontSize: '11px',
                fontWeight: 600,
                color: 'var(--color-charcoal)',
              }}
            >
              <Sparkles size={13} style={{ color: 'var(--color-terracotta)' }} />
              <span>Pairs well with your look</span>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '8px' }}>
              {recommended.map((p) => (
                <div key={p.key} onClick={() => wear(p.key)} style={{ cursor: 'pointer' }}>
                  <div
                    style={{
                      width: '100%',
                      aspectRatio: '523 / 450',
                      borderRadius: 'var(--radius-xs)',
                      marginBottom: '4px',
                      border: '1px solid var(--border-subtle)',
                      ...getThumbStyle(p.c, p.r, 450),
                    }}
                  />
                  <div
                    style={{
                      fontSize: '9px',
                      fontWeight: 700,
                      color: 'var(--color-sage-dark)',
                      textTransform: 'uppercase',
                      whiteSpace: 'nowrap',
                      overflow: 'hidden',
                      textOverflow: 'ellipsis',
                    }}
                  >
                    {p.storeLabel}
                  </div>
                  <div
                    style={{
                      fontSize: '10px',
                      color: 'var(--color-charcoal-light)',
                      whiteSpace: 'nowrap',
                      overflow: 'hidden',
                      textOverflow: 'ellipsis',
                    }}
                  >
                    {p.name}
                  </div>
                  <div style={{ fontSize: '10.5px', fontWeight: 700, color: 'var(--color-charcoal)' }}>
                    {formatPrice(p.price)}
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
