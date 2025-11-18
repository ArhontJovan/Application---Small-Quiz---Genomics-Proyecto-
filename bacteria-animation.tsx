'use client';

import { useEffect, useRef } from 'react';

interface BacteriaAnimationProps {
  className?: string;
  size?: 'small' | 'medium' | 'large';
}

export default function BacteriaAnimation({ className = '', size = 'medium' }: BacteriaAnimationProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const dpr = window.devicePixelRatio || 1;
    canvas.width = canvas.offsetWidth * dpr;
    canvas.height = canvas.offsetHeight * dpr;
    ctx.scale(dpr, dpr);

    const actualWidth = canvas.offsetWidth;
    const actualHeight = canvas.offsetHeight;

    // Enhanced bacteria with multiple organelles
    let bacteriaX = actualWidth / 2;
    let bacteriaY = actualHeight / 2;
    let bacteriaVelX = (Math.random() - 0.5) * 2;
    let bacteriaVelY = (Math.random() - 0.5) * 2;
    let bacteriaRotation = 0;

    // Floating particles (metabolites)
    const particles: Array<{
      x: number;
      y: number;
      vx: number;
      vy: number;
      size: number;
      opacity: number;
      lifespan: number;
      maxLife: number;
      color: string;
    }> = [];

    const animate = () => {
      ctx.fillStyle = 'rgba(255, 255, 255, 0.08)';
      ctx.fillRect(0, 0, actualWidth, actualHeight);

      // Update bacteria
      bacteriaX += bacteriaVelX;
      bacteriaY += bacteriaVelY;
      bacteriaRotation += 0.05;

      // Bounce and boundaries
      if (bacteriaX < 40 || bacteriaX > actualWidth - 40) bacteriaVelX *= -1;
      if (bacteriaY < 40 || bacteriaY > actualHeight - 40) bacteriaVelY *= -1;

      bacteriaX = Math.max(40, Math.min(actualWidth - 40, bacteriaX));
      bacteriaY = Math.max(40, Math.min(actualHeight - 40, bacteriaY));

      // Random walk with damping
      bacteriaVelX += (Math.random() - 0.5) * 0.2;
      bacteriaVelY += (Math.random() - 0.5) * 0.2;
      bacteriaVelX *= 0.96;
      bacteriaVelY *= 0.96;

      ctx.save();
      ctx.translate(bacteriaX, bacteriaY);
      ctx.rotate(bacteriaRotation * 0.3);

      // Cell wall - outer envelope
      const wallGradient = ctx.createLinearGradient(-16, -8, 16, 8);
      wallGradient.addColorStop(0, '#0ea5e9');
      wallGradient.addColorStop(0.5, '#06b6d4');
      wallGradient.addColorStop(1, '#0ea5e9');

      ctx.fillStyle = wallGradient;
      ctx.beginPath();
      ctx.ellipse(0, 0, 16, 7, 0, 0, Math.PI * 2);
      ctx.fill();

      ctx.strokeStyle = 'rgba(6, 182, 212, 0.6)';
      ctx.lineWidth = 1.5;
      for (let i = 0; i < 4; i++) {
        const angle = (Math.PI * 2 / 4) * i + bacteriaRotation * 0.2;
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.bezierCurveTo(
          Math.cos(angle) * 8,
          Math.sin(angle) * 8,
          Math.cos(angle) * 10,
          Math.sin(angle) * 10,
          Math.cos(angle) * 12,
          Math.sin(angle) * 12
        );
        ctx.stroke();
      }

      // Nucleus/DNA region
      const nucleusGradient = ctx.createRadialGradient(0, 0, 0, 0, 0, 4);
      nucleusGradient.addColorStop(0, '#22d3ee');
      nucleusGradient.addColorStop(1, '#0ea5e9');
      ctx.fillStyle = nucleusGradient;
      ctx.beginPath();
      ctx.arc(0, 0, 4, 0, Math.PI * 2);
      ctx.fill();

      // DNA helix representation
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.4)';
      ctx.lineWidth = 1;
      for (let i = -3; i <= 3; i++) {
        ctx.beginPath();
        ctx.arc(i * 1.5, 0, 0.8, 0, Math.PI * 2);
        ctx.stroke();
      }

      // Cell membrane highlight
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.5)';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.ellipse(0, 0, 16, 7, 0, 0, Math.PI * 2);
      ctx.stroke();

      ctx.restore();

      if (Math.random() < 0.4) {
        const angle = Math.random() * Math.PI * 2;
        const speed = Math.random() * 1.5 + 0.8;
        const colors = ['#06b6d4', '#0ea5e9', '#22d3ee', '#00d9ff'];
        
        particles.push({
          x: bacteriaX + Math.cos(angle) * 18,
          y: bacteriaY + Math.sin(angle) * 18,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          size: Math.random() * 2.5 + 1,
          opacity: 1,
          lifespan: 0,
          maxLife: 80,
          color: colors[Math.floor(Math.random() * colors.length)],
        });
      }

      // Update and draw particles
      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];

        p.vx += (Math.random() - 0.5) * 0.15;
        p.vy += (Math.random() - 0.5) * 0.15;
        p.x += p.vx;
        p.y += p.vy;
        p.lifespan++;
        p.opacity = 1 - (p.lifespan / p.maxLife) ** 1.5;

        if (p.lifespan >= p.maxLife) {
          particles.splice(i, 1);
          continue;
        }

        ctx.fillStyle = p.color.replace(')', `, ${p.opacity * 0.7})`).replace('rgb', 'rgba');
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();

        // Glow around particle
        ctx.fillStyle = p.color.replace(')', `, ${p.opacity * 0.3})`).replace('rgb', 'rgba');
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size * 2, 0, Math.PI * 2);
        ctx.fill();
      }

      const auraGradient = ctx.createRadialGradient(bacteriaX, bacteriaY, 0, bacteriaX, bacteriaY, 35);
      auraGradient.addColorStop(0, 'rgba(6, 182, 212, 0.3)');
      auraGradient.addColorStop(1, 'rgba(6, 182, 212, 0)');
      ctx.fillStyle = auraGradient;
      ctx.beginPath();
      ctx.arc(bacteriaX, bacteriaY, 35, 0, Math.PI * 2);
      ctx.fill();

      requestAnimationFrame(animate);
    };

    animate();
  }, []);

  const sizeClasses = {
    small: 'w-24 h-24',
    medium: 'w-56 h-56',
    large: 'w-80 h-80',
  };

  return (
    <canvas
      ref={canvasRef}
      className={`${sizeClasses[size]} ${className} bg-gradient-to-br from-cyan-50 via-emerald-50 to-blue-50 rounded-xl shadow-2xl border-2 border-cyan-300`}
    />
  );
}
