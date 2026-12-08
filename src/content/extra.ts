/**
 * Lectura más larga para cada página, debajo de la respuesta corta.
 * Lenguaje sencillo, ejemplos con plata en efectivo, sin cifras que
 * cambien cada año (esas viven en lib/finance.ts).
 */

export type ExtraSection = {
  title: string;
  intro?: string;
  items: { h: string; p: string[] }[];
};

export const EXTRA: Record<string, ExtraSection[]> = {
  presupuesto: [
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
  ],

  credito: [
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
  ],

  deudas: [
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
          h: "2. Primero la más cara",
          p: [
            "Paga lo mínimo en todas y lo que te sobre, a la que más interés cobra. Casi siempre es el gota a gota. Cuando termines esa, pasa a la siguiente.",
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
      ],
    },
    {
      title: "Si te amenazan.",
      items: [
        {
          h: "Cobrar no es amenazar",
          p: [
            "Nadie puede amenazarte, insultarte, publicar tus datos, llamar a tu familia o a tu trabajo para presionarte, ni cobrarte de noche. Eso es cobro abusivo, aunque la deuda sea real.",
          ],
        },
        {
          h: "Qué hacer",
          p: [
            "Guarda los mensajes y anota fechas y números. Si hay amenazas contra tu vida o tu familia, llama al 123 o denuncia en la Fiscalía. Puedes poner la denuncia aunque tú también debas.",
          ],
        },
      ],
    },
  ],

  estafas: [
    {
      title: "Las estafas más comunes ahora.",
      items: [
        {
          h: "«Te consigné por error»",
          p: [
            "Te llega plata a Nequi o Daviplata y alguien te escribe pidiendo que se la devuelvas a otro número. Muchas veces la plata salió de un préstamo a tu nombre o de una cuenta robada. No devuelvas a otro número: llama a tu banco.",
          ],
        },
        {
          h: "El código por mensaje",
          p: [
            "Te llaman «del banco» o te escriben por WhatsApp diciendo que van a mandarte un código. Ese código es la llave de tu cuenta. Ningún banco te lo pide nunca.",
          ],
        },
        {
          h: "Préstamos por redes sin requisitos",
          p: [
            "Anuncios en Facebook o TikTok que prometen préstamos sin papeles, pero piden un pago «de estudio» o «de seguro» antes de desembolsar. Después del pago, desaparecen.",
          ],
        },
        {
          h: "Trabajos fáciles desde el celular",
          p: [
            "Te pagan por dar «me gusta» o calificar productos, y al rato te piden invertir para «subir de nivel». Es una pirámide: los primeros pagos son para engancharte.",
          ],
        },
        {
          h: "Pirámides y cadenas que «multiplican»",
          p: [
            "Si la ganancia depende de meter a más gente, es una pirámide. Siempre se cae, y los últimos en entrar pierden todo.",
          ],
        },
      ],
    },
    {
      title: "Cómo protegerte.",
      items: [
        {
          h: "Pon clave a todo",
          p: [
            "Bloqueo en el celular, clave en la billetera digital y en WhatsApp (verificación en dos pasos, en Ajustes > Cuenta). Si te roban el celular, la plata no se va con él.",
          ],
        },
        {
          h: "Cuelga y llama tú",
          p: [
            "Si alguien dice ser del banco, cuelga y marca tú el número que aparece detrás de tu tarjeta o en la app oficial. Los estafadores pueden hacer que en la pantalla salga el nombre del banco.",
          ],
        },
        {
          h: "Verifica la entidad",
          p: [
            "Antes de dar plata a quien sea que preste o reciba ahorros, búscalo en la página de la Superfinanciera. Si no aparece, no está vigilado.",
          ],
        },
      ],
    },
  ],

  empezando: [
    {
      title: "Usar la cuenta en el día a día.",
      items: [
        {
          h: "Recibir pagos de clientes",
          p: [
            "Con Nequi, Daviplata o la cuenta de tu banco puedes recibir pagos con solo dar tu número de celular. Con Bre-B (el sistema de pagos inmediatos del Banco de la República) también te pueden pagar desde otros bancos al instante.",
            "Ventaja: la plata que entra por la cuenta deja rastro, y ese rastro te ayuda después a que te presten.",
          ],
        },
        {
          h: "Pagar recibos sin hacer fila",
          p: [
            "Servicios, recargas y muchas facturas se pagan desde la app. Ahorras el pasaje y la fila.",
          ],
        },
        {
          h: "Lo que no te pueden cobrar",
          p: [
            "Si tu cuenta es de trámite simplificado o un depósito de bajo monto, no debería tener cuota de manejo. Si te aparece un cobro que no entiendes, pregunta en la app o en el defensor del consumidor financiero de esa entidad.",
          ],
        },
      ],
    },
    {
      title: "Si pierdes el celular.",
      items: [
        {
          h: "Lo primero",
          p: [
            "Llama a la línea de tu banco o billetera y pide bloquear la cuenta. Después bloquea la SIM con tu operador. La plata sigue siendo tuya: solo se bloquea el acceso.",
          ],
        },
        {
          h: "Para recuperarla",
          p: [
            "Con tu cédula y una SIM nueva con el mismo número, vuelves a entrar desde otro celular. Por eso conviene que la cuenta esté a tu nombre y con tu número, no con el de otra persona.",
          ],
        },
      ],
    },
  ],

  programas: [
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
  ],

  ayuda: [
    {
      title: "Cómo poner una queja que funcione.",
      items: [
        {
          h: "1. Primero, la misma entidad",
          p: [
            "La ley pide que reclames primero al banco o a la empresa. Hazlo por escrito (en la app, correo o formulario) y guarda el número de radicado.",
          ],
        },
        {
          h: "2. Dales el tiempo",
          p: [
            "Tienen 15 días hábiles para responder. Si no responden o la respuesta no te sirve, sigue al paso tres.",
          ],
        },
        {
          h: "3. Defensor del consumidor o Superfinanciera",
          p: [
            "Cada banco tiene un defensor del consumidor financiero, independiente y gratis. También puedes quejarte directamente ante la Superfinanciera. Lleva el radicado de tu primera queja.",
          ],
        },
        {
          h: "Qué escribir",
          p: [
            "Qué pasó, cuándo, cuánto dinero, y qué quieres que hagan (devolver un cobro, corregir un reporte). Corto y con fechas. Adjunta capturas.",
          ],
        },
      ],
    },
  ],
};
