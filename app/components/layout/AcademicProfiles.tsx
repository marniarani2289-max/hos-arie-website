import { ArrowUpRight } from "lucide-react";
import styles from "./AcademicProfiles.module.css";

export default function AcademicProfiles({ id }: { id: boolean }) {
  const title = id ? "Profil akademik" : "Academic profiles";
  const profiles = [
    ["GARUDA", "10935998", "https://garuda.kemdiktisaintek.go.id/author/view/10935998"],
    ["SINTA", "7033817", ""],
    ["Google Scholar", "teno_PYAAAAJ", "https://scholar.google.com/citations?user=teno_PYAAAAJ&hl=" + (id ? "id" : "en")],
    ["ORCID", "0009-0000-3075-4733", "https://orcid.org/0009-0000-3075-4733"],
    ["Web of Science", "RWG-4159-2026", "https://www.webofscience.com/wos/author/record/RWG-4159-2026"],
    ["OpenAlex", "A5034600883", "https://openalex.org/authors/A5034600883"],
  ];

  return (
    <section className={styles.profiles} aria-label={title}>
      <strong className={styles.title}>{title}</strong>
      <ul>
        {profiles.map(([name, value, url]) => {
          const label = (
            <span>
              <b>{name}{url && <ArrowUpRight size={14} aria-hidden="true" />}</b>
              <span className={styles.value}>{value}</span>
            </span>
          );
          return (
            <li key={name}>
              {url ? (
                <a href={url} target="_blank" rel="noopener noreferrer"
                  aria-label={name + " " + value + (id ? " (tab baru)" : " (new tab)")}>
                  {label}
                </a>
              ) : label}
            </li>
          );
        })}
      </ul>
    </section>
  );
}
