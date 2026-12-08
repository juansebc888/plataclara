import type { ExtraSection } from "./types";

export const SECTIONS: ExtraSection[] = [
  {
    title: "¿En la casa, en Nequi o en un CDT?",
    intro:
      "Las tres sirven para cosas distintas. Mira las cuatro preguntas que importan: ¿gana intereses?, ¿qué tan rápido la saco?, ¿qué pasa si me roban? y ¿quién me la protege si la entidad quiebra?",
    items: [
      {
        h: "Plata en la casa (alcancía, colchón)",
        p: [
          "Intereses: ninguno. Con los años la plata compra menos, porque las cosas suben de precio.",
          "Rapidez: la sacas al instante. Eso también es el problema: es muy fácil gastarla.",
          "Si te roban o hay un incendio: la pierdes toda. Nadie te la devuelve.",
          "Seguro de depósitos: no tiene.",
        ],
      },
      {
        h: "Nequi o cuenta de ahorros (bolsillos y metas)",
        p: [
          "Intereses: pocos o ninguno en el saldo normal. Algunas billeteras y bancos digitales pagan más en bolsillos especiales. En noviembre de 2026 Nequi empezó a ofrecer \"bolsillos interesantes\" con rendimiento, pero por ahora no le llegan a todo el mundo. Revisa en la app si te aparece y a qué tasa.",
          "Rapidez: sacas la plata cuando quieras, desde el celular o en un cajero o corresponsal.",
          "Si te roban el celular: la plata no está en el celular, está en la cuenta. Bloquea la app y cambia la clave rápido.",
          "Seguro de depósitos: si la entidad está vigilada por la Superfinanciera e inscrita en Fogafín, tu plata está asegurada hasta $50 millones por persona y por entidad si esa entidad quiebra.",
        ],
      },
      {
        h: "CDT",
        p: [
          "Intereses: los más altos de los tres. La tasa queda fija desde el día que lo abres.",
          "Rapidez: lenta. La plata queda quieta hasta la fecha final (por ejemplo, 3, 6 o 12 meses).",
          "Si te roban: no te pueden robar un CDT de la casa. Está a tu nombre en el banco.",
          "Seguro de depósitos: también lo cubre Fogafín, hasta $50 millones por persona y por entidad.",
        ],
      },
      {
        h: "¿Qué es la Superfinanciera y qué es Fogafín?",
        p: [
          "La Superfinanciera (Superintendencia Financiera) es la entidad del Estado que vigila a bancos y billeteras. Fogafín es el fondo del Estado que te devuelve tu plata, hasta $50 millones, si un banco vigilado quiebra.",
        ],
      },
    ],
  },
  {
    title: "¿Puedo sacar la plata de un CDT antes de tiempo?",
    items: [
      {
        h: "En general, no",
        p: [
          "Según la Superfinanciera, un CDT normal no se puede redimir (cobrar) antes de la fecha final. Te toca esperar.",
          "Hay salidas raras: venderle el CDT a otra persona con descuento, o algunos \"CDT flexibles\" que sí dejan sacar la plata pero pagan menos. No cuentes con eso.",
        ],
      },
      {
        h: "Si lo que ganas cambia cada día",
        p: [
          "Mete al CDT solo plata que de verdad no vas a necesitar en ese tiempo.",
          "Primero ten un colchón para emergencias en Nequi o en una cuenta de ahorros, donde la sacas al instante. Después, lo que sobre, al CDT.",
          "Un CDT corto (3 o 6 meses) te deja la plata libre más pronto. Paga un poco menos, pero te da más aire.",
        ],
      },
    ],
  },
  {
    title: "¿Dónde guardo los $5.000 diarios mientras junto para el CDT?",
    items: [
      {
        h: "En un bolsillo o meta, no debajo del colchón",
        p: [
          "Un CDT se abre con una suma completa, por ejemplo $100.000. No recibe plata de a poquitos.",
          "Mientras juntas, guarda cada día en un bolsillo o meta de Nequi, o en una cuenta de ahorros. Si te pagan en efectivo, puedes meterla en un corresponsal o cajero.",
          "Cuando llegues al mínimo, pasa esa plata al CDT y vuelve a empezar el bolsillo desde cero.",
        ],
      },
    ],
  },
  {
    title: "¿Qué quiere decir \"~10,5% al año\"?",
    items: [
      {
        h: "Es un ejemplo, no una promesa",
        p: [
          "La calculadora usa más o menos 10,5% al año como ejemplo. Quiere decir que por cada $100.000 que dejas un año, recibes unos $10.500 de intereses, antes de descuentos.",
          "Las tasas cambian casi cada semana y cada banco paga distinto. La que te den puede ser más alta o más baja.",
        ],
      },
      {
        h: "Dónde comparar tasas",
        p: [
          "La Superfinanciera publica las tasas de CDT de cada banco. Entra a superfinanciera.gov.co, busca \"Estadísticas e informes\", luego las estadísticas de tasas de interés de captación. El Banco de la República también publica el promedio de los CDT.",
          "Compara siempre la tasa \"efectivo anual\" (E.A.) y el mismo plazo.",
        ],
      },
      {
        h: "¿Qué es la retención en la fuente?",
        p: [
          "Es un pedacito de los intereses que el banco le guarda al Estado como anticipo de impuestos. Por eso te llega un poco menos de lo que dice la tasa. Las cifras de la calculadora ya la descuentan.",
        ],
      },
    ],
  },
];
