"use client";

import { useState } from "react";
import { ExhibitView } from "./exhibit-view";
import { Glint } from "./glint";

/** "Try it": the name you type becomes a pretend shop, with real components on its page. */
export function CurateWing() {
  const [handle, setHandle] = useState("corner-shop");
  const name = handle || "your-shop";

  return (
    <div className="g2 room-grid">
      <div className="stack-col" style={{ gap: 22 }}>
        <span className="mono">Try it</span>
        <h2 className="h2">
          See it on <em>your site.</em>
        </h2>
        <p className="lede">
          Type a shop name to see a product page with Bragkit on it.
        </p>
        <div className="field">
          <label className="field-label">
            <span className="mono">Shop name</span>
            <input
              type="text"
              value={handle}
              maxLength={24}
              autoComplete="off"
              spellCheck={false}
              onChange={(e) => setHandle(e.target.value.toLowerCase().replace(/[^a-z0-9-]/g, "").slice(0, 24))}
            />
          </label>
          <a className="btn btn-l" href="/components">
            Choose components
          </a>
        </div>
        <span className="small">The components in the preview are real. The numbers are made up.</span>
      </div>

      <div className="browser">
        <div className="browser-bar">
          <i />
          <i />
          <i />
          <span className="url">{name}.shop</span>
        </div>
        <div className="browser-body">
          <div style={{ display: "grid", gap: 8 }}>
            <span className="mono">Product</span>
            <div className="serif browser-title">Linen shirt</div>
          </div>
          <div className="wing-floor">
            <ExhibitView slug="price-tag" scale={0.8} props={{ label: name.replace(/-/g, " "), price: 48, was: 64, note: "Free returns" }} />
            <ExhibitView slug="coupon" scale={0.8} props={{ offer: "10% off", note: "Your first order", code: "WELCOME10" }} />
          </div>
          <div className="curated">
            <Glint pose="pearl" size={34} />
            Made with Bragkit
          </div>
        </div>
      </div>
    </div>
  );
}
