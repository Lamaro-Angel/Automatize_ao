import { useI18n } from "../i18n";
import { Img } from "./Img";

export function Gallery() {
  const { t } = useI18n();
  const g = t.gallery;
  return (
    <section className="gallery" data-theme="dark" aria-labelledby="gal-title">
      <div className="wrap gallery-head">
        <p className="eyebrow reveal">{g.eyebrow}</p>
        <h2 id="gal-title" className="h2 reveal">{g.title}</h2>
      </div>
      <div className="gallery-rail">
        <ul className="gallery-track">
          {g.items.map((it, i) => (
            <li key={it.img} className={`gallery-item g-${i}`}>
              <figure>
                <div className="gallery-img">
                  <Img name={it.img} alt={it.alt} sizes="(max-width: 720px) 78vw, 34vw" />
                </div>
                <figcaption>{it.caption}</figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
