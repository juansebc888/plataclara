/** Lectura más larga para cada página. Cada página tiene su archivo en ./extra/. */
export type { ExtraSection } from "./extra/types";
import { SECTIONS as presupuesto } from "./extra/presupuesto";
import { SECTIONS as credito } from "./extra/credito";
import { SECTIONS as deudas } from "./extra/deudas";
import { SECTIONS as estafas } from "./extra/estafas";
import { SECTIONS as empezando } from "./extra/empezando";
import { SECTIONS as programas } from "./extra/programas";
import { SECTIONS as ayuda } from "./extra/ayuda";

export const EXTRA = { presupuesto, credito, deudas, estafas, empezando, programas, ayuda };
