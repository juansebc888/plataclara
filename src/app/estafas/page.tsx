import type { Metadata } from "next";
import { MoreInfo } from "@/components/ui/MoreInfo";
import { EXTRA } from "@/content/extra";
import { Art } from "@/components/ui/Art";
import { PageHero } from "@/components/ui/PageHero";
import { NextStep } from "@/components/ui/NextStep";
import { OfficialLink } from "@/components/ui/OfficialLink";
import { GOLDEN_RULES, SCAMS } from "@/content/estafas";
import shared from "../subpage.module.css";

export const metadata: Metadata = {
  title: "No caer en estafas",
  description:
    "Las cinco estafas financieras más comunes en Colombia, cómo se ven por dentro y qué hacer si ya caíste.",
  openGraph: {
    title: "No caer en estafas",
    description: "Las cinco estafas financieras más comunes en Colombia, cómo se ven por dentro y qué hacer si ya caíste.",
    url: "/estafas",
  },
  alternates: { canonical: "/estafas" },
};

export default function Page() {
  return (
    <>
      <PageHero
        title="No caer en estafas"
        answer={
          <>
            <p>
              Si te piden plata antes de darte algo (un préstamo, un premio,
              un subsidio o un trabajo), es estafa. Nada de verdad cobra por
              adelantado.
            </p>
            <p>No consignes nada. Pregúntale a alguien de confianza.</p>
          </>
        }
        art={<Art name="estafas" />}
        trail={[{ label: "No caer en estafas" }]}
      />

      <section className={shared.body}>
        <div className="shell">
          <h2 className="h2">Cinco señales de estafa.</h2>
          <ol className="list-plain">
            {GOLDEN_RULES.map(([t, d]) => (
              <li key={t}>
                <strong>{t}.</strong> {d}
              </li>
            ))}
          </ol>

          <div className="warn">
            <p>
              <strong>Si ya consignaste o diste tu clave o un código, hoy mismo:</strong>
            </p>
            <ol>
              <li>No consignes más. Eso no te devuelve lo anterior.</li>
              <li>
                Bloquea tu cuenta. Si tienes tarjeta, llama al número que está
                detrás de la tarjeta. Si usas Nequi o Daviplata y no tienes
                tarjeta, hazlo desde la app o la línea oficial (mira abajo).
              </li>
              <li>Cambia tu clave apenas recuperes el control.</li>
              <li>Guarda los chats, los números y los comprobantes.</li>
              <li>
                Denuncia. Llama gratis al <strong>122</strong> (Fiscalía) desde
                el celular, o al <strong>123</strong> (Policía) si es urgente.
                No necesitas abogado.
              </li>
            </ol>
            <OfficialLink href="https://www.fiscalia.gov.co" label="fiscalia.gov.co" />
          </div>

          <h2 className="h2">Si usas Nequi o Daviplata y diste el código.</h2>
          <p>
            El código que te llega por mensaje es la llave de tu cuenta. Si ya
            lo diste, actúa rápido.
          </p>
          <ul className="list-plain">
            <li>
              <strong>Nequi:</strong> entra a la app y busca la opción para
              bloquear tu cuenta. Si no puedes entrar, usa el chat de
              «Ayuda» o llama al <strong>300 600 0100</strong>. Después cambia
              tu clave en la app.
            </li>
            <li>
              <strong>Daviplata:</strong> entra a la app y toca «¿Necesitas
              ayuda?» para que un asesor bloquee la cuenta. También puedes
              marcar <strong>#688</strong> desde tu celular. Después cambia tu
              clave.
            </li>
            <li>
              Si un número no te contesta, búscalo dentro de la app oficial.
              Nunca uses un número que te mandó otra persona.
            </li>
          </ul>
          <OfficialLink href="https://ayuda.nequi.com.co/hc/es" label="ayuda.nequi.com.co" />

          <h2 className="h2">Protege tu WhatsApp.</h2>
          <ul className="list-plain">
            <li>
              <strong>Activa la verificación en dos pasos.</strong> En WhatsApp
              ve a Ajustes &gt; Cuenta &gt; Verificación en dos pasos y crea un
              PIN de seis números. Así nadie se queda con tu WhatsApp aunque
              tenga tu código.
            </li>
            <li>
              <strong>Bloquea y reporta al estafador.</strong> Abre el chat,
              toca el nombre o el número arriba y elige «Reportar» y
              «Bloquear». No respondas ni abras sus enlaces.
            </li>
          </ul>

          <h2 className="h2">¿Te dijeron que ganaste un subsidio?</h2>
          <p>
            Los subsidios de verdad, como <strong>Colombia Mayor</strong> y{" "}
            <strong>Renta Ciudadana</strong>, no cobran nada. Ni para
            inscribirte, ni para pagarte. Si te piden plata para «reclamar» un
            subsidio, es estafa.
          </p>
          <ul className="list-plain">
            <li>
              Prosperidad Social nunca te pide claves, códigos ni números de
              cuenta.
            </li>
            <li>
              Renta Ciudadana no tiene inscripción: el gobierno escoge a los
              hogares. Quien te ofrezca «inscribirte» te está engañando.
            </li>
            <li>
              Para saber si de verdad eres beneficiaria, consulta en la página
              de Prosperidad Social o llama a su línea{" "}
              <strong>601 482 9090</strong>.
            </li>
            <li>
              También puedes preguntar en la alcaldía, en la oficina de
              programas sociales o del adulto mayor.
            </li>
          </ul>
          <OfficialLink href="https://prosperidadsocial.gov.co" label="prosperidadsocial.gov.co" />

          <h2 className="h2">Palabras que te van a decir.</h2>
          <ul className="list-plain">
            <li>
              <strong>Radicado:</strong> el número que te dan cuando pones una
              queja o denuncia. Anótalo: con él preguntas cómo va tu caso.
            </li>
            <li>
              <strong>Entidad vigilada:</strong> un banco o billetera que el
              gobierno revisa a través de la Superfinanciera.
            </li>
          </ul>
        </div>
      </section>

      <section className={shared.details}>
        <div className="shell">
          <h2 className={`h2 ${shared.detailsHead}`}>Las estafas más comunes.</h2>
          {SCAMS.map((s) => (
            <div key={s.slug} className="more-details">
              <h3 className="h3">{s.name}</h3>
              <div className="more-body">
                <blockquote className={shared.quote}>{s.looksLike}</blockquote>
                <p>
                  <strong>La señal:</strong> {s.tell}
                </p>
                <ul className="list-plain">
                  {s.how.map((h) => (
                    <li key={h}>{h}</li>
                  ))}
                </ul>
                <p className={shared.gapTop}>
                  <strong>Si ya caíste:</strong> {s.ifCaught}
                </p>
              </div>
            </div>
          ))}

          <div className="more-details">
            <h3 className="h3">Si ya te pasó, no es culpa tuya</h3>
            <div className="more-body">
              <p>
                Los estafadores son profesionales. Usan la prisa, el susto y
                la esperanza. Caer no te hace ingenuo.
              </p>
              <p>
                Lo único que sí es un error es callarse por vergüenza.
                Denunciar ayuda a que agarren al que lo hizo.
              </p>
              <p>
                Si la estafa usó un banco o una entidad vigilada (vigilada por
                el gobierno), pon también la queja en la Superfinanciera.
              </p>
              <p>
                <OfficialLink href="https://www.superfinanciera.gov.co" label="superfinanciera.gov.co" />
              </p>
            </div>
          </div>
        </div>
      </section>

      <MoreInfo sections={EXTRA.estafas} />

      <NextStep
        links={[
          { href: "/programas", title: "¿Dónde pido un préstamo de verdad?" },
          { href: "/ayuda", title: "¿A quién le reclamo?" },
        ]}
      />
    </>
  );
}
