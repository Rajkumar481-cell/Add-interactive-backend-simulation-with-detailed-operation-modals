# Advanced Customization & 3D Effects Guide

This guide provides detailed instructions for customizing and enhancing the 3D animations and effects.

## 🎬 Framer Motion Animation Patterns

### 1. Custom Easing Curves

The landing page uses optimized easing functions. Modify them:

```jsx
// In any component's animation:

// Smooth easing (default)
transition={{ duration: 0.6, ease: [0.23, 1, 0.32, 1] }}

// Spring physics (bouncy)
transition={{ type: 'spring', stiffness: 300, damping: 30 }}

// Elastic
transition={{ type: 'spring', stiffness: 100, damping: 10 }}

// Smooth linear
transition={{ duration: 0.6, ease: 'linear' }}

// Custom bezier
transition={{ duration: 0.6, ease: [0.42, 0, 0.58, 1] }}
```

### 2. Stagger Children Animation

Used in Features grid:
```jsx
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,      // 100ms between each child
      delayChildren: 0.2,         // Wait 200ms before starting
    },
  },
}
```

Adjust values:
- `staggerChildren: 0.05` - Faster stagger
- `staggerChildren: 0.2` - Slower stagger
- `delayChildren: 0` - Start immediately

### 3. Gesture Animations

```jsx
// All gesture properties available:
<motion.button
  {...}
  whileHover={{
    scale: 1.1,           // Scale on hover
    y: -5,                // Move up 5px
    boxShadow: '0 20px 40px rgba(...)',
  }}
  whileTap={{
    scale: 0.95,          // Scale on click
  }}
  whileFocus={{
    outline: '2px solid blue',
  }}
>
```

---

## 🎨 3D Transform Techniques

### 1. Perspective Container Setup

For 3D effects to work properly, wrap components:
```jsx
<motion.div
  style={{
    perspective: '1200px',        // Viewer distance from 3D plane
    transformStyle: 'preserve-3d', // Enable 3D space
  }}
>
  {/* Children with 3D transforms */}
</motion.div>
```

Adjust perspective:
- `perspective: '600px'` - Very pronounced 3D
- `perspective: '1200px'` - Balanced 3D (recommended)
- `perspective: '2000px'` - Subtle 3D

### 2. Rotation Animations

```jsx
// Single axis rotation
animate={{ rotateX: 10 }}    // Tilt left-right
animate={{ rotateY: 10 }}    // Tilt up-down
animate={{ rotateZ: 10 }}    // Spin clockwise

// Multiple axes simultaneously
animate={{
  rotateX: [0, 10, 0],
  rotateY: [0, 10, 0],
  rotateZ: [0, 360, 0],
}}
transition={{
  duration: 4,
  repeat: Infinity,
  ease: 'easeInOut',
}}

// Mouse-following 3D
const [mousePos, setMousePos] = useState({ x: 0, y: 0 })

<motion.div
  animate={{
    rotateX: (mousePos.y - 250) * 0.05,
    rotateY: (mousePos.x - 250) * 0.05,
  }}
  onMouseMove={(e) => {
    setMousePos({ x: e.clientX, y: e.clientY })
  }}
/>
```

### 3. Scale & Depth

```jsx
// Combined scale with 3D
<motion.div
  whileHover={{
    scale: 1.05,        // Grow slightly
    z: 100,             // Move closer to viewer
  }}
  style={{ perspective: '1000px' }}
/>

// Flip card effect
<motion.div
  animate={{ rotateY: isFlipped ? 180 : 0 }}
  style={{ transformStyle: 'preserve-3d' }}
>
  <motion.div
    style={{ backfaceVisibility: 'hidden' }}
  >
    Front content
  </motion.div>
  <motion.div
    style={{
      backfaceVisibility: 'hidden',
      transform: 'rotateY(180deg)',
    }}
  >
    Back content
  </motion.div>
</motion.div>
```

---

## 🌀 Advanced Glassmorphism Effects

### 1. Backdrop Blur Intensity

