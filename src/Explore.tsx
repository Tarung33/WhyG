import { useState } from "react";
import { Demo, Photo } from "./Demo";
import { services, industries, projects, problems, enquiry } from "./studio";
export function Services({ slug }: { slug?: string }) {
  const [active, set] = useState(0);
  const id = slug ? services.findIndex((s) => s.slug === slug) : active,
    s = services[id];
  return (
    <section>
      {!slug && <a href="/playground">Break the ordinary · Playground ↗</a>}
      <small>Services / 11</small>
      <h2>
        {slug ? (
          s.name
        ) : (
          <>
            Good questions.
            <br />
            Better solutions.
          </>
        )}
      </h2>
      {!slug && (
        <p>
          From your first website to the systems that run your business, we
          build around what you actually need.
        </p>
      )}
      <div className="split">
        <div>
          {slug ? (
            <>
              <h3>{s.question}</h3>
              {s.items.map((l) => (
                <div className="line" key={l}>
                  {l}
                </div>
              ))}
              <a className="cta" href={enquiry([id])}>
                Start a Project ↗
              </a>
            </>
          ) : (
            services.map((v, i) => (
              <div key={v.slug}>
                {[0, 4, 8].includes(i) && (
                  <small>
                    {
                      [
                        "Design & development",
                        "Digital presence",
                        "Creative & interactive",
                      ][i / 4]
                    }
                  </small>
                )}
                <button
                  className="line"
                  aria-pressed={active === i}
                  onClick={() => {
                    set(i);
                    if (innerWidth <= 760)
                      document.querySelector("#preview")?.scrollIntoView();
                  }}
                >
                  {v.name} <span>↘</span>
                </button>
              </div>
            ))
          )}
        </div>
        <div className="sticky" key={id} id="preview">
          {!slug && <h3>{s.question}</h3>}
          <Demo id={id} />
          {s.request && <small>Available on request</small>}
          <a href={slug ? "/services" : "/services/" + s.slug}>
            {slug ? "All services" : s.name} ↗
          </a>
        </div>
      </div>
    </section>
  );
}
const matches = [
  [4, 5, 0],
  [0, 7],
  [0, 2, 3, 5],
  [3],
  [1, 3],
  [8, 10],
  [6, 9],
  [1],
  [10],
  [0, 1],
];
const why = [
  "What do people see when they search nearby?",
  "What has changed since your last redesign?",
  "Why should every customer have to go through someone else to reach you?",
  "Where do customers pause at checkout?",
  "Could every order live in one place?",
  "What changes most often on your menu?",
  "What would your audience like to see each week?",
  "Which task would you hand over first?",
  "What should people see before they visit?",
  "What could we test with a small prototype?",
];
function Links({ ids }: { ids: number[] }) {
  return (
    <>
      {ids.map((i) => (
        <a className="line" href={"/services/" + services[i].slug} key={i}>
          {services[i].name} ↗
        </a>
      ))}
    </>
  );
}
export function Discovery() {
  const [selected, set] = useState<number[]>([]);
  const ids = Array.from(new Set(selected.flatMap((i) => matches[i])));
  return (
    <section>
      <small>Start here</small>
      <h2>
        What’s getting
        <br />
        in your way?
      </h2>
      <p>Start with the problem. We'll figure out the technology.</p>
      <div className="split">
        <div>
          {problems.map((p, i) => (
            <button
              key={p}
              className="line"
              aria-pressed={selected.includes(i)}
              onClick={() =>
                set(
                  selected.includes(i)
                    ? selected.filter((v) => v !== i)
                    : [...selected, i],
                )
              }
            >
              {p} <span>{selected.includes(i) ? "−" : "+"}</span>
            </button>
          ))}
        </div>
        <aside aria-live="polite" className="sticky">
          {selected.length ? (
            <div key={selected.join()}>
              <small>Why?</small>
              <h3>{why[selected[selected.length - 1]]}</h3>
              <Links ids={ids} />
              <a
                className="cta"
                href={enquiry(
                  ids,
                  "",
                  selected.map((i) => problems[i]),
                )}
              >
                Let's solve this ↗
              </a>
            </div>
          ) : (
            <>
              <small>01 / Select one or more</small>
              <h3>What would make tomorrow easier?</h3>
            </>
          )}
        </aside>
      </div>
    </section>
  );
}
export function Industries({ slug }: { slug?: string }) {
  const i = industries.find((x) => x.slug === slug);
  return (
    <section>
      <small>Industries</small>
      {i ? (
        <>
          <h2>{i.name}</h2>
          <div className="split">
            <Photo id={i.photo} />
            <div>
              <p>{i.copy}</p>
              <Links ids={i.ids} />
              <p>
                <a href={"/work/" + projects[i.project].slug}>
                  Try a related concept · {projects[i.project].name} ↗
                </a>
              </p>
              <a className="cta" href={enquiry(i.ids, i.name)}>
                Plan my project ↗
              </a>
            </div>
          </div>
        </>
      ) : (
        <>
          <h2>
            Different businesses.
            <br />
            Different questions.
          </h2>
          <div className="industries">
            {industries.map((v) => (
              <a key={v.slug} href={"/industries/" + v.slug}>
                <Photo id={v.photo} />
                <strong>{v.name} ↗</strong>
              </a>
            ))}
          </div>
        </>
      )}
    </section>
  );
}
export function Work({ slug }: { slug?: string }) {
  const id = projects.findIndex((x) => x.slug === slug),
    p = projects[id];
  return (
    <section id="work">
      <small>Work / Concept projects</small>
      {p ? (
        <>
          <h2>{p.type}</h2>
          <p>{p.copy}</p>
          <article className={"concept c" + id}>
            <Photo id={p.photo} />
            <div>
              <small>Concept project · {p.type}</small>
              <h3>{p.name}</h3>
              <Demo concept id={[2, 8, 11, 12][id]} />
            </div>
          </article>
          <a
            className="cta"
            href={enquiry(p.ids, "", [], "Inspired by " + p.name)}
          >
            Want something like this? Let's talk ↗
          </a>
        </>
      ) : (
        <>
          <h2>
            Enough about us.
            <br />
            See what we can build.
          </h2>
          <div className="gallery">
            {projects.map((v, i) => (
              <a href={"/work/" + v.slug} key={i}>
                <Photo id={v.photo} />
                <small>
                  0{i + 1} / Concept project · {v.type}
                </small>
                <h3>{v.name} ↗</h3>
              </a>
            ))}
          </div>
        </>
      )}
    </section>
  );
}
