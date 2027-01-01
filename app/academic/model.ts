import { articles } from "./catalog";
export type Paper = (typeof articles)[number];
export const key = (s: string) =>
  s
    .trim()
    .toLowerCase()
    .replace(/^(?:https?:\/\/(?:dx\.)?doi.org\/|doi:\s*)/, "");
export const norm = (s: string) =>
  s
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[^\p{L}\p{N}]/gu, "");
export const owner = (s: string) => /^hos arie .*sibarani$/i.test(s.trim());
export const author = "Dr. Hos Arie Rhamadhan Sibarani";
export const university = "Universitas Maritim Raja Ali Haji";
export function duplicate(list: Paper[]) {
  return list.flatMap((p, i) => {
    const match = list
      .slice(0, i)
      .find(
        (a) => key(a.doi) === key(p.doi) || norm(a.title) === norm(p.title),
      );
    return match ? [p] : [];
  });
}
export const records = articles.filter(
  (p, i) => articles.findIndex((a) => key(p.doi) === key(a.doi)) === i,
);
export const byName = new Map<string, Paper[]>();
for (const a of records)
  for (const name of new Set(a.authors.split(", ").filter((n) => !owner(n))))
    byName.set(name, [...(byName.get(name) || []), a]);
export const team = Array.from(byName).sort(
  (a, b) => b[1].length - a[1].length || a[0].localeCompare(b[0], "en"),
);
export function metrics(nums: number[]) {
  const sorted = nums.slice().sort((a, b) => b - a);
  return [
    sorted.reduce((a, b) => a + b, 0),
    sorted.filter((n, i) => n >= i + 1).length,
    sorted.filter((n) => n >= 10).length,
  ];
}
export const proof: Record<string, [string, string]> = {
  "10.1051/bioconf/202626207018": [
    "Scopus · SINTA",
    "https://sinta.kemdiktisaintek.go.id/scopus?q=Integration+of+Port+State+Measures+and+Fisheries+Corporations",
  ],
  "10.33394/j-ps.v14i3.20928": [
    "GARUDA",
    "https://garuda.kemdiktisaintek.go.id/author/view/10935998",
  ],
};
export const doiLink = (p: Paper) => "https://doi.org/" + p.doi;
export function validLink(s: string) {
  try {
    const u = new URL(s);
    return u.protocol === "https:" && !u.username && !u.password;
  } catch {
    return false;
  }
}
export function extract(
  data: { DOI?: string; "is-referenced-by-count"?: number },
  p: Paper,
) {
  const n = data?.["is-referenced-by-count"];
  return typeof data?.DOI === "string" &&
    key(data.DOI) === key(p.doi) &&
    typeof n === "number" &&
    Number.isSafeInteger(n) &&
    n >= 0
    ? n
    : null;
}
