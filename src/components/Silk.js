import { useEffect, useRef } from "react";

const THREADS = 64;

// A ribbon of fine threads that twists slowly, like the S of the logo.
function draw(ctx, width, height, time) {
  ctx.clearRect(0, 0, width, height);
  for (let i = 0; i < THREADS; i++) {
    const mix = i / (THREADS - 1);
    const k = mix - 0.5;
    ctx.beginPath();
    for (let x = -20; x <= width + 20; x += 14) {
      const u = x / width;
      const twist =
        Math.sin(u * 4.2 + time) * 0.75 + Math.sin(u * 2.1 - time * 0.6) * 0.35;
      const y =
        height * (0.6 - 0.2 * u + 0.09 * Math.sin(u * 5 + time * 0.8)) +
        k * height * 0.42 * twist +
        k * k * 50 * Math.sin(u * 7 - time);
      ctx.lineTo(x, y);
    }
    // From orchid to pale lilac across the ribbon
    ctx.strokeStyle = `rgba(${203 + mix * 40}, ${100 + mix * 95}, ${
      246 - mix * 20
    }, ${0.16 + 0.34 * mix})`;
    ctx.stroke();
  }
}

function Silk() {
  const ref = useRef(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas.getContext("2d");
    if (!ctx) return undefined;

    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let frame = 0;
    let width = 0;
    let height = 0;

    const render = (ms) => {
      draw(ctx, width, height, 9 + (still ? 0 : ms / 5200));
      if (!still) frame = requestAnimationFrame(render);
    };

    const resize = new ResizeObserver(() => {
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      canvas.width = Math.round(width * ratio);
      canvas.height = Math.round(height * ratio);
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
      if (still) render(0);
    });
    resize.observe(canvas);

    // Only animate while the ribbon is on screen.
    const visible = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(frame);
      if (entry.isIntersecting) frame = requestAnimationFrame(render);
    });
    visible.observe(canvas);

    return () => {
      cancelAnimationFrame(frame);
      resize.disconnect();
      visible.disconnect();
    };
  }, []);

  return <canvas ref={ref} className="silk" aria-hidden="true" />;
}

export default Silk;
