"use client";

import React, { useState, useEffect, useRef, useCallback } from "react";
import { MappedProduct, ProductConfig, SliderConfig } from "../types/product";
import ProductCard from "./ProductCard";
import { cn } from "../utils/helpers";

export interface ProductSliderProps {
  products: MappedProduct[];
  config?: ProductConfig;
  sliderConfig?: SliderConfig;
  onSelect?: (product: MappedProduct) => void;
  renderCard?: (product: MappedProduct, index: number) => React.ReactNode;
  className?: string;
}

export default function ProductSlider({
  products,
  config,
  sliderConfig = {},
  onSelect,
  renderCard,
  className,
}: ProductSliderProps) {
  const {
    loop = true,
    autoplay = false,
    autoplayInterval = 3500,
    showArrows = true,
    showDots = true,
    slidesPerView = 3,
    swipeable = true,
    keyboardNav = true,
  } = sliderConfig;

  const [currentIndex, setCurrentIndex] = useState(0);
  const [itemsPerView, setItemsPerView] = useState<number>(
    typeof slidesPerView === "number" ? slidesPerView : 3
  );

  const touchStartX = useRef<number | null>(null);
  const touchEndX = useRef<number | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  // Handle responsive slidesPerView calculation
  useEffect(() => {
    const handleResize = () => {
      const width = window.innerWidth;
      if (typeof slidesPerView === "object") {
        if (width < 640 && slidesPerView.sm) {
          setItemsPerView(slidesPerView.sm);
        } else if (width < 1024 && slidesPerView.md) {
          setItemsPerView(slidesPerView.md);
        } else if (slidesPerView.lg) {
          setItemsPerView(slidesPerView.lg);
        } else {
          setItemsPerView(3);
        }
      } else if (typeof slidesPerView === "number") {
        if (width < 640) setItemsPerView(1);
        else if (width < 1024) setItemsPerView(Math.min(slidesPerView, 2));
        else setItemsPerView(slidesPerView);
      }
    };

    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, [slidesPerView]);

  const maxIndex = Math.max(0, products.length - itemsPerView);

  const nextSlide = useCallback(() => {
    setCurrentIndex((prev) => {
      if (prev >= maxIndex) {
        return loop ? 0 : prev;
      }
      return prev + 1;
    });
  }, [maxIndex, loop]);

  const prevSlide = useCallback(() => {
    setCurrentIndex((prev) => {
      if (prev <= 0) {
        return loop ? maxIndex : 0;
      }
      return prev - 1;
    });
  }, [maxIndex, loop]);

  // Autoplay functionality
  useEffect(() => {
    if (!autoplay || products.length <= itemsPerView) return;
    const interval = setInterval(nextSlide, autoplayInterval);
    return () => clearInterval(interval);
  }, [autoplay, autoplayInterval, nextSlide, products.length, itemsPerView]);

  // Keyboard Navigation
  useEffect(() => {
    if (!keyboardNav) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (!containerRef.current) return;
      // Check if container or child has focus/hover
      const isHovered = containerRef.current.contains(document.activeElement);
      if (isHovered) {
        if (e.key === "ArrowLeft") {
          e.preventDefault();
          prevSlide();
        } else if (e.key === "ArrowRight") {
          e.preventDefault();
          nextSlide();
        }
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [keyboardNav, nextSlide, prevSlide]);

  // Touch and Swipe Support
  const handleTouchStart = (e: React.TouchEvent | React.MouseEvent) => {
    if (!swipeable) return;
    const clientX = "touches" in e ? e.touches[0].clientX : e.clientX;
    touchStartX.current = clientX;
  };

  const handleTouchMove = (e: React.TouchEvent | React.MouseEvent) => {
    if (!swipeable || touchStartX.current === null) return;
    const clientX = "touches" in e ? e.touches[0].clientX : e.clientX;
    touchEndX.current = clientX;
  };

  const handleTouchEnd = () => {
    if (!swipeable || touchStartX.current === null || touchEndX.current === null) return;
    const diffX = touchStartX.current - touchEndX.current;
    const minSwipeDistance = 50;

    if (diffX > minSwipeDistance) {
      nextSlide();
    } else if (diffX < -minSwipeDistance) {
      prevSlide();
    }

    touchStartX.current = null;
    touchEndX.current = null;
  };

  if (products.length === 0) return null;

  const totalDots = maxIndex + 1;
  const slideWidthPercent = 100 / itemsPerView;

  return (
    <div
      ref={containerRef}
      className={cn("sp-slider-wrapper", className)}
      tabIndex={0}
      aria-label="Product Carousel Slider"
      onTouchStart={handleTouchStart}
      onTouchMove={handleTouchMove}
      onTouchEnd={handleTouchEnd}
      onMouseDown={handleTouchStart}
      onMouseMove={handleTouchMove}
      onMouseUp={handleTouchEnd}
    >
      {showArrows && products.length > itemsPerView && (
        <>
          <button
            type="button"
            className="sp-slider-arrow sp-slider-arrow-prev"
            onClick={prevSlide}
            aria-label="Previous slide"
            disabled={!loop && currentIndex === 0}
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <polyline points="15 18 9 12 15 6" />
            </svg>
          </button>

          <button
            type="button"
            className="sp-slider-arrow sp-slider-arrow-next"
            onClick={nextSlide}
            aria-label="Next slide"
            disabled={!loop && currentIndex >= maxIndex}
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <polyline points="9 18 15 12 9 6" />
            </svg>
          </button>
        </>
      )}

      <div className="sp-slider-viewport">
        <div
          className="sp-slider-track"
          style={{
            transform: `translateX(-${currentIndex * slideWidthPercent}%)`,
          }}
        >
          {products.map((product, idx) => (
            <div
              key={product.id || idx}
              className="sp-slider-slide"
              style={{ flex: `0 0 ${slideWidthPercent}%`, maxWidth: `${slideWidthPercent}%` }}
            >
              {renderCard ? (
                renderCard(product, idx)
              ) : (
                <ProductCard
                  product={product}
                  config={config}
                  onSelect={onSelect}
                />
              )}
            </div>
          ))}
        </div>
      </div>

      {showDots && totalDots > 1 && (
        <div className="sp-slider-dots">
          {Array.from({ length: totalDots }).map((_, idx) => (
            <button
              key={idx}
              type="button"
              className={cn("sp-slider-dot", currentIndex === idx && "active")}
              onClick={() => setCurrentIndex(idx)}
              aria-label={`Go to slide ${idx + 1}`}
            />
          ))}
        </div>
      )}
    </div>
  );
}
