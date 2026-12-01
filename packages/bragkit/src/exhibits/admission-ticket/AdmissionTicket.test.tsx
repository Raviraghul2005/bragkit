import { describe, expect, it } from "vitest";
import { describeExhibit, html } from "../../internal/testing";
import { AdmissionTicket } from "./AdmissionTicket";
import { meta as exhibit } from "./meta";

describeExhibit(AdmissionTicket, exhibit, import.meta.url, ["Spring Meetup", "12 April 2027", "C14"]);

describe("AdmissionTicket", () => {
  it("is a stub button until torn", () => {
    const out = html(AdmissionTicket, {});
    expect(out).toContain('<span class="bk-sr">Tear off the stub. </span>');
    expect(out).not.toContain("data-torn");
    const torn = html(AdmissionTicket, { torn: true });
    expect(torn).toContain("data-torn");
    expect(torn).toContain("disabled");
  });

  it("leaves out facts that are not given", () => {
    const out = html(AdmissionTicket, { date: "", time: "", place: "Main stage" });
    expect(out).not.toContain(">Date<");
    expect(out).toContain("Main stage");
  });
});

describe("AdmissionTicket variant", () => {
  it("marks the compact layout on its root", () => {
    expect(html(AdmissionTicket, {})).toContain('data-variant="full"');
    expect(html(AdmissionTicket, { variant: "compact" })).toContain('data-variant="compact"');
  });
});
