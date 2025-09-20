import { useEffect, useRef } from 'react';

interface ScrollAnimationOptions {
  threshold?: number;
  rootMargin?: string;
  staggerDelay?: number;
}

export function useScrollAnimation(options: ScrollAnimationOptions = {}) {
  const {
    threshold = 0.1,
    rootMargin = '0px 0px -100px 0px',
    staggerDelay = 150
  } = options;

  const elementsRef = useRef<HTMLElement[]>([]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry, index) => {
          if (entry.isIntersecting) {
            setTimeout(() => {
              entry.target.classList.add('animate-in');
              entry.target.classList.remove('animate-on-scroll');
            }, index * staggerDelay);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold, rootMargin }
    );

    // Observe all elements with animate-on-scroll class
    const elements = document.querySelectorAll('.animate-on-scroll');
    elements.forEach((element) => {
      observer.observe(element);
      elementsRef.current.push(element as HTMLElement);
    });

    return () => {
      observer.disconnect();
      elementsRef.current = [];
    };
  }, [threshold, rootMargin, staggerDelay]);

  return elementsRef.current;
}

// Performance optimization hook for lazy loading
export function useLazyLoad() {
  useEffect(() => {
    const imageObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const img = entry.target as HTMLImageElement;
            if (img.dataset.src) {
              img.src = img.dataset.src;
              img.classList.remove('blur-sm');
              img.classList.add('blur-0');
              imageObserver.unobserve(img);
            }
          }
        });
      },
      { threshold: 0.1 }
    );

    // Observe all images with data-src attribute
    const images = document.querySelectorAll('img[data-src]');
    images.forEach((img) => imageObserver.observe(img));

    return () => imageObserver.disconnect();
  }, []);
}