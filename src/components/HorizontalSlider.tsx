import { useState, useRef, useEffect, useCallback, ReactNode } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, Pause, Play } from 'lucide-react';

interface HorizontalSliderProps {
  children: ReactNode[];
  autoPlay?: boolean;
  autoPlayInterval?: number;
  showDots?: boolean;
  showArrows?: boolean;
  showAutoPlayControl?: boolean;
  itemsPerView?: {
    mobile: number;
    tablet: number;
    desktop: number;
    wide: number;
  };
  gap?: number;
  className?: string;
}

export function HorizontalSlider({
  children,
  autoPlay = true,
  autoPlayInterval = 4000,
  showDots = true,
  showArrows = true,
  showAutoPlayControl = true,
  itemsPerView = { mobile: 1, tablet: 2, desktop: 3, wide: 4 },
  gap = 24,
  className = '',
}: HorizontalSliderProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(autoPlay);
  const [isPaused, setIsPaused] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const [startX, setStartX] = useState(0);
  const [scrollLeft, setScrollLeft] = useState(0);
  const [visibleItems, setVisibleItems] = useState(itemsPerView.mobile);
  const [progress, setProgress] = useState(0);
  const autoPlayRef = useRef<NodeJS.Timeout | null>(null);
  const progressRef = useRef<NodeJS.Timeout | null>(null);

  const totalItems = children.length;
  const maxIndex = Math.max(0, totalItems - visibleItems);

  // Update visible items based on screen size
  useEffect(() => {
    const updateVisibleItems = () => {
      const width = window.innerWidth;
      if (width >= 1280) {
        setVisibleItems(itemsPerView.wide);
      } else if (width >= 1024) {
        setVisibleItems(itemsPerView.desktop);
      } else if (width >= 640) {
        setVisibleItems(itemsPerView.tablet);
      } else {
        setVisibleItems(itemsPerView.mobile);
      }
    };

    updateVisibleItems();
    window.addEventListener('resize', updateVisibleItems);
    return () => window.removeEventListener('resize', updateVisibleItems);
  }, [itemsPerView]);

  // Scroll to current index
  const scrollToIndex = useCallback((index: number) => {
    if (!containerRef.current) return;
    
    const container = containerRef.current;
    const itemWidth = (container.offsetWidth - (gap * (visibleItems - 1))) / visibleItems;
    const scrollPosition = index * (itemWidth + gap);
    
    container.scrollTo({
      left: scrollPosition,
      behavior: 'smooth',
    });
  }, [gap, visibleItems]);

  // Auto-play functionality
  useEffect(() => {
    if (isPlaying && !isPaused && !isDragging) {
      // Progress animation
      const progressInterval = 50;
      const progressStep = (progressInterval / autoPlayInterval) * 100;
      
      progressRef.current = setInterval(() => {
        setProgress((prev) => {
          if (prev >= 100) {
            return 0;
          }
          return prev + progressStep;
        });
      }, progressInterval);

      autoPlayRef.current = setInterval(() => {
        setCurrentIndex((prev) => {
          const next = prev >= maxIndex ? 0 : prev + 1;
          scrollToIndex(next);
          setProgress(0);
          return next;
        });
      }, autoPlayInterval);
    }

    return () => {
      if (autoPlayRef.current) clearInterval(autoPlayRef.current);
      if (progressRef.current) clearInterval(progressRef.current);
    };
  }, [isPlaying, isPaused, isDragging, maxIndex, autoPlayInterval, scrollToIndex]);

  // Navigation handlers
  const goToPrev = () => {
    const newIndex = currentIndex > 0 ? currentIndex - 1 : maxIndex;
    setCurrentIndex(newIndex);
    scrollToIndex(newIndex);
    setProgress(0);
  };

  const goToNext = () => {
    const newIndex = currentIndex < maxIndex ? currentIndex + 1 : 0;
    setCurrentIndex(newIndex);
    scrollToIndex(newIndex);
    setProgress(0);
  };

  const goToIndex = (index: number) => {
    setCurrentIndex(index);
    scrollToIndex(index);
    setProgress(0);
  };

  // Drag handlers
  const handleMouseDown = (e: React.MouseEvent) => {
    setIsDragging(true);
    setStartX(e.pageX - (containerRef.current?.offsetLeft || 0));
    setScrollLeft(containerRef.current?.scrollLeft || 0);
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDragging || !containerRef.current) return;
    e.preventDefault();
    const x = e.pageX - (containerRef.current.offsetLeft || 0);
    const walk = (x - startX) * 1.5;
    containerRef.current.scrollLeft = scrollLeft - walk;
  };

  const handleMouseUp = () => {
    setIsDragging(false);
    
    // Snap to nearest item
    if (containerRef.current) {
      const container = containerRef.current;
      const itemWidth = (container.offsetWidth - (gap * (visibleItems - 1))) / visibleItems;
      const newIndex = Math.round(container.scrollLeft / (itemWidth + gap));
      const clampedIndex = Math.max(0, Math.min(newIndex, maxIndex));
      setCurrentIndex(clampedIndex);
      scrollToIndex(clampedIndex);
    }
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    setIsDragging(true);
    setStartX(e.touches[0].pageX - (containerRef.current?.offsetLeft || 0));
    setScrollLeft(containerRef.current?.scrollLeft || 0);
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    if (!isDragging || !containerRef.current) return;
    const x = e.touches[0].pageX - (containerRef.current.offsetLeft || 0);
    const walk = (x - startX) * 1.5;
    containerRef.current.scrollLeft = scrollLeft - walk;
  };

  // Handle wheel scroll
  const handleWheel = (e: React.WheelEvent) => {
    if (!containerRef.current) return;
    
    // Check if we're scrolling horizontally or vertically
    if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) {
      e.preventDefault();
      containerRef.current.scrollLeft += e.deltaX;
    } else if (Math.abs(e.deltaY) > 5) {
      e.preventDefault();
      containerRef.current.scrollLeft += e.deltaY;
    }
  };

  // Handle scroll end to update index
  const handleScroll = () => {
    if (!containerRef.current || isDragging) return;
    
    const container = containerRef.current;
    const itemWidth = (container.offsetWidth - (gap * (visibleItems - 1))) / visibleItems;
    const newIndex = Math.round(container.scrollLeft / (itemWidth + gap));
    const clampedIndex = Math.max(0, Math.min(newIndex, maxIndex));
    
    if (clampedIndex !== currentIndex) {
      setCurrentIndex(clampedIndex);
      setProgress(0);
    }
  };

  // Calculate item width
  const getItemWidth = () => {
    return `calc((100% - ${gap * (visibleItems - 1)}px) / ${visibleItems})`;
  };

  return (
    <div 
      className={`relative ${className}`}
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      {/* Navigation Arrows */}
      {showArrows && (
        <>
          <button
            onClick={goToPrev}
            className="carousel-nav-btn carousel-nav-left"
            aria-label="Previous"
          >
            <ChevronLeft size={24} />
          </button>
          <button
            onClick={goToNext}
            className="carousel-nav-btn carousel-nav-right"
            aria-label="Next"
          >
            <ChevronRight size={24} />
          </button>
        </>
      )}

      {/* Slider Container */}
      <div
        ref={containerRef}
        className="horizontal-scroll draggable px-2"
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUp}
        onMouseLeave={handleMouseUp}
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleMouseUp}
        onWheel={handleWheel}
        onScroll={handleScroll}
        style={{ 
          scrollSnapType: isDragging ? 'none' : 'x mandatory',
          gap: `${gap}px`,
        }}
      >
        {children.map((child, index) => (
          <motion.div
            key={index}
            className="scroll-item"
            style={{ 
              width: getItemWidth(),
              minWidth: getItemWidth(),
            }}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.05 }}
          >
            {child}
          </motion.div>
        ))}
      </div>

      {/* Controls Row */}
      <div className="flex items-center justify-center gap-4 mt-6">
        {/* Auto-play control */}
        {showAutoPlayControl && autoPlay && (
          <button
            onClick={() => setIsPlaying(!isPlaying)}
            className="p-2 rounded-full glass-card hover:scale-110 transition-transform"
            aria-label={isPlaying ? 'Pause' : 'Play'}
          >
            <AnimatePresence mode="wait">
              {isPlaying ? (
                <motion.div
                  key="pause"
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  exit={{ scale: 0 }}
                >
                  <Pause size={16} className="text-blue-600" />
                </motion.div>
              ) : (
                <motion.div
                  key="play"
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  exit={{ scale: 0 }}
                >
                  <Play size={16} className="text-blue-600" />
                </motion.div>
              )}
            </AnimatePresence>
          </button>
        )}

        {/* Dots */}
        {showDots && (
          <div className="carousel-dots">
            {Array.from({ length: maxIndex + 1 }).map((_, index) => (
              <button
                key={index}
                onClick={() => goToIndex(index)}
                className={`carousel-dot ${index === currentIndex ? 'active' : ''}`}
                aria-label={`Go to slide ${index + 1}`}
              />
            ))}
          </div>
        )}
      </div>

      {/* Progress Bar */}
      {isPlaying && !isPaused && (
        <div className="mt-4 h-1 bg-gray-200 rounded-full overflow-hidden">
          <motion.div
            className="h-full gradient-blue"
            style={{ width: `${progress}%` }}
          />
        </div>
      )}
    </div>
  );
}
