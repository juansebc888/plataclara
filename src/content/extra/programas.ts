import type { ExtraSection } from "./types";

export const SECTIONS: ExtraSection[] = [
    {
      title: "Cómo no perderte una ayuda.",
      items: [
        {
          h: "Ten el Sisbén al día",
          p: [
            "Casi todas las ayudas del Estado miran tu grupo del Sisbén. Si te cambiaste de casa o cambió tu hogar, pide la actualización en la oficina del Sisbén de tu municipio. Es gratis.",
          ],
        },
        {
          h: "Nadie cobra por inscribirte",
          p: [
            "Inscribirte a un programa del Estado no cuesta nada. Si alguien te pide plata para «meterte» o «subirte de puesto», es estafa.",
          ],
        },
        {
          h: "Revisa solo en páginas oficiales",
          p: [
            "Las páginas del gobierno terminan en .gov.co. Si un enlace que te llegó por WhatsApp no termina así, no pongas tus datos.",
          ],
        },
      ],
    },
    {
      title: "Palabras que vas a encontrar.",
      items: [
        { h: "Convocatoria", p: ["Es el llamado abierto para postularte a un programa. Tiene fecha de inicio y de cierre. Si se cierra, toca esperar la siguiente."] },
        { h: "Formalizado", p: ["Que tu negocio está registrado ante la Cámara de Comercio y tiene RUT. Es decir, existe en los papeles, no solo en la práctica."] },
        { h: "Unidad productiva", p: ["Cualquier actividad con la que produces o vendes algo para ganarte la vida. Tu taller de costura en la casa es una unidad productiva, aunque no esté registrado."] },
        { h: "Corresponsal bancario", p: ["Una tienda, droguería o papelería donde puedes consignar o pagar como si fuera un banco. Tiene el aviso del banco en la puerta."] },
      ],
    },
    {
      title: "Algunas páginas oficiales no terminan en .gov.co.",
      items: [
        { h: "fondoemprender.com", p: ["Es la página oficial del Fondo Emprender del SENA. Llega a ella también desde sena.edu.co."] },
        { h: "bancoldex.com", p: ["Bancóldex es una sociedad de economía mixta: un banco del Estado que funciona como empresa. Por eso no usa .gov.co."] },
        { h: "camarabaq.org.co", p: ["La Cámara de Comercio de Barranquilla no es del gobierno. Es una entidad privada que cumple funciones públicas, como el registro de negocios. Por eso termina en .org.co."] },
        { h: "Cómo estar segura", p: ["Escribe tú misma la dirección en el navegador. No entres por enlaces que te llegan por WhatsApp."] },
      ],
    },
  ];
