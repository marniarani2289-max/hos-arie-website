import Image from "next/image";
import {
  programmeCards,
  type ProgrammeLocale,
  institutePilot,
  lexnusaCohort,
} from "@/lib/programmes/catalogue";
import Icon from "./Icon";
import "./folio.css";

export default function Home({ locale }: { locale: ProgrammeLocale }) {
  const id = locale === "id";
  const t = (en: string, ind: string) => (id ? ind : en);
  const prefix = id ? "/id" : "";
  const studies = [
    {
      id: "framework",
      href: "/research/malay-ethical-constitutionalism",
      meta: t("Research framework", "Kerangka riset"),
      title: t(
        "Malay Ethical Constitutionalism",
        "Konstitusionalisme Etis Melayu",
      ),
      description: t(
        "How did Raja Ali Haji understand the limits of a ruler’s authority?",
        "Bagaimana Raja Ali Haji memandang batas kewenangan seorang penguasa?",
      ),
    },
    {
      id: "tuhfat-al-nafis",
      href: "/research/tuhfat-al-nafis",
      meta: t("Video 23:17 · PDF · Indonesian", "Video 23:17 · PDF"),
      title: t(
        "Tuhfat al-Nafis and the succession of 1857",
        "Tuhfat al-Nafis dan perebutan takhta 1857",
      ),
      description: t(
        "Who could claim the throne of Riau–Lingga, and whose support mattered?",
        "Siapa yang berhak atas takhta Riau–Lingga dan dukungan siapa yang menentukan?",
      ),
    },
    {
      id: "kajian-budaya-cetak",
      href: "/research/budaya-cetak-riau-lingga",
      meta: t("Video 17:44 · PDF · Indonesian", "Video 17:44 · PDF"),
      title: t(
        "Print and political authority in Riau–Lingga",
        "Budaya cetak dan legitimasi politik di Riau–Lingga",
      ),
      description: t(
        "How did printing reshape the exchange of ideas between Riau and Singapore?",
        "Bagaimana percetakan mengubah pertukaran gagasan antara Riau dan Singapura?",
      ),
    },
  ];
  return (
    <div className="hs hs-home" lang={locale}>
      <section
        className="hs-hero"
        id="intro"
        tabIndex={-1}
        aria-labelledby="hs-title"
      >
        <div className="hs-wrap hs-intro">
          <div className="hs-copy">
            <p className="hs-eyebrow">
              {t(
                "Legal scholar in the Riau Islands",
                "Akademisi hukum di Kepulauan Riau",
              )}
            </p>
            <h1 id="hs-title">
              {t("Malay thought and", "Pemikiran Melayu dan")}
              <br />
              {t("constitutional law", "hukum tata negara")}
            </h1>
            <p className="hs-lead">
              {t(
                "I study what Raja Ali Haji’s writings on justice and the duties of rulers can teach us about the limits of power today.",
                "Saya meneliti pemikiran Raja Ali Haji tentang keadilan dan kewajiban penguasa untuk memahami batas kekuasaan hari ini.",
              )}
            </p>
            <div className="hs-actions">
              <a className="hs-primary" href={prefix + "/research"}>
                {t("Explore research", "Jelajahi riset")}
                <Icon />
              </a>
              <a className="hs-link" href={prefix + "/contact"}>
                {t("Contact me", "Hubungi saya")}
              </a>
            </div>
          </div>
          <div className="hs-photo">
            <Image
              src="/images/profile/hos-arie.png"
              priority
              width={1117}
              height={1408}
              sizes="(min-width: 1080px) 512px, (min-width: 760px) 42vw, 320px"
              alt={t(
                "Dr. Hos Arie Sibarani in traditional Malay dress",
                "Dr. Hos Arie Sibarani mengenakan busana Melayu",
              )}
            />
          </div>
        </div>
      </section>
      <section
        className="hs-wrap hs-block"
        id="studies"
        aria-labelledby="hs-studies"
      >
        <div className="hs-split">
          <h2 id="hs-studies">{t("Selected research", "Riset pilihan")}</h2>
          <a className="hs-link" href={prefix + "/publications"}>
            {t("All publications", "Semua publikasi")}
            <Icon />
          </a>
        </div>
        <div className="hs-studies">
          {studies.map((study) => (
            <article id={study.id} key={study.id}>
              <a href={study.href} className="hs-study">
                <span className="hs-illustration" aria-hidden="true"></span>
                <span className="hs-meta">{study.meta}</span>
                <div className="hs-name">
                  <h3>{study.title}</h3>
                  <Icon />
                </div>
                <p>{study.description}</p>
              </a>
            </article>
          ))}
        </div>
        <details className="hs-sources">
          <summary>
            {t(
              "Three works behind the framework",
              "Tiga karya yang mendasari kerangka riset",
            )}
          </summary>
          <dl>
            {[
              [
                "Gurindam Dua Belas",
                t(
                  "Character and the ethics of leadership",
                  "Budi pekerti dan etika kepemimpinan",
                ),
              ],
              [
                "Tsamarat al-Muhimmah",
                t(
                  "Justice and the duties of public officials",
                  "Keadilan dan kewajiban pejabat publik",
                ),
              ],
              [
                "Muqaddimah fi Intizam Waza’if al-Malik",
                t(
                  "Institutions and the limits of power",
                  "Lembaga pemerintahan dan batas kekuasaan",
                ),
              ],
            ].map(([name, theme]) => (
              <div key={name}>
                <dt>{name}</dt>
                <dd>{theme}</dd>
              </div>
            ))}
          </dl>
        </details>
        <a className="hs-record" href={prefix + "/publications"}>
          <span className="hs-meta">
            {t("Doctoral research · 2025", "Riset doktoral · 2025")}
          </span>
          <span>
            {t(
              "The Riau–Lingga Sultanate in the Perspective of Maqasid al-Shariah",
              "Kesultanan Riau–Lingga dalam Perspektif Maqasid al-Syariah",
            )}
          </span>
          <Icon />
        </a>
      </section>
      <section id="programmes" className="hs-band" aria-labelledby="hs-teach">
        <div className="hs-wrap hs-block hs-teach">
          <div>
            <h2 id="hs-teach">{t("Teaching", "Kelas")}</h2>
            <a href="/kuliah" className="hs-link">
              {t("Law courses", "Kuliah hukum")}
              <Icon />
            </a>
          </div>
          <div>
            {programmeCards[locale].map((item) => (
              <a className="hs-row" key={item.href} href={item.href}>
                <div>
                  <h3>{item.title}</h3>
                  <p>
                    {item.href === institutePilot.href
                      ? t("Past schedule · ", "Jadwal terdahulu · ") +
                        institutePilot.dates[locale]
                      : item.href === lexnusaCohort.href
                        ? item.status + " · " + lexnusaCohort.fee[locale]
                        : item.status + " · " + item.format}
                  </p>
                </div>
                <Icon />
              </a>
            ))}
            <a className="hs-row" href="/pelatihan-ai">
              <h3>
                {t(
                  "AI training for teachers and institutions",
                  "Pelatihan AI untuk guru dan institusi",
                )}
              </h3>
              <Icon />
            </a>
          </div>
        </div>
      </section>
      <section className="hs-wrap hs-forum">
        <div>
          <a className="hs-link" href="/biaf">
            Batam International Academic Forum
            <Icon />
          </a>
          <p>
            {t(
              "An academic network in development",
              "Jejaring akademik dalam pengembangan",
            )}
          </p>
        </div>
        <a className="hs-link" href="/biaf/summit">
          ASEAN Scholarly Publishing Summit
          <Icon />
        </a>
      </section>
    </div>
  );
}
