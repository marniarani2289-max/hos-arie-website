import Icon from "./Icon";
import "./folio.css";
export default function Footer({ id }: { id: boolean }) {
  const prefix = id ? "/id" : "";
  return (
    <footer className="hs hs-footer" lang={id ? "id" : "en"}>
      <div className="hs-wrap">
        <div id="contact" className="hs-foot-main">
          <h2 lang="id">
            Merawat ilmu.
            <br />
            Mengabdi pada peradaban.
          </h2>
          <div>
            <p>
              {id
                ? "Saya terbuka untuk kolaborasi di bidang hukum, pendidikan, dan teknologi digital."
                : "I welcome collaborations in law, education and digital technology."}
            </p>
            <a className="hs-link" href={prefix + "/contact"}>
              {id ? "Hubungi saya" : "Contact me"}
              <Icon />
            </a>
          </div>
        </div>
        <nav
          aria-label={
            id ? "Profil dan media sosial" : "Profile and social links"
          }
        >
          {[
            [id ? "Profil" : "Profile", prefix + "/about"],
            [
              "Google Scholar",
              "https://scholar.google.com/citations?user=teno_PYAAAAJ&hl=en",
            ],
            ["YouTube", "https://www.youtube.com/@hukumpreneur"],
            ["Instagram", "https://www.instagram.com/hossibarani/"],
            ["Facebook", "https://www.facebook.com/hossibarani/"],
          ].map(([text, url]) => (
            <a href={url} key={url}>
              {text}
              {url.startsWith("https") && <Icon name="arrow-up-right" />}
            </a>
          ))}
        </nav>
        <div className="hs-split">
          <p>
            © {new Date().getFullYear()} Dr. Hos Arie Rhamadhan Sibarani, S.H.,
            M.H.
          </p>
          <a href="#top">
            {id ? "Kembali ke atas" : "Back to top"}
            <Icon name="arrow-up" />
          </a>
        </div>
      </div>
    </footer>
  );
}
