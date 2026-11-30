import { describe, expect, it } from "vitest";
import { describeExhibit } from "../../internal/testing";
import { BackSoonSign, handAngles } from "./BackSoonSign";
import { meta as exhibit } from "./meta";

describeExhibit(BackSoonSign, exhibit, import.meta.url, ["Back soon", "Will return at", "2:30 pm"]);

describe("handAngles", () => {
  it("points the hands at the time", () => {
    expect(handAngles("14:30")).toEqual({ hour: 75, minute: 180 });
    expect(handAngles("9.15")).toEqual({ hour: 277.5, minute: 90 });
    expect(handAngles("soon")).toBeNull();
  });
});
