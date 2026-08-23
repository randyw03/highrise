"use client";

import { FormEvent, useMemo, useState } from "react";

type Tenant = {
  id: number;
  name: string;
  initials: string;
  tagline: string;
  amount: number;
  clicks: number;
  accent: string;
  movement: number;
};

const formatter = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  maximumFractionDigits: 0,
});

const firstNames = [
  "Apex", "Atlas", "Blackbird", "Cinder", "Cobalt", "Evergreen",
  "Fable", "Foundry", "Golden", "Harbor", "Ivory",
];

const lastNames = [
  "Labs", "Works", "Studio", "Capital", "Cloud", "Systems",
  "House", "Collective", "Digital", "Market",
];

const featuredNames = [
  "LUMEN AI", "NORTHSTAR", "VANTA HOUSE", "ORBITAL", "GILDED LABS",
  "MONUMENT", "ELEVEN", "VELA", "NOCTURNE", "ARCHIVE", "POLARIS", "ROSTRUM",
];

const taglines = [
  "AI operations, without the overhead.",
  "A sharper way to build online.",
  "Designing what ambitious brands become next.",
  "The operating system for modern teams.",
  "Private capital for public ambition.",
  "Make every launch impossible to ignore.",
];

const accents = ["#d8b56f", "#8bc6ff", "#99e1c1", "#d7a5ff", "#ff9f79"];

const tenants: Tenant[] = Array.from({ length: 101 }, (_, index) => {
  const rank = index + 1;
  const fallbackName = `${firstNames[index % firstNames.length]} ${
    lastNames[Math.floor(index / firstNames.length) % lastNames.length]
  }`;
  const name = featuredNames[index] ?? fallbackName.toUpperCase();
  const initials = name.split(" ").map((word) => word[0]).join("").slice(0, 3);
  const topBids = [15250, 11100, 8750];
  const amount = topBids[index] ?? Math.max(5, Math.round(5600 * Math.pow(0.936, index - 3)));

  return {
    id: rank,
    name,
    initials,
    tagline: taglines[index % taglines.length],
    amount,
    clicks: Math.max(18, Math.round(8420 * Math.pow(0.965, index))),
    accent: accents[index % accents.length],
    movement: index % 5 === 0 ? (index % 3) + 1 : 0,
  };
});

const lobbyTenants = [
  { name: "Signal Harbor", bid: 5, initials: "SH" },
  { name: "Morrow Studio", bid: 5, initials: "MS" },
  { name: "Kindred Commerce", bid: 5, initials: "KC" },
  { name: "Copperline", bid: 5, initials: "CL" },
  { name: "August Systems", bid: 5, initials: "AS" },
  { name: "Pillar Works", bid: 5, initials: "PW" },
];

const activity = [
  { brand: "Vanta House", action: "jumped 8 floors", time: "just now", value: "$8,750" },
  { brand: "Gilded Labs", action: "entered the tower", time: "2m", value: "$5,200" },
  { brand: "Northstar", action: "challenged the Penthouse", time: "6m", value: "$11,100" },
  { brand: "Eleven", action: "moved into Floor 95", time: "11m", value: "$3,860" },
];

function floorLabel(rank: number) {
  if (rank === 1) return "Penthouse";
  return `Floor ${102 - rank}`;
}

