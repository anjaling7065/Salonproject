import React, { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "motion/react";

interface LuxuryBackgroundProps {
  darkMode: boolean;
}

export default function LuxuryBackground({ darkMode }: LuxuryBackgroundProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const mouseRef = useRef({ x: 0, y: 0, targetX: 0, targetY: 0 });
  const [dimensions, setDimensions] = useState({ width: 1200, height: 800 });
  const prefersReducedMotion = useReducedMotion();

  // Track mouse coordinates with high-performance event listener
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      mouseRef.current.targetX = e.clientX;
      mouseRef.current.targetY = e.clientY;
    };

    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
    };
  }, []);

  // Handle resizing with high density (retina screens)
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const resize = () => {
      const width = window.innerWidth;
      const height = window.innerHeight;
      
      setDimensions({ width, height });
      
      const dpr = window.devicePixelRatio || 1;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      
      const ctx = canvas.getContext("2d");
      if (ctx) {
        ctx.scale(dpr, dpr);
      }
    };

    resize();
    window.addEventListener("resize", resize, { passive: true });
    
    // Setup ResizeObserver for container to stay responsive
    let resizeObserver: ResizeObserver | null = null;
    if (containerRef.current) {
      resizeObserver = new ResizeObserver(() => {
        resize();
      });
      resizeObserver.observe(containerRef.current);
    }

    return () => {
      window.removeEventListener("resize", resize);
      if (resizeObserver) resizeObserver.disconnect();
    };
  }, []);

  // Main high-performance Canvas Animation Loop
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || prefersReducedMotion) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationFrameId: number;
    let time = 0;

    // --- OBJECT DEFINITIONS & GENERATION ---
    
    // 1. Morphing Gradient Orbs
    interface Orb {
      x: number;
      y: number;
      targetX: number;
      targetY: number;
      radius: number;
      color: string;
      colorLight: string;
      speedX: number;
      speedY: number;
      angle: number;
      angleSpeed: number;
      amplitude: number;
    }

    const orbs: Orb[] = [
      {
        x: dimensions.width * 0.2,
        y: dimensions.height * 0.3,
        targetX: dimensions.width * 0.2,
        targetY: dimensions.height * 0.3,
        radius: Math.min(dimensions.width, dimensions.height) * 0.35,
        color: "rgba(183, 132, 91, 0.05)", // Champagne Bronze
        colorLight: "rgba(183, 132, 91, 0.04)",
        speedX: 0.2,
        speedY: 0.15,
        angle: 0,
        angleSpeed: 0.0004,
        amplitude: 150,
      },
      {
        x: dimensions.width * 0.8,
        y: dimensions.height * 0.2,
        targetX: dimensions.width * 0.8,
        targetY: dimensions.height * 0.2,
        radius: Math.min(dimensions.width, dimensions.height) * 0.4,
        color: "rgba(122, 143, 123, 0.04)", // Muted Sage Green
        colorLight: "rgba(122, 143, 123, 0.03)",
        speedX: -0.15,
        speedY: 0.2,
        angle: Math.PI / 3,
        angleSpeed: 0.0003,
        amplitude: 180,
      },
      {
        x: dimensions.width * 0.5,
        y: dimensions.height * 0.7,
        targetX: dimensions.width * 0.5,
        targetY: dimensions.height * 0.7,
        radius: Math.min(dimensions.width, dimensions.height) * 0.38,
        color: "rgba(216, 195, 165, 0.04)", // Soft Nude
        colorLight: "rgba(216, 195, 165, 0.03)",
        speedX: 0.1,
        speedY: -0.1,
        angle: Math.PI,
        angleSpeed: 0.0005,
        amplitude: 120,
      }
    ];

    // 2. Fine Golden Dust Particles (Interactive)
    interface GoldParticle {
      x: number;
      y: number;
      size: number;
      vx: number;
      vy: number;
      baseAlpha: number;
      alpha: number;
      twinkleOffset: number;
      twinkleSpeed: number;
      pushX: number;
      pushY: number;
    }

    const particlesCount = Math.min(80, Math.floor((dimensions.width * dimensions.height) / 15000));
    const particles: GoldParticle[] = [];

    for (let i = 0; i < particlesCount; i++) {
      particles.push({
        x: Math.random() * dimensions.width,
        y: Math.random() * dimensions.height,
        size: Math.random() * 1.5 + 0.4,
        vx: (Math.random() - 0.5) * 0.15,
        vy: -0.05 - Math.random() * 0.2, // Slow upward drift
        baseAlpha: Math.random() * 0.3 + 0.1,
        alpha: 0,
        twinkleOffset: Math.random() * Math.PI * 2,
        twinkleSpeed: 0.01 + Math.random() * 0.02,
        pushX: 0,
        pushY: 0
      });
    }

    // 3. Tiny Sparkling Stars (Cross Flares)
    interface TwinkleStar {
      x: number;
      y: number;
      size: number;
      alpha: number;
      growth: number; // 1 for fading in, -1 for fading out
      speed: number;
      maxAlpha: number;
    }

    const stars: TwinkleStar[] = [];
    const maxStarsCount = 8;

    // 4. Floating Glassmorphic Shapes (Low Opacity, specular reflection)
    interface GlassShape {
      x: number;
      y: number;
      size: number;
      angle: number;
      rotationSpeed: number;
      type: "circle" | "polygon" | "pill";
      sides: number;
      vx: number;
      vy: number;
    }

    const glassShapes: GlassShape[] = [
      {
        x: dimensions.width * 0.25,
        y: dimensions.height * 0.6,
        size: 90,
        angle: Math.random() * Math.PI,
        rotationSpeed: 0.0008,
        type: "polygon",
        sides: 3, // Floating triangle
        vx: 0.03,
        vy: -0.04
      },
      {
        x: dimensions.width * 0.75,
        y: dimensions.height * 0.4,
        size: 110,
        angle: Math.random() * Math.PI,
        rotationSpeed: -0.0005,
        type: "circle",
        sides: 0,
        vx: -0.02,
        vy: 0.03
      }
    ];

    // 5. Diagonal Soft Light Beams
    interface LightBeam {
      xOffset: number;
      width: number;
      alpha: number;
      speed: number;
      angle: number;
    }

    const lightBeams: LightBeam[] = [
      {
        xOffset: -dimensions.width * 0.2,
        width: dimensions.width * 0.4,
        alpha: 0.03,
        speed: 0.15,
        angle: Math.PI / 6 // 30 degrees
      },
      {
        xOffset: dimensions.width * 0.4,
        width: dimensions.width * 0.3,
        alpha: 0.02,
        speed: 0.08,
        angle: Math.PI / 6
      }
    ];

    // --- ANIMATION LOOP RENDERER ---
    const render = () => {
      time += 0.5;
      
      // Smooth mouse coordinates (lerp)
      const mouse = mouseRef.current;
      mouse.x += (mouse.targetX - mouse.x) * 0.06;
      mouse.y += (mouse.targetY - mouse.y) * 0.06;

      // Mouse normalized coordinates (-1 to 1) for subtle parallax offsets
      const ndcX = (mouse.x / dimensions.width) * 2 - 1;
      const ndcY = (mouse.y / dimensions.height) * 2 - 1;

      // Clear with background color matching active mode
      ctx.clearRect(0, 0, dimensions.width, dimensions.height);
      
      if (darkMode) {
        ctx.fillStyle = "#F8F6F2"; // Soft Ivory
      } else {
        ctx.fillStyle = "#EFE8DD"; // Warm Sand
      }
      ctx.fillRect(0, 0, dimensions.width, dimensions.height);

      // Draw Noise texture or subtle scanlines mathematically
      // (This creates a organic cinematic canvas paper feel instead of flat CSS)
      ctx.save();
      ctx.globalCompositeOperation = "source-over";
      
      // --- LAYER 1: MESH & DRIFTING GRADIENT ORBS ---
      orbs.forEach((orb) => {
        // Compute slow drifting circular path using trig
        orb.angle += orb.angleSpeed;
        const driftX = Math.sin(orb.angle) * orb.amplitude;
        const driftY = Math.cos(orb.angle * 1.2) * (orb.amplitude * 0.8);
        
        // Combine drift with subtle mouse-parallax offset
        const finalX = orb.targetX + driftX + ndcX * 35;
        const finalY = orb.targetY + driftY + ndcY * 25;

        // Gradient configuration
        const gradient = ctx.createRadialGradient(
          finalX, finalY, 0,
          finalX, finalY, orb.radius
        );
        
        const colorToUse = darkMode ? orb.color : orb.colorLight;
        gradient.addColorStop(0, colorToUse);
        gradient.addColorStop(0.5, colorToUse.replace(/[\d.]+\)$/, "0.01)"));
        gradient.addColorStop(1, "rgba(0,0,0,0)");

        ctx.fillStyle = gradient;
        ctx.beginPath();
        ctx.arc(finalX, finalY, orb.radius, 0, Math.PI * 2);
        ctx.fill();
      });

      // --- LAYER 2: DIAGONAL LUXURY LIGHT BEAMS ---
      ctx.save();
      lightBeams.forEach((beam) => {
        beam.xOffset += beam.speed;
        if (beam.xOffset > dimensions.width + 500) {
          beam.xOffset = -beam.width - 500;
        }

        // Draw diagonal soft beam
        const beamGradient = ctx.createLinearGradient(
          beam.xOffset, 0, 
          beam.xOffset + Math.cos(beam.angle) * dimensions.height, dimensions.height
        );
        
        const alphaStr = (darkMode ? beam.alpha : beam.alpha * 1.5).toFixed(3);
        beamGradient.addColorStop(0, "rgba(255, 255, 255, 0)");
        beamGradient.addColorStop(0.4, `rgba(183, 132, 91, ${alphaStr})`);
        beamGradient.addColorStop(0.6, `rgba(183, 132, 91, ${alphaStr})`);
        beamGradient.addColorStop(1, "rgba(255, 255, 255, 0)");

        ctx.fillStyle = beamGradient;
        ctx.beginPath();
        ctx.moveTo(beam.xOffset, 0);
        ctx.lineTo(beam.xOffset + beam.width, 0);
        ctx.lineTo(beam.xOffset + beam.width + Math.tan(beam.angle) * dimensions.height, dimensions.height);
        ctx.lineTo(beam.xOffset + Math.tan(beam.angle) * dimensions.height, dimensions.height);
        ctx.closePath();
        ctx.fill();
      });
      ctx.restore();

      // --- LAYER 3: COUTURE ABSTRACT WAVE LINES ---
      ctx.save();
      ctx.lineWidth = 0.6;
      ctx.strokeStyle = darkMode ? "rgba(183, 132, 91, 0.08)" : "rgba(183, 132, 91, 0.15)";
      
      // Draw 2 gorgeous morphing lines
      for (let j = 0; j < 2; j++) {
        const offsetMultiplier = j === 0 ? 1 : 1.5;
        ctx.beginPath();
        ctx.moveTo(0, dimensions.height * (0.4 + j * 0.2));
        
        const steps = 6;
        for (let i = 0; i <= steps; i++) {
          const px = (dimensions.width / steps) * i;
          
          // Math wave formula matching complex ribbons
          const sinInput1 = (px * 0.0015) + (time * 0.0006 * offsetMultiplier);
          const sinInput2 = (px * 0.003) - (time * 0.001);
          
          const waveHeight = Math.sin(sinInput1) * 75 + Math.cos(sinInput2) * 35;
          const py = dimensions.height * (0.45 + j * 0.15) + waveHeight + ndcY * 20;

          if (i === 0) {
            ctx.moveTo(px, py);
          } else {
            const prevX = (dimensions.width / steps) * (i - 1);
            const prevSinInput1 = (prevX * 0.0015) + (time * 0.0006 * offsetMultiplier);
            const prevSinInput2 = (prevX * 0.003) - (time * 0.001);
            const prevWaveHeight = Math.sin(prevSinInput1) * 75 + Math.cos(prevSinInput2) * 35;
            const prevY = dimensions.height * (0.45 + j * 0.15) + prevWaveHeight + ndcY * 20;

            const controlX = (prevX + px) / 2;
            ctx.quadraticCurveTo(controlX, (prevY + py) / 2, px, py);
          }
        }
        ctx.stroke();
      }
      ctx.restore();

      // --- LAYER 4: FLOATING GLASSMORPHIC SHAPES ---
      ctx.save();
      glassShapes.forEach((shape) => {
        // Update positions with slow speed & wrap boundaries
        shape.x += shape.vx;
        shape.y += shape.vy;
        shape.angle += shape.rotationSpeed;

        if (shape.x < -shape.size) shape.x = dimensions.width + shape.size;
        if (shape.x > dimensions.width + shape.size) shape.x = -shape.size;
        if (shape.y < -shape.size) shape.y = dimensions.height + shape.size;
        if (shape.y > dimensions.height + shape.size) shape.y = -shape.size;

        // Apply mouse-parallax
        const renderX = shape.x + ndcX * 18;
        const renderY = shape.y + ndcY * 12;

        ctx.save();
        ctx.translate(renderX, renderY);
        ctx.rotate(shape.angle);

        // Specular dynamic light reflection calculation relative to mouse coordinates
        const dx = mouse.x - renderX;
        const dy = mouse.y - renderY;
        const angleToMouse = Math.atan2(dy, dx);
        
        // Translucent glass fill
        ctx.fillStyle = "rgba(255, 255, 255, 0.02)";
        if (!darkMode) {
          ctx.fillStyle = "rgba(183, 132, 91, 0.03)";
        }
        
        // Subtle outline
        ctx.strokeStyle = darkMode ? "rgba(183, 132, 91, 0.09)" : "rgba(183, 132, 91, 0.22)";
        ctx.lineWidth = 1;

        // Glass reflection gradient
        const glassGrad = ctx.createLinearGradient(
          -shape.size, -shape.size,
          shape.size, shape.size
        );
        glassGrad.addColorStop(0, "rgba(255, 255, 255, 0.05)");
        glassGrad.addColorStop(0.5, "rgba(255, 255, 255, 0)");
        glassGrad.addColorStop(1, "rgba(183, 132, 91, 0.03)");

        ctx.strokeStyle = glassGrad;

        // Draw shape
        ctx.beginPath();
        if (shape.type === "circle") {
          ctx.arc(0, 0, shape.size / 2, 0, Math.PI * 2);
        } else if (shape.type === "polygon") {
          const r = shape.size / 2;
          for (let s = 0; s < shape.sides; s++) {
            const phi = (Math.PI * 2 / shape.sides) * s;
            const px = Math.cos(phi) * r;
            const py = Math.sin(phi) * r;
            if (s === 0) ctx.moveTo(px, py);
            else ctx.lineTo(px, py);
          }
          ctx.closePath();
        }
        ctx.fill();
        ctx.stroke();

        // Shimmering specular overlay reflection across the glass face
        const specGrad = ctx.createLinearGradient(
          -shape.size, -shape.size,
          shape.size, shape.size
        );
        specGrad.addColorStop(0, "rgba(255, 255, 255, 0)");
        specGrad.addColorStop(0.4, "rgba(255, 255, 255, 0)");
        specGrad.addColorStop(0.5, "rgba(255, 255, 255, 0.06)"); // Flare shimmer line
        specGrad.addColorStop(0.6, "rgba(255, 255, 255, 0)");
        specGrad.addColorStop(1, "rgba(255, 255, 255, 0)");

        ctx.fillStyle = specGrad;
        ctx.fill();

        ctx.restore();
      });
      ctx.restore();

      // --- LAYER 5: INTERACTIVE GOLDEN PARTICLES ---
      ctx.save();
      particles.forEach((p) => {
        // Twinkle effect (sine wave modulation of alpha)
        const twinkle = Math.sin(time * p.twinkleSpeed + p.twinkleOffset);
        p.alpha = p.baseAlpha * (0.6 + twinkle * 0.4);

        // Slow floating movement
        p.x += p.vx + p.pushX;
        p.y += p.vy + p.pushY;

        // Decelerate the push forces
        p.pushX *= 0.92;
        p.pushY *= 0.92;

        // Mouse Repulsion Physics
        const dx = p.x - mouse.x;
        const dy = p.y - mouse.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        const radius = 130; // Push radius

        if (dist < radius) {
          const force = (radius - dist) / radius;
          // Vector away from mouse
          const forceX = (dx / dist) * force * 1.5;
          const forceY = (dy / dist) * force * 1.5;
          p.pushX += forceX;
          p.pushY += forceY;
        }

        // Boundary wrapping
        if (p.x < 0) p.x = dimensions.width;
        if (p.x > dimensions.width) p.x = 0;
        if (p.y < 0) {
          p.y = dimensions.height;
          p.x = Math.random() * dimensions.width;
        }

        // Render particle
        ctx.fillStyle = darkMode 
          ? `rgba(183, 132, 91, ${p.alpha.toFixed(3)})` // Champagne Bronze Dust
          : `rgba(196, 138, 90, ${p.alpha.toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();
      });
      ctx.restore();

      // --- LAYER 6: SPARKLING STARS (CROSS FLARES) ---
      ctx.save();
      // Randomly spawn a twinkle star
      if (stars.length < maxStarsCount && Math.random() < 0.015) {
        stars.push({
          x: Math.random() * dimensions.width,
          y: Math.random() * dimensions.height,
          size: Math.random() * 3 + 2,
          alpha: 0,
          growth: 1, // fading in
          speed: 0.008 + Math.random() * 0.012,
          maxAlpha: Math.random() * 0.6 + 0.3
        });
      }

      for (let s = stars.length - 1; s >= 0; s--) {
        const star = stars[s];
        star.alpha += star.speed * star.growth;

        if (star.alpha >= star.maxAlpha) {
          star.growth = -1; // Fade out
        }

        if (star.alpha <= 0) {
          stars.splice(s, 1);
          continue;
        }

        // Draw Flare cross
        ctx.strokeStyle = darkMode 
          ? `rgba(255, 255, 255, ${star.alpha.toFixed(3)})`
          : `rgba(183, 132, 91, ${star.alpha.toFixed(3)})`;
        
        ctx.lineWidth = 0.6;
        ctx.beginPath();
        // Horizontal bar
        ctx.moveTo(star.x - star.size * 3, star.y);
        ctx.lineTo(star.x + star.size * 3, star.y);
        // Vertical bar
        ctx.moveTo(star.x, star.y - star.size * 3);
        ctx.lineTo(star.x, star.y + star.size * 3);
        ctx.stroke();

        // Soft center core glow
        const glowRad = star.size * 0.8;
        const radialStar = ctx.createRadialGradient(
          star.x, star.y, 0,
          star.x, star.y, glowRad
        );
        radialStar.addColorStop(0, `rgba(255, 255, 255, ${star.alpha.toFixed(3)})`);
        radialStar.addColorStop(1, "rgba(255, 255, 255, 0)");
        ctx.fillStyle = radialStar;
        ctx.beginPath();
        ctx.arc(star.x, star.y, glowRad, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();

      ctx.restore(); // Restore global context
      animationFrameId = requestAnimationFrame(render);
    };

    // Begin Animation Frame
    render();

    return () => {
      cancelAnimationFrame(animationFrameId);
    };
  }, [dimensions, darkMode, prefersReducedMotion]);

  return (
    <div
      ref={containerRef}
      className="fixed inset-0 w-full h-full pointer-events-none overflow-hidden z-0"
      style={{ isolation: "isolate" }}
    >
      {/* 2D Accelerated Canvas */}
      <canvas
        ref={canvasRef}
        className="absolute inset-0 w-full h-full block"
        style={{
          mixBlendMode: "normal",
        }}
      />

      {/* NOISE & GRAIN TEXTURE OVERLAY (Awwwards staple cinematic texture) */}
      <div 
        className="absolute inset-0 opacity-[0.035] pointer-events-none" 
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.75' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`,
          backgroundRepeat: "repeat",
        }}
      />

      {/* ANIMATED LUXURY EDGE VIGNETTE */}
      <div 
        className={`absolute inset-0 pointer-events-none transition-colors duration-1000 ${
          darkMode 
            ? "bg-[radial-gradient(circle_at_center,transparent_45%,rgba(11,11,11,0.75)_100%)]"
            : "bg-[radial-gradient(circle_at_center,transparent_45%,rgba(245,241,234,0.35)_100%)]"
        }`}
      />
    </div>
  );
}
