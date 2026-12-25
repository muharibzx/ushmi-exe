import { useEffect, useRef } from 'react';

interface Particle {
  x: number;
  y: number;
  r: number;
  alpha: number;
  vx: number;
  vy: number;
  phase: number;
  kind: 'mote' | 'star' | 'heart';
}

interface TapRipple {
  x: number;
  y: number;
  radius: number;
  alpha: number;
}

function drawFourPointStar(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  size: number,
  fill: string
) {
  ctx.save();
  ctx.translate(x, y);
  ctx.fillStyle = fill;
  ctx.beginPath();
  ctx.moveTo(0, -size * 1.9);
  ctx.quadraticCurveTo(0, 0, size * 1.9, 0);
  ctx.quadraticCurveTo(0, 0, 0, size * 1.9);
  ctx.quadraticCurveTo(0, 0, -size * 1.9, 0);
  ctx.quadraticCurveTo(0, 0, 0, -size * 1.9);
  ctx.closePath();
  ctx.fill();
  ctx.restore();
}

function drawMinimalHeart(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  size: number,
  stroke: string
) {
  ctx.save();
  ctx.translate(x, y);
  ctx.strokeStyle = stroke;
  ctx.lineWidth = 0.9;
  const s = size * 0.65;
  ctx.beginPath();
  ctx.moveTo(0, s);
  ctx.bezierCurveTo(-s * 1.4, -s * 0.2, -s * 0.9, -s * 1.45, 0, -s * 0.45);
  ctx.bezierCurveTo(s * 0.9, -s * 1.45, s * 1.4, -s * 0.2, 0, s);
  ctx.closePath();
  ctx.stroke();
  ctx.restore();
}

export function StarfieldCanvas() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const ripplesRef = useRef<TapRipple[]>([]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let width = window.innerWidth;
    let height = window.innerHeight;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    const count = Math.min(54, Math.max(26, Math.floor((width * height) / 28000)));
    const particles: Particle[] = Array.from({ length: count }, (_, i) => ({
      x: (((i * 197 + 43) % 1000) / 1000) * width,
      y: (((i * 331 + 79) % 1000) / 1000) * height,
      r: i % 3 === 0 ? 2.1 : i % 2 === 0 ? 1.5 : 1.1,
      alpha: 0.22 + (i % 4) * 0.08,
      vx: ((i % 7) - 3) * 0.035,
      vy: -0.04 - (i % 4) * 0.015,
      phase: i * 0.85,
      kind: i % 9 === 0 ? 'heart' : i % 3 === 0 ? 'star' : 'mote',
    }));

    const onPointerDown = (e: PointerEvent) => {
      if (prefersReduced) return;
      ripplesRef.current.push({
        x: e.clientX,
        y: e.clientY,
        radius: 6,
        alpha: 0.35,
      });
    };

    window.addEventListener('resize', resize);
    window.addEventListener('pointerdown', onPointerDown, { passive: true });

    let rafId = 0;
    let tick = 0;
    let lastDraw = 0;

    const draw = (now = 0) => {
      if (!prefersReduced) {
        rafId = window.requestAnimationFrame(draw);
        if (now - lastDraw < 34) return;
        lastDraw = now;
      }
      tick += 0.028;
      ctx.clearRect(0, 0, width, height);

      // Soft warm champagne top glow
      const topGlow = ctx.createRadialGradient(
        width * 0.5,
        height * 0.14,
        15,
        width * 0.5,
        height * 0.22,
        Math.max(width, height) * 0.55
      );
      topGlow.addColorStop(0, 'rgba(197, 167, 123, 0.14)');
      topGlow.addColorStop(0.55, 'rgba(239, 229, 233, 0.14)');
      topGlow.addColorStop(1, 'rgba(247, 242, 236, 0)');
      ctx.fillStyle = topGlow;
      ctx.fillRect(0, 0, width, height);

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        if (!prefersReduced) {
          p.x = (p.x + p.vx + width) % width;
          p.y = (p.y + p.vy + height) % height;
        }
        const shimmer = prefersReduced
          ? p.alpha
          : p.alpha * (0.65 + 0.35 * Math.sin(tick * 1.2 + p.phase));

        if (p.kind === 'star') {
          drawFourPointStar(
            ctx,
            p.x,
            p.y,
            p.r,
            `rgba(197, 167, 123, ${(shimmer * 1.15).toFixed(3)})`
          );
        } else if (p.kind === 'heart') {
          drawMinimalHeart(
            ctx,
            p.x,
            p.y,
            p.r * 2.5,
            `rgba(181, 139, 154, ${(shimmer * 1.2).toFixed(3)})`
          );
        } else {
          ctx.fillStyle =
            i % 2 === 0
              ? `rgba(197, 167, 123, ${shimmer.toFixed(3)})`
              : `rgba(181, 139, 154, ${shimmer.toFixed(3)})`;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      if (!prefersReduced && ripplesRef.current.length > 0) {
        for (let i = ripplesRef.current.length - 1; i >= 0; i--) {
          const rp = ripplesRef.current[i];
          rp.radius += 2.6;
          rp.alpha -= 0.02;
          if (rp.alpha <= 0) {
            ripplesRef.current.splice(i, 1);
            continue;
          }
          ctx.strokeStyle = `rgba(197, 167, 123, ${rp.alpha.toFixed(3)})`;
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.arc(rp.x, rp.y, rp.radius, 0, Math.PI * 2);
          ctx.stroke();
        }
      }
    };

    draw(0);

    return () => {
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointerdown', onPointerDown);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <>
      {/* Ambient blurred Ethereal Romance radial shapes (zero CSS filter overhead) */}
      <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
        <div
          className="absolute -top-28 -left-28 h-[28rem] w-[28rem] rounded-full opacity-75"
          style={{ background: 'radial-gradient(circle, rgba(233,217,208,0.85) 0%, transparent 70%)' }}
        />
        <div
          className="absolute top-1/3 -right-28 h-[32rem] w-[32rem] rounded-full opacity-70"
          style={{
            background: 'radial-gradient(circle, rgba(239,229,233,0.9) 0%, transparent 70%)',
          }}
        />
        <div
          className="absolute -bottom-24 left-1/3 h-96 w-96 rounded-full opacity-60"
          style={{ background: 'radial-gradient(circle, rgba(197,167,123,0.24) 0%, transparent 70%)' }}
        />
      </div>
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0"
      />
    </>
  );
}
