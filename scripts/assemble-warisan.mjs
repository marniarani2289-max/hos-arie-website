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
if (createHash("sha256").update(video).digest("hex") !== "db7dbfe53a66c8db2c9aacfe86c43fbf277691dcd78047010025c9091196a8b5") {
  throw new Error("Berkas video pembelajaran Raja Ali Haji tidak lengkap.");
}
writeFileSync("public/materials/raja-ali-haji-pembelajaran.mp4", video);

const cogan = Buffer.concat(Array.from({ length: 8 }, (_, i) =>
  readFileSync(`materials/antara-cogan-dan-traktat/part0${i}`)
));
if (createHash("sha256").update(cogan).digest("hex") !== "cce303659b8f1f04e918f471d344ed80e21670c6363df3727195daccefd8d5ee") {
  throw new Error("Berkas PDF Antara Cogan dan Traktat tidak lengkap.");
}
writeFileSync("public/materials/antara-cogan-dan-traktat.pdf", cogan);
