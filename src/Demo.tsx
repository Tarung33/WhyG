import { Remix } from "./Playground";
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
  const [fields, update] = useState(["Third Pour", "₹150", "8 am – 6 pm"]),
    [order, setOrder] = useState<string[]>([]),
    [extra, customise] = useState(false),
    [guests, count] = useState(2),
    [inspect, focus] = useState(0),
    [power, light] = useState(100);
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
  const price = [4400, 6200][tab] + Math.max(0, guests - 2) * 900;
  const total = cart[0] * 490 + cart[1] * 890;
  return (
    <div className={"demo d" + id}>
      {!concept && <small>Interactive demo　/　Sample data</small>}
      {
        [
          <Remix mini />,
          <>
            {tabs("This week", "Last week")}
            {(() => {
              const data = tab
                ? [9, 18, 12, 7, 10, 15, 13]
                : [12, 21, 11, 18, 19, 24, 21];
              return (
                <>
                  <h3>{data.reduce((a, b) => a + b)} orders</h3>
                  <div className="bars">
                    {data.map((v, j) => (
                      <button
                        key={j}
                        aria-pressed={inspect === j}
                        onClick={() => focus(j)}
                        style={{ height: 40 + v * 5 }}
                      >
                        {v}
                        <br />
                        {"MTWTFSS"[j]}
                      </button>
                    ))}
                  </div>
                  <p>
                    {
                      [
                        "Monday",
                        "Tuesday",
                        "Wednesday",
                        "Thursday",
                        "Friday",
                        "Saturday",
                        "Sunday",
                      ][inspect]
                    }{" "}
                    · ₹{data[inspect] * 490} revenue ·{" "}
                    {Math.ceil(data[inspect] / 3)} bookings
                  </p>
                </>
              );
            })()}
            <p>Estate roast · {32 - order.length} bags in stock</p>
            <button onClick={() => setOrder(order.length ? [] : ["Packed"])}>
              {order.length ? "Undo fulfilment" : "Fulfil order #12"}
            </button>
            <button onClick={() => customise(!extra)}>
              {extra ? "Remove customer flag" : "Flag customer for follow-up"}
            </button>
          </>,
          <>
            {tabs("Forest cabin", "Hill suite")}
            <button
              className="roomview"
              onClick={() => focus(1 - inspect)}
              aria-label="Change room photograph"
            >
              <Photo id={inspect ? [7, 11][tab] : [2, 1][tab]} />
              Next view ↻
            </button>
            <p>
              {tab
                ? "Panoramic deck · Pool access"
                : "Private veranda · Estate trail"}{" "}
              · One night
            </p>
            <div className="row">
              <button
                disabled={guests === 1}
                onClick={() => {
                  count(guests - 1);
                  finish(false);
                }}
              >
                −
              </button>
              {guests} guests
              <button
                disabled={guests === 4}
                onClick={() => {
                  count(guests + 1);
                  finish(false);
                }}
              >
                +
              </button>
            </div>
            <div className="row">
              {dates.map((d, j) => (
                <button
                  key={d}
                  aria-pressed={day === j}
                  onClick={() => {
                    select(j);
                    finish(false);
                  }}
                >
                  {day === j && <i />}
                  {d}
                </button>
              ))}
              <button disabled>Other dates sold out</button>
            </div>
            <h3>₹{price}</h3>
            {confirmation(
              "Preview stay",
              "Stay confirmed for " + dates[day] + " · " + guests + " guests",
            )}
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
            {tabs("Incomplete", "Updated profile")}
            <h3>Third Pour</h3>
            {tab ? (
              <>
                <Photo id={3} />
                <p>Speciality coffee · Market Lane · Open 8 am – 6 pm</p>
                <button onClick={() => customise(!extra)}>Directions</button>
                {extra && (
                  <p>
                    From the square, take the first left. Look for the brass
                    sign.
                  </p>
                )}
              </>
            ) : (
              <p>Hours unknown · No photos or directions</p>
            )}
          </>,
          <>
            {tabs("Coffee near me", "Stays nearby")}
            <div className="town">
              {Array.from({ length: 20 }, (_, j) => (
                <span key={j} style={{ height: 24 + ((j * 17) % 45) }}>
                  {j === (tab ? 13 : 6) && <i />}
                </span>
              ))}
            </div>
            <h3>{tab ? "Underleaf" : "Third Pour"}</h3>
            <p>{tab ? "Estate cabin · 3 km" : "Speciality coffee · 450 m"}</p>
            <button onClick={() => customise(!extra)}>
              {extra ? "Hide" : "Add"} local details
            </button>
            <p>
              {extra
                ? tab
                  ? "Coffee estate in Chikkamagaluru · View cabins and rates"
                  : "Market Lane, Chikkamagaluru · View coffee menu"
                : "No website details"}
            </p>
            <small>Illustration only · Rankings vary</small>
          </>,
          <>
            {tabs("Roast launch", "Staycation", "Open day")}
            <div className="campaign" key={tab}>
              {[0, 1].map((j) => (
                <div key={j}>
                  <Photo
                    id={
                      [
                        [6, 3],
                        [2, 7],
                        [4, 12],
                      ][tab][j]
                    }
                  />
                  <b>
                    {
                      [
                        ["From the drum", "Into your cup"],
                        ["Log off", "Wake up here"],
                        ["Visit campus", "Meet your mentors"],
                      ][tab][j]
                    }
                  </b>
                </div>
              ))}
            </div>
            <p>
              {
                [
                  "Launch · Pre-orders",
                  "Travel · Weekend bookings",
                  "Admissions · Campus visits",
                ][tab]
              }
            </p>
          </>,
          <>
            {input("Edit announcement")}
            {fields.map((v, j) => (
              <label key={j}>
                {["Business", "Price", "Hours"][j]}
                <input
                  maxLength={48}
                  value={v}
                  onChange={(e) =>
                    update(fields.map((f, k) => (k === j ? e.target.value : f)))
                  }
                />
              </label>
            ))}
            {tabs("Coffee", "Beans")}
            <div className="screen">
              <Photo id={tab ? 6 : 3} />
              {fields[0]} · {fields[2]}
              <strong>
                {value} · {fields[1]}
              </strong>
            </div>
          </>,
          <>
            {!concept && (
              <>
                <button onClick={() => customise(!extra)}>
                  {extra ? "Fold back" : "Turn menu into QR stand"}
                </button>
                <a
                  className={"qr " + (extra ? "stand" : "")}
                  href="/work/third-pour"
                >
                  <QRCodeSVG
                    marginSize={4}
                    value={location.origin + "/work/third-pour"}
                  />
                  Open menu ↗
                </a>
              </>
            )}
            {tabs("Coffee", "Bakery")}
            <Photo id={tab ? 6 : 3} />
            <label>
              Customise
              <select value={inspect} onChange={(e) => focus(+e.target.value)}>
                <option value="0">Standard</option>
                <option value="1">Takeaway + ₹10</option>
              </select>
            </label>
            {(tab
              ? ["Almond twist", "Lemon loaf", "Brioche"]
              : ["Flat white", "Honey filter", "Espresso"]
            ).map((n, j) => {
              let price =
                (tab ? [160, 120, 95] : [150, 180, 95])[j] + inspect * 10;
              return (
                <button
                  className="line"
                  key={n}
                  onClick={() => {
                    setOrder([
                      ...order,
                      n + (inspect ? " (packed)" : "") + " ₹" + price,
                    ]);
                    finish(false);
                  }}
                >
                  {n} · ₹{price} +
                </button>
              );
            })}
            {order.length > 0 && (
              <>
                <p>{order.join(" / ")}</p>
                <button
                  onClick={() => {
                    setOrder([]);
                    finish(false);
                  }}
                >
                  Clear
                </button>
                {confirmation(
                  "Review order",
                  "Sample order · ₹" +
                    order.reduce((a, v) => a + Number(v.split("₹")[1]), 0),
                )}
              </>
            )}
          </>,
          <>
            {tabs("Promotion", "Hospitality", "Education", "Event")}
            <button
              aria-label="Inspect poster"
              className={"poster p" + tab + (extra ? " enlarged" : "")}
              key={tab}
              onClick={() => customise(!extra)}
            >
              <Photo id={[6, 7, 4, 3][tab]} />
              <strong>
                {["LOT / 57", "OFF GRID", "OPEN DAY", "BREW LAB"][tab]}
              </strong>
            </button>
            <p>Tap the print to inspect.</p>
          </>,
          <>
            {tabs("Food", "Product", "Hospitality")}
            <div className="compare">
              <Photo id={[3, 6, 2][tab]} />
              <div
                style={{
                  clipPath: "inset(0 " + (100 - amount) + "% 0 0)",
                  filter: "brightness(" + power + "%)",
                }}
              >
                <Photo id={[3, 6, 2][tab]} />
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
            <label>
              Studio light
              <input
                type="range"
                min="45"
                max="165"
                value={power}
                onChange={(e) => light(+e.target.value)}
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
            <p>Admissions open · Next campus visit {dates[tab]}</p>
            <button onClick={() => customise(!extra)}>Admission enquiry</button>
            {extra && (
              <>
                <label>
                  Your question
                  <input
                    value={value === "Sunday brunch" ? "" : value}
                    onChange={(e) => edit(e.target.value)}
                  />
                </label>
                <p>
                  Draft only · {["Engineering", "Design", "Business"][tab]}{" "}
                  admissions — {value === "Sunday brunch" ? "" : value}
                </p>
              </>
            )}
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
