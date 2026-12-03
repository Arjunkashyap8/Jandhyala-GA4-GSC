import { describe, expect, it } from "vitest";
import { resolveGscSite } from "./site-resolution";

const ORIGIN = "https://jandhyalafoods.in";

describe("resolveGscSite", () => {
  it("prefers the sc-domain property", () => {
    const r = resolveGscSite(ORIGIN, [
      { siteUrl: "https://jandhyalafoods.in/", permissionLevel: "siteOwner" },
      { siteUrl: "sc-domain:jandhyalafoods.in", permissionLevel: "siteFullUser" },
    ]);
    expect(r?.siteUrl).toBe("sc-domain:jandhyalafoods.in");
  });

  it("falls back to https URL-prefix, including www", () => {
    const r = resolveGscSite(ORIGIN, [
      { siteUrl: "http://jandhyalafoods.in/", permissionLevel: "siteOwner" },
      { siteUrl: "https://www.jandhyalafoods.in/", permissionLevel: "siteOwner" },
    ]);
    expect(r?.siteUrl).toBe("https://www.jandhyalafoods.in/");
  });

  it("ignores unverified properties and unrelated sites", () => {
    expect(
      resolveGscSite(ORIGIN, [
        { siteUrl: "sc-domain:jandhyalafoods.in", permissionLevel: "siteUnverifiedUser" },
        { siteUrl: "sc-domain:example.com", permissionLevel: "siteOwner" },
      ]),
    ).toBeNull();
  });
});
