import { describe, expect, it } from "vitest";
import { describeExhibit, html } from "../../internal/testing";
import { ScheduleBoard } from "./ScheduleBoard";
import { meta as exhibit } from "./meta";

describeExhibit(ScheduleBoard, exhibit, import.meta.url, ["Main stage", "Opening talk", "Hall B", "Now"]);

describe("ScheduleBoard", () => {
  it("is a table with one row per session", () => {
    const out = html(ScheduleBoard, { items: [{ time: "1", title: "A" }, { time: "2", title: "B", status: "Moved" }] });
    expect(out).toContain("<table");
    expect(out.match(/<tr /g)).toHaveLength(2);
    expect(out).toContain("Moved");
  });
});
