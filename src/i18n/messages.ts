import en from "@/messages/en.json";

export type Messages = typeof en;
type Json = string | { [key: string]: Json };

export function deepMerge<T extends Record<string, Json>>(base: T, override: Record<string, Json> | undefined): T {
  if (!override) return base;
  const out: Record<string, Json> = { ...base };
  for (const [key, value] of Object.entries(override)) {
    const baseValue = out[key];
    if (typeof value === "string") {
      if (value.trim() !== "") out[key] = value;
    } else if (baseValue && typeof baseValue === "object") {
      out[key] = deepMerge(baseValue as Record<string, Json>, value);
    } else {
      out[key] = value;
    }
  }
  return out as T;
}

export function flattenKeys(obj: Record<string, Json>, prefix = ""): string[] {
  return Object.entries(obj).flatMap(([key, value]) => {
    const path = prefix ? `${prefix}.${key}` : key;
    if (typeof value === "string") return value.trim() === "" ? [] : [path];
    return flattenKeys(value, path);
  });
}

export async function loadMessages(locale: string): Promise<Messages> {
  if (locale === "en") return en;
  try {
    const mod = (await import(`@/messages/${locale}.json`)).default as Record<string, Json>;
    return deepMerge(en as unknown as Record<string, Json>, mod) as unknown as Messages;
  } catch {
    return en;
  }
}
