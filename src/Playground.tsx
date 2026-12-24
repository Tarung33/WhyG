import { useState } from "react";
import { Photo } from "./Demo";
import { projects, enquiry } from "./studio";
export function Remix({ mini = false }: { mini?: boolean }) {
  const [pick, choose] = useState(1),
    [pct, slide] = useState(mini ? 100 : 0),
    [device, size] = useState(0),
    [built, build] = useState(!mini);
  const p = projects[pick],
    cta = [
      "Check availability",
      "See the menu",
      "Explore courses",
      "Shop coffee",
    ][pick];
  return (
    <div className="remix">
      <div className="choices">
        {["Homestay", "Café", "Education", "Coffee"]
          .slice(0, mini ? 4 : 3)
          .map((n, i) => (
            <button aria-pressed={pick === i} key={n} onClick={() => choose(i)}>
              {n}
            </button>
          ))}
      </div>
      {mini && (
        <div className="choices">
          {["Desktop", "Tablet", "Mobile"].map((n, i) => (
            <button key={n} aria-pressed={device === i} onClick={() => size(i)}>
              {n}
            </button>
          ))}
        </div>
      )}
      <div
        className="window"
        style={{ width: ["100%", "79%", "59%"][device] }}
        key={pick + "-" + built}
      >
        {!mini && (
          <div
            className="plain"
            style={{ visibility: pct === 100 ? "hidden" : "visible" }}
          >
            <b>Welcome to {p.name}</b>
            <hr />
            <a href={"/work/" + p.slug}>Home | {cta}</a>
            <p>{p.copy}</p>
            <Photo id={p.photo} />
          </div>
        )}
        {built && (
          <div
            className={"made c" + pick}
            style={{ clipPath: "inset(0 " + (100 - pct) + "% 0 0)" }}
            aria-hidden={pct === 0}
          >
            <Photo id={p.photo} />
            <div>
              <b>{p.name}</b>
              <strong>
                {
                  [
                    "Go where the signal fades.",
                    "Slow coffee. Fast city.",
                    "Learn by doing.",
                    "One estate. Two roasts.",
                  ][pick]
                }
              </strong>
              <a href={"/work/" + p.slug}>{cta} ↗</a>
            </div>
          </div>
        )}
        {pct > 0 && pct < 100 && (
          <div className="divider" style={{ left: pct + "%" }} />
        )}
      </div>
      {!mini && (
        <label>
          Original　 /　 Redesign　{pct}%
          <input
            type="range"
            value={pct}
            onChange={(e) => slide(+e.target.value)}
          />
        </label>
      )}
      <button
        className="solid"
        onClick={() => {
          build(true);
          slide(100);
        }}
      >
        {mini ? "Assemble website" : "MAKE IT WHYG"} ↗
      </button>{" "}
      <button
        onClick={() => {
          slide(mini ? 100 : 0);
          build(!mini);
        }}
      >
        Restart
      </button>
      {!mini && (
        <p>
          <a href={enquiry(p.ids, "", [], "Inspired by " + p.name)}>
            Imagine what we could do with yours. ↗
          </a>
        </p>
      )}
    </div>
  );
}
export default function Playground() {
  const [fall, drop] = useState(false);
  return (
    <section>
      <small>Playground　/　01</small>
      <h2>Break the ordinary.</h2>
      <Remix />
      <div className={"gravity " + (fall ? "fallen" : "")}>
        {Array.from("WhyG?").map((c, i) => (
          <span key={i} style={{ animationDelay: i * 0.084 + "s" }}>
            {c}
          </span>
        ))}
      </div>
      <button className="line" onClick={() => drop(!fall)}>
        {fall ? "Put everything back" : "The button we couldn’t justify"}
      </button>
    </section>
  );
}
