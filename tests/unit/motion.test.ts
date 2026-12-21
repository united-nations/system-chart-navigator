import { describe, expect, it } from "vitest";
import { chipLayoutId } from "@/lib/motion";

describe("chipLayoutId", () => {
  it("is the same for an entry in its preview row and its section", () => {
    expect(chipLayoutId("UN-Women", "General Assembly")).toBe(
      "chip-general-assembly-un-women",
    );
  });

  it("differs per organ", () => {
    expect(chipLayoutId("PBC", "General Assembly")).not.toBe(
      chipLayoutId("PBC", "Security Council"),
    );
  });
});
