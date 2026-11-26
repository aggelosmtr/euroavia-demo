import { useEffect, useRef } from "react";

/** Full-screen warp starfield. Speed rises with scroll velocity; mouse steers the vanishing point. */
export function Starfield() {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const c = ref.current!;
    const ctx = c.getContext("2d")!;
    let w = 0, h = 0, raf = 0;
    const N = 900;
    const stars = Array.from({ length: N }, () => ({ x: (Math.random() - 0.5) * 2, y: (Math.random() - 0.5) * 2, z: Math.random(), pz: 0 }));
    let speed = 0.0018, target = 0.0018, lastY = window.scrollY;
    const mouse = { x: 0, y: 0, cx: 0, cy: 0 };
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const resize = () => {
      const d = Math.min(window.devicePixelRatio, 2);
      w = c.width = innerWidth * d; h = c.height = innerHeight * d;
      c.style.width = innerWidth + "px"; c.style.height = innerHeight + "px";
    };
    const onScroll = () => { const dy = Math.abs(scrollY - lastY); lastY = scrollY; target = Math.min(0.0018 + dy * 0.00025, 0.03); };
    const onMove = (e: MouseEvent) => { mouse.x = (e.clientX / innerWidth - 0.5) * 0.3; mouse.y = (e.clientY / innerHeight - 0.5) * 0.3; };
    resize();
    addEventListener("resize", resize); addEventListener("scroll", onScroll, { passive: true }); addEventListener("mousemove", onMove);
    const tick = () => {
      speed += (target - speed) * 0.06; target += (0.0018 - target) * 0.04;
      mouse.cx += (mouse.x - mouse.cx) * 0.05; mouse.cy += (mouse.y - mouse.cy) * 0.05;
      ctx.fillStyle = "rgba(8,12,28,0.35)"; ctx.fillRect(0, 0, w, h);
      const cx = w / 2 - mouse.cx * w, cy = h / 2 - mouse.cy * h, f = Math.max(w, h) * 0.5;
      for (const s of stars) {
        s.pz = s.z; s.z -= reduce ? 0 : speed;
        if (s.z <= 0.01) { s.x = (Math.random() - 0.5) * 2; s.y = (Math.random() - 0.5) * 2; s.z = 1; s.pz = 1; continue; }
        const sx = cx + (s.x / s.z) * f, sy = cy + (s.y / s.z) * f;
        const px = cx + (s.x / s.pz) * f, py = cy + (s.y / s.pz) * f;
        if (sx < 0 || sx > w || sy < 0 || sy > h) continue;
        const a = 1 - s.z;
        ctx.strokeStyle = s.x > 0.6 ? `rgba(255,170,90,${a})` : s.y > 0.7 ? `rgba(120,220,255,${a})` : `rgba(230,238,255,${a})`;
        ctx.lineWidth = a * 2.4;
        ctx.beginPath(); ctx.moveTo(px, py); ctx.lineTo(sx, sy); ctx.stroke();
      }
      raf = requestAnimationFrame(tick);
    };
    tick();
    return () => { cancelAnimationFrame(raf); removeEventListener("resize", resize); removeEventListener("scroll", onScroll); removeEventListener("mousemove", onMove); };
  }, []);
  return <canvas ref={ref} aria-hidden className="pointer-events-none fixed inset-0 -z-10 bg-void" />;
}
