import { useEffect, useState, useRef } from "react";
import {
  ArrowLeft,
  ArrowRight,
  ArrowDown,
  ArrowUpRight,
  MoveHorizontal,
} from "lucide-react";
import "./gallery.css";
const scenes = [
  [
    "The question",
    "Explore",
    "We build websites, software and digital experiences for businesses that refuse to stay ordinary.",
    "Go straight to business",
    "/services",
  ],
  [
    "Third Pour",
    "The café",
    "What if your menu changed as often as your specials? Build a sample order from the counter.",
    "Open the digital menu",
    "/services/qr-digital-menu",
  ],
  [
    "Underleaf",
    "The retreat",
    "Turn a late-night search into a morning in the hills. Pick a room, a date and a view.",
    "Try a reservation",
    "/work/underleaf",
  ],
  [
    "Operations",
    "The engine",
    "What did we sell? What needs restocking? Run a coffee business for a minute.",
    "Use the dashboard",
    "/services/custom-admin-dashboard",
  ],
  [
    "Image lab",
    "The studio",
    "Change the light, the subject and the story. Then see how a whole website changes.",
    "Break the ordinary",
    "/playground",
  ],
  [
    "WhyG Labs",
    "Unfinished",
    "Some questions take longer. Ours is still taking shape.",
    "Visit the lab",
    "/labs",
  ],
  [
    "Your question",
    "When can we start?",
    "Tell us what you want to build. Leave with a brief you can keep.",
    "Build your what if",
    "/start-project",
  ],
];
const reduce = matchMedia("(prefers-reduced-motion: reduce)");
function intro() {
  try {
    return (
      !reduce.matches &&
      !sessionStorage.getItem("whyg-opening") &&
      !location.hash
    );
  } catch {
    return false;
  }
}
export default function Engine() {
  const [i, set] = useState(0),
    [opening, show] = useState(intro),
    [secret, toggle] = useState(false),
    [taps, tap] = useState(0);
  const ref = useRef<HTMLDivElement>(null),
    cv = useRef<HTMLCanvasElement>(null),
    drag = useRef({ x: 0, angle: 0, held: false });
  function jump(n: number) {
    if (n < 0 || n >= scenes.length) return;
    show(false);
    window.scrollTo({
      top:
        ref.current!.offsetTop +
        (n * (ref.current!.offsetHeight - innerHeight)) / 6,
      behavior: reduce.matches ? "instant" : "smooth",
    });
  }
  useEffect(() => {
    let slowFrames = 0;
    let closed = false,
      frame = 0,
      last = -100,
      pos = 0,
      angle = 0,
      model: ReturnType<typeof import("./Sculpture").mount> | undefined,
      keys = "";
    const canvas = cv.current!,
      stage = ref.current!,
      art = canvas.parentElement!;
    try {
      sessionStorage.setItem("whyg-opening", "1");
    } catch {}
    const timer = setTimeout(() => show(false), 2400);
    const progress = () =>
      Math.max(
        0,
        Math.min(
          6,
          (-stage.getBoundingClientRect().top * 6) /
            Math.max(1, stage.offsetHeight - innerHeight),
        ),
      );
    function sync() {
      set(Math.round(progress()));
      if (scrollY > 10) show(false);
    }
    function key(e: KeyboardEvent) {
      if ((e.target as Element).closest("input,textarea,select,button,a"))
        return;
      keys = (keys + e.key.toLowerCase()).slice(-3);
      if (keys === "why") toggle((s) => !s);
      if (["ArrowRight", "ArrowLeft"].includes(e.key))
        jump(Math.round(progress()) + (e.key === "ArrowRight" ? 1 : -1));
      if (e.key === "Escape") show(false);
    }
    function draw(t: number) {
      if (closed || !model) return;
      frame = requestAnimationFrame(draw);
      if (
        document.hidden ||
        stage.getBoundingClientRect().bottom <= 0 ||
        t - last < (innerWidth < 800 ? 32 : 15)
      )
        return;
      if (last > 0 && t - last > 125) slowFrames++;
      else slowFrames = 0;
      if (slowFrames >= 12) {
        lost();
        model.dispose();
        model = undefined;
        return;
      }
      last = t;
      pos += (progress() - pos) * 0.18;
      angle += (drag.current.angle - angle) * 0.12;
      model.draw(
        pos,
        angle,
        document.documentElement.classList.contains("dark"),
        t,
      );
      art.classList.add("live");
    }
    const lost = () => {
      cancelAnimationFrame(frame);
      art.classList.remove("live");
    };
    canvas.addEventListener("webglcontextlost", lost);
    sync();
    pos = progress();
    if (
      !location.search.includes("static=1") &&
      !reduce.matches &&
      navigator.hardwareConcurrency > 2 &&
      !(navigator as any).connection?.saveData
    ) {
      import("./Sculpture")
        .then(({ mount }) => {
          if (!closed) {
            model = mount(
              canvas,
              innerWidth < 800 || navigator.hardwareConcurrency < 6,
            );
            draw(performance.now());
          }
        })
        .catch(lost);
    }
    addEventListener("scroll", sync);
    addEventListener("resize", sync);
    addEventListener("keydown", key);
    return () => {
      closed = true;
      clearTimeout(timer);
      lost();
      model?.dispose();
      canvas.removeEventListener("webglcontextlost", lost);
      removeEventListener("scroll", sync);
      removeEventListener("resize", sync);
      removeEventListener("keydown", key);
    };
  }, []);
  const [name, title, copy, action, url] = scenes[i];
  return (
    <div ref={ref} className={"journey " + (secret ? "xray" : "")}>
      <div className={"theatre " + (i ? "detail" : "")}>
        <div className="dial" aria-hidden="true">
          <div />
        </div>
        <div
          className="art"
          onPointerDown={(e) => {
            drag.current.held = true;
            drag.current.x = e.clientX;
            e.currentTarget.setPointerCapture(e.pointerId);
          }}
          onPointerMove={(e) => {
            if (drag.current.held)
              drag.current.angle = Math.max(
                -0.92,
                Math.min(0.92, (e.clientX - drag.current.x) * 0.006),
              );
          }}
          onPointerCancel={() => {
            drag.current.held = false;
            drag.current.angle = 0;
          }}
          onPointerUp={(e) => {
            const delta = e.clientX - drag.current.x;
            drag.current.held = false;
            drag.current.angle = 0;
            if (Math.abs(delta) > 52) jump(i + (delta < 0 ? 1 : -1));
            else if (Math.abs(delta) < 6 && !i) {
              if (e.nativeEvent.offsetY > e.currentTarget.clientHeight * 0.74)
                tap((t) => t + 1);
              else jump(1);
            }
          }}
        >
          <div
            className="still"
            key={i}
            style={{ backgroundImage: "url(/dark" + i + ".webp)" }}
          >
            <div style={{ backgroundImage: "url(/light" + i + ".webp)" }} />
          </div>
          <canvas
            ref={cv}
            aria-label="A mechanical gold question mark containing miniature buildings"
          />
        </div>
        {!i ? (
          <>
            <h1 className="statement">
              <span>Question</span>{" "}
              <span>
                Everything<em>.</em>
              </span>
            </h1>
            <div className="exhibit">
              <i /> WhyG &nbsp; / &nbsp; Creative technology
            </div>
            <div className="aside">
              <p>{copy}</p>
              <a href={url}>
                {action} <ArrowUpRight size={16} />
              </a>
            </div>
            <button className="tour" onClick={() => jump(1)}>
              Explore <ArrowDown size={16} />
            </button>
            {taps >= 3 && (
              <button className="easter" onClick={() => tap(0)}>
                You really do question everything. ×
              </button>
            )}
          </>
        ) : (
          <div key={i} className="sceneCopy">
            <small>
              0{i + 1}　/　{name}
            </small>
            <h1>{title}</h1>
            <p>{copy}</p>
            <a className="cta" href={url}>
              {action} ↗
            </a>
            {i === 4 && (
              <a href="/services/photography">Try the lighting desk ↗</a>
            )}
          </div>
        )}
        <div className="rail">
          <div>
            <button
              aria-label="Previous scene"
              disabled={!i}
              onClick={() => jump(i - 1)}
            >
              <ArrowLeft />
            </button>
            <button
              aria-label="Next scene"
              onClick={() => jump(i === 6 ? 0 : i + 1)}
            >
              <ArrowRight />
            </button>
            <b>0{i + 1}　/　07</b>
          </div>
          <div className="ticks">
            {scenes.map(([label], j) => (
              <button
                key={label}
                title={label}
                aria-label={label}
                aria-current={i === j ? "step" : undefined}
                onClick={() => jump(j)}
              />
            ))}
          </div>
          <span>
            <MoveHorizontal size={16} /> Drag to discover　·　Scroll to explore
          </span>
        </div>
        {opening && (
          <div className="overture">
            <svg viewBox="0 0 200 260">
              <path d="M100 170 C100 120 170 134 170 78 C170 -9 30 -9 30 78" />
            </svg>
            <div />
            <strong>Everything starts with a question.</strong>
            <strong>What’s yours?</strong>
            <button onClick={() => show(false)}>Skip intro ↗</button>
          </div>
        )}
      </div>
    </div>
  );
}
