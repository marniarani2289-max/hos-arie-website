import type { Metadata } from "next";
import Preview from "./Preview";
import "../academic.css";
export const metadata: Metadata = {
  title: "RAHRN · Mobile layout check",
  robots: { index: false, follow: false },
};
export default function Page() {
  return <Preview />;
}
