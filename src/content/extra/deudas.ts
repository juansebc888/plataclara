import type { ExtraSection } from "./types";

/** Shown high on the page, right after «Qué hacer hoy». */
export const GOTA_SECTIONS: ExtraSection[] = [
    {
      title: "Si le debes a un gota a gota.",
      intro:
        "Ejemplo: Carlos pidió $1.500.000 al 20 % mensual y paga cada día. Ahora lo amenazan. Esto es lo que necesita saber.",
      items: [
        {
          h: "¿Qué debo: lo prestado, los intereses o nada?",
          p: [
            "Pedir prestado no es delito. Cobrar intereses por encima del máximo legal sí: se llama usura (artículo 305 del Código Penal) y tiene cárcel.",
            "Quien cobra intereses por encima del máximo los pierde. Lo que te prestaron sigue siendo una deuda. Anota cuánto has pagado: muchas veces ya devolviste más de lo que te prestaron.",
          ],
        },
        {
          h: "¿Sigo pagando mientras denuncio?",
          p: [
            "Decídelo con el fiscal o el policía que reciba tu denuncia. No dejes de pagar de golpe, sin avisar a nadie, si te están amenazando.",
          ],
        },
      ],
    },
    {
      title: "Cómo dejar de pagar sin ponerte en peligro.",
      items: [
        {
          h: "1. Junta pruebas",
          p: [
            "Guarda mensajes, audios y números. Anota fechas, apodos, la moto del cobrador y cuánto pagas. Haz copia en el celular de alguien de confianza.",
          ],
        },
        {
          h: "2. Cuéntale a alguien",
          p: [
            "Dile a tu familia lo que pasa. Acuerden una palabra para avisar si hay peligro.",
          ],
        },
        {
          h: "3. Denuncia antes de dejar de pagar",
          p: [
            "En la Fiscalía, la Policía o el Gaula (165), si te exigen plata con amenazas. Di que tienes miedo y pide protección para ti y tu familia.",
          ],
        },
        {
          h: "4. Si te buscan, no discutas",
          p: [
            "Aléjate y llama al 123. Pagar más no frena las amenazas: muchas veces piden más.",
          ],
        },
      ],
    },
    {
      title: "Qué pasa después de denunciar.",
      items: [
        {
          h: "1. Te dan un número",
          p: [
            "Se llama noticia criminal. Guárdalo: con él preguntas cómo va tu caso.",
          ],
        },
        {
          h: "2. Un fiscal te contacta",
          p: [
            "Te llama para que cuentes más y entregues tus pruebas. No necesitas tenerlo todo probado: investigar es trabajo de ellos.",
          ],
        },
        {
          h: "3. Protección",
          p: [
            "La Fiscalía y el Gaula trabajan juntos para capturar a los responsables y cuidar a la víctima y su familia.",
          ],
        },
        {
          h: "¿Cuánto se demora?",
          p: [
            "No hay un plazo fijo. Puede tardar semanas o meses. Si no te llaman, vuelve con tu número y pregunta. Si te amenazan otra vez, denuncia otra vez.",
          ],
        },
      ],
    },
  ];

export const SECTIONS: ExtraSection[] = [
    {
      title: "Cómo salir, paso a paso.",
      items: [
        {
          h: "1. Haz la lista completa",
          p: [
            "Anota a quién le debes, cuánto, cuánto pagas y cada cuánto. Incluye el fiado de la tienda y lo que le debes a familiares. Verlo todo junto asusta, pero es el único punto de partida real.",
          ],
        },
        {
          h: "2. Primero la más cara (de las legales)",
          p: [
            "Paga lo mínimo en todas y lo que te sobre, a la que más interés cobra. Esto es para deudas legales: banco, cooperativa, almacén, fiado.",
            "El gota a gota no entra en esta lista. Con él, sigue los pasos de «Cómo dejar de pagar sin ponerte en peligro», más arriba.",
          ],
        },
        {
          h: "3. Habla antes de atrasarte",
          p: [
            "Bancos y cooperativas prefieren negociar a que dejes de pagar. Pide un plazo más largo o una cuota más baja antes del atraso, no después.",
          ],
        },
        {
          h: "4. No tapes un hueco con otro",
          p: [
            "Pedir un préstamo nuevo para pagar uno viejo solo sirve si el nuevo cobra mucho menos. Si cobra igual o más, la deuda crece.",
          ],
        },
        {
          h: "Si un banco o empresa te cobra",
          p: [
            "La Ley 2300 de 2023 aplica a bancos y empresas, no al gota a gota. No pueden llamarte domingos ni festivos, ni más de una vez al día, ni llamar a tus referencias personales.",
          ],
        },
      ],
    },
  ];
