import { useState } from "react";
import { QRCodeSVG } from "qrcode.react";
import { projects } from "./studio";
export function Photo({ id }: { id: number }) {
  return (
    <img
      className="photo"
      loading="lazy"
      alt={
        [
          "",
          "Poolside resort",
          "Woodland cabin",
          "Pour-over coffee",
          "University campus",
          "Clinic reception",
          "Roasted beans",
          "Mountain lake",
          "Clothing display",
          "Weight room",
          "Salon chairs",
          "Contemporary villa",
          "Team workshop",
        ][id]
      }
      src={"/photos/" + id + ".webp"}
      srcSet={"/photos/" + id + "-sm.webp 480w, /photos/" + id + ".webp 1200w"}
      sizes="(max-width:700px) 95vw, 50vw"
    />
  );
}
export function Demo({
  id,
  concept = false,
}: {
  id: number;
  concept?: boolean;
}) {
  const [tab, set] = useState(0),
    [done, finish] = useState(false),
    [value, edit] = useState("Sunday brunch"),
    [amount, change] = useState(50),
    [day, select] = useState(0),
    [cart, add] = useState([0, 0]);
  const tabs = (...labels: string[]) => (
    <div className="row">
      {labels.map((l, i) => (
        <button
          key={l}
          aria-pressed={tab === i}
          onClick={() => {
            set(i);
            finish(false);
          }}
        >
          {l}
        </button>
      ))}
    </div>
  );
  const confirmation = (action: string, result: string) =>
    done ? (
      <div role="status">
        {result} · Simulation{" "}
        <button onClick={() => finish(false)}>Reset</button>
      </div>
    ) : (
      <button className="solid" onClick={() => finish(true)}>
        {action} ↗
      </button>
    );
  const input = (name: string) => (
    <label>
      {name}
      <input
        maxLength={48}
        value={value}
        onChange={(e) => edit(e.target.value)}
      />
    </label>
  );
  const dates = [1, 2, 4].map((n) => {
    const d = new Date();
    d.setDate(d.getDate() + n);
    return d.toLocaleDateString("en-IN", { month: "short", day: "numeric" });
  });
  const price = [4400, 6200][tab];
  const total = cart[0] * 490 + cart[1] * 890;
  return (
    <div className={"demo d" + id}>
      {!concept && <small>Interactive demo　/　Sample data</small>}
      {
        [
          <>
            {tabs("Desktop", "Tablet", "Mobile")}
            <div
              className="screen"
              style={{ width: ["100%", "74%", "49%"][tab] }}
            >
              <Photo id={2} />
              <strong>Underleaf</strong>
              <span>Stay in the hills.</span>
            </div>
          </>,
          <>
            {tabs("This week", "Last week")}
            <h3>{tab ? 84 : 126} orders</h3>
            <div className="bars">
              {(tab
                ? [9, 18, 12, 7, 10, 15, 13]
                : [12, 21, 11, 18, 19, 24, 21]
              ).map((v, i) => (
                <div key={i} style={{ height: v * 6 }}>
                  {v}
                  <br />
                  {"MTWTFSS"[i]}
                </div>
              ))}
            </div>
          </>,
          <>
            {tabs("Forest cabin", "Hill suite")}
            <p>One night · Two guests</p>
            <div className="row">
              {dates.map((d, i) => (
                <button
                  key={d}
                  aria-pressed={i === day}
                  onClick={() => {
                    select(i);
                    finish(false);
                  }}
                >
                  {d}
                </button>
              ))}
            </div>
            <h3>₹{price}</h3>
            {confirmation("Preview stay", "Stay confirmed for " + dates[day])}
          </>,
          <>
            <h3>Estate roast · ₹490</h3>
            {tabs("UPI", "Card")}
            <p>No payment details needed.</p>
            {confirmation(
              "Simulate payment",
              "₹490 paid via " + (tab ? "card" : "UPI"),
            )}
          </>,
          <>
            {tabs("Open today", "Closed today")}
            <h3>Third Pour</h3>
            <p>
              Market Lane · Café
              <br />
              {tab ? "Closed today" : "Open 8 am – 6 pm"}
            </p>
          </>,
          <>
            {tabs("Coffee near me", "Stays nearby")}
            <h3>{tab ? "Underleaf" : "Third Pour"}</h3>
            <p>{tab ? "Estate cabin · 3 km" : "Speciality coffee · 450 m"}</p>
            <hr />
            {tab ? "Rainpath Lodge · 6 km" : "Bean Chapter · 900 m"}
          </>,
          <>
            {tabs("Monday", "Friday")}
            <Photo id={tab ? 3 : 6} />
            <h3>{tab ? "Slow mornings." : "Roast day."}</h3>
            {tab
              ? "Join our pour-over workshop."
              : "Fresh from the drum at noon."}
          </>,
          <>
            {input("Edit announcement")}
            <small>Live preview</small>
            <h3>{value}</h3>Third Pour · 10 am
          </>,
          <>
            {!concept && (
              <a className="qr" href={"/work/" + projects[1].slug}>
                <QRCodeSVG
                  marginSize={4}
                  value={location.origin + "/work/" + projects[1].slug}
                />{" "}
                Open menu ↗
              </a>
            )}
            {tabs("Coffee", "Bakery")}
            {(tab
              ? ["Almond twist · ₹160", "Lemon loaf · ₹120", "Brioche · ₹95"]
              : ["Flat white · ₹150", "Honey filter · ₹180", "Espresso · ₹95"]
            ).map((l) => (
              <p key={l}>{l}</p>
            ))}
          </>,
          <>
            {tabs("Festival", "Opening", "Workshop")}
            <div className={"poster p" + tab}>
              <Photo id={[7, 10, 3][tab]} />
              <strong>{["HILLS / 27", "OPEN NOW", "BREW LAB"][tab]}</strong>
            </div>
          </>,
          <>
            <div className="compare">
              <Photo id={3} />
              <div style={{ clipPath: "inset(0 " + (100 - amount) + "% 0 0)" }}>
                <Photo id={3} />
              </div>
            </div>
            <label>
              Original / Colour grade
              <input
                type="range"
                value={amount}
                onChange={(e) => change(+e.target.value)}
              />
            </label>
          </>,
          <>
            {tabs("Engineering", "Design", "Business")}
            <h3>
              {["Robotics studio", "Visual systems", "Enterprise lab"][tab]}
            </h3>
            <p>
              {
                [
                  "Build a sensing robot.",
                  "Design a wayfinding system.",
                  "Test a business idea.",
                ][tab]
              }
            </p>
            {confirmation(
              "View open day",
              "Campus tour · " + dates[tab] + " · 10 am",
            )}
          </>,
          <>
            {tabs("250 g · ₹490", "500 g · ₹890")}
            <p>
              {tab
                ? "Dark roast / cocoa and walnut"
                : "Medium roast / plum and honey"}
            </p>
            <button
              onClick={() => {
                add(cart.map((v, i) => v + Number(i === tab)));
                finish(false);
              }}
            >
              Add bag +
            </button>
            <p>
              {cart[0] + cart[1]} bags · ₹{total}
            </p>
            {total > 0 && (
              <>
                <button
                  onClick={() => {
                    add([0, 0]);
                    finish(false);
                  }}
                >
                  Clear bag
                </button>
                {confirmation("Demo checkout", "Order preview · ₹" + total)}
              </>
            )}
          </>,
        ][id]
      }
    </div>
  );
}