Currently in `index.css`:
```css
.glass-effect {
  backdrop-filter: blur(10px) saturate(1.5);
}

.glass-effect-strong {
  backdrop-filter: blur(40px) saturate(2);
}

.glass-effect-ultra {
  backdrop-filter: blur(60px) saturate(2.5);
}
```

Customize with:
```css
/* Subtle glass */
backdrop-filter: blur(5px) saturate(1.2);

/* Strong glass */
backdrop-filter: blur(20px) saturate(1.8) hue-rotate(-10deg);

/* Ultra glass */
backdrop-filter: blur(50px) saturate(2.5) brightness(1.1);
```

### 2. Interactive Glassmorphism

```jsx
// Glassmorphism that responds to interaction
<motion.div
  className="glass-effect"
  animate={{
    backdropFilter: isActive ? 'blur(60px)' : 'blur(10px)',
    opacity: isActive ? 0.9 : 0.7,
  }}
  transition={{ duration: 0.6 }}
/>
```

### 3. Color-Shifted Glass

```jsx
<motion.div
  className="glass-effect"
  style={{
    background: `linear-gradient(135deg, 
      rgba(0, 212, 255, ${isActive ? 0.1 : 0.05}), 
      rgba(168, 85, 247, ${isActive ? 0.1 : 0.05}))`,
    backdropFilter: `blur(${isActive ? 60 : 10}px)`,
  }}
/>
```

---

## 🎯 Layering Strategy

### Z-Index Hierarchy Reference:
```
z-0:   Background particles, gradients
z-10:  Hero section, main content
z-15:  Hidden revealed content, blur overlay
z-20:  Features section (main interactive layer)
z-40:  Full-screen blur overlay
z-50:  Fixed navbar
```

### Add New Layers:
```jsx
// In App.jsx, add custom layer
<motion.div style={{ zIndex: 18 }}>
  {/* Your custom element - between content and features */}
</motion.div>
```

---

## 🎪 Micro-Interaction Patterns

### 1. Button Hover Effects

```jsx
// Current implementation (found in Navbar)
<motion.button
  whileHover={{ scale: 1.05, y: -5, boxShadow: '0 20px 40px rgba(0,212,255,0.4)' }}
  whileTap={{ scale: 0.95 }}
>

// Alternative patterns:
// Glow effect
whileHover={{
  boxShadow: '0 0 40px rgba(0, 212, 255, 0.8)',
}}

// Lift effect
whileHover={{
  y: -10,
  boxShadow: '0 20px 40px rgba(0, 0, 0, 0.3)',
}}

// Pulse effect
whileHover={{
  scale: [1, 1.05, 1.02],
}}
transition={{ duration: 0.4 }}
```

### 2. Link Underline Animation

```jsx
// Current implementation (Navbar links)
<a href="#features" className="relative group">
  Features
  <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-neon-blue to-neon-purple group-hover:w-full transition-all duration-300" />
</a>

// Alternative: Animated underline with Framer Motion
<motion.a href="#features">
  Features
  <motion.span
    className="absolute bottom-0 left-0 h-0.5 bg-gradient-to-r from-neon-blue to-neon-purple"
    initial={{ width: 0 }}
    whileHover={{ width: '100%' }}
    transition={{ duration: 0.3 }}
  />
</motion.a>
```

### 3. Icon Animation on Hover

```jsx
// Rotate on hover
<motion.div
  whileHover={{ rotate: 360 }}
  transition={{ duration: 0.6 }}
>
  🚀
</motion.div>

// Bounce effect
<motion.div
  animate={{ y: [0, -10, 0] }}
  transition={{ duration: 1, repeat: Infinity, repeatType: 'loop' }}
>
  🌟
</motion.div>

// Scale pulse
<motion.div
  animate={{ scale: [1, 1.1, 1] }}
  transition={{ duration: 2, repeat: Infinity }}
>
  ⭐
</motion.div>
```

---

## 📐 Responsive 3D Adjustments

