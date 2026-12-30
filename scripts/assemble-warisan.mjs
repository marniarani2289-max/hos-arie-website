import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { createHash } from "node:crypto";

// Keep the full-resolution PDF as a single static download.
const name = "warisan-intelektual-raja-ali-haji";
const pdf = Buffer.concat(Array.from({length: 8}, (_, i) =>
  readFileSync(`materials/${name}/part0${i}`)
));
if (createHash("sha256").update(pdf).digest("hex") !== "788ae44309cd18e48b0acb66d2dec3d33374866ecad0db803a70abc334ac44b9") {
  throw new Error("Berkas PDF Warisan Intelektual Raja Ali Haji tidak lengkap.");
}
mkdirSync("public/materials", {recursive: true});
writeFileSync(`public/materials/${name}.pdf`, pdf);

const video = Buffer.concat(Array.from({ length: 18 }, (_, i) =>
  readFileSync(`materials/raja-ali-haji-video/part${String(i).padStart(2, "0")}`)
));
if (createHash("sha256").update(video).digest("hex") !== "a080f85d92933feeb0e3bc41babadca3b1f383943be88ea4c3d264dd651f1f69") {
  throw new Error("Berkas video pembelajaran Raja Ali Haji tidak lengkap.");
}
writeFileSync("public/materials/raja-ali-haji-pembelajaran.mp4", video);
