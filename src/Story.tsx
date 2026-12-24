import { useState } from "react";
import {
  Search,
  PenTool,
  Code,
  Send,
  RefreshCw,
  HelpCircle,
} from "lucide-react";
import { steps, settings } from "./studio";
export function Process() {
  return (
    <section>
      <small>How we work</small>
      <h2>From why to wow.</h2>
      <div className="timeline">
        {steps.map(([name, text], i) => {
          const Icon = [HelpCircle, Search, PenTool, Code, Send, RefreshCw][i];
          return (
            <div key={name}>
              <Icon />
              <div>
                <small>
                  0{i + 1} / {name}
                </small>
                <p>{text}</p>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
export function Ownership() {
  return (
    <section className="split">
      <h2>
        Your business.
        <br />
        Your website.
        <br />
        Your control.
      </h2>
      <div>
        <p>We want you to stay because you love working with us.</p>
        {[
          "You own your domain and control the hosting account.",
          "We agree on pricing, renewal costs and source code handover before we build.",
          "Technical documentation makes it easier to change providers.",
          "Maintenance is optional. You decide who takes care of your site.",
        ].map((v) => (
          <div className="line" key={v}>
            {v}
          </div>
        ))}
      </div>
    </section>
  );
}
export function Company() {
  const [g, next] = useState(0);
  return (
    <section>
      <small>Company / Why WhyG?</small>
      <div className="split">
        <div>
          <h3>
            Almost everything interesting starts the same way. Someone looks at
            something everyone else accepts... and asks why.
          </h3>
          <p>We follow problems, not industries.</p>
          <small>Team / {settings.city}, Karnataka, India</small>
          {settings.team.map((t) => (
            <p key={t.name}>
              {t.name} — {t.role}
            </p>
          ))}
        </div>
        <div>
          <h3 className="manifest">
            Question everything.
            <br />
            Assume less.
            <br />
            Notice more.
            <br />
            Simplify harder.
            <br />
            Build what matters.
            <br />
            Learn.
            <br />
            Question again.
          </h3>
          <button className="line" onClick={() => next((g + 1) % 6)}>
            What does the G mean? ↻
          </button>
          <p aria-live="polite">
            {
              [
                "Growth?",
                "Genius?",
                "Gravity?",
                "Glitch?",
                "Greatness?",
                "Why does it need to mean just one thing?",
              ][g]
            }
          </p>
        </div>
      </div>
    </section>
  );
}
export function Labs() {
  const [open, change] = useState(false);
  return (
    <section className="split">
      <div>
        <small>WhyG Labs / Coming soon</small>
        <h2>Some questions take longer.</h2>
        <p>The unfinished question.</p>
      </div>
      <button className="theLab" onClick={() => change(!open)}>
        <img src="/dark5.webp" alt="An unfinished brass question mark" />
        {open
          ? "We’ll tell you when we find the right one."
          : "What’s coming? ↗"}
      </button>
    </section>
  );
}
