/**
 * Glosario. Cada definición se escribe suponiendo que la persona nunca
 * ha oído la palabra, y sin usar otra palabra técnica para explicarla.
 */

import { REFERENCE } from "@/lib/finance";

const pct = (x: number) => `${(x * 100).toFixed(1).replace(".", ",")}%`;
const USURA_MES = Math.pow(1 + REFERENCE.usuraEA, 1 / 12) - 1;

export type Term = {
  term: string;
  short: string;
  long?: string;
  group: "cuentas" | "credito" | "deuda" | "ahorro";
};

export const TERMS: Term[] = [
  {
    term: "Cuota de manejo",
    short: "Lo que algunos bancos cobran cada mes solo por tener la cuenta abierta.",
    long: "Se descuenta sola, ganes o no ganes ese mes. Las cuentas de trámite simplificado no la cobran, por eso conviene preguntar siempre antes de abrir.",
    group: "cuentas",
  },
  {
    term: "Débito",
    short: "Gasta la plata que ya tienes en la cuenta.",
    long: "Si no hay saldo, no pasa la compra. No te endeudas con ella.",
    group: "cuentas",
  },
  {
    term: "Crédito",
    short: "Gasta plata que el banco te presta y que tienes que devolver.",
    long: "Siempre cobra intereses por prestarte la plata. Si no pagas a tiempo, además cobra intereses de mora y queda reportado en tu historial.",
    group: "credito",
  },
  {
    term: "Capital",
    short: "La plata que pediste prestada, sin contar los intereses.",
    long: "Si pediste $500.000, ese es el capital. Todo lo demás que pagues encima son intereses.",
    group: "deuda",
  },
  {
    term: "Interés",
    short: "Lo que cobra quien te presta, por prestarte.",
    long: "Se cuenta como un porcentaje. Lo importante no es el porcentaje solo, sino sobre qué plazo se cobra: 20% al mes es muchísimo más que 20% al año.",
    group: "deuda",
  },
  {
    term: "Tasa efectiva anual (E.A.)",
    short: "Lo que de verdad cuesta o rinde algo en un año.",
    long: "Es la que sirve para comparar. Cuando dos entidades te dan tasas distintas, pide siempre la efectiva anual: es la única que se puede comparar de forma justa.",
    group: "deuda",
  },
  {
    term: "Tasa nominal",
    short: "Una tasa incompleta que se ve más baja de lo que es.",
    long: "No incluye el efecto de que el interés se cobre varias veces al año. Por eso siempre parece más barata. Si te dan una tasa nominal, pide la efectiva anual.",
    group: "deuda",
  },
  {
    term: "Mora",
    short: "Estar atrasado en un pago.",
    long: "Desde el primer día de mora empiezan a correr intereses adicionales, y después de un tiempo queda reportado en tu historial.",
    group: "deuda",
  },
  {
    term: "Historial crediticio",
    short: "El registro de si has pagado lo que debes y cuándo.",
    long: "No mide cuánta plata tienes. Mide si cumples.",
    group: "credito",
  },
  {
    term: "Central de riesgo",
    short: "La empresa que guarda tu historial crediticio.",
    long: "En Colombia las más conocidas son Datacrédito y TransUnion. Tienes derecho a consultar gratis lo que dicen de ti.",
    group: "credito",
  },
  {
    term: "Tasa de usura",
    short: "El máximo que alguien puede cobrarte legalmente por prestarte.",
    long: `La Superfinanciera la publica cada mes en superfinanciera.gov.co, en el aviso "Superfinanciera certifica el Interés Bancario Corriente". La usura es 1,5 veces esa tasa. Para ${REFERENCE.usuraMes} el tope es ${pct(REFERENCE.usuraEA)} al año, más o menos ${pct(USURA_MES)} al mes. Un gota a gota que cobra 20% al mes te cobra casi 10 veces el tope. Por $100.000 prestados, en un mes el máximo legal de interés son unos $${Math.round(100000 * USURA_MES).toLocaleString("es-CO")}. El gota a gota te cobra $20.000. Cobrar por encima del tope es un delito, no solo un abuso.`,
    group: "deuda",
  },
  {
    term: "Microcrédito",
    short: "Un préstamo pequeño para un negocio pequeño.",
    long: "Está pensado para quien no tiene contrato de trabajo. En vez de carta laboral, miran cómo va tu negocio.",
    group: "credito",
  },
  {
    term: "Capital semilla",
    short: "Plata para arrancar un negocio que, si cumples las metas, no devuelves.",
    long: "También se le dice «condonable». No es lo mismo que un préstamo.",
    group: "credito",
  },
  {
    term: "CDT",
    short: "Guardar plata en un banco por un tiempo fijo, a cambio de un interés que te dicen desde el principio.",
    long: "Normalmente no se puede sacar antes de que venza. A cambio, rinde mucho más que tenerla quieta.",
    group: "ahorro",
  },
  {
    term: "Corresponsal bancario",
    short: "Una tienda o negocio del barrio donde puedes hacer cosas del banco.",
    long: "Sacar plata, consignar, pagar recibos. Evita tener que ir hasta una sucursal.",
    group: "cuentas",
  },
  {
    term: "Entidad vigilada",
    short: "Una entidad que controla el Estado: la Superintendencia Financiera (bancos) o, si es cooperativa de ahorro, la Supersolidaria.",
    long: "Si está vigilada, hay reglas que debe cumplir y alguien a quien quejarte gratis. Tus ahorros en un banco los respalda Fogafín; en una cooperativa vigilada, Fogacoop. Una ONG que solo presta no recibe ahorros, así que no la vigila la Superfinanciera: pregunta antes de pagar cualquier cosa.",
    group: "cuentas",
  },
  {
    term: "Fogafín",
    short: "El seguro que protege tu plata si el banco quiebra.",
    long: "Cubre hasta un monto por persona y por entidad. Solo aplica en bancos y entidades vigiladas por la Superfinanciera. En las cooperativas de ahorro vigiladas, el seguro equivalente es Fogacoop.",
    group: "ahorro",
  },
  {
    term: "Extracto",
    short: "El resumen de todo lo que entró y salió de tu cuenta.",
    long: "Sirve para revisar cobros que no reconoces y como prueba si toca reclamar.",
    group: "cuentas",
  },
  {
    term: "Trámite simplificado (depósito de bajo monto)",
    short: "Una cuenta fácil de abrir: solo te piden la cédula.",
    long: "No te piden carta laboral ni papeles de ingresos. Nequi, Daviplata y otras billeteras del celular funcionan así. Tiene un tope de cuánta plata puedes mover al mes.",
    group: "cuentas",
  },
  {
    term: "Refinanciar",
    short: "Cambiar las condiciones de una deuda para que la cuota te quepa.",
    long: "Casi siempre te dan más tiempo y la cuota baja. Ojo: si alargas el plazo, puedes pagar más intereses en total. Pregunta siempre cuánto pagas al final.",
    group: "deuda",
  },
  {
    term: "Gota a gota",
    short: "Préstamo informal de la calle, con cobro diario e intereses altísimos.",
    long: "Suelen cobrar 20% al mes o más, muy por encima del tope legal. Si te amenazan, denuncia gratis: Policía 123, GAULA 165 o Fiscalía 122.",
    group: "deuda",
  },
  {
    term: "Convocatoria",
    short: "Un llamado abierto para pedir plata o apoyo, con fecha de cierre.",
    long: "Por ejemplo, el Fondo Emprender del SENA o la alcaldía abren convocatorias de capital semilla para negocios. Hay que inscribirse antes de que cierre.",
    group: "credito",
  },
  {
    term: "Entidad vigilada",
    short: "Un banco, billetera o cooperativa que el Estado revisa.",
    long: "Si es vigilada, tiene reglas que cumplir y puedes quejarte ante quien la vigila. Búscala en superfinanciera.gov.co o en supersolidaria.gov.co.",
    group: "cuentas",
  },
  {
    term: "Radicado",
    short: "El número que te dan cuando pones una queja o haces un trámite.",
    long: "Guárdalo. Con ese número preguntas cómo va tu caso y pruebas que sí reclamaste.",
    group: "cuentas",
  },
  {
    term: "Retención en la fuente",
    short: "Un impuesto que te descuentan antes de pagarte.",
    long: "Por ejemplo, de lo que gana un CDT. No es un cobro extra del banco: es plata que va para la DIAN como adelanto de impuestos.",
    group: "ahorro",
  },
  {
    term: "Superfinanciera",
    short: "La entidad del Estado que vigila a bancos, billeteras y aseguradoras.",
    long: "Se llama Superintendencia Financiera de Colombia. Si el banco y el Defensor del Consumidor Financiero no te resuelven una queja, te puedes quejar allá. También publica la tasa de usura cada mes.",
    group: "cuentas",
  },
  {
    term: "Supersolidaria",
    short: "La entidad del Estado que vigila a las cooperativas y fondos de empleados.",
    long: "Se llama Superintendencia de la Economía Solidaria. Si tienes un problema con una cooperativa, la queja va allá.",
    group: "cuentas",
  },
];

export const GROUPS: { key: Term["group"]; label: string }[] = [
  { key: "cuentas", label: "Cuentas y bancos" },
  { key: "ahorro", label: "Ahorro" },
  { key: "credito", label: "Crédito" },
  { key: "deuda", label: "Deudas e intereses" },
];
