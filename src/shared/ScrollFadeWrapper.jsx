import { useEffect } from 'react';

// REUSABLE SCROLL FADE WRAPPER COMPONENT
// =============================================

export default function ScrollFadeWrapper({ children, threshold = 0.3, rootMargin = '-50px' }) {
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
          }
        });
      },
      {
        threshold: threshold,
        rootMargin: rootMargin
      }
    );
    // Observe all elements with fade-in-scroll class
    const elements = document.querySelectorAll('.fade-in-scroll');
    elements.forEach((el) => observer.observe(el));

    return () => observer.disconnect();

  }, [threshold, rootMargin]);


  return <>
    {children}
  </>
}