### Mobile-Specific 3D:

```jsx
// In features or components:
// Reduce 3D intensity on mobile for better performance

const isMobile = window.innerWidth < 768

<motion.div
  whileHover={{
    rotateX: isMobile ? 2 : 5,
    rotateY: isMobile ? 2 : 5,
    scale: isMobile ? 1.01 : 1.05,
  }}
/>

// Or using custom breakpoints:
@media (max-width: 768px) {
  .card-3d:hover {
    transform: rotateX(2deg) rotateY(2deg) scale(1.01);
  }
}
```

---

## 🎬 Complex Animation Timeline

Create coordinated multi-step animations:

```jsx
// Example: Staggered reveal with 3D entrance
const revealVariants = {
  hidden: { opacity: 0, rotateX: -90, z: -500 },
  visible: (index) => ({
    opacity: 1,
    rotateX: 0,
    z: 0,
    transition: {
      duration: 0.8,
      delay: index * 0.15,
      ease: [0.23, 1, 0.32, 1],
    },
  }),
}

<motion.div
  variants={revealVariants}
  initial="hidden"
  whileInView="visible"
  custom={index}
  style={{ perspective: '1200px', transformStyle: 'preserve-3d' }}
/>
```

---

## 🎨 Custom Color Gradient Animations

### Animated Gradient Background:

```jsx
const gradientVariants = {
  animate: {
    backgroundPosition: ['0% 50%', '100% 50%', '0% 50%'],
  },
}

<motion.div
  className="animate-gradient"
  style={{
    background: 'linear-gradient(-45deg, #0a0e27, #1a0033, #0d1b2a, #150019)',
    backgroundSize: '400% 400%',
  }}
  variants={gradientVariants}
  animate="animate"
  transition={{ duration: 15, repeat: Infinity, ease: 'easeInOut' }}
/>
```

### Text Gradient:

```jsx
<motion.h1
  style={{
    background: 'linear-gradient(135deg, #00d4ff, #a855f7, #ff006e)',
    backgroundSize: '200% 200%',
    WebkitBackgroundClip: 'text',
    WebkitTextFillColor: 'transparent',
  }}
  animate={{ backgroundPosition: ['0% 50%', '100% 50%', '0% 50%'] }}
  transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
>
  Dynamic Text
</motion.h1>
```

---

## 🔧 Performance Optimization Tips

### 1. Use `will-change` CSS:
```css
.animated-element {
  will-change: transform, opacity;
}

/* Remove will-change after animation */
.animated-element.complete {
  will-change: auto;
}
```

### 2. GPU Acceleration:
```css
.gpu-accelerated {
  transform: translateZ(0);  /* Forces GPU acceleration */
}
```

### 3. Reduce Particle Count:
```jsx
// In BackgroundParticles.jsx, reduce:
const particles = Array.from({ length: 10 }, ...) // was 20
```

### 4. Lazy Load Animations:
```jsx
import { useInView } from 'framer-motion'

<motion.div
  whileInView={{ opacity: 1, y: 0 }}
  initial={{ opacity: 0, y: 20 }}
  viewport={{ once: true, amount: 0.2 }}
/>
```

---

## 🎓 Testing Animations

### Test Performance:
```bash
# In browser DevTools
# 1. Open Performance tab
# 2. Record while interacting
# 3. Look for smooth 60fps timeline
# 4. Check for long tasks (>50ms)
```

### Mobile Testing:
```bash
# Test on actual device or emulator
npm run dev
# Access from mobile: http://your-ip:3000
```

---

## 📚 Additional Resources

- [Framer Motion Docs](https://www.framer.com/motion/)
- [CSS Transforms 3D](https://developer.mozilla.org/en-US/docs/Web/CSS/transform)
- [Web Animation Performance](https://web.dev/animations-guide/)
- [Glassmorphism Showcase](https://uxdesign.cc/glassmorphism-in-user-interfaces-1f39bb1308c9)

---

**Create amazing animations with confidence! 🚀**
