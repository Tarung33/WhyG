import { useState } from "react";
import { services, industries, problems, budgets } from "./studio";
const { VITE_EMAIL: email, VITE_WHATSAPP: wa } = import.meta.env;
const query = new URLSearchParams(location.search);
import { QRCodeSVG } from "qrcode.react";
import {
  Camera,
  Globe,
  CreditCard,
  Calendar,
  BarChart3,
  MapPin,
  PenTool,
} from "lucide-react";
const quick = location.pathname.startsWith("/contact");
const initial = {
  project: "",
  intent: quick ? "General enquiry" : "Start a project",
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
  "What’s holding you back?",
  "Which services interest you?",
  "Do you already have a website?",
  "What is your approximate budget?",
  "When would you like to get started?",
  "How can we reach you?",
  "Your project brief",
];
export default function Brief() {
  const [step, go] = useState(quick ? 6 : -1),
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
      <small>{quick ? "Quick contact" : "Start a project"}</small>
      <h2>{quick ? "Let’s talk." : "Build your what if."}</h2>
      <a className="line" href={quick ? "/start-project" : "/contact"}>
        {quick ? "Guided project builder" : "Prefer a quick enquiry?"} ↗
      </a>
      {step !== 7 &&
        choices("intent", [
          "Start a project",
          "Request a free website audit",
          "Discuss an idea",
          "Explore a partnership",
          "General enquiry",
        ])}
      <div className="split" id="wizard">
        <div>
          <div className="blueprint" aria-label="Your project preview">
            <img
              alt=""
              src={
                "/photos/" +
                (industries.find((n) => n.name === d.business)?.photo || 12) +
                "-sm.webp"
              }
            />
            <strong>{d.business || d.project || "WhyG"}</strong>
            {(d.business || d.services.length > 0) && (
              <div className="miniature">
                <img
                  alt=""
                  src={
                    "/dark" +
                    (/cafe/i.test(d.business)
                      ? 1
                      : /hotel|homestay/i.test(d.business)
                        ? 2
                        : d.services.includes(services[10].name)
                          ? 4
                          : 3) +
                    ".webp"
                  }
                />
                {d.services.map((v) => {
                  const id = services.findIndex((s) => s.name === v);
                  const Icon = [
                    Globe,
                    BarChart3,
                    Calendar,
                    CreditCard,
                    MapPin,
                    MapPin,
                    PenTool,
                    PenTool,
                    Globe,
                    PenTool,
                    Camera,
                  ][id];
                  return (
                    <div key={v} title={v}>
                      {id === 8 ? (
                        <QRCodeSVG
                          value={location.origin + "/work/third-pour"}
                          size={42}
                          marginSize={2}
                        />
                      ) : (
                        <Icon />
                      )}
                    </div>
                  );
                })}
              </div>
            )}
            {d.services.map((v) => (
              <span key={v}>
                <i />
                {v}
              </span>
            ))}
          </div>
          <div className="row">
            {email && <a href={"mailto:" + email}>{email}</a>}
            {wa && <a href={"https://wa.me/" + wa}>WhatsApp ↗</a>}
          </div>
          <small>
            {!quick && step < 7
              ? "Step " + (step + 2) + " of 8"
              : step === 7
                ? "Review"
                : "Contact details"}
          </small>
          <progress
            value={Math.min(8, step + 2)}
            max={8}
            aria-label="Project brief"
          />
        </div>
        <form
          onSubmit={(e) => {
            e.preventDefault();
            if (step < 7) move(step + 1);
          }}
        >
          <h3>
            {sent ? (
              <>
                <i />
                Enquiry accepted for delivery
              </>
            ) : step === -1 ? (
              "What are you building?"
            ) : (
              titles[step]
            )}
          </h3>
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
                  <button
                    type="button"
                    disabled={busy}
                    onClick={() => move(quick ? 6 : -1)}
                  >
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
                      project: "",
                    });
                    confirm(false);
                    move(quick ? 6 : -1);
                  }}
                >
                  Restart
                </button>
              </div>
              <p role="status">{msg}</p>
            </>
          ) : (
            <>
              {step === -1
                ? choices("project", [
                    "New website",
                    "Website redesign",
                    "Business software",
                    "Digital presence",
                    "Something else",
                  ])
                : [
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
                  ][step]}
              <div className="row">
                {!quick && step > -1 && (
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
