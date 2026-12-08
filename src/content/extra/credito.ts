import type { ExtraSection } from "./types";

export const SECTIONS: ExtraSection[] = [
    {
      title: "Tu primer microcrédito para el negocio.",
      intro: "Un microcrédito es un préstamo pequeño para un negocio, pensado para quien vende por su cuenta y no tiene nómina ni historial.",
      items: [
        {
          h: "¿Me prestan $2.000.000 si nunca he tenido crédito?",
          p: [
            "Es posible. Los bancos de microcrédito le prestan a tiendas y negocios de barrio sin historial. Lo que más pesa es que el negocio exista, venda todos los días y le alcance para la cuota.",
            "Puede que la primera vez te aprueben menos de lo que pides. Si te dan menos, tómalo, paga puntual y pide más en el siguiente.",
          ],
        },
        {
          h: "Un ejemplo de cuánto pagarías",
          p: [
            "Ojo: la tasa es solo un ejemplo. La tuya depende de la entidad. Supón que te prestan $2.000.000 a 12 meses, con un interés de 3 % mensual (más o menos 42,6 % al año).",
            "La cuota te saldría en unos $200.900 al mes. Al final pagarías unos $2.411.000 en total. Es decir, el préstamo te cuesta unos $411.000.",
            "A eso pueden sumarse seguros y comisiones. Pregunta el total con todo incluido, por escrito, antes de firmar.",
          ],
        },
        {
          h: "Qué te piden",
          p: [
            "Tu cédula original.",
            "Pruebas de que el negocio existe y funciona. Casi siempre un asesor va a visitarte a la tienda para ver el surtido y preguntarte cuánto vendes y cuánto gastas. Ten a mano tu cuaderno de ventas, aunque sea a mano.",
            "Un recibo de servicios públicos de donde vives o de donde está el negocio.",
            "Cámara de Comercio y RUT: muchas entidades no los exigen para un primer microcrédito pequeño. Pregunta antes, porque cada una tiene sus reglas.",
            "Referencias: nombres y teléfonos de personas que te conocen, como familiares, vecinos o proveedores.",
            "Codeudor: a veces te lo piden, sobre todo si el monto es alto o no tienes historial. Un codeudor es alguien que firma contigo y responde si tú no pagas. Piénsalo bien antes de pedírselo a alguien.",
          ],
        },
        {
          h: "¿Cuánto se demora?",
          p: [
            "Depende de la entidad. Casi siempre son días, no meses: la visita del asesor, el estudio y luego el desembolso. Pregunta el plazo cuando te visiten.",
          ],
        },
      ],
    },
    {
      title: "Si tienes un reporte viejo del celular o de un servicio.",
      intro: "Una factura vieja sin pagar puede aparecer en Datacrédito. Tiene arreglo.",
      items: [
        {
          h: "1. Mira si sigue pendiente",
          p: [
            "Consulta tu historial gratis (más abajo te decimos cómo). Ahí ves quién te reportó, por cuánto y si sale como deuda vigente o ya pagada.",
          ],
        },
        {
          h: "2. Paga o negocia",
          p: [
            "Llama o ve a la empresa que te reportó. Pide el valor exacto. Si es mucho, pregunta si te hacen un descuento o te dejan pagar por partes. Que todo quede por escrito.",
          ],
        },
        {
          h: "3. Pide el paz y salvo",
          p: [
            "Cuando pagues, pide un paz y salvo: un papel donde la empresa dice que ya no le debes nada. Guárdalo. Te sirve para reclamar si el reporte no se actualiza.",
          ],
        },
        {
          h: "4. Cuánto tarda en actualizarse",
          p: [
            "La empresa debe informar los cambios a la central por lo menos una vez al mes. Así que en unas semanas debería aparecer como pagada.",
            "Después, el dato negativo queda un tiempo como «pagado con atraso»: lo mismo que duró el atraso si fue menos de seis meses, o el doble si fue más, nunca más de cuatro años.",
            "Si no se actualiza, reclama a la empresa con tu paz y salvo. Tiene 15 días hábiles para responderte. Si no responde, puedes quejarte ante la Superintendencia de Industria y Comercio.",
          ],
        },
        {
          h: "¿Me prestan con un reporte activo?",
          p: [
            "La ley no prohíbe que te presten. Cada entidad decide. Pero con una deuda sin pagar es mucho más difícil, y muchas te dicen que no. Lo mejor es pagarla antes de pedir el préstamo y llevar el paz y salvo al asesor.",
          ],
        },
      ],
    },
    {
      title: "Cómo consultar tu historial gratis.",
      intro: "Puedes consultarlo gratis por internet, una vez al mes en cada central. Necesitas tu cédula, un correo y tu celular.",
      items: [
        {
          h: "En Datacrédito (midatacredito.com)",
          p: [
            "1. Entra a www.midatacredito.com. Fíjate bien en la dirección.",
            "2. Busca la opción de consulta gratis.",
            "3. Escribe tu tipo de documento y tu número de cédula.",
            "4. Si es tu primera vez, te pide registrarte: nombre, correo y celular.",
            "5. Te mandan un código al correo o al celular. Escríbelo.",
            "6. Puede que te hagan preguntas sobre tu información para confirmar que eres tú.",
            "7. Revisa tu historial. No tienes que comprar ningún plan: la consulta básica es gratis.",
          ],
        },
        {
          h: "En TransUnion (transunion.co)",
          p: [
            "1. Entra a www.transunion.co y busca la opción para personas.",
            "2. Regístrate con tu cédula, correo y celular.",
            "3. Responde las preguntas de seguridad sobre tu información.",
            "4. Revisa tu historial y compáralo con el de Datacrédito.",
          ],
        },
      ],
    },
    {
      title: "Palabras que vas a escuchar.",
      items: [
        { h: "Central de riesgo", p: ["Una empresa que guarda cómo pagas tus deudas. Las más grandes son Datacrédito y TransUnion. Los bancos las consultan antes de prestarte."] },
        { h: "Puntaje", p: ["Un número que resume cómo has pagado. Entre más alto, más confianza te tienen. Si nunca has tenido crédito, puede salir bajo o no salir."] },
        { h: "Estudio de crédito", p: ["Lo que hace la entidad para decidir si te presta: revisa tu historial, tu negocio y cuánto puedes pagar."] },
        { h: "Microcrédito", p: ["Préstamo pequeño para un negocio, pensado para quien trabaja por su cuenta."] },
        { h: "Aval", p: ["Una garantía: alguien (una persona o una empresa) que responde si tú no pagas. A veces lo cobran aparte, y sube el costo."] },
        { h: "Cuota de manejo", p: ["Un cobro fijo, casi siempre mensual, por tener un producto como una tarjeta o una cuenta. No es interés, pero también es plata que sale."] },
        { h: "Interés de mora", p: ["El interés extra que te cobran por los días que te atrasas en una cuota."] },
        { h: "Supersolidaria", p: ["La Superintendencia de la Economía Solidaria. Es la entidad del gobierno que vigila a las cooperativas. A los bancos los vigila la Superfinanciera."] },
      ],
    },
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
