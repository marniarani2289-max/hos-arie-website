import { directory } from "../../academic/directory";
import { ArrowUpRight } from "lucide-react";
import styles from "./AcademicProfiles.module.css";

export default function AcademicProfiles({ id }: { id: boolean }) {
  const title = id ? "Profil akademik" : "Academic profiles";
  const profiles = directory(id);
  return (
    <section className={styles.profiles} aria-label={title}>
      <strong className={styles.title}>{title} · <a href={id ? "/id/academic" : "/academic"} style={{textDecoration:"underline",textUnderlineOffset:"4px"}}>{id ? "Buka dasbor" : "Open dashboard"} ↗</a></strong>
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
