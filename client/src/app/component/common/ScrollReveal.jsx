"use client";

import React, { useEffect, useRef, useState } from "react";

/**
 * ScrollReveal Component
 * Smoothly animates elements into view as the user scrolls down the page.
 * SSR-safe, supports stagger delays, and automatically reveals in-viewport elements.
 */
export default function ScrollReveal({
  children,
  animation = "slide-up",
  delay = 0,
  duration = 0.7,
  threshold = 0.1,
  className = "",
  once = true,
}) {
  const ref = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    // If IntersectionObserver is not supported, reveal on next tick
    if (typeof window === "undefined" || !("IntersectionObserver" in window)) {
      const timer = setTimeout(() => setIsVisible(true), 0);
      return () => clearTimeout(timer);
    }

    const element = ref.current;
    if (!element) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          if (once) {
            observer.unobserve(element);
          }
        } else if (!once) {
          setIsVisible(false);
        }
      },
      {
        threshold,
        rootMargin: "0px 0px -40px 0px",
      }
    );

    observer.observe(element);

    return () => {
      if (element) observer.unobserve(element);
    };
  }, [threshold, once]);

  // Determine transition transforms based on animation type
  const getTransformStyles = () => {
    switch (animation) {
      case "fade":
        return {
          opacity: isVisible ? 1 : 0,
          transform: "none",
        };
      case "scale":
        return {
          opacity: isVisible ? 1 : 0,
          transform: isVisible ? "scale(1)" : "scale(0.94)",
        };
      case "slide-left":
        return {
          opacity: isVisible ? 1 : 0,
          transform: isVisible ? "translateX(0)" : "translateX(-32px)",
        };
      case "slide-right":
        return {
          opacity: isVisible ? 1 : 0,
          transform: isVisible ? "translateX(0)" : "translateX(32px)",
        };
      case "slide-up":
      default:
        return {
          opacity: isVisible ? 1 : 0,
          transform: isVisible ? "translateY(0)" : "translateY(28px)",
        };
    }
  };

  return (
    <div
      ref={ref}
      className={className}
      style={{
        ...getTransformStyles(),
        transition: `opacity ${duration}s cubic-bezier(0.16, 1, 0.3, 1) ${delay}ms, transform ${duration}s cubic-bezier(0.16, 1, 0.3, 1) ${delay}ms`,
        willChange: "opacity, transform",
      }}
    >
      {children}
    </div>
  );
}
