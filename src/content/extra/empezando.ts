import type { ExtraSection } from "./types";

export const SECTIONS: ExtraSection[] = [
    {
      title: "Si eres migrante (por ejemplo, venezolano).",
      intro: "Sí puedes tener tu propia cuenta en Colombia, aunque no tengas cédula colombiana.",
      items: [
        {
          h: "Qué documento sirve",
          p: [
            "El PPT (Permiso por Protección Temporal) es un documento válido para abrir cuentas en las entidades vigiladas por la Superfinanciera. También sirve la cédula de extranjería.",
            "El pasaporte venezolano sirve como identificación cuando tiene el sello de entrada y permanencia de Migración Colombia. Algunas entidades igual lo ponen difícil: pregunta antes de ir.",
            "El PEP ya no está vigente. Si todavía tienes PEP y no PPT, primero averigua con Migración Colombia cómo regularizarte.",
          ],
        },
        {
          h: "Dónde lo aceptan",
          p: [
            "Nequi: desde 2024 deja abrir la cuenta con PPT vigente, desde la app. Necesitas una línea de celular de un operador colombiano y te pide reconocimiento facial.",
            "Daviplata: anunció que acepta el PPT y la cédula de extranjería. Confirma en la app o en una oficina de Davivienda si te deja hacerlo desde el celular.",
            "Bancos: en Bancolombia, por ejemplo, la cuenta con PPT se abre en una sucursal física y la tiene que tramitar el titular en persona. En otros bancos pregunta en la oficina.",
          ],
        },
        {
          h: "Si la app no te acepta el PPT",
          p: [
            "No te desanimes. Revisa que el PPT esté vigente y que la línea del celular esté a tu nombre. Escribe al chat o a la línea de atención de la entidad y pide que te digan por qué.",
            "Si no funciona, ve a una oficina con el PPT físico. Si te niegan la cuenta sin una razón clara, puedes quejarte ante el defensor del consumidor financiero de esa entidad o ante la Superfinanciera.",
          ],
        },
        {
          h: "Nunca uses la cuenta de otra persona",
          p: [
            "No recibas pagos en la cuenta ni con la cédula de un amigo o familiar, aunque te lo ofrezcan de buena fe. La plata queda a nombre de esa persona: si se la bloquean, se pierde el celular o hay un problema, tú no puedes reclamar nada.",
            "Tampoco prestes tu cuenta ni tu documento a nadie. Lo pueden usar para cosas ilegales a tu nombre.",
          ],
        },
        {
          h: "Dónde te ayudan",
          p: [
            "En la página «Hablar con alguien» de este sitio (menú Más) están los lugares a dónde acudir. Para dudas del PPT o del PEP, la fuente oficial es Migración Colombia: migracioncolombia.gov.co.",
          ],
        },
      ],
    },
    {
      title: "Que tus clientes te paguen con Bre-B.",
      intro: "Bre-B es el sistema de pagos inmediatos del Banco de la República. Sirve entre bancos y billeteras distintas.",
      items: [
        {
          h: "Crea tu llave",
          p: [
            "Una llave es un dato fácil, como tu número de celular, tu número de documento o tu correo, que reemplaza el número de cuenta.",
            "Se crea desde la app de tu banco o billetera, en la opción de Bre-B. Eliges la llave, la conectas con tu cuenta y confirmas con tu clave. Las opciones cambian según la entidad.",
            "Después le dices al cliente tu llave y él te paga desde su app.",
          ],
        },
        {
          h: "Muestra tu código QR",
          p: [
            "Algunas apps te dejan generar un código QR para recibir plata. El cliente lo escanea con su celular y te paga. Busca la opción de recibir o cobrar con QR en tu app.",
            "Antes de entregar el producto, revisa en tu app que la plata sí llegó. Un pantallazo del cliente no es prueba.",
          ],
        },
      ],
    },
    {
      title: "Palabras que vas a oír.",
      items: [
        {
          h: "Depósito de bajo monto",
          p: [
            "Una cuenta sencilla, muchas veces en el celular, con topes de cuánto puedes guardar y mover. A cambio, es fácil de abrir y no debería cobrar cuota de manejo.",
          ],
        },
        {
          h: "Defensor del consumidor financiero",
          p: [
            "Una persona que cada banco o billetera debe tener para atender tus quejas. Es gratis y no trabaja para que el banco gane: decide de forma independiente.",
          ],
        },
        {
          h: "Datacrédito",
          p: [
            "Una empresa que guarda tu historial de pagos de créditos. Los bancos lo miran antes de prestarte. Para abrir una cuenta de ahorros no hace falta tener historial ahí.",
          ],
        },
      ],
    },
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
            "Con tu documento (cédula o PPT) y una SIM nueva con el mismo número, vuelves a entrar desde otro celular. Por eso conviene que la cuenta esté a tu nombre y con tu número, no con el de otra persona.",
          ],
        },
      ],
    },
  ];
