import { useState, useEffect } from 'react';

export function useViewport() {
  const [size, setSize] = useState({
    width: window.innerWidth,
    height: window.innerHeight,
  });

  useEffect(() => {
    const handler = () =>
      setSize({ width: window.innerWidth, height: window.innerHeight });
    window.addEventListener('resize', handler);
    return () => window.removeEventListener('resize', handler);
  }, []);

  const w = size.width;
  const h = size.height;

  return {
    width: w,
    height: h,
    // Portrait phone
    isMobile: w < 480,
    // Landscape phone / small tablet
    isSmallTablet: w >= 480 && w < 768,
    // Tablet
    isTablet: w >= 768 && w < 1024,
    // Desktop
    isDesktop: w >= 1024 && w < 1920,
    // Large / IFP (1080p+)
    isLarge: w >= 1920,
    // IFP 4K
    is4K: w >= 2560,
    // Shorthand groups
    isMobileOrSmall: w < 768,
    isTabletOrSmaller: w < 1024,
    isDesktopOrLarger: w >= 1024,
    // Landscape detection
    isLandscape: w > h,
    // Touch detection (best guess)
    isTouch: 'ontouchstart' in window || navigator.maxTouchPoints > 0,
  };
}
