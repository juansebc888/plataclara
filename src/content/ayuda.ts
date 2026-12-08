/**
 * Canales de ayuda reales. Verificado en diciembre de 2026. Revisar cada año.
 *
 * - Superfinanciera: 018000 120 100 y 601 594 0200, según su página de
 *   canales de atención (superfinanciera.gov.co/publicaciones/20650).
 * - Daviplata #688 y botón "¿Necesita ayuda?": Blu Radio y guía UTS.
 * - Casa del Consumidor de la SIC en Barranquilla: El Heraldo, 11/03/2026.
 * - Consultorios jurídicos Uninorte y Uniatlántico: documentos oficiales
 *   de cada universidad.
 */

export type HelpChannel = {
  name: string;
  forWhat: string;
  how: string;
  cost: string;
  tone: "blue" | "green" | "red";
  url?: string;
  urlLabel?: string;
};

export const CHANNELS: HelpChannel[] = [
  {
    name: "Paso 1: reclama a la misma entidad",
    forWhat:
      "Siempre se empieza aquí: un cobro raro, un descuento que no reconoces, una deuda que no es tuya.",
    how: "Pídelo por escrito, o por teléfono, y pide el número de radicado. Anótalo. La entidad tiene 15 días hábiles para responderte.",
    cost: "Gratis.",
    tone: "blue",
  },
  {
    name: "Paso 2: el Defensor del Consumidor Financiero",
    forWhat:
      "Si la entidad no te respondió en 15 días hábiles, o la respuesta no te sirve.",
    how: "Cada banco tiene uno, y no trabaja para el banco: es independiente. Búscalo en el registro de la Superfinanciera o pregunta por él en cualquier oficina del banco. Lleva tu radicado.",
    cost: "Gratis. La ley dice que no te puede costar nada.",
    tone: "green",
    url: "https://www.superfinanciera.gov.co/publicaciones/11222/defensor-del-consumidor-financiero/",
    urlLabel: "Registro de defensores",
  },
  {
    name: "Paso 2 (otra opción): la Superfinanciera",
    forWhat:
      "En vez del Defensor, puedes ir a la Superintendencia Financiera, que todos llaman Superfinanciera. Es la oficina del gobierno que vigila a los bancos.",
    how: "Llama gratis al 018000 120 100 desde cualquier ciudad, o al 601 594 0200. Ahí te explican cómo poner la queja, o la pones en su página. Lleva tu radicado del paso 1.",
    cost: "Gratis.",
    tone: "blue",
    url: "https://www.superfinanciera.gov.co/publicaciones/20650",
    urlLabel: "Quejas en superfinanciera.gov.co",
  },
  {
    name: "Policía o Fiscalía",
    forWhat:
      "Si te amenazan, o si alguien sacó un crédito con tu nombre (eso se llama suplantación). Eso no es una deuda: es un delito.",
    how: "Denuncia. Puedes hacerlo en línea en la página de la Fiscalía o en persona. No necesitas abogado.",
    cost: "Gratis.",
    tone: "red",
    url: "https://www.fiscalia.gov.co",
    urlLabel: "fiscalia.gov.co",
  },
];

export const RIGHTS_NOTES: string[] = [
  "Ninguno de estos trámites cuesta plata. Si alguien te cobra por hacerlos, desconfía.",
  "No tienes que saber escribir bien. Puedes reclamar por teléfono o en persona, y pedir que te den el número de radicado.",
  "Ver tu reporte en Datacrédito o TransUnion es gratis, todas las veces que quieras. Lo dice la ley (Ley 1266, cambiada por la Ley 2157 de 2021).",
];
