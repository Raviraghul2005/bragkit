"use client";

import { useState } from "react";
import { ExhibitView } from "./exhibit-view";
import { Glint } from "./glint";

/** "Try it": the name drives the signature in a pretend portfolio page. */
export function CurateWing() {
  const [handle, setHandle] = useState("ada");
  const name = handle || "your-name";

  return (
    <div className="g2 room-grid">
      <div className="stack-col" style={{ gap: 22 }}>
        <span className="mono">Try it</span>
        <h2 className="h2">
          See it on <em>your site.</em>
        </h2>
        <p className="lede">
          Type your name to see what a portfolio page looks like with Bragkit on it.
        </p>
        <div className="field">
          <label className="field-label">
            <span className="mono">Your name</span>
            <input
              type="text"
              value={handle}
              maxLength={20}
              autoComplete="off"
              spellCheck={false}
              onChange={(e) => setHandle(e.target.value.toLowerCase().replace(/[^a-z0-9-]/g, "").slice(0, 20))}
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
          <span className="url">{name}.dev</span>
        </div>
        <div className="browser-body">
          <div style={{ display: "grid", gap: 8 }}>
            <span className="mono">Portfolio</span>
            <div className="serif browser-title">{name}</div>
          </div>
          <div className="wing-floor">
            <ExhibitView slug="signature" size="sm" props={{ name: name, note: "Developer" }} />
            <ExhibitView slug="head-count" size="sm" />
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
