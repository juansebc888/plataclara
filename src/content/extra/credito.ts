import type { ExtraSection } from "./types";

export const SECTIONS: ExtraSection[] = [
    {
      title: "Antes de firmar un préstamo.",
      intro: "Haz estas preguntas. Si no te las responden claro y por escrito, no firmes.",
      items: [
        {
          h: "¿Cuánto pago en total?",
          p: [
            "No preguntes solo la cuota. Pregunta: «Si me prestan $1.000.000, ¿cuánto termino pagando en total, con todo?». La diferencia es lo que te cuesta el préstamo.",
          ],
        },
        {
          h: "¿Qué cobros van aparte de los intereses?",
          p: [
            "Seguros, estudio de crédito, aval, cuota de manejo. Todo eso sube el costo. La entidad tiene que decírtelo antes de firmar.",
          ],
        },
        {
          h: "¿Puedo pagar antes sin multa?",
          p: [
            "En Colombia tienes derecho a pagar antes, total o parcialmente, sin que te cobren penalidad. Si te dicen que no, desconfía.",
          ],
        },
        {
          h: "¿Qué pasa si me atraso?",
          p: [
            "Pregunta cuánto cobran de interés de mora y después de cuántos días te reportan. La ley obliga a avisarte antes del reporte negativo.",
          ],
        },
      ],
    },
    {
      title: "Cuánto pedir.",
      items: [
        {
          h: "La regla de la tercera parte",
          p: [
            "Suma todas tus cuotas (préstamos, celular a cuotas, fiados). Si pasan de un tercio de lo que ganas en un mes malo, ya estás muy apretado. No pidas más.",
          ],
        },
        {
          h: "Para qué sí y para qué no",
          p: [
            "Tiene sentido pedir para algo que te ayude a ganar más (mercancía, una herramienta, la moto del trabajo). Pedir para gastos del día o para pagar otra deuda casi siempre termina peor.",
          ],
        },
        {
          h: "Dónde pedir un préstamo pequeño legal",
          p: [
            "Cooperativas, bancos con microcrédito (Bancamía, Banco Mundo Mujer, Banco W, entre otros) y las líneas que aparecen en Ayuda del gobierno. Todos deben estar vigilados por la Superfinanciera o la Supersolidaria: búscalos en su página antes de firmar.",
          ],
        },
      ],
    },
  ];
