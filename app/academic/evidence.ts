import { records, key, norm, type Paper } from "./model";

export type Match = { work: string; venue: string; doaj: boolean | null };
export type Snapshot = { at: number; rows: Record<string, Match> };
export const cacheKey =
  "rahrn-oa-monitor-2:" + records.map((p) => p.doi).join(",");
export const oaQuery =
  "https://api.openalex.org/works?" +
  new URLSearchParams({
    filter: "doi:" + records.map((p) => p.doi).join("|"),
    select: "id,doi,primary_location",
    per_page: "100",
  }).toString();
export function parseOA(input: unknown) {
  const data = input as {
    results?: {
      id?: string;
      doi?: string;
      primary_location?: {
        source?: { display_name?: string; is_in_doaj?: boolean };
      };
    }[];
    meta?: { count?: number };
  };
  if (!Array.isArray(data?.results) || data.meta?.count !== data.results.length)
    throw Error("Incomplete");
  const rows: Snapshot["rows"] = {};
  for (const w of data.results) {
    if (
      typeof w?.doi !== "string" ||
      typeof w.id !== "string" ||
      !/^https:\/\/openalex\.org\/W\d+$/.test(w.id)
    )
      throw Error("Bad record");
    const doi = key(w.doi);
    if (!records.some((p) => key(p.doi) === doi)) throw Error("Unrelated DOI");
    const source = w.primary_location?.source;
    rows[doi] = {
      work: w.id,
      venue:
        typeof source?.display_name === "string" ? source.display_name : "",
      doaj: typeof source?.is_in_doaj === "boolean" ? source.is_in_doaj : null,
    };
  }
  return { at: Date.now(), rows };
}
export function readHistory(raw: string): Snapshot[] {
  const list = JSON.parse(raw);
  if (!Array.isArray(list)) return [];
  return list
    .filter(
      (v) =>
        Number.isSafeInteger(v?.at) &&
        v.at > 0 &&
        v.at <= Date.now() &&
        v.rows &&
        typeof v.rows === "object" &&
        !Array.isArray(v.rows) &&
        Object.entries(v.rows).every(([d, row]) => {
          const r = row as Match;
          return (
            records.some((p) => key(p.doi) === d) &&
            r &&
            typeof r.work === "string" &&
            /^https:\/\/openalex\.org\/W\d+$/.test(r.work) &&
            typeof r.venue === "string" &&
            [true, false, null].includes(r.doaj)
          );
        }),
    )
    .slice(0, 30);
}
export function originEngine(url: string) {
  try {
    const host = new URL(url).hostname;
    const origins: Record<string, string> = {
      "chatgpt.com": "ChatGPT",
      "chat.openai.com": "ChatGPT",
      "perplexity.ai": "Perplexity",
      "www.perplexity.ai": "Perplexity",
      "gemini.google.com": "Gemini",
      "copilot.microsoft.com": "Copilot",
      "claude.ai": "Claude",
    };
    return Object.prototype.hasOwnProperty.call(origins, host) ? origins[host] : "";
  } catch {
    return "";
  }
}
export function assess(text: string, p: Paper) {
  const tokens = text.toLowerCase().match(/10\.\d{4,9}\/[^\s<>"'?#]+/g) || [];
  if (tokens.some((d) => d.replace(/[),.;\]}]+$/g, "") === key(p.doi)))
    return "doi";
  return norm(text).includes(norm(p.title)) ? "title" : "none";
}
