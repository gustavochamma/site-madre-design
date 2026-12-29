import { describe, expect, it } from "vitest";
import { permanentRedirect } from "@/lib/redirects";

describe("permanentRedirect", () => {
  it("sends the old about page to the current one", () => {
    expect(permanentRedirect("https://madredesign.com.br/sobre/")).toBe("https://madredesign.com.br/a-madre");
  });
  it("sends www to the main address and keeps path and campaign parameters", () => {
    expect(permanentRedirect("https://www.madredesign.com.br/portas?gclid=1")).toBe("https://madredesign.com.br/portas?gclid=1");
  });
  it("leaves every current page alone", () => {
    for (const path of ["/", "/portas", "/mesas", "/projetos", "/a-madre", "/contato", "/arquitetos", "/blog", "/lp-portas"]) {
      expect(permanentRedirect(`https://madredesign.com.br${path}`)).toBeNull();
    }
  });
});