export default function Home() {
  const [selected, setSelected] = useState<Tenant>(tenants[0]);
  const [modal, setModal] = useState<"bid" | "account" | null>(null);
  const [bid, setBid] = useState(5);
  const [previewed, setPreviewed] = useState(false);
  const [showAllLobby, setShowAllLobby] = useState(false);

  const towerValue = useMemo(() => tenants.reduce((total, tenant) => total + tenant.amount, 0), []);
  const projectedRank = useMemo(() => {
    if (bid >= tenants[0].amount + 5) return 1;
    const higherBids = tenants.filter((tenant) => tenant.amount >= bid).length;
    return Math.min(higherBids + 1, tenants.length + 1);
  }, [bid]);

  function submitBid(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setPreviewed(true);
  }

  return (
    <main>
      <header className="site-header">
        <a className="brand" href="#top" aria-label="HIGHRISE home">
          <span className="brand-mark" aria-hidden="true"><i /><i /><i /></span>
          HIGHRISE
        </a>
        <nav aria-label="Primary navigation">
          <a href="#tower">The tower</a>
          <a href="#activity">Live activity</a>
          <a href="#lobby">Lobby</a>
        </nav>
        <div className="header-actions">
          <span className="live-pill"><i /> 238 watching</span>
          <button className="text-button" onClick={() => setModal("account")}>Sign in</button>
          <button className="gold-button compact" onClick={() => setModal("bid")}>Claim a floor</button>
        </div>
      </header>

      <section className="hero" id="top">
        <div className="ambient ambient-one" />
        <div className="ambient ambient-two" />
        <div className="hero-copy">
          <p className="eyebrow"><span /> The world&apos;s first bid-ranked address</p>
          <h1>The higher you bid,<br /><em>the higher you rise.</em></h1>
          <p className="hero-description">
            Claim your place on the internet&apos;s most visible skyscraper. Every dollar moves your brand closer to the Penthouse.
          </p>
          <div className="hero-actions">
            <button className="gold-button" onClick={() => setModal("bid")}>Claim your floor <span>↗</span></button>
            <a className="ghost-button" href="#tower">Explore the tower <span>↓</span></a>
          </div>
          <dl className="hero-stats">
            <div><dt>{formatter.format(towerValue)}</dt><dd>Tower value</dd></div>
            <div><dt>101</dt><dd>Visible addresses</dd></div>
            <div><dt>$5</dt><dd>Minimum entry</dd></div>
          </dl>
        </div>

        <div className="hero-building" aria-label="Top of the HIGHRISE tower">
          <div className="spire" />
          <div className="crown">HIGHRISE</div>
          <button className="hero-penthouse" onClick={() => setSelected(tenants[0])}>
            <span className="penthouse-kicker">Current Penthouse</span>
            <strong>{tenants[0].name}</strong>
            <span>{formatter.format(tenants[0].amount)}</span>
          </button>
          {tenants.slice(1, 8).map((tenant, index) => (
            <button className="hero-floor" key={tenant.id} onClick={() => setSelected(tenant)}>
              <span>{100 - index}</span><b>{tenant.name}</b><em>{formatter.format(tenant.amount)}</em>
            </button>
          ))}
          <a className="building-scroll" href="#tower">View all 101 addresses <span>↓</span></a>
        </div>

        <aside className="penthouse-card">
          <p><span className="live-dot" /> Penthouse occupied</p>
          <div className="monogram large" style={{ "--accent": tenants[0].accent } as React.CSSProperties}>{tenants[0].initials}</div>
          <h2>{tenants[0].name}</h2>
          <blockquote>“{tenants[0].tagline}”</blockquote>
          <dl>
            <div><dt>Current bid</dt><dd>{formatter.format(tenants[0].amount)}</dd></div>
            <div><dt>Reign</dt><dd>08:42:16</dd></div>
            <div><dt>Clicks</dt><dd>{tenants[0].clicks.toLocaleString("en-US")}</dd></div>
          </dl>
          <button className="takeover-button" onClick={() => { setBid(tenants[0].amount + 5); setModal("bid"); }}>
            Take the Penthouse for {formatter.format(tenants[0].amount + 5)}
          </button>
        </aside>
      </section>

      <section className="ticker" aria-label="Recent tower activity">
        <span>LIVE</span>
        <div className="ticker-track"><b>VANTA HOUSE</b> just jumped 8 floors · <b>GILDED LABS</b> entered the tower at $5,200 · <b>NORTHSTAR</b> challenged the Penthouse</div>
        <span>●</span>
      </section>

      <section className="rules-strip" aria-label="How HIGHRISE works">
        <article><span>01</span><div><strong>Enter for $5</strong><p>Claim a profile and your first position.</p></div></article>
        <article><span>02</span><div><strong>Rank by lifetime bid</strong><p>Every added dollar moves you higher.</p></div></article>
        <article><span>03</span><div><strong>Own the attention</strong><p>Your logo lives directly on your floor.</p></div></article>
        <article><span>04</span><div><strong>Never disappear</strong><p>Outranked tenants move into the Lobby.</p></div></article>
      </section>

      <section className="tower-section" id="tower">
        <div className="section-heading">
          <div><p className="eyebrow"><span /> Live rankings</p><h2>The building</h2></div>
          <p>Every tenant is ranked by lifetime spend. Select any floor to inspect the address—or place a bid and move above it.</p>
        </div>

        <div className="tower-layout">
          <aside className="activity-panel" id="activity">
            <div className="panel-heading"><span>Live activity</span><i /></div>
            {activity.map((item) => (
              <article className="activity-item" key={`${item.brand}-${item.time}`}>
                <span className="mini-logo">{item.brand.split(" ").map((word) => word[0]).join("").slice(0, 2)}</span>
                <div><strong>{item.brand}</strong><p>{item.action}</p><small>{item.time}</small></div>
                <b>{item.value}</b>
              </article>
            ))}
            <button className="panel-link">View all activity <span>↗</span></button>
          </aside>

          <div className="full-building">
            <div className="spire small" />
            <div className="tower-crown"><span>HIGHRISE</span><small>THE INTERNET&apos;S MOST EXCLUSIVE ADDRESS</small></div>
            {tenants.map((tenant, index) => {
              const rank = index + 1;
              const tier = rank === 1 ? "penthouse" : rank <= 26 ? "exclusive" : "standard";
              return (
                <button
                  className={`building-floor ${tier} ${selected.id === tenant.id ? "selected" : ""}`}
                  key={tenant.id}
                  onClick={() => setSelected(tenant)}
                  aria-label={`${floorLabel(rank)}, ${tenant.name}, ${formatter.format(tenant.amount)}`}
                >
                  <span className="floor-number">{rank === 1 ? "PH" : 102 - rank}</span>
                  <span className="window-grid" aria-hidden="true"><i /><i /><i /><i /><i /><i /></span>
                  <span className="floor-brand" style={{ "--accent": tenant.accent } as React.CSSProperties}>
                    <b>{tenant.initials}</b><em>{tenant.name}</em>
                  </span>
                  <span className="floor-bid">{formatter.format(tenant.amount)}</span>
                  {tenant.movement > 0 && <span className="movement">↑{tenant.movement}</span>}
                </button>
              );
            })}
            <div className="tower-entrance"><span /><strong>HIGHRISE</strong><span /></div>
          </div>

          <aside className="tenant-panel">
            <p className="tenant-tier">{selected.id === 1 ? "Penthouse" : selected.id <= 26 ? "Exclusive floor" : "Tower address"}</p>
            <div className="monogram" style={{ "--accent": selected.accent } as React.CSSProperties}>{selected.initials}</div>
            <h3>{selected.name}</h3>
            <p className="tenant-tagline">{selected.tagline}</p>
            <dl>
              <div><dt>Address</dt><dd>{floorLabel(selected.id)}</dd></div>
              <div><dt>Lifetime bid</dt><dd>{formatter.format(selected.amount)}</dd></div>
              <div><dt>Profile views</dt><dd>{selected.clicks.toLocaleString("en-US")}</dd></div>
            </dl>
            <button className="gold-button wide" onClick={() => { setBid(selected.amount + (selected.id === 1 ? 5 : 1)); setModal("bid"); }}>Move above for {formatter.format(selected.amount + (selected.id === 1 ? 5 : 1))}</button>
            <button className="visit-button">Visit website <span>↗</span></button>
            <small className="panel-note">Placements move as higher lifetime bids enter the tower.</small>
          </aside>
        </div>
      </section>

      <section className="lobby-section" id="lobby">
        <div className="section-heading lobby-heading">
          <div><p className="eyebrow"><span /> Still in the building</p><h2>The Lobby</h2></div>
          <p>Outranked tenants keep a permanent profile here—and can bid their way back into a visible floor at any time.</p>
        </div>
        <div className="lobby-grid">
          {lobbyTenants.slice(0, showAllLobby ? lobbyTenants.length : 4).map((tenant, index) => (
            <article className="lobby-card" key={tenant.name}>
              <span className="lobby-rank">#{102 + index}</span><span className="mini-logo">{tenant.initials}</span>
              <div><h3>{tenant.name}</h3><p>Waiting in the lobby</p></div><b>{formatter.format(tenant.bid)}</b>
              <button onClick={() => setModal("bid")}>Re-enter <span>↑</span></button>
            </article>
          ))}
        </div>
        <button className="ghost-button lobby-more" onClick={() => setShowAllLobby((value) => !value)}>{showAllLobby ? "Show fewer tenants" : "View the full lobby"}</button>
      </section>

      <section className="closing-section">
        <p className="eyebrow"><span /> Your next address</p>
        <h2>Don&apos;t just be online.<br /><em>Own the skyline.</em></h2>
        <p>Enter for $5. Rise as high as your ambition takes you.</p>
        <button className="gold-button" onClick={() => setModal("bid")}>Claim your floor <span>↗</span></button>
      </section>

      <footer>
        <a className="brand" href="#top"><span className="brand-mark"><i /><i /><i /></span>HIGHRISE</a>
        <p>Rank is earned by the bid. The skyline never stands still.</p>
        <div><a href="#tower">Rules</a><a href="#lobby">Lobby</a><a href="#activity">Activity</a></div>
        <small>© 2026 HIGHRISE</small>
      </footer>

      {modal && (
        <div className="modal-backdrop" role="presentation" onMouseDown={(event) => event.target === event.currentTarget && setModal(null)}>
          <section className="modal" role="dialog" aria-modal="true" aria-labelledby="modal-title">
            <button className="modal-close" onClick={() => setModal(null)} aria-label="Close dialog">×</button>
            {modal === "bid" ? (
              <>
                <p className="eyebrow"><span /> Find your floor</p><h2 id="modal-title">Enter the HIGHRISE</h2>
                <p className="modal-copy">Start at $5 or choose the exact address you want. Your lifetime bid determines your position.</p>
                <form onSubmit={submitBid}>
                  <label>Brand name<input name="brand" placeholder="Your company" required /></label>
                  <label>Website<input name="website" type="url" placeholder="https://yourcompany.com" required /></label>
                  <label>Lifetime bid<div className="money-input"><span>$</span><input min="5" step="1" type="number" value={bid} onChange={(event) => { setBid(Math.max(5, Number(event.target.value))); setPreviewed(false); }} /></div></label>
                  <div className="placement-preview">
                    <span>Projected placement</span>
                    <strong>{projectedRank === 1 ? "Penthouse" : projectedRank <= 101 ? floorLabel(projectedRank) : "Lobby"}</strong>
                    <small>{projectedRank === 1 ? `Penthouse requires at least ${formatter.format(tenants[0].amount + 5)}` : `Current estimated rank #${projectedRank}`}</small>
                  </div>
                  <button className="gold-button wide" type="submit">Preview my placement <span>↗</span></button>
                </form>
                {previewed && <div className="demo-notice" aria-live="polite"><strong>Your bid would land at {projectedRank <= 101 ? floorLabel(projectedRank) : "the Lobby"}.</strong><span>This is an interactive preview. Secure checkout and permanent accounts activate with launch configuration.</span></div>}
                <p className="fine-print">No subscription. Increase your position later by paying only the difference.</p>
              </>
            ) : (
              <>
                <p className="eyebrow"><span /> Tenant access</p><h2 id="modal-title">Welcome back</h2>
                <p className="modal-copy">Manage your logo, view traffic and raise your lifetime bid.</p>
                <form onSubmit={(event) => event.preventDefault()}>
                  <label>Email address<input type="email" placeholder="you@company.com" /></label>
                  <label>Password<input type="password" placeholder="••••••••" /></label>
                  <button className="gold-button wide" type="submit">Sign in</button>
                </form>
                <button className="visit-button wide" onClick={() => setModal("bid")}>Create an account with your first bid</button>
                <p className="fine-print">Account access activates when HIGHRISE opens for paid placements.</p>
              </>
            )}
          </section>
        </div>
      )}
    </main>
  );
}
