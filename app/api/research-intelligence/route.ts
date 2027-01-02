import { NextResponse } from "next/server";
import { records, author, university } from "../../academic/model";
import { directory } from "../../academic/directory";
import { expertise } from "../../academic/knowledge";

// Expose only the existing public academic catalogue. No secrets, tokens or account data.
export const revalidate = 3600;
export function GET() {
  return NextResponse.json({
    version: 1,
    author,
    university,
    papers: records,
    profiles: directory(true).map(([name, identifier, url]) => ({ name, identifier, url })),
    topics: expertise.map(({ id, labels, dois }) => ({ id, labels, dois })),
  }, { headers: { "Cache-Control": "public, s-maxage=3600, stale-while-revalidate=86400" } });
}
