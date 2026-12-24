import { useState, useEffect, useRef } from "react";
import { settings } from "./studio";
const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
function Engine() {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const c = ref.current!,
      g = c.getContext("2d");
    if (!g) return;
    const mask = document.createElement("canvas");
    mask.width = mask.height = 500;
    const m = mask.getContext("2d")!;
    m.lineWidth = 87;
    m.lineCap = "butt";
    m.beginPath();
    m.moveTo(113, 154);
    m.bezierCurveTo(119, -4, 390, 1, 384, 151);
    m.bezierCurveTo(381, 246, 247, 228, 247, 338);
    m.stroke();
    m.beginPath();
    m.arc(247, 421, 46, 0, Math.PI * 2);
    m.fill();
    const data = m.getImageData(0, 0, 500, 500).data;
    const dots: { x: number; y: number; a: number; b: number; r: number }[] =
      [];
    for (let y = 0; y < 500; y += innerWidth < 600 ? 8 : 5)
      for (let x = 0; x < 500; x += 5) {
        if (!data[(500 * y + x) * 4 + 3]) continue;
        const t = Math.random() * 4,
          k = Math.floor(t),
          u = t - k;
        dots.push({
          x,
          y,
          a: k === 0 ? 55 : k === 1 ? 445 : 55 + 390 * u,
          b:
            k === 0 || k === 1
              ? 98 + 304 * u
              : k === 2
                ? 402
                : Math.random() < 0.5
                  ? 98
                  : 159,
          r: Math.random() * 2 + 0.65,
        });
      }
    let px = -900,
      py = -900,
      f = 0,
      progress = 0,
      live = false;
    function pointer(e: PointerEvent) {
      const b = c.getBoundingClientRect();
      px = ((e.clientX - b.left) * 500) / b.width;
      py = ((e.clientY - b.top) * 500) / b.height;
    }
    function leave() {
      px = py = -900;
    }
    function draw(ms: number) {
      const t = reduced ? 0 : ms / 1200;
      progress +=
        (Math.min(1, scrollY / (innerHeight * 0.56)) - progress) * 0.08;
      g!.clearRect(0, 0, 1000, 1000);
      const dark = document.documentElement.classList.contains("dark");
      for (const d of dots) {
        const x = d.x + (d.a - d.x) * progress,
          y = d.y + (d.b - d.y) * progress;
        const force = Math.max(0, 1 - Math.hypot(x - px, y - py) / 95);
        g!.fillStyle =
          d.y > 366 || d.r > 2.25 ? "#C89B3C" : dark ? "#F5F3EE" : "#171717";
        g!.globalAlpha = 0.63 + 0.33 * Math.sin(d.x * 0.03 + t + d.y * 0.016);
        g!.beginPath();
        g!.arc(
          x * 2 + (x - px) * force + 6 * Math.sin(t + d.y / 34),
          y * 2 + (y - py) * force + 5 * Math.cos(t + d.x / 36),
          d.r * 1.84,
          0,
          7,
        );
        g!.fill();
      }
      if (live && !reduced) f = requestAnimationFrame(draw);
    }
    const io = new IntersectionObserver(([e]) => {
      live = e.isIntersecting;
      cancelAnimationFrame(f);
      if (live) draw(performance.now());
    });
    io.observe(c);
    c.onpointermove = pointer;
    c.onpointerleave = leave;
    const mo = new MutationObserver(() => {
      if (reduced) draw(0);
    });
    mo.observe(document.documentElement, { attributes: true });
    return () => {
      mo.disconnect();
      io.disconnect();
      cancelAnimationFrame(f);
    };
  }, []);
  return (
    <div className="engine" aria-hidden="true">
      <canvas ref={ref} width="1000" height="1000" />
      <span>+ </span>
      <span>+</span>
      <small>FIG. 01　/　QUESTION ENGINE</small>
    </div>
  );
}
export default function Hero() {
  const [intro, show] = useState(() => {
    try {
      return settings.intro && !reduced && !sessionStorage.getItem("intro");
    } catch {
      return false;
    }
  });
  useEffect(() => {
    if (!intro) return;
    try {
      sessionStorage.setItem("intro", "1");
    } catch {}
    const id = setTimeout(() => show(false), 1800);
    return () => clearTimeout(id);
  }, [intro]);
  return (
    <section className="hero">
      {intro && (
        <div className="intro" aria-hidden="false">
          {["•", "?", "WHY?", "WHY NOT?", "WhyG."].map((v, i) => (
            <strong key={v} style={{ animationDelay: i * 0.34 + "s" }}>
              {i === 4 && <img width="58" src="/mark.webp" alt="" />}
              {v}
            </strong>
          ))}
          <button onClick={() => show(false)}>Skip ↗</button>
        </div>
      )}
      <div className="lead">
        <small>
          <i /> Independent creative technology studio
        </small>
        <h1>
          Question
          <br />
          {[..."Everything"].map((l, i) => (
            <span key={i} style={{ animationDelay: i * 35 + "ms" }}>
              {l}
            </span>
          ))}
          <button
            className="dot"
            aria-label="Every solution starts with a question"
          >
            .
          </button>
        </h1>
        <p>
          We design websites, build software and create digital experiences that
          make businesses work better.
        </p>
        <div className="row">
          <a className="cta" href="/contact">
            Start a Project ↗
          </a>
          <a href="#work">Explore Our Work ↓</a>
        </div>
      </div>
      <Engine />
      <div className="baseline">
        <span>Based in {settings.city}. Building beyond boundaries.</span>
        <small>Build what matters.</small>
      </div>
    </section>
  );
}
