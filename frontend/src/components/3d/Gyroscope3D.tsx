import React, { useEffect, useRef } from 'react';

interface Gyroscope3DProps {
  size?: number;
  color?: string;
  speed?: number;
  interactive?: boolean;
}

export const Gyroscope3D: React.FC<Gyroscope3DProps> = ({
  size = 54,
  color = '#818cf8',
  speed = 1,
  interactive = true,
}) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId: number;
    canvas.width = size * 2; // retina scaling
    canvas.height = size * 2;
    const center = size;

    let angleX = 0;
    let angleY = 0;
    let angleZ = 0;

    let targetAngleX = 0;
    let targetAngleY = 0;

    const handleMouseMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      const x = e.clientX - rect.left - rect.width / 2;
      const y = e.clientY - rect.top - rect.height / 2;
      targetAngleY = (x / rect.width) * 1.5;
      targetAngleX = -(y / rect.height) * 1.5;
    };

    if (interactive) {
      canvas.addEventListener('mousemove', handleMouseMove);
    }

    const drawRing = (radius: number, ringAngleX: number, ringAngleY: number, strokeColor: string, lineW: number) => {
      ctx.save();
      ctx.translate(center, center);

      const segments = 48;
      ctx.beginPath();
      for (let i = 0; i <= segments; i++) {
        const theta = (i / segments) * Math.PI * 2;
        let x = radius * Math.cos(theta);
        let y = radius * Math.sin(theta);
        let z = 0;

        // Rotate X
        const cosX = Math.cos(ringAngleX);
        const sinX = Math.sin(ringAngleX);
        const y1 = y * cosX - z * sinX;
        const z1 = z * cosX + y * sinX;

        // Rotate Y
        const cosY = Math.cos(ringAngleY);
        const sinY = Math.sin(ringAngleY);
        const x2 = x * cosY + z1 * sinY;
        const z2 = z1 * cosY - x * sinY;

        // Perspective
        const scale = 140 / (140 + z2);
        const px = x2 * scale;
        const py = y1 * scale;

        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.closePath();
      ctx.strokeStyle = strokeColor;
      ctx.lineWidth = lineW;
      ctx.stroke();
      ctx.restore();
    };

    const render = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.scale(2, 2);

      // Auto rotation + interactive tilt
      angleX += 0.012 * speed + (targetAngleX - angleX) * 0.05;
      angleY += 0.018 * speed + (targetAngleY - angleY) * 0.05;
      angleZ += 0.009 * speed;

      // Ring 1 (Outer)
      drawRing(size * 0.44, angleX, angleY, `${color}bb`, 1.5);

      // Ring 2 (Middle)
      drawRing(size * 0.35, angleY * 1.2, angleZ * 1.4, '#38bdf8cc', 1.2);

      // Ring 3 (Inner)
      drawRing(size * 0.25, angleZ * 1.5, angleX * 1.3, '#c084fcee', 1.0);

      // Pulsing Core Sphere in the center
      const pulse = 1 + Math.sin(Date.now() * 0.005) * 0.15;
      ctx.save();
      ctx.translate(center, center);
      ctx.beginPath();
      ctx.arc(0, 0, size * 0.08 * pulse, 0, Math.PI * 2);
      ctx.fillStyle = '#6366f1';
      ctx.shadowBlur = 12;
      ctx.shadowColor = '#818cf8';
      ctx.fill();
      ctx.restore();

      ctx.setTransform(1, 0, 0, 1, 0, 0); // reset scale
      animId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animId);
      if (interactive) {
        canvas.removeEventListener('mousemove', handleMouseMove);
      }
    };
  }, [size, color, speed, interactive]);

  return (
    <canvas
      ref={canvasRef}
      style={{ width: size, height: size }}
      className="inline-block cursor-pointer drop-shadow-[0_0_12px_rgba(99,102,241,0.5)] transition-transform hover:scale-110"
    />
  );
};

