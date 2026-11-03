"use client";

import React, { useEffect, useRef, useState, useSyncExternalStore } from "react";

function subscribeMotion(callback) {
  if (typeof window === "undefined" || !window.matchMedia) return () => {};
  const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
  mediaQuery.addEventListener("change", callback);
  return () => mediaQuery.removeEventListener("change", callback);
}

function getMotionSnapshot() {
  if (typeof window === "undefined" || !window.matchMedia) return false;
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function getMotionServerSnapshot() {
  return false;
}

/**
 * Hook to detect whether the user prefers reduced motion (React 19 / Next.js safe)
 */
export function usePrefersReducedMotion() {
  return useSyncExternalStore(subscribeMotion, getMotionSnapshot, getMotionServerSnapshot);
}

/**
 * Hook: useInView
 * Clean, lightweight intersection observer hook with once-only trigger.
 */
export function useInView({
  threshold = 0.1,
  rootMargin = "0px 0px -40px 0px",
  once = true,
} = {}) {
  const ref = useRef(null);
  const [isInView, setIsInView] = useState(() => {
    return typeof window !== "undefined" && !("IntersectionObserver" in window);
  });

  useEffect(() => {
    const element = ref.current;
    if (!element || typeof window === "undefined" || !("IntersectionObserver" in window)) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsInView(true);
          if (once) observer.unobserve(element);
        } else if (!once) {
          setIsInView(false);
        }
      },
      { threshold, rootMargin }
    );

    observer.observe(element);
    return () => {
      if (element) observer.unobserve(element);
    };
  }, [threshold, rootMargin, once]);

  return [ref, isInView];
}

/**
 * Base AnimateIn component
 * Timing, curve & transforms mirror the existing YTC Home animations:
 * Easing: cubic-bezier(0.16, 1, 0.3, 1)
 * Transform + Opacity only for 60fps mobile performance.
 */
export function AnimateIn({
  children,
  type = "slide-up", // 'slide-up' | 'fade' | 'scale' | 'slide-left' | 'slide-right'
  delay = 0,
  duration = 0.65,
  distance = 24,
  threshold = 0.1,
  once = true,
  className = "",
  style = {},
  as: Component = "div",
  ...props
}) {
  const [ref, inView] = useInView({ threshold, once });
  const reducedMotion = usePrefersReducedMotion();

  const getTransform = () => {
    if (reducedMotion) return "none";
    if (inView) {
      return type === "scale" ? "scale(1)" : "translate(0, 0)";
    }
    switch (type) {
      case "fade":
        return "none";
      case "scale":
        return "scale(0.95)";
      case "slide-left":
        return `translateX(-${distance}px)`;
      case "slide-right":
        return `translateX(${distance}px)`;
      case "slide-up":
      default:
        return `translateY(${distance}px)`;
    }
  };

  const getOpacity = () => {
    if (reducedMotion) return 1;
    return inView ? 1 : 0;
  };

  const transitionStyle = reducedMotion
    ? {}
    : {
        transition: `opacity ${duration}s cubic-bezier(0.16, 1, 0.3, 1) ${delay}ms, transform ${duration}s cubic-bezier(0.16, 1, 0.3, 1) ${delay}ms`,
        willChange: "opacity, transform",
      };

  return (
    <Component
      ref={ref}
      className={className}
      style={{
        opacity: getOpacity(),
        transform: getTransform(),
        ...transitionStyle,
        ...style,
      }}
      {...props}
    >
      {children}
    </Component>
  );
}

/** Reusable SlideUp */
export function SlideUp({ children, delay = 0, duration = 0.65, distance = 24, className = "", ...props }) {
  return (
    <AnimateIn type="slide-up" delay={delay} duration={duration} distance={distance} className={className} {...props}>
      {children}
    </AnimateIn>
  );
}

/** Reusable FadeIn */
export function FadeIn({ children, delay = 0, duration = 0.6, className = "", ...props }) {
  return (
    <AnimateIn type="fade" delay={delay} duration={duration} className={className} {...props}>
      {children}
    </AnimateIn>
  );
}

/** Reusable ScaleIn */
export function ScaleIn({ children, delay = 0, duration = 0.65, className = "", ...props }) {
  return (
    <AnimateIn type="scale" delay={delay} duration={duration} className={className} {...props}>
      {children}
    </AnimateIn>
  );
}

/** Reusable SlideLeft */
export function SlideLeft({ children, delay = 0, duration = 0.65, distance = 28, className = "", ...props }) {
  return (
    <AnimateIn type="slide-left" delay={delay} duration={duration} distance={distance} className={className} {...props}>
      {children}
    </AnimateIn>
  );
}

/** Reusable SlideRight */
export function SlideRight({ children, delay = 0, duration = 0.65, distance = 28, className = "", ...props }) {
  return (
    <AnimateIn type="slide-right" delay={delay} duration={duration} distance={distance} className={className} {...props}>
      {children}
    </AnimateIn>
  );
}

/**
 * Reusable Stagger Container for list of cards or badges
 */
export function StaggerContainer({
  children,
  staggerDelay = 90,
  baseDelay = 0,
  type = "slide-up",
  className = "",
  as: Component = "div",
  ...props
}) {
  return (
    <Component className={className} {...props}>
      {React.Children.map(children, (child, index) => {
        if (!React.isValidElement(child)) return child;
        return (
          <AnimateIn
            type={type}
            delay={baseDelay + index * staggerDelay}
            className="h-full"
          >
            {child}
          </AnimateIn>
        );
      })}
    </Component>
  );
}

export default AnimateIn;
