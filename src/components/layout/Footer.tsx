import Link from "next/link";
import { SITE } from "@/content/site";
import styles from "./Footer.module.css";

const LINKS = [
  { href: "/", label: "Inicio" },
  { href: "/ayuda", label: "Hablar con alguien" },
  { href: "/glosario", label: "Qué significa cada palabra" },
  { href: "/sobre-el-proyecto", label: "Quiénes somos" },
  { href: "/privacidad", label: "Privacidad" },
] as const;

/** Server Component — no interactivity, ships zero JS. */
export function Footer() {
  return (
    <footer className={styles.footer}>
      <div className="shell">
        <p className={styles.note}>
          <strong>{SITE.name}</strong> es un proyecto educativo independiente
          hecho en {SITE.city}. No es un banco ni presta plata. Las cifras
          vienen de fuentes oficiales; antes de firmar algo, confírmalo con la
          entidad.
        </p>
        <ul className={styles.links}>
          {LINKS.map((l) => (
            <li key={l.href}>
              <Link href={l.href} prefetch={false} className={styles.link}>
                {l.label}
              </Link>
            </li>
          ))}
        </ul>
        <p className={styles.base}>
          Información general. No es asesoría financiera personalizada.
        </p>
      </div>
    </footer>
  );
}
