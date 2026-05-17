import { useEffect, useRef } from "react";

type Star = { x: number; y: number; z: number; size: number; speed: number };

export function CosmicBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let frame = 0;
    let stars: Star[] = [];
    let width = 0;
    let height = 0;

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width;
      canvas.height = height;
      const count = Math.floor((width * height) / 9000);
      stars = Array.from({ length: count }, () => ({
        x: Math.random() * width - width / 2,
        y: Math.random() * height - height / 2,
        z: Math.random() * width,
        size: Math.random() * 1.8 + 0.2,
        speed: Math.random() * 0.6 + 0.2,
      }));
    };

    const draw = () => {
      ctx.fillStyle = "rgba(5, 3, 18, 0.35)";
      ctx.fillRect(0, 0, width, height);

      const cx = width / 2;
      const cy = height / 2;

      for (const star of stars) {
        star.z -= star.speed * 2;
        if (star.z <= 0) {
          star.x = Math.random() * width - width / 2;
          star.y = Math.random() * height - height / 2;
          star.z = width;
        }
        const k = 128 / star.z;
        const px = star.x * k + cx;
        const py = star.y * k + cy;
        const r = star.size * k * 0.04;
        const alpha = Math.min(1, (width - star.z) / width);
        ctx.beginPath();
        ctx.fillStyle = `rgba(196, 181, 253, ${alpha})`;
        ctx.arc(px, py, r, 0, Math.PI * 2);
        ctx.fill();
      }

      frame = requestAnimationFrame(draw);
    };

    resize();
    draw();
    window.addEventListener("resize", resize);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return <canvas ref={canvasRef} className="cosmic-canvas" aria-hidden />;
}
