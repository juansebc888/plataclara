import type { ExtraSection } from "@/content/extra";
import shared from "@/app/subpage.module.css";

/** Server Component. Longer reading under each page's quick answer. */
export function MoreInfo({ sections }: { sections: ExtraSection[] }) {
  return (
    <>
      {sections.map((s) => (
        <section key={s.title} className={shared.more}>
          <div className="shell">
            <h2 className="h2">{s.title}</h2>
            {s.intro ? <p className="lede" style={{ marginTop: 14 }}>{s.intro}</p> : null}
            <div className="prose" style={{ marginTop: 24 }}>
              {s.items.map((it) => (
                <div key={it.h} className="more-details">
                  <h3 className="h3">{it.h}</h3>
                  {it.p.map((t) => (
                    <p key={t}>{t}</p>
                  ))}
                </div>
              ))}
            </div>
          </div>
        </section>
      ))}
    </>
  );
}
