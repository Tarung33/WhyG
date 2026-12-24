import { useState } from "react";
import { services, industries, problems, budgets } from "./studio";
const { VITE_EMAIL: email, VITE_WHATSAPP: wa } = import.meta.env;
const query = new URLSearchParams(location.search);
const initial = {
  intent: "Start a project",
  business: query.get("business") || "",
  goals: query.get("goals")?.split("|").filter(Boolean) || [],
  services:
    query
      .get("services")
      ?.split(",")
      .filter(Boolean)
      .map((i) => services[+i]?.name)
      .filter(Boolean) || [],
  website: "",
  budget: "",
  timeline: "",
  name: "",
  company: "",
  channel: "Email",
  contact: "",
  notes: query.get("notes") || "",
  trap: "",
};
const titles = [
  "What kind of business do you run?",
  "What are you trying to achieve?",
  "Which services interest you?",
  "Do you already have a website?",
  "What is your approximate budget?",
  "When would you like to get started?",
  "How can we reach you?",
  "Your project brief",
];
export default function Brief() {
  const [step, go] = useState(0),
    [d, set] = useState(initial),
    [msg, tell] = useState(""),
    [busy, wait] = useState(false),
    [sent, confirm] = useState(false);
  function update(key: keyof typeof d, value: string | string[]) {
    set({ ...d, [key]: value });
    tell("");
  }
  const choices = (key: keyof typeof d, options: string[]) => (
    <div className="choices">
      {options.map((v) => {
        const current = d[key],
          multi = Array.isArray(current),
          on = multi ? current.includes(v) : current === v;
        return (
          <button
            type="button"
            key={v}
            aria-pressed={on}
            onClick={() =>
              update(
                key,
                multi
                  ? on
                    ? current.filter((x) => x !== v)
                    : [...current, v]
                  : v,
              )
            }
          >
            {v}
          </button>
        );
      })}
    </div>
  );
  const field = (k: keyof typeof d, title: string, required = false) => (
    <label>
      {title}
      <input
        required={required}
        maxLength={100}
        type={
          k === "contact" ? (d.channel === "Email" ? "email" : "tel") : "text"
        }
        pattern={
          k === "contact" && d.channel !== "Email" ? "[+0-9 ]{7,20}" : undefined
        }
        value={d[k]}
        onChange={(e) => update(k, e.target.value)}
      />
    </label>
  );
  const brief = Object.entries(d)
    .filter(([k, v]) => k !== "trap" && v.length)
    .map(
      ([k, v]) =>
        k[0].toUpperCase() +
        k.slice(1) +
        " — " +
        (Array.isArray(v) ? v.join(", ") : v),
    )
    .join("\n");
  function move(i: number) {
    go(i);
    tell("");
    document.getElementById("wizard")?.scrollIntoView();
  }
  async function send() {
    wait(true);
    tell("");
    try {
      const res = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          brief,
          contact: d.contact,
          name: d.name,
          channel: d.channel,
          trap: d.trap,
        }),
      });
      if (res.ok && (await res.json()).accepted) confirm(true);
      else
        tell(
          res.status === 429
            ? "Too many requests. Please try again later."
            : res.status === 400
              ? "Check your name and contact details."
              : "Submission unavailable. Copy your brief to keep it.",
        );
    } catch {
      tell("Could not confirm submission. Please save your brief.");
    } finally {
      wait(false);
    }
  }
  return (
    <section>
      <small>Contact</small>
      <h2>What should we build together?</h2>
      {choices("intent", [
        "Start a project",
        "Request a free website audit",
        "Discuss an idea",
        "Explore a partnership",
        "General enquiry",
      ])}
      <div className="split" id="wizard">
        <div>
          <h3>Let's figure out what you need.</h3>
          <div className="row">
            {email && <a href={"mailto:" + email}>{email}</a>}
            {wa && <a href={"https://wa.me/" + wa}>WhatsApp ↗</a>}
          </div>
          <small>{step < 7 ? "Step " + (step + 1) + " of 7" : "Review"}</small>
          <progress
            value={Math.min(7, step + 1)}
            max={7}
            aria-label="Project brief"
          />
        </div>
        <form
          onSubmit={(e) => {
            e.preventDefault();
            if (step < 7) move(step + 1);
          }}
        >
          <h3>{sent ? "Enquiry accepted for delivery" : titles[step]}</h3>
          {step === 7 ? (
            <>
              <pre>{brief}</pre>
              {!sent && (
                <div className="row">
                  <button
                    type="button"
                    disabled={busy}
                    className="cta"
                    onClick={send}
                  >
                    {busy ? "Sending…" : "Submit enquiry ↗"}
                  </button>
                  {wa && (
                    <a
                      href={
                        "https://wa.me/" +
                        wa +
                        "?text=" +
                        encodeURIComponent(brief)
                      }
                    >
                      Continue on WhatsApp
                    </a>
                  )}
                </div>
              )}
              <div className="choices">
                <button
                  type="button"
                  onClick={async () => {
                    try {
                      await navigator.clipboard.writeText(brief);
                      tell("Brief copied");
                    } catch {
                      tell("Select the text above to copy manually.");
                    }
                  }}
                >
                  Copy project brief
                </button>
                {!sent && (
                  <button type="button" disabled={busy} onClick={() => move(0)}>
                    Edit requirements
                  </button>
                )}
                <button
                  type="button"
                  disabled={busy}
                  onClick={() => {
                    set({
                      ...initial,
                      business: "",
                      services: [],
                      goals: [],
                      notes: "",
                    });
                    confirm(false);
                    move(0);
                  }}
                >
                  Restart
                </button>
              </div>
              <p role="status">{msg}</p>
            </>
          ) : (
            <>
              {
                [
                  <>
                    {choices(
                      "business",
                      industries.map((i) => i.name),
                    )}
                    {field("business", "Business type or other")}
                  </>,
                  choices("goals", [...problems, "Just exploring"]),
                  choices(
                    "services",
                    services.map((s) => s.name),
                  ),
                  choices("website", ["Yes", "No", "In progress"]),
                  choices("budget", budgets),
                  choices("timeline", [
                    "As soon as possible",
                    "This month",
                    "Next quarter",
                    "Flexible",
                  ]),
                  <>
                    {field("name", "Name", true)}
                    {field("company", "Business name (optional)")}Preferred
                    reply{choices("channel", ["Email", "Phone", "WhatsApp"])}
                    {field(
                      "contact",
                      d.channel === "Email"
                        ? "Email address"
                        : "Phone with country code",
                      true,
                    )}
                    <label>
                      Project description or website URL
                      <textarea
                        maxLength={1000}
                        value={d.notes}
                        onChange={(e) => update("notes", e.target.value)}
                      />
                    </label>
                    <input
                      hidden
                      tabIndex={-1}
                      autoComplete="off"
                      aria-label="Leave blank"
                      onChange={(e) => update("trap", e.target.value)}
                    />
                  </>,
                ][step]
              }
              <div className="row">
                {step > 0 && (
                  <button type="button" onClick={() => move(step - 1)}>
                    ← Back
                  </button>
                )}
                <button type="submit" className="cta">
                  {step === 6 ? "Review brief" : "Continue"} →
                </button>
              </div>
            </>
          )}
        </form>
      </div>
    </section>
  );
}
