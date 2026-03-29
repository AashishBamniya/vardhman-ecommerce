// src/components/common/HorizontalScroll.jsx
import React, { useRef, useEffect, useState } from 'react';
import './HorizontalScroll.css';

const HorizontalScroll = ({ children }) => {
  const scrollRef = useRef(null);
  const containerRef = useRef(null);
  const [isVisible, setIsVisible] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  // Check if mobile
  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };
    
    checkMobile();
    window.addEventListener('resize', checkMobile);
    
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  // Intersection Observer
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsVisible(true);
            // Auto scroll only on desktop
            if (!isMobile && scrollRef.current) {
              setTimeout(() => {
                if (scrollRef.current) {
                  scrollRef.current.scrollLeft = 100;
                }
              }, 300);
            }
          } else {
            setIsVisible(false);
          }
        });
      },
      { threshold: 0.3 }
    );

    if (containerRef.current) {
      observer.observe(containerRef.current);
    }

    return () => {
      if (containerRef.current) {
        observer.unobserve(containerRef.current);
      }
    };
  }, [isMobile]);

  // Mouse wheel se horizontal scroll (Desktop only)
  useEffect(() => {
    const handleWheel = (e) => {
      if (!isMobile && isVisible && scrollRef.current) {
        // Prevent vertical scroll on horizontal section
        if (Math.abs(e.deltaX) < Math.abs(e.deltaY)) {
          e.preventDefault();
          scrollRef.current.scrollLeft += e.deltaY * 2;
        }
      }
    };

    const container = scrollRef.current;
    if (container) {
      container.addEventListener('wheel', handleWheel, { passive: false });
    }

    return () => {
      if (container) {
        container.removeEventListener('wheel', handleWheel);
      }
    };
  }, [isVisible, isMobile]);

  const scrollLeft = () => {
    if (scrollRef.current) {
      // Scroll distance based on screen size
      const scrollAmount = isMobile ? -250 : -400;
      scrollRef.current.scrollBy({ left: scrollAmount, behavior: 'smooth' });
    }
  };

  const scrollRight = () => {
    if (scrollRef.current) {
      const scrollAmount = isMobile ? 250 : 400;
      scrollRef.current.scrollBy({ left: scrollAmount, behavior: 'smooth' });
    }
  };

  return (
    <div ref={containerRef} className="horizontal-scroll-container">
      {/* Scroll Instruction - Only show on desktop */}
      {isVisible && !isMobile && (
        <div className="scroll-instruction">
          <div className="instruction-banner">
            <svg className="instruction-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 9l4-4 4 4m0 6l-4 4-4-4" />
            </svg>
            Scroll horizontally to explore
          </div>
        </div>
      )}

      {/* Scroll Container */}
      <div 
        ref={scrollRef} 
        className={`scroll-wrapper ${isVisible ? 'visible' : 'hidden'}`}
        style={{ scrollBehavior: 'smooth' }}
      >
        {React.Children.map(children, (child, index) => (
          <div 
            className={`scroll-item ${isVisible ? 'item-visible' : 'item-hidden'}`}
            style={{ transitionDelay: `${index * 100}ms` }}
          >
            {child}
          </div>
        ))}
      </div>

      {/* Scroll Buttons - Show only on desktop */}
      {!isMobile && (
        <div className={`scroll-controls ${isVisible ? 'controls-visible' : 'controls-hidden'}`}>
          <button 
            onClick={scrollLeft}
            className="scroll-button scroll-left"
            aria-label="Scroll left"
          >
            <svg className="button-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7" />
            </svg>
          </button>
          
          <div className="scroll-indicators">
            {React.Children.map(children, (_, index) => (
              <div 
                key={index}
                className={`scroll-indicator ${isVisible ? 'indicator-active' : 'indicator-inactive'}`}
              ></div>
            ))}
          </div>
          
          <button 
            onClick={scrollRight}
            className="scroll-button scroll-right"
            aria-label="Scroll right"
          >
            <svg className="button-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" />
            </svg>
          </button>
        </div>
      )}
    </div>
  );
};

export default HorizontalScroll;