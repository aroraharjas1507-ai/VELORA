# VELORA — Premium Lifestyle E-Commerce Website

> *"Everything You Love, One Place."*

A modern, visually stunning, multi-category lifestyle e-commerce application built with React, Vite, React Router, Zustand, and CSS. Designed to deliver an editorial aesthetic inspired by high-end boutique stores with organic materials, warm neutral palettes, and smooth micro-interactions.

---

## 🎨 Brand Identity & Design System

### Color Palette
- **Cream** (`#F8F5EF`): Main canvas and backdrop
- **Soft Sage** (`#DDE5D5`): Gentle secondary surfaces, badges, and accents
- **Sage Green** (`#8A9A7B` / `#58684A`): Primary interactive buttons and highlights
- **Terracotta** (`#C8795B`): Sale badges, promotions, and accent tags
- **Charcoal** (`#252820`): High-contrast editorial typography and primary buttons
- **White** (`#FFFFFF`): Clean product card backgrounds and elevated containers
- **Muted Gray** (`#77776F`): Subtle subheadings and secondary metadata

### Typography
- **Headings**: *Playfair Display* & *Cormorant Garamond* (Editorial Serif)
- **Body & UI**: *DM Sans* & *Plus Jakarta Sans* (Clean, readable Modern Sans)

---

## 🚀 Key Features

### 1. Navigation & Header
- **Announcement Strip**: `"FREE SHIPPING ON ORDERS ABOVE ₹999 | DISCOVER YOUR EVERYDAY FAVORITES"`
- **Sticky Blur Header**: Smooth opacity and shadow transitions upon scrolling
- **Interactive Categories Mega-Menu**: Quick navigation with product count badges
- **Live Debounced Search**: Modal overlay with keyboard navigation (`ESC`), instant keyword suggestions, and product quick-jump
- **Persistent Badges**: Real-time cart item counter and wishlist indicator
- **Mobile Responsive Drawer**: Fluid touch-friendly drawer menu with expandable accordions

### 2. Curated Homepage
- **Editorial Hero Section**: Floating product highlight badge, dual action buttons, and verified customer review stats
- **Shop by Category Grid**: 6 distinct departments with hover zoom transitions
- **New Arrivals & Best Sellers**: Responsive 4-column product grids with instant Add-to-Bag and Wishlist toggling
- **Promotional Philosophy Banner**: "Little Things. Big Joy." editorial banner
- **Special Offers**: Up to 40% off fashion, beauty starting ₹499, home upgrades under ₹999
- **Brand Story Section**: Narrative on conscious sourcing and craft
- **Love Notes from Customers**: Testimonials with verified buyer badges and purchased product references
- **Interactive Newsletter**: Instant email validation and confirmation feedback

### 3. Shopping Experience (`/shop`)
- **Multi-faceted Filtering**: By category, subcategory, price range slider with presets (Under ₹1,000 to ₹6,000+), customer ratings, stock availability, and discount flags
- **Sorting Modes**: Featured, Newest Arrivals, Customer Favorites, Price Low-to-High, Price High-to-Low, and Highest Rated
- **Dynamic Product Counts & Empty States**: Graceful fallback with 1-click filter reset

### 4. Product Details (`/product/:id`)
- **Interactive Multi-Image Gallery**: High-resolution image preview with clickable thumbnail carousel
- **PIN Code Courier Availability**: Live Indian 6-digit PIN validation with estimated delivery date calculation
- **Stock Limit Guarding**: Stepper strictly constrained to real stock levels
- **1-Click Buy Now**: Direct routing from product page to checkout
- **Tabbed Specifications**: Product highlights, material specs, and customer reviews
- **Smart Recommendations**: Related category picks & Recently viewed history

### 5. Shopping Cart & Checkout (`/cart`, `/checkout`)
- **Free Shipping Progress Tracker**: Dynamic milestone bar towards free delivery on orders above ₹999
- **Working Coupon Engine**: Supports `VELORA10` (10% off), `WELCOME200` (₹200 off), and `JOY20` (20% off)
- **3-Step Checkout Interface**: Customer contact, shipping address with state selector, and delivery speed
- **Payment Method Simulation**: Interactive UPI ID input, Credit/Debit card form, and Cash on Delivery
- **Order Success Page**: Confirmation ID, complete itemized recap, and carbon-neutral tracking timeline

### 6. Authentication & User Profile
- **Login & Registration**: Password strength meter, show/hide toggle, and 1-click demo login
- **Password Recovery (`/forgot-password`)**: Seamless recovery simulation
- **Member Profile (`/profile`)**: Editable personal info, saved address book, and order logs
- **Orders History (`/orders`)**: Reorder feature and parcel status tracking

---

## 🛠️ Technology Stack

- **Framework**: React 18 + Vite 5
- **Routing**: React Router DOM v6
- **Global State**: Zustand with `persist` middleware (local storage backing for cart, wishlist, auth, and recently viewed)
- **Icons**: Lucide React
- **Animations**: Framer Motion + Pure CSS Smooth Transitions
- **Styling**: Modern CSS variables, Flexbox & CSS Grid

---

## 📦 Getting Started

### 1. Install Dependencies
```bash
npm install
```

### 2. Start Development Server
```bash
npm run dev
```
Visit `http://localhost:3000` in your browser.

### 3. Build for Production
```bash
npm run build
```
Generates optimized distribution files in the `dist/` directory.
