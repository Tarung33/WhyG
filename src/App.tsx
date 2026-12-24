import React, { useEffect, useState, lazy, Suspense } from "react";
import { Sun, Moon, Menu, X } from "lucide-react";
import { useTheme } from "./hooks/useTheme";
import Hero from "./Engine";
import { pages, nav, settings } from "./studio";
import { Services, Discovery, Industries, Work } from "./Explore";
import { Company, Labs, Process, Ownership } from "./Story";
const Contact = lazy(() => import("./Brief"));
const path = location.pathname.replace(/\/$/, "") || "/";
const [, root, slug] = path.split("/");
const page = pages.find((p) => p.path === path);
class Boundary extends React.Component<React.PropsWithChildren> {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  render() {
    return this.state.failed ? (
      <section>
        Something interrupted this page. <a href="/">Return home</a>
      </section>
    ) : (
      this.props.children
    );
  }
}
function Header() {
  const { theme, toggleTheme } = useTheme();
  const [open, menu] = useState(false);
  useEffect(() => {
    const scroll = () =>
      document.body.classList.toggle("scrolled", scrollY > 20);
    const esc = (e: KeyboardEvent) => {
      if (e.key === "Escape") menu(false);
    };
    scroll();
    window.addEventListener("scroll", scroll);
    window.addEventListener("keydown", esc);
    return () => {
      window.removeEventListener("scroll", scroll);
      window.removeEventListener("keydown", esc);
    };
  }, []);
  return (
    <header className={open ? "open" : ""}>
      <a className="brand" href="/" title="Why stop asking?">
        <img src="/mark.webp" alt="" />
        WhyG
      </a>
      <button
        className="mobile"
        aria-label="Navigation"
        aria-expanded={open}
        onClick={() => menu(!open)}
      >
        {open ? <X /> : <Menu />}
      </button>
      <nav>
        {nav.map((n) => (
          <a
            key={n}
            aria-current={
              (root || "home") === n.toLowerCase() ? "page" : undefined
            }
            href={n === "Home" ? "/" : "/" + n.toLowerCase()}
          >
            {n}
          </a>
        ))}
      </nav>
      <button aria-label="Switch theme" onClick={toggleTheme}>
        {theme === "dark" ? <Sun size={19} /> : <Moon size={19} />}
      </button>
      <a
        className="cta"
        href="/contact"
        onPointerMove={(e) => {
          if (e.pointerType === "mouse")
            e.currentTarget.style.translate =
              (e.clientX -
                e.currentTarget.getBoundingClientRect().left -
                e.currentTarget.offsetWidth / 2) *
                0.09 +
              "px";
        }}
        onPointerLeave={(e) => (e.currentTarget.style.translate = "")}
      >
        Start a Project ↗
      </a>
    </header>
  );
}
function Route() {
  if (!page)
    return (
      <section>
        <small>404</small>
        <h1>Why are you here?</h1>
        <p>An excellent question. Unfortunately, this page doesn't exist.</p>
        <a className="cta" href="/">
          Take me somewhere useful
        </a>
      </section>
    );
  switch (root) {
    case "":
      return (
        <>
          <Hero />
          <Discovery />
          <Services />
          <Industries />
          <Work />
          <Process />
          <Ownership />
          <Company />
          <Labs />
        </>
      );
    case "services":
      return <Services slug={slug} />;
    case "industries":
      return <Industries slug={slug} />;
    case "work":
      return <Work slug={slug} />;
    case "company":
      return (
        <>
          <Company />
          <Process />
          <Ownership />
        </>
      );
    case "labs":
      return <Labs />;
    case "contact":
      return <Contact />;
    default:
      return (
        <section>
          <h1>{page.name}</h1>
          <p>
            {root === "terms"
              ? "The demos use fictional data. They do not place orders, take payments or reserve rooms. Project scope, price, ownership and support are agreed in writing before work begins."
              : "Your theme and intro preference stay in your browser. When you submit a brief, we use its details to respond to your request through our email provider. WhatsApp links open a draft with your brief. Please leave sensitive information out."}
          </p>
          <a href="/contact">Contact WhyG ↗</a>
        </section>
      );
  }
}
export default function App() {
  return (
    <>
      <a className="skip" href="#main">
        Skip to content
      </a>
      <Header />
      <main id="main">
        {root && page && (
          <>
            {" "}
            {root !== "terms" && root !== "privacy" && (
              <h1 className="sr">{page.name}</h1>
            )}
            <div className="crumb">
              <a href="/">Home</a> /{" "}
              {slug && (
                <>
                  <a href={"/" + root}>{root}</a> /{" "}
                </>
              )}
              {page.name}
            </div>
          </>
        )}
        <Boundary>
          <Suspense fallback={<p>Preparing your brief…</p>}>
            <Route />
          </Suspense>
        </Boundary>
      </main>
      <footer>
        <small>Still here?</small>
        <h2>Maybe we should build something together.</h2>
        <a className="cta" href="/contact">
          Start a Project ↗
        </a>
        <div className="row">
          <a href="/privacy">Privacy</a>
          <a href="/terms">Terms</a>
          {Object.entries(settings.social).map(([name, url]) => (
            <a key={name} href={String(url)}>
              {name}
            </a>
          ))}
          <a href="#main">Back to the beginning ↑</a>
        </div>
      </footer>
    </>
  );
}
