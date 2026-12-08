import type { ExtraSection } from "./types";

export const SECTIONS: ExtraSection[] = [
  {
    title: "Palabras que te van a decir.",
    items: [
      {
        h: "Radicado",
        p: ["Es el número de tu reclamo. Es la prueba de que reclamaste y cuándo. Pídelo siempre y anótalo."],
      },
      {
        h: "Días hábiles",
        p: ["Son los días de lunes a viernes, sin contar festivos. 15 días hábiles son unas tres semanas."],
      },
      {
        h: "Entidad vigilada",
        p: ["Un banco, cooperativa o billetera como Daviplata que la Superfinanciera controla. Si es vigilada, tiene Defensor del Consumidor."],
      },
      {
        h: "Escalar",
        p: ["Llevar tu reclamo a alguien más arriba cuando la entidad no te responde: el Defensor o la Superfinanciera."],
      },
    ],
  },
  {
    title: "Daviplata me cobró algo que no entiendo.",
    intro: "Daviplata es de Davivienda, un banco vigilado por la Superfinanciera. Así que tienes los mismos derechos que con cualquier banco.",
    items: [
      {
        h: "1. Reclama en la app o por teléfono",
        p: [
          "En la app, busca el botón \"¿Necesita ayuda?\". También puedes marcar #688 desde tu celular. Di qué cobro fue, la fecha y cuánto. Pide el radicado.",
          "Ojo: Daviplata nunca te pide claves. Sus correos terminan en @davivienda.com.",
        ],
      },
      {
        h: "2. Si no te responden",
        p: [
          "Espera 15 días hábiles. Si nada, ve al Defensor del Consumidor Financiero de Davivienda. Lo encuentras en el registro de defensores de la Superfinanciera, o pregunta en cualquier oficina de Davivienda en Barranquilla.",
          "O llama gratis a la Superfinanciera: 018000 120 100.",
        ],
      },
    ],
  },
  {
    title: "Un banco me cobra una deuda que no es mía.",
    items: [
      {
        h: "1. Pide la prueba por escrito",
        p: [
          "Escríbele al banco: \"Esa deuda no es mía. Envíenme copia del contrato o pagaré que yo firmé\". Pide el radicado. No pagues nada mientras tanto.",
        ],
      },
      {
        h: "2. Si alguien usó tu nombre, denuncia",
        p: [
          "Eso se llama suplantación. Denuncia en la Fiscalía, en línea o en persona. Es gratis. Guarda la copia de la denuncia y mándasela al banco.",
        ],
      },
      {
        h: "3. Mira tu reporte gratis",
        p: [
          "Revisa en Datacrédito y en TransUnion si te reportaron. Consultar es gratis siempre (Ley 1266, el derecho de habeas data).",
          "Si hay un dato falso, reclama. Tienen 15 días hábiles para responder. Mientras tanto, tu reporte debe decir \"reclamo en trámite\".",
        ],
      },
      {
        h: "4. Si no te hacen caso",
        p: [
          "Si el problema es con el banco, escala a la Superfinanciera. Si es con Datacrédito o TransUnion, quéjate ante la Superintendencia de Industria y Comercio (SIC). Las dos son gratis.",
        ],
      },
      {
        h: "Te llaman a toda hora: eso tiene límites",
        p: [
          "Por la Ley 2300 de 2023, solo pueden contactarte para cobrar de lunes a viernes de 7 a.m. a 7 p.m., y los sábados de 8 a.m. a 3 p.m. Nunca domingos ni festivos.",
          "Tampoco pueden ir a tu casa o tu trabajo a cobrar, ni llamar a tus familiares o referencias. Si lo hacen, quéjate ante la Superfinanciera o la SIC.",
        ],
      },
    ],
  },
  {
    title: "Quiero hablar con una persona en Barranquilla.",
    intro: "Estos lugares existen y atienden gratis. Antes de ir, busca el horario y la dirección actual en su página oficial, porque cambian.",
    items: [
      {
        h: "Consultorio jurídico de la Universidad del Norte",
        p: ["Estudiantes de derecho, guiados por abogados, te asesoran gratis. Atiende a gente de todo el Atlántico."],
      },
      {
        h: "Consultorio jurídico de la Universidad del Atlántico",
        p: ["Funciona desde 1972 y también ayuda a personas que no pueden pagar abogado."],
      },
      {
        h: "Casa del Consumidor de la SIC",
        p: ["La Superintendencia de Industria y Comercio abrió una oficina en Barranquilla en 2026. Te orientan sobre tus derechos como consumidor."],
      },
      {
        h: "Una oficina de tu banco",
        p: ["Puedes reclamar en persona, hablando. Pide que lo radiquen y que te den el número."],
      },
    ],
  },
];
