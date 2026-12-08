import type { ExtraSection } from "./types";

export const SECTIONS: ExtraSection[] = [
    {
      title: "Un ejemplo de verdad.",
      intro:
        "Doña Marta vende arepas en el centro. Un día bueno saca $90.000 libres; uno malo, $35.000. Trabaja 26 días al mes.",
      items: [
        {
          h: "1. Lo fijo",
          p: [
            "Arriendo $450.000, servicios $120.000 y el colegio del niño $60.000. Total: $630.000 al mes.",
            "$630.000 entre 26 días da unos $24.000 diarios. Eso lo separa primero, todos los días, en un sobre o en la cuenta.",
          ],
        },
        {
          h: "2. Lo de hoy",
          p: [
            "Con su día malo ($35.000) le quedan $11.000 después de lo fijo. Ese es su piso para comida y transporte del día.",
            "Si el día salió bueno, no sube el gasto de una vez: lo que pase del día malo va a la tercera parte.",
          ],
        },
        {
          h: "3. Lo guardado",
          p: [
            "Un día bueno le sobran unos $55.000 por encima del día malo. Guarda la mitad y la otra mitad la usa sin culpa.",
            "En un mes con 10 días buenos, eso son más de $250.000 guardados sin pasar hambre.",
          ],
        },
      ],
    },
    {
      title: "Trucos que sí funcionan.",
      items: [
        {
          h: "Sobres o bolsillos separados",
          p: [
            "La plata mezclada se gasta. Un sobre, un tarro o un bolsillo distinto para cada parte hace que veas cuánto queda sin hacer cuentas.",
            "Muchas billeteras digitales (Nequi, Daviplata) tienen «bolsillos» o «metas» gratis que sirven para lo mismo.",
          ],
        },
        {
          h: "Anota solo una semana",
          p: [
            "No hace falta anotar todo para siempre. Anota todo lo que gastas durante siete días: casi siempre aparece un gasto chiquito que se repite (gaseosa, recargas, domicilios) y suma más de lo que crees.",
          ],
        },
        {
          h: "Las cadenas y natilleras",
          p: [
            "Ahorrar en grupo ayuda a cumplir, pero si quien recoge desaparece, no hay a quién reclamar. Hazlo solo con gente que conoces de verdad, con todo anotado, y nunca metas ahí la plata de lo fijo.",
          ],
        },
        {
          h: "Las fechas que se vienen",
          p: [
            "Enero (útiles y matrícula), junio y diciembre gastan más. Divide lo que vas a necesitar entre los meses que faltan y súmalo a lo fijo desde ya.",
          ],
        },
      ],
    },
  ];
