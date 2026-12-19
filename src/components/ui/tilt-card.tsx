"use client";

import * as React from "react";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";

export interface TiltCardImage {
  src: string;
  alt: string;
}

export interface InteractiveTiltCardProps {
  image?: TiltCardImage;
  tiltFactor?: number;
  perspective?: number;
  borderRadius?: number;
  backgroundColor?: string;
  shadowColor?: string;
  shadowIntensity?: number;
  transitionDuration?: number;
  hoverScale?: number;
  glareEffect?: boolean;
  glareIntensity?: number;
  glareSize?: number;
  objectPosition?: string;
  border?: string;
  className?: string;
}

export function InteractiveTiltCard({
  image = {
    src: "https://framerusercontent.com/images/YnBYRlxvxFzRXG9rOYVJdkGBg.jpg",
    alt: "Blue flower",
  },
  tiltFactor = 15,
  perspective = 1000,
  borderRadius = 12,
  backgroundColor = "#FFFFFF",
  shadowColor = "rgba(0, 0, 0, 0.2)",
  shadowIntensity = 0.5,
  transitionDuration = 0.2,
  hoverScale = 1.05,
  glareEffect = true,
  glareIntensity = 0.5,
  glareSize = 80,
  objectPosition = "center",
  border,
  className,
}: InteractiveTiltCardProps) {
  const prefersReduced = useReducedMotion();
  const [isHovered, setIsHovered] = React.useState(false);
  const [tiltValues, setTiltValues] = React.useState({ x: 0, y: 0 });
  const [mousePosition, setMousePosition] = React.useState({ x: 0, y: 0 });
  const cardRef = React.useRef<HTMLDivElement>(null);

  const handleMouseMove = React.useCallback(
    (e: React.MouseEvent<HTMLDivElement>) => {
      if (prefersReduced || !cardRef.current || !isHovered) return;
      const rect = cardRef.current.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width - 0.5) * 100;
      const y = ((e.clientY - rect.top) / rect.height - 0.5) * 100;
      setMousePosition({ x, y });
      const tiltX = -(y / 50) * tiltFactor;
      const tiltY = (x / 50) * tiltFactor;
      setTiltValues({ x: tiltX, y: tiltY });
    },
    [isHovered, prefersReduced, tiltFactor]
  );

  const handleMouseEnter = React.useCallback(() => setIsHovered(true), []);
  const handleMouseLeave = React.useCallback(() => {
    setIsHovered(false);
    setTiltValues({ x: 0, y: 0 });
  }, []);

  const glareX = mousePosition.x / 2 + 50;
  const glareY = mousePosition.y / 2 + 50;

  return (
    <motion.div
      ref={cardRef}
      className={className}
      style={{
        position: "relative",
        width: "100%",
        height: "100%",
        perspective: `${perspective}px`,
        transformStyle: "preserve-3d",
        cursor: "pointer",
      }}
      animate={{ scale: isHovered && !prefersReduced ? hoverScale : 1 }}
      transition={{ duration: transitionDuration, ease: "easeOut" }}
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      <motion.div
        style={{
          position: "absolute",
          inset: 0,
          width: "100%",
          height: "100%",
          borderRadius: `${borderRadius}px`,
          overflow: "hidden",
          backgroundColor,
          border,
          transformStyle: "preserve-3d",
        }}
        animate={{
          rotateX: prefersReduced ? 0 : tiltValues.x,
          rotateY: prefersReduced ? 0 : tiltValues.y,
          boxShadow: isHovered
            ? `0 25px 50px -12px rgba(0, 0, 0, ${shadowIntensity})`
            : `0 10px 30px -10px ${shadowColor}`,
        }}
        transition={{ duration: transitionDuration, ease: "easeOut" }}
      >
        <Image
          src={image.src}
          alt={image.alt}
          fill
          sizes="(max-width: 640px) 104px, 180px"
          style={{
            objectFit: "cover",
            objectPosition,
            zIndex: 1,
          }}
        />
        {glareEffect && !prefersReduced && (
          <motion.div
            aria-hidden="true"
            style={{
              position: "absolute",
              inset: 0,
              zIndex: 2,
              background: `radial-gradient(circle at ${glareX}% ${glareY}%, rgba(255, 255, 255, ${glareIntensity}) 0%, rgba(255, 255, 255, 0) ${glareSize}%)`,
              pointerEvents: "none",
            }}
            animate={{ opacity: isHovered ? 1 : 0 }}
            transition={{ duration: transitionDuration }}
          />
        )}
      </motion.div>
    </motion.div>
  );
}

export default InteractiveTiltCard;
