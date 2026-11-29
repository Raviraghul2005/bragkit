import { describe, expect, it } from "vitest";
import { describeExhibit, html } from "../../internal/testing";
import { AchievementMedal } from "./AchievementMedal";
import { meta as exhibit } from "./meta";

describeExhibit(AchievementMedal, exhibit, import.meta.url, ["Seven-day streak", "Unlocked"]);

describe("AchievementMedal", () => {
  it("says whether it is locked, and does not spin on the server", () => {
    expect(html(AchievementMedal, { unlocked: false })).toContain("Locked");
    expect(html(AchievementMedal, { unlocked: false })).not.toContain("data-unlocked");
    expect(html(AchievementMedal, {})).not.toContain("data-spin");
  });
});
