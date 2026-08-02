'use client';

import { useEffect, useRef } from 'react';

interface Wave {
  amplitude: number;
  frequency: number;
  speed: number;
  color: string;
  offset: number;
}

export default function GlobalBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationId: number;
    let time = 0;
    let width = 0;
    let height = 0;

    const lightWaves: Wave[] = [
      { amplitude: 28, frequency: 0.011, speed: 0.015, color: 'rgba(254, 205, 211, 0.8)', offset: 180 },
      { amplitude: 48, frequency: 0.009, speed: 0.01,  color: 'rgba(255, 240, 242, 0.9)', offset: 90 },
      { amplitude: 36, frequency: 0.007, speed: 0.012, color: '#FFFFFF', offset: 0 },
    ];

    const darkWaves: Wave[] = [
      { amplitude: 30, frequency: 0.011, speed: 0.015, color: 'rgba(80, 18, 28, 0.85)', offset: 180 },
      { amplitude: 52, frequency: 0.009, speed: 0.01,  color: 'rgba(40, 10, 16, 0.9)', offset: 90 },
      { amplitude: 38, frequency: 0.007, speed: 0.012, color: '#030711', offset: 0 },
    ];

    const getIsDark = () => document.documentElement.classList.contains('dark');

    const resize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };

    const drawWave = (wave: Wave, yBase: number) => {
      ctx.beginPath();
      ctx.moveTo(0, height);

      for (let x = 0; x <= width; x += 4) {
        const y =
          yBase +
          Math.sin(x * wave.frequency + time * wave.speed + wave.offset) * wave.amplitude +
          Math.sin(x * wave.frequency * 1.6 + time * wave.speed * 0.85) * (wave.amplitude * 0.35);

        ctx.lineTo(x, y);
      }

      ctx.lineTo(width, height);
      ctx.closePath();
      ctx.fillStyle = wave.color;
      ctx.fill();
    };

    const animate = () => {
      const isDark = getIsDark();
      const waves = isDark ? darkWaves : lightWaves;

      ctx.fillStyle = isDark ? '#3d1018' : '#ffe4e6';
      ctx.fillRect(0, 0, width, height);

      const headerOffset = 90;

      waves.forEach((wave, i) => {
        const yBase = headerOffset + 40 + i * 45;
        drawWave(wave, yBase);
      });

      time += 1;
      animationId = requestAnimationFrame(animate);
    };

    resize();
    animate();

    window.addEventListener('resize', resize);

    const observer = new MutationObserver(() => {});
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['class'],
    });

    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener('resize', resize);
      observer.disconnect();
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 -z-10 h-full w-full"
      aria-hidden="true"
    />
  );
}