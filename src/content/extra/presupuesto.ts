import type { ExtraSection } from "./types";

export const SECTIONS: ExtraSection[] = [
    {
      title: "Un ejemplo de verdad.",
      intro:
        "Doña Marta vende arepas en el centro. «Libre» es lo que le queda en la mano después de pagar lo que gastó para trabajar ese día: la harina, el queso, el gas y el puesto. Un día bueno le quedan $90.000 libres; uno malo, $35.000. Trabaja 26 días al mes.",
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
      title: "Otro ejemplo: si trabajas con moto.",
      intro:
        "Jhon maneja mototaxi en Soledad. Hay días que cobra $100.000 y días que cobra $30.000. Pero eso no es lo que gana: primero salen los gastos de la moto. Trabaja 26 días al mes.",
      items: [
        {
          h: "1. Lo que le queda libre",
          p: [
            "Día bueno: cobra $100.000. Gasolina $14.000, cuota de la moto $12.000, recarga $2.000, parqueadero $2.000. Gastos: $30.000. Libres: $70.000.",
            "Día malo: cobra $30.000. Gasolina $6.000, cuota de la moto $12.000, recarga $2.000, parqueadero $2.000. Gastos: $22.000. Libres: solo $8.000.",
            "Si la moto no es tuya, en vez de la cuota pon lo que le entregas al dueño cada día. La cuenta es la misma.",
          ],
        },
        {
          h: "2. Lo fijo",
          p: [
            "Arriendo $400.000 y servicios $80.000. Total: $480.000 al mes. Entre 26 días da unos $18.500 diarios.",
            "En el día malo le quedan $8.000 libres. No le alcanza: le faltan $10.500. Eso no es raro. Por eso Jhon no cuenta por día, sino por semana.",
          ],
        },
        {
          h: "3. Una semana de Jhon",
          p: [
            "Trabaja 6 días. Su meta de arriendo y servicios por semana es $18.500 × 6 = $111.000.",
            "Tuvo 2 días malos ($8.000 libres cada uno), 2 regulares (cobró $60.000 y le quedaron $34.000 libres cada uno) y 2 buenos ($70.000 libres cada uno). En total le quedaron $224.000 libres.",
            "Separa $111.000 para lo fijo y $30.000 para la moto (mira abajo). Le quedan $83.000 para la comida y lo de la semana. Los días malos los tapó con los buenos.",
          ],
        },
        {
          h: "4. Lo que comparan Doña Marta y Jhon",
          p: [
            "A Doña Marta el día malo le alcanza para lo fijo y le sobran $11.000. A Jhon el día malo no le alcanza. Si te pasa como a Jhon, no es que lo estés haciendo mal: necesitas la meta semanal y separar más los días buenos.",
          ],
        },
      ],
    },
    {
      title: "La plata para la herramienta de trabajo.",
      intro:
        "Si trabajas con moto, la moto es tu trabajo. Si se vara, no entra plata. Por eso necesita su propio sobre, aparte de lo guardado.",
      items: [
        {
          h: "Qué tiene que cubrir",
          p: [
            "Arreglos y mantenimiento (aceite, frenos, cadena), llantas, el SOAT y la revisión tecnomecánica. El SOAT y la tecnomecánica llegan una vez al año y sin ellos te pueden inmovilizar la moto.",
          ],
        },
        {
          h: "Cuánto separar",
          p: [
            "Mira cuánto pagaste el año pasado en SOAT, tecnomecánica, llantas y arreglos. Divídelo entre 12 y eso es lo que necesitas por mes.",
            "Si no sabes, empieza con $5.000 por día trabajado. Con 6 días a la semana son $30.000; en 26 días, $130.000 al mes; en un año, $1.560.000.",
            "Los días malos puedes no separar. Repónlo en los buenos.",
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
