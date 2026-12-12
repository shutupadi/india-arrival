import { describe, expect, it } from "vitest";
import { LOCALES, matchLocale, matchPreferredLocale, getLocaleDefinition } from "@/i18n/locales";
import { deepMerge, flattenKeys } from "@/i18n/messages";
import { getAllCoverage, getCoverage, getIndexableLocales } from "@/i18n/coverage";
import en from "@/messages/en.json";
import fs from "node:fs";
import path from "node:path";

describe("locales", () => {
  it("supports the 20 launch languages", () => {
    expect(LOCALES).toHaveLength(20);
  });
  it("has a messages file for every locale", () => {
    for (const l of LOCALES) {
      expect(fs.existsSync(path.join("src/messages", `${l.code}.json`)), l.code).toBe(true);
    }
  });
  it("marks Arabic and Persian as right-to-left", () => {
    expect(getLocaleDefinition("ar").dir).toBe("rtl");
    expect(getLocaleDefinition("fa").dir).toBe("rtl");
    expect(getLocaleDefinition("en").dir).toBe("ltr");
  });
  it("matches browser language tags", () => {
    expect(matchLocale("de-AT")).toBe("de");
    expect(matchLocale("zh-CN")).toBe("zh");
    expect(matchLocale("pt-BR")).toBe("pt");
    expect(matchLocale("xx")).toBeNull();
    expect(matchPreferredLocale(["xx-YY", "fr-CA", "en"])).toBe("fr");
  });
});

describe("messages", () => {
  it("falls back to English for missing or empty keys", () => {
    const merged = deepMerge({ a: "A", b: { c: "C", d: "D" } }, { b: { c: "Ç", d: "" } });
    expect(merged).toEqual({ a: "A", b: { c: "Ç", d: "D" } });
  });
  it("only translates keys that exist in English", () => {
    const englishKeys = new Set(flattenKeys(en));
    for (const l of LOCALES) {
      const file = JSON.parse(fs.readFileSync(path.join("src/messages", `${l.code}.json`), "utf8"));
      for (const key of flattenKeys(file)) expect(englishKeys.has(key), `${l.code}: ${key}`).toBe(true);
    }
  });
  it("keeps ICU placeholders intact in translations", () => {
    const flat = (obj: Record<string, unknown>, prefix = ""): [string, string][] =>
      Object.entries(obj).flatMap(([k, v]) =>
        typeof v === "string" ? [[`${prefix}${k}`, v]] : flat(v as Record<string, unknown>, `${prefix}${k}.`),
      ) as [string, string][];
    const enMap = new Map(flat(en));
    const vars = (s: string) => (s.match(/\{(\w+)/g) ?? []).sort().join(",");
    for (const l of LOCALES) {
      const file = JSON.parse(fs.readFileSync(path.join("src/messages", `${l.code}.json`), "utf8"));
      for (const [key, value] of flat(file)) expect(vars(value), `${l.code}: ${key}`).toBe(vars(enMap.get(key)!));
    }
  });
});

describe("translation coverage", () => {
  it("reports English as complete", () => {
    expect(getCoverage("en")).toMatchObject({ status: "complete", percent: 100 });
  });
  it("never reports an unreviewed language as complete", () => {
    for (const c of getAllCoverage()) {
      if (!getLocaleDefinition(c.code).humanReviewed) expect(c.status).not.toBe("complete");
    }
  });
  it("only offers complete languages to search engines", () => {
    expect(getIndexableLocales()).toEqual(["en"]);
  });
});
