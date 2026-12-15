"use client";



import Link from "next/link";

import { useParams } from "next/navigation";

import Image from "next/image";
import { translations, Locale } from "../../translations";
import { packagingOptions, packagingNote, PackagingLocale } from "../../data/packagingOptions";
import { MAP_WIDTH, MAP_HEIGHT, MAP_FOCUS } from "../../data/worldMap";



/** Marker positions, as percentages of the map box. */
const MARKERS = MAP_FOCUS;

type Block = { t: string; d: string };

type Row = { k: string; v: string };

type QA = { q: string; a: string };



type Copy = {

  h1: string;

  sub: string;

  intro: string;

  whyTitle: string;

  features: Block[];

  termsTitle: string;

  terms: Row[];

  stepsTitle: string;

  steps: Block[];

  faqTitle: string;

  faq: QA[];

  ctaTitle: string;

  ctaText: string;

  btnQuote: string;

  btnCatalog: string;

  blogLead: string;

  blogLink: string;

  marketsTitle: string;

  marketsLead: string;

  markets: string[];
  mapFocusLabel: string;
  mapHitLabel: string;
  mapRestLabel: string;
  mapNote: string;

};



/** Turnaround chips for the process rail.
 *
 *  Only numbers the owner has confirmed appear here. Step 2 and step 5 have no
 *  agreed turnaround, so they deliberately have no chip rather than a guessed
 *  one:
 *    1  24h reply window  - confirmed by the owner
 *    3  7-15 day sampling - already stated in the step copy
 *    4  7d stock / 15-35d custom - already stated in the step copy
 */
const STEP_DURATIONS: Record<string, Record<number, string>> = {
  en: { 1: "Reply within 24h", 3: "7\u201315 days", 4: "7 d stock \u00b7 15\u201335 d custom" },
  es: { 1: "Respuesta en 24 h", 3: "7\u201315 d\u00edas", 4: "7 d stock \u00b7 15\u201335 d a medida" },
  ru: { 1: "\u041e\u0442\u0432\u0435\u0442 \u0437\u0430 24 \u0447", 3: "7\u201315 \u0434\u043d\u0435\u0439", 4: "7 \u0434\u043d. \u0441\u043a\u043b\u0430\u0434 \u00b7 15\u201335 \u0434\u043d. \u0437\u0430\u043a\u0430\u0437" },
  fr: { 1: "R\u00e9ponse sous 24 h", 3: "7\u201315 jours", 4: "7 j stock \u00b7 15\u201335 j sur mesure" },
  de: { 1: "Antwort in 24 h", 3: "7\u201315 Tage", 4: "7 Tage Lager \u00b7 15\u201335 Tage Sonder" },
  zh: { 1: "\u0032\u0034 \u5c0f\u65f6\u5185\u56de\u590d", 3: "7\u201315 \u5929", 4: "\u73b0\u8d27 7 \u5929 \u00b7 \u5b9a\u5236 15\u201335 \u5929" },
};

/** Buyer lines for the 5-step dialogue. The LELION side reuses the approved
 *  step descriptions (c.steps[i].d), so only the questions are new copy. */
const CHAT_QUESTIONS: Record<string, string[]> = {
  en: [
    "We're planning a private-label order. What do you need to quote it?",
    "Can you confirm the drawing, rubber grade and connector before sampling?",
    "Can we check fit and wipe performance on samples first?",
    "How do we place the production order once samples are approved?",
    "What happens before the container ships?",
  ],
  es: [
    "Estamos planeando un pedido de marca propia. ¿Qué necesita para cotizarlo?",
    "¿Pueden confirmar el plano, la calidad de goma y el conector antes de las muestras?",
    "¿Podemos comprobar el ajuste y el rendimiento de barrido en las muestras?",
    "¿Cómo realizamos el pedido de producción cuando aprobamos las muestras?",
    "¿Qué ocurre antes de que salga el contenedor?",
  ],
  ru: [
    "Мы планируем заказ под своей маркой. Что нужно для расчёта цены?",
    "Можете подтвердить чертёж, класс резины и адаптер до изготовления образцов?",
    "Можно сначала проверить посадку и качество очистки на образцах?",
    "Как оформить производственный заказ после утверждения образцов?",
    "Что происходит перед отправкой контейнера?",
  ],
  fr: [
    "Nous préparons une commande en marque propre. Que vous faut-il pour chiffrer ?",
    "Pouvez-vous confirmer le plan, la qualité du caoutchouc et le connecteur avant les échantillons ?",
    "Peut-on vérifier l'ajustement et la performance d'essuyage sur les échantillons ?",
    "Comment passer la commande de production une fois les échantillons validés ?",
    "Que se passe-t-il avant l'expédition du conteneur ?",
  ],
  de: [
    "Wir planen eine Private-Label-Bestellung. Was brauchen Sie für ein Angebot?",
    "Können Sie Zeichnung, Gummiqualität und Anschluss vor der Bemusterung bestätigen?",
    "Können wir Passform und Wischleistung zuerst an Mustern prüfen?",
    "Wie erteilen wir die Produktionsfreigabe, sobald die Muster genehmigt sind?",
    "Was passiert, bevor der Container verschifft wird?",
  ],
  zh: [
    "我们计划做贴牌订单，报价需要提供哪些信息？",
    "打样前能先确认图纸、胶料和接口吗？",
    "可以先看样品的贴合度和刮拭效果吗？",
    "样品确认后，生产订单怎么下？",
    "装柜出货前有哪些环节？",
  ],
};

const CHAT_BUYER: Record<string, string> = {
  en: "You", es: "Usted", ru: "Вы", fr: "Vous", de: "Sie", zh: "您",
};

const oem: Record<string, Copy> = {

  en: {

    h1: "OEM & ODM Windshield Wiper Blades — Custom Manufacturing by LELION",

    sub: "Private-label and custom-developed wiper blades, manufactured in Ningbo, China.",

    intro:

      "LELION is a wiper blade manufacturer in Ningbo, China, producing for wholesalers, distributors and private-label brand owners since 2007. Our factory is certified to ISO 9001:2015 (No. 134956, NQA) and holds the CE certificate (No. M.2022.206.C79712, UDEM). We develop and produce under your brand — from a low trial quantity up to full container loads.",

    whyTitle: "Why work with LELION",

    features: [

      {

        t: "Low MOQ, built for trial orders",

        d: "From 500 pcs per order — and most models from just 100 pcs per size. We would rather start small with you than ask you to gamble on a container.",

      },

      { t: "Fast dispatch on stock items", d: "In-stock items ship in 7 working days." },

      { t: "Your brand, not ours", d: "Logo engraving on connectors, printed packaging, custom cartons." },

      {

        t: "Certified quality",

        d: "ISO 9001:2015 · CE. Rubber strip physical-property and durability test data published on site.",

      },

    ],

    termsTitle: "OEM / ODM Terms at a Glance",

    terms: [

      {

        k: "Minimum order quantity",

        v: "From 500 pcs per order · most models from 100 pcs per size · a higher minimum applies to certain special items",

      },

      { k: "Sampling time", v: "7–15 days" },

      {

        k: "Lead time",

        v: "7 working days for in-stock items · 15–35 working days for out-of-stock and custom production",

      },

      { k: "Payment methods", v: "T/T (30% deposit, 70% against B/L copy) · L/C at sight · Credit / Debit Card · Apple Pay · Google Pay · Afterpay · Alipay" },

      {

        k: "Sample policy",

        v: "Free samples — 2 pcs per item, freight at buyer's cost. Any custom sampling or tooling fee is credited against your first production order.",

      },

      { k: "Customisation", v: "OEM private label · ODM development · custom colours, packaging and connectors" },

    ],

    stepsTitle: "How to Start — 5 Steps",

    steps: [

      {

        t: "Step 1 · Requirement discussion",

        d: "Tell us your target quantity, product type, target market and packaging idea. We confirm feasibility and quote.",

      },

      {

        t: "Step 2 · Drawing & material confirmation",

        d: "We prepare technical drawings and confirm rubber grade, frame style and connector type.",

      },

      {

        t: "Step 3 · Prototyping & samples",

        d: "Samples are produced and tested for fit, wipe performance and appearance.",

      },

      {

        t: "Step 4 · Order confirmation & production",

        d: "On approval we schedule production.",

      },

      {

        t: "Step 5 · Inspection, packaging & shipment",

        d: "Pre-shipment inspection, your branded packaging, and shipping documentation.",

      },

    ],

    faqTitle: "Frequently Asked Questions",

    faq: [

      {

        q: "What is your minimum order quantity?",

        a: "Orders start from 500 pcs. For most models you can order from 100 pcs per size, so you can test a single size before committing to a full order. Certain special items carry a higher minimum.",

      },

      { q: "How long does sampling take?", a: "7–15 days." },

      {

        q: "What is your lead time?",

        a: "7 working days for in-stock items; 15–35 working days for out-of-stock and custom production. The exact schedule is confirmed with your order.",

      },

      {

        q: "Can you produce under our own brand?",

        a: "Yes. Logo engraving on connectors, printed packaging and custom cartons are all available as OEM private label. For full ODM we develop to your specification.",

      },

      {

        q: "Can I get samples?",

        a: "Yes. We provide free samples (2 pcs per item), with freight at your cost. If your project needs custom sampling or tooling, that fee is credited against your first production order.",

      },

      {

        q: "What payment methods do you accept?",

        a: "T/T (30% deposit, 70% against B/L copy), L/C at sight, credit and debit cards, Apple Pay, Google Pay, Afterpay and Alipay.",

      },

      { q: "Which markets do you serve?", a: "We currently export to 60+ countries. Our team replies within 12 hours on working days." },

    ],

    ctaTitle: "Start your private-label project",

    ctaText: "Tell us your target quantity, product type and packaging idea — we reply within 12 hours on working days.",

    btnQuote: "Request a quotation",

    btnCatalog: "Download E-Catalog (PDF)",

    marketsTitle: "Where our buyers come from",

    marketsLead:

      "In the past 12 months we received 534 enquiries from 108 countries. The five markets marked below are where our OEM and private-label work is concentrated — buyers there stock wiper blades the way they stock filters and brake pads: by vehicle coverage, not by campaign.",

    markets: ["United States", "Canada", "Australia", "New Zealand", "Russia"],
    mapFocusLabel: "Focus markets",
    mapHitLabel: "Enquiry in the past 12 months",
    mapRestLabel: "No enquiry yet",
    mapNote: "102 of the 108 countries appear on the map; six island markets (Mauritius, Singapore, Bahrain, Martinique, Guadeloupe, French Polynesia) are too small to draw at this scale.",

    blogLead: "Read more about private-label programmes in our guide:",

    blogLink: "OEM & private label wiper blades: a complete guide",

  },

  es: {

    h1: "Fabricación de Escobillas OEM y ODM para Marcas Propias",

    sub: "Escobillas limpiaparabrisas de marca blanca y desarrollo personalizado, fabricadas en Ningbo, China.",

    intro:

      "LELION es un fabricante de escobillas limpiaparabrisas en Ningbo, China, que produce para mayoristas, distribuidores y propietarios de marcas blancas desde 2007. Nuestra fábrica está certificada según ISO 9001:2015 (n.º 134956, NQA) y cuenta con el certificado CE (n.º M.2022.206.C79712, UDEM). Desarrollamos y producimos bajo su marca — desde una cantidad de prueba reducida hasta contenedores completos.",

    whyTitle: "Por qué trabajar con LELION",

    features: [

      {

        t: "MOQ bajo, pensado para pedidos de prueba",

        d: "Desde 500 unidades por pedido — y la mayoría de los modelos desde solo 100 unidades por talla. Preferimos empezar con poco que pedirle que arriesgue un contenedor.",

      },

      { t: "Envío rápido de artículos en stock", d: "Los artículos en stock se envían en 7 días laborables." },

      { t: "Su marca, no la nuestra", d: "Grabado de logotipo en conectores, embalaje impreso y cajas personalizadas." },

      {

        t: "Calidad certificada",

        d: "ISO 9001:2015 · CE. Datos de ensayo de propiedades físicas y durabilidad de la goma publicados en el sitio.",

      },

    ],

    termsTitle: "Condiciones OEM / ODM de un vistazo",

    terms: [

      {

        k: "Cantidad mínima de pedido",

        v: "Desde 500 unidades por pedido · la mayoría de los modelos desde 100 unidades por talla · algunos artículos especiales tienen un mínimo superior",

      },

      { k: "Plazo de muestras", v: "7–15 días" },

      {

        k: "Plazo de entrega",

        v: "7 días laborables para artículos en stock · 15–35 días laborables para producción sin stock y personalizada",

      },

      { k: "Formas de pago", v: "T/T (30% de depósito, 70% contra copia de B/L) · L/C a la vista · Tarjeta de crédito / débito · Apple Pay · Google Pay · Afterpay · Alipay" },

      {

        k: "Política de muestras",

        v: "Muestras gratuitas — 2 unidades por artículo, con el transporte a cargo del comprador. Cualquier coste de muestreo o utillaje personalizado se abona en su primer pedido de producción.",

      },

      { k: "Personalización", v: "Marca blanca OEM · desarrollo ODM · colores, embalaje y conectores personalizados" },

    ],

    stepsTitle: "Cómo empezar — 5 pasos",

    steps: [

      {

        t: "Paso 1 · Análisis de requisitos",

        d: "Indíquenos su cantidad objetivo, tipo de producto, mercado de destino e idea de embalaje. Confirmamos la viabilidad y presupuesto.",

      },

      {

        t: "Paso 2 · Planos y confirmación de materiales",

        d: "Preparamos los planos técnicos y confirmamos la calidad de la goma, el tipo de armazón y el tipo de conector.",

      },

      {

        t: "Paso 3 · Prototipos y muestras",

        d: "Se producen y ensayan muestras de ajuste, rendimiento de barrido y aspecto.",

      },

      {

        t: "Paso 4 · Confirmación del pedido y producción",

        d: "Tras la aprobación programamos la producción.",

      },

      {

        t: "Paso 5 · Inspección, embalaje y envío",

        d: "Inspección previa al envío, su embalaje de marca y la documentación de transporte.",

      },

    ],

    faqTitle: "Preguntas frecuentes",

    faq: [

      {

        q: "¿Cuál es su cantidad mínima de pedido?",

        a: "Los pedidos empiezan en 500 unidades. En la mayoría de los modelos puede pedir desde 100 unidades por talla, de modo que puede probar una sola talla antes de comprometerse con un pedido completo. Algunos artículos especiales tienen un mínimo superior.",

      },

      { q: "¿Cuánto tarda el muestreo?", a: "7–15 días." },

      {

        q: "¿Cuál es su plazo de entrega?",

        a: "7 días laborables para artículos en stock; 15–35 días laborables para producción sin stock y personalizada. El calendario exacto se confirma con su pedido.",

      },

      {

        q: "¿Pueden producir bajo nuestra propia marca?",

        a: "Sí. El grabado de logotipo en conectores, el embalaje impreso y las cajas personalizadas están disponibles como marca blanca OEM. Para ODM completo desarrollamos según su especificación.",

      },

      {

        q: "¿Puedo recibir muestras?",

        a: "Sí. Ofrecemos muestras gratuitas (2 unidades por artículo), con el transporte a su cargo. Si su proyecto requiere muestreo o utillaje personalizado, ese coste se abona en su primer pedido de producción.",

      },

      {

        q: "¿Qué formas de pago aceptan?",

        a: "T/T (30% de depósito, 70% contra copia de B/L), L/C a la vista, tarjetas de crédito y débito, Apple Pay, Google Pay, Afterpay y Alipay.",

      },

      { q: "¿Qué mercados atienden?", a: "Actualmente exportamos a más de 60 países. Nuestro equipo responde en menos de 12 horas en días laborables." },

    ],

    ctaTitle: "Comience su proyecto de marca blanca",

    ctaText: "Indíquenos su cantidad objetivo, tipo de producto e idea de embalaje — respondemos en menos de 12 horas en días laborables.",

    btnQuote: "Solicitar presupuesto",

    btnCatalog: "Descargar E-Catálogo (PDF)",

    marketsTitle: "De dónde vienen nuestros compradores",

    marketsLead:

      "En los últimos 12 meses recibimos 534 consultas de 108 países. Los cinco mercados marcados abajo son donde se concentra nuestro trabajo de OEM y marca blanca: allí los compradores almacenan escobillas igual que filtros y pastillas de freno, por cobertura de vehículos y no por campaña.",

    markets: ["Estados Unidos", "Canadá", "Australia", "Nueva Zelanda", "Rusia"],
    mapFocusLabel: "Mercados prioritarios",
    mapHitLabel: "Consulta en los últimos 12 meses",
    mapRestLabel: "Sin consultas todavía",
    mapNote: "102 de los 108 países aparecen en el mapa; seis mercados insulares (Mauricio, Singapur, Baréin, Martinica, Guadalupe, Polinesia Francesa) son demasiado pequeños para dibujarlos a esta escala.",

    blogLead: "Lea más sobre los programas de marca blanca en nuestra guía:",

    blogLink: "Escobillas limpiaparabrisas OEM y de marca blanca: guía completa",

  },

  ru: {

    h1: "Щётки стеклоочистителя OEM и ODM — изготовление на заказ от LELION",

    sub: "Щётки стеклоочистителя под собственной торговой маркой и по индивидуальной разработке, произведённые в Нинбо, Китай.",

    intro:

      "LELION — производитель щёток стеклоочистителя в Нинбо, Китай, работающий для оптовиков, дистрибьюторов и владельцев собственных марок с 2007 года. Наша фабрика сертифицирована по ISO 9001:2015 (№ 134956, NQA) и имеет сертификат CE (№ M.2022.206.C79712, UDEM). Мы разрабатываем и производим под вашим брендом — от небольшой пробной партии до полных контейнеров.",

    whyTitle: "Почему стоит работать с LELION",

    features: [

      {

        t: "Низкий MOQ — для пробных заказов",

        d: "От 500 шт. за заказ — а большинство моделей всего от 100 шт. на размер. Мы предпочитаем начать с малого, чем просить вас рисковать контейнером.",

      },

      { t: "Быстрая отгрузка со склада", d: "Позиции со склада отгружаются за 7 рабочих дней." },

      { t: "Ваш бренд, а не наш", d: "Гравировка логотипа на адаптерах, печатная упаковка, индивидуальные коробки." },

      {

        t: "Сертифицированное качество",

        d: "ISO 9001:2015 · CE. Данные испытаний резиновой ленты на физические свойства и износостойкость опубликованы на сайте.",

      },

    ],

    termsTitle: "Условия OEM / ODM кратко",

    terms: [

      {

        k: "Минимальный объём заказа",

        v: "От 500 шт. за заказ · большинство моделей от 100 шт. на размер · для отдельных специальных позиций минимум выше",

      },

      { k: "Срок изготовления образцов", v: "7–15 дней" },

      {

        k: "Срок производства",

        v: "7 рабочих дней для позиций со склада · 15–35 рабочих дней при отсутствии на складе и для индивидуального производства",

      },

      { k: "Способы оплаты", v: "T/T (30% депозит, 70% против копии B/L) · L/C at sight · Кредитная / дебетовая карта · Apple Pay · Google Pay · Afterpay · Alipay" },

      {

        k: "Условия по образцам",

        v: "Бесплатные образцы — 2 шт. на позицию, доставка за счёт покупателя. Стоимость индивидуальных образцов или оснастки засчитывается в первый производственный заказ.",

      },

      { k: "Кастомизация", v: "OEM под собственной маркой · разработка ODM · индивидуальные цвета, упаковка и адаптеры" },

    ],

    stepsTitle: "Как начать — 5 шагов",

    steps: [

      {

        t: "Шаг 1 · Обсуждение требований",

        d: "Сообщите нам желаемый объём, тип продукта, целевой рынок и идею упаковки. Мы подтверждаем возможность и даём цену.",

      },

      {

        t: "Шаг 2 · Чертёж и подтверждение материалов",

        d: "Мы готовим технические чертежи и подтверждаем класс резины, тип каркаса и тип адаптера.",

      },

      {

        t: "Шаг 3 · Опытные образцы",

        d: "Образцы изготавливаются и проверяются на посадку, качество очистки и внешний вид.",

      },

      {

        t: "Шаг 4 · Подтверждение заказа и производство",

        d: "После утверждения мы планируем производство.",

      },

      { t: "Шаг 5 · Инспекция, упаковка и отгрузка", d: "Инспекция перед отгрузкой, ваша брендированная упаковка и транспортные документы." },

    ],

    faqTitle: "Частые вопросы",

    faq: [

      {

        q: "Какой у вас минимальный объём заказа?",

        a: "Заказы начинаются от 500 шт. Для большинства моделей можно заказать от 100 шт. на размер, так что вы можете протестировать один размер, прежде чем оформлять полный заказ. Для некоторых специальных позиций минимум выше.",

      },

      { q: "Сколько времени занимает изготовление образцов?", a: "7–15 дней." },

      {

        q: "Каков срок производства?",

        a: "7 рабочих дней для позиций со склада; 15–35 рабочих дней при отсутствии на складе и для индивидуального производства. Точный график подтверждается вместе с заказом.",

      },

      {

        q: "Можете ли вы производить под нашим брендом?",

        a: "Да. Гравировка логотипа на адаптерах, печатная упаковка и индивидуальные коробки доступны как OEM под собственной маркой. Для полного ODM мы разрабатываем по вашему техническому заданию.",

      },

      {

        q: "Можно ли получить образцы?",

        a: "Да. Мы предоставляем бесплатные образцы (2 шт. на позицию), доставка за ваш счёт. Если проекту нужны индивидуальные образцы или оснастка, эта стоимость засчитывается в первый производственный заказ.",

      },

      { q: "Какие способы оплаты вы принимаете?", a: "T/T (30% депозит, 70% против копии B/L), L/C at sight, кредитные и дебетовые карты, Apple Pay, Google Pay, Afterpay и Alipay." },

      { q: "Какие рынки вы обслуживаете?", a: "Сейчас мы экспортируем более чем в 60 стран. Наша команда отвечает в течение 12 часов в рабочие дни." },

    ],

    ctaTitle: "Начните проект под собственной маркой",

    ctaText: "Сообщите желаемый объём, тип продукта и идею упаковки — мы отвечаем в течение 12 часов в рабочие дни.",

    btnQuote: "Запросить цену",

    btnCatalog: "Скачать электронный каталог (PDF)",

    marketsTitle: "Откуда приходят наши покупатели",

    marketsLead:

      "За последние 12 месяцев мы получили 534 запроса из 108 стран. Пять отмеченных ниже рынков — те, где сосредоточена наша работа по OEM и private label: там покупатели держат щётки так же, как фильтры и тормозные колодки — по охвату автомобилей, а не по рекламным кампаниям.",

    markets: ["США", "Канада", "Австралия", "Новая Зеландия", "Россия"],
    mapFocusLabel: "Приоритетные рынки",
    mapHitLabel: "Запрос за последние 12 месяцев",
    mapRestLabel: "Запросов пока не было",
    mapNote: "На карте показаны 102 из 108 стран; шесть островных рынков (Маврикий, Сингапур, Бахрейн, Мартиника, Гваделупа, Французская Полинезия) слишком малы для этого масштаба.",

    blogLead: "Подробнее о программах собственных марок — в нашем руководстве:",

    blogLink: "Щётки стеклоочистителя OEM и под собственной маркой: полное руководство",

  },

  fr: {

    h1: "Balais d'essuie-glace OEM et ODM — fabrication sur mesure par LELION",

    sub: "Balais d'essuie-glace en marque blanche et développement sur mesure, fabriqués à Ningbo, en Chine.",

    intro:

      "LELION est un fabricant de balais d'essuie-glace basé à Ningbo, en Chine, qui produit pour des grossistes, des distributeurs et des propriétaires de marques propres depuis 2007. Notre usine est certifiée ISO 9001:2015 (n° 134956, NQA) et détient le certificat CE (n° M.2022.206.C79712, UDEM). Nous développons et produisons sous votre marque — d'une petite quantité d'essai jusqu'à des conteneurs complets.",

    whyTitle: "Pourquoi travailler avec LELION",

    features: [

      {

        t: "MOQ bas, pensé pour les commandes d'essai",

        d: "À partir de 500 pièces par commande — et la plupart des modèles à partir de 100 pièces par taille. Nous préférons commencer petit avec vous plutôt que de vous faire risquer un conteneur.",

      },

      { t: "Expédition rapide des articles en stock", d: "Les articles en stock sont expédiés en 7 jours ouvrés." },

      { t: "Votre marque, pas la nôtre", d: "Gravure du logo sur les connecteurs, emballage imprimé, cartons personnalisés." },

      {

        t: "Qualité certifiée",

        d: "ISO 9001:2015 · CE. Données d'essai de propriétés physiques et de durabilité du caoutchouc publiées sur le site.",

      },

    ],

    termsTitle: "Conditions OEM / ODM en un coup d'œil",

    terms: [

      {

        k: "Quantité minimale de commande",

        v: "À partir de 500 pièces par commande · la plupart des modèles à partir de 100 pièces par taille · un minimum plus élevé s'applique à certains articles spéciaux",

      },

      { k: "Délai d'échantillonnage", v: "7–15 jours" },

      {

        k: "Délai de livraison",

        v: "7 jours ouvrés pour les articles en stock · 15–35 jours ouvrés pour la production hors stock et sur mesure",

      },

      { k: "Moyens de paiement", v: "T/T (30% d'acompte, 70% contre copie B/L) · L/C à vue · Carte de crédit / débit · Apple Pay · Google Pay · Afterpay · Alipay" },

      {

        k: "Politique d'échantillons",

        v: "Échantillons gratuits — 2 pièces par article, transport à la charge de l'acheteur. Tout frais d'échantillonnage ou d'outillage sur mesure est déduit de votre première commande de production.",

      },

      { k: "Personnalisation", v: "Marque blanche OEM · développement ODM · couleurs, emballage et connecteurs personnalisés" },

    ],

    stepsTitle: "Comment démarrer — 5 étapes",

    steps: [

      {

        t: "Étape 1 · Analyse du besoin",

        d: "Indiquez-nous votre quantité cible, le type de produit, le marché visé et votre idée d'emballage. Nous confirmons la faisabilité et chiffrons.",

      },

      {

        t: "Étape 2 · Plans et confirmation des matériaux",

        d: "Nous préparons les plans techniques et confirmons la qualité de caoutchouc, le type d'armature et le type de connecteur.",

      },

      {

        t: "Étape 3 · Prototypes et échantillons",

        d: "Les échantillons sont produits et testés pour l'ajustement, la performance d'essuyage et l'aspect.",

      },

      {

        t: "Étape 4 · Confirmation de commande et production",

        d: "Après validation, nous planifions la production.",

      },

      { t: "Étape 5 · Contrôle, emballage et expédition", d: "Contrôle avant expédition, votre emballage de marque et les documents d'expédition." },

    ],

    faqTitle: "Questions fréquentes",

    faq: [

      {

        q: "Quelle est votre quantité minimale de commande ?",

        a: "Les commandes démarrent à 500 pièces. Pour la plupart des modèles, vous pouvez commander à partir de 100 pièces par taille, ce qui vous permet de tester une seule taille avant de vous engager sur une commande complète. Certains articles spéciaux ont un minimum plus élevé.",

      },

      { q: "Combien de temps prend l'échantillonnage ?", a: "7–15 jours." },

      {

        q: "Quel est votre délai de livraison ?",

        a: "7 jours ouvrés pour les articles en stock ; 15–35 jours ouvrés pour la production hors stock et sur mesure. Le calendrier exact est confirmé avec votre commande.",

      },

      {

        q: "Pouvez-vous produire sous notre propre marque ?",

        a: "Oui. La gravure du logo sur les connecteurs, l'emballage imprimé et les cartons personnalisés sont disponibles en marque blanche OEM. Pour un ODM complet, nous développons selon votre cahier des charges.",

      },

      {

        q: "Puis-je obtenir des échantillons ?",

        a: "Oui. Nous fournissons des échantillons gratuits (2 pièces par article), le transport étant à votre charge. Si votre projet nécessite un échantillonnage ou un outillage sur mesure, ces frais sont déduits de votre première commande de production.",

      },

      { q: "Quels moyens de paiement acceptez-vous ?", a: "T/T (30% d'acompte, 70% contre copie B/L), L/C à vue, cartes de crédit et de débit, Apple Pay, Google Pay, Afterpay et Alipay." },

      { q: "Quels marchés servez-vous ?", a: "Nous exportons actuellement vers plus de 60 pays. Notre équipe répond en moins de 12 heures les jours ouvrés." },

    ],

    ctaTitle: "Lancez votre projet de marque blanche",

    ctaText: "Indiquez-nous votre quantité cible, le type de produit et votre idée d'emballage — nous répondons en moins de 12 heures les jours ouvrés.",

    btnQuote: "Demander un devis",

    btnCatalog: "Télécharger l'E-Catalogue (PDF)",

    marketsTitle: "D'où viennent nos acheteurs",

    marketsLead:

      "Au cours des 12 derniers mois, nous avons reçu 534 demandes provenant de 108 pays. Les cinq marchés signalés ci-dessous sont ceux où se concentre notre activité OEM et marque de distributeur : les acheteurs y stockent les balais comme les filtres et les plaquettes, par couverture de véhicules et non par campagne.",

    markets: ["États-Unis", "Canada", "Australie", "Nouvelle-Zélande", "Russie"],
    mapFocusLabel: "Marchés prioritaires",
    mapHitLabel: "Demande au cours des 12 derniers mois",
    mapRestLabel: "Pas encore de demande",
    mapNote: "102 des 108 pays figurent sur la carte ; six marchés insulaires (Maurice, Singapour, Bahreïn, Martinique, Guadeloupe, Polynésie française) sont trop petits pour être dessinés à cette échelle.",

    blogLead: "Pour en savoir plus sur les programmes de marque blanche, lisez notre guide :",

    blogLink: "Balais d'essuie-glace OEM et en marque blanche : le guide complet",

  },

  de: {

    h1: "OEM- und ODM-Scheibenwischerblätter — Sonderanfertigung von LELION",

    sub: "Wischerblätter als Private Label und nach kundenspezifischer Entwicklung, gefertigt in Ningbo, China.",

    intro:

      "LELION ist ein Hersteller von Wischerblättern in Ningbo, China, der seit 2007 für Großhändler, Distributoren und Inhaber von Private-Label-Marken produziert. Unser Werk ist nach ISO 9001:2015 zertifiziert (Nr. 134956, NQA) und besitzt das CE-Zertifikat (Nr. M.2022.206.C79712, UDEM). Wir entwickeln und produzieren unter Ihrer Marke — von einer kleinen Testmenge bis zu vollen Containern.",

    whyTitle: "Warum mit LELION arbeiten",

    features: [

      {

        t: "Niedrige MOQ, gemacht für Testbestellungen",

        d: "Ab 500 Stück pro Bestellung — und die meisten Modelle ab nur 100 Stück pro Größe. Wir beginnen lieber klein mit Ihnen, als Sie auf einen Container setzen zu lassen.",

      },

      { t: "Schneller Versand bei Lagerware", d: "Artikel ab Lager werden in 7 Werktagen versandt." },

      { t: "Ihre Marke, nicht unsere", d: "Logogravur auf Adaptern, bedruckte Verpackung, individuelle Kartons." },

      {

        t: "Zertifizierte Qualität",

        d: "ISO 9001:2015 · CE. Prüfdaten zu physikalischen Eigenschaften und Haltbarkeit der Gummileiste sind auf der Website veröffentlicht.",

      },

    ],

    termsTitle: "OEM-/ODM-Konditionen auf einen Blick",

    terms: [

      {

        k: "Mindestbestellmenge",

        v: "Ab 500 Stück pro Bestellung · die meisten Modelle ab 100 Stück pro Größe · für bestimmte Sonderartikel gilt eine höhere Mindestmenge",

      },

      { k: "Musterzeit", v: "7–15 Tage" },

      {

        k: "Lieferzeit",

        v: "7 Werktage für Artikel ab Lager · 15–35 Werktage für Produktion ohne Lagerbestand und Sonderanfertigungen",

      },

      { k: "Zahlungsmethoden", v: "T/T (30% Anzahlung, 70% gegen B/L-Kopie) · L/C at sight · Kredit-/Debitkarte · Apple Pay · Google Pay · Afterpay · Alipay" },

      {

        k: "Musterregelung",

        v: "Kostenlose Muster — 2 Stück pro Artikel, Fracht zu Lasten des Käufers. Anfallende Kosten für Sondermuster oder Werkzeuge werden mit Ihrer ersten Produktionsbestellung verrechnet.",

      },

      { k: "Individualisierung", v: "OEM Private Label · ODM-Entwicklung · individuelle Farben, Verpackung und Adapter" },

    ],

    stepsTitle: "So starten Sie — 5 Schritte",

    steps: [

      {

        t: "Schritt 1 · Anforderungsgespräch",

        d: "Nennen Sie uns Ihre Zielmenge, Produktart, Zielmarkt und Verpackungsidee. Wir prüfen die Machbarkeit und kalkulieren.",

      },

      {

        t: "Schritt 2 · Zeichnung und Materialbestätigung",

        d: "Wir erstellen technische Zeichnungen und bestätigen Gummiqualität, Rahmenart und Anschlusstyp.",

      },

      {

        t: "Schritt 3 · Prototypen und Muster",

        d: "Muster werden gefertigt und auf Passform, Wischleistung und Aussehen geprüft.",

      },

      {

        t: "Schritt 4 · Auftragsbestätigung und Produktion",

        d: "Nach Freigabe planen wir die Produktion.",

      },

      { t: "Schritt 5 · Prüfung, Verpackung und Versand", d: "Prüfung vor Versand, Ihre Markenverpackung und die Versanddokumente." },

    ],

    faqTitle: "Häufige Fragen",

    faq: [

      {

        q: "Wie hoch ist Ihre Mindestbestellmenge?",

        a: "Bestellungen beginnen bei 500 Stück. Bei den meisten Modellen können Sie ab 100 Stück pro Größe bestellen, sodass Sie eine einzelne Größe testen können, bevor Sie eine vollständige Bestellung aufgeben. Bei bestimmten Sonderartikeln gilt eine höhere Mindestmenge.",

      },

      { q: "Wie lange dauert die Bemusterung?", a: "7–15 Tage." },

      {

        q: "Wie lang ist Ihre Lieferzeit?",

        a: "7 Werktage für Artikel ab Lager; 15–35 Werktage für Produktion ohne Lagerbestand und Sonderanfertigungen. Der genaue Zeitplan wird mit Ihrer Bestellung bestätigt.",

      },

      {

        q: "Können Sie unter unserer eigenen Marke produzieren?",

        a: "Ja. Logogravur auf Adaptern, bedruckte Verpackung und individuelle Kartons sind als OEM Private Label verfügbar. Für vollständiges ODM entwickeln wir nach Ihrer Spezifikation.",

      },

      {

        q: "Kann ich Muster erhalten?",

        a: "Ja. Wir stellen kostenlose Muster (2 Stück pro Artikel) bereit, die Fracht geht zu Ihren Lasten. Benötigt Ihr Projekt Sondermuster oder Werkzeuge, werden diese Kosten mit Ihrer ersten Produktionsbestellung verrechnet.",

      },

      { q: "Welche Zahlungsmethoden akzeptieren Sie?", a: "T/T (30% Anzahlung, 70% gegen B/L-Kopie), L/C at sight, Kredit- und Debitkarten, Apple Pay, Google Pay, Afterpay und Alipay." },

      { q: "Welche Märkte bedienen Sie?", a: "Wir exportieren derzeit in über 60 Länder. Unser Team antwortet an Werktagen innerhalb von 12 Stunden." },

    ],

    ctaTitle: "Starten Sie Ihr Private-Label-Projekt",

    ctaText: "Nennen Sie uns Ihre Zielmenge, Produktart und Verpackungsidee — wir antworten an Werktagen innerhalb von 12 Stunden.",

    btnQuote: "Angebot anfordern",

    btnCatalog: "E-Katalog herunterladen (PDF)",

    marketsTitle: "Woher unsere Käufer kommen",

    marketsLead:

      "In den vergangenen 12 Monaten erhielten wir 534 Anfragen aus 108 Ländern. Die fünf markierten Märkte unten sind die, auf die sich unsere OEM- und Private-Label-Arbeit konzentriert — Käufer dort führen Wischerblätter wie Filter und Bremsbeläge: nach Fahrzeugabdeckung, nicht nach Kampagne.",

    markets: ["Vereinigte Staaten", "Kanada", "Australien", "Neuseeland", "Russland"],
    mapFocusLabel: "Schwerpunktmärkte",
    mapHitLabel: "Anfrage in den letzten 12 Monaten",
    mapRestLabel: "Noch keine Anfrage",
    mapNote: "102 der 108 Länder erscheinen auf der Karte; sechs Inselmärkte (Mauritius, Singapur, Bahrain, Martinique, Guadeloupe, Französisch-Polynesien) sind für diesen Maßstab zu klein.",

    blogLead: "Mehr über Private-Label-Programme in unserem Leitfaden:",

    blogLink: "OEM- und Private-Label-Wischerblätter: ein vollständiger Leitfaden",

  },

  zh: {

    h1: "OEM / ODM 雨刮片 — LELION 定制制造",

    sub: "以您的品牌生产与定制开发的雨刮片，产地中国宁波。",

    intro:

      "LELION 是一家位于中国宁波的雨刮片制造商，自 2007 年起为批发商、经销商与自有品牌客户生产。工厂通过 ISO 9001:2015 认证（证书号 134956，NQA），并持有 CE 证书（编号 M.2022.206.C79712，UDEM）。我们可按您的品牌开发与生产 —— 从少量试单到整柜。",

    whyTitle: "为什么选择 LELION",

    features: [

      {

        t: "起订量低，专为试单设计",

        d: "整单 500 pcs 起 —— 多数型号单尺寸仅需 100 pcs 起。我们更愿意与您从小量开始，而不是让您押一整个柜。",

      },

      { t: "现货快速发货", d: "现货产品 7 个工作日内发货。" },

      { t: "打您的品牌，不是我们的", d: "接口处雕刻 logo、印刷包装、定制纸箱。" },

      { t: "认证质量", d: "ISO 9001:2015 · CE。胶条物理性能与耐久性测试数据已在网站公开。" },

    ],

    termsTitle: "OEM / ODM 条款一览",

    terms: [

      { k: "最小起订量", v: "整单 500 pcs 起 · 多数型号单尺寸 100 pcs 起 · 部分特殊产品起订量更高" },

      { k: "打样时间", v: "7–15 天" },

      { k: "交期", v: "现货 7 个工作日 · 非现货与定制生产 15–35 个工作日" },

      { k: "付款方式", v: "T/T（30% 定金，70% 凭提单副本付款）· 即期信用证 · 信用卡 / 借记卡 · Apple Pay · Google Pay · Afterpay · Alipay" },

      {

        k: "样品政策",

        v: "免费样品 —— 每项 2 pcs，运费由买方承担。定制打样或开模费用可在首个生产订单中抵扣。",

      },

      { k: "定制范围", v: "OEM 贴牌 · ODM 开发 · 定制颜色、包装与接口" },

    ],

    stepsTitle: "合作流程 —— 5 步",

    steps: [

      { t: "第 1 步 · 需求沟通", d: "告知目标数量、产品类型、目标市场与包装构想。我们确认可行性并报价。" },

      { t: "第 2 步 · 图纸与材料确认", d: "我们制作技术图纸，并确认胶料等级、骨架结构与接口类型。" },

      { t: "第 3 步 · 打样与样品", d: "制作样品并测试贴合度、刮拭表现与外观。" },

      { t: "第 4 步 · 确认订单与生产", d: "确认后安排生产。" },

      { t: "第 5 步 · 验货、包装与出货", d: "出货前验货、您的品牌包装与运输单据。" },

    ],

    faqTitle: "常见问题",

    faq: [

      {

        q: "最小起订量是多少？",

        a: "订单 500 pcs 起。多数型号可按单尺寸 100 pcs 起订，因此您可以先试一个尺寸，再决定整单。部分特殊产品起订量更高。",

      },

      { q: "打样需要多久？", a: "7–15 天。" },

      { q: "交期是多久？", a: "现货 7 个工作日；非现货与定制生产 15–35 个工作日。具体排期以订单确认为准。" },

      {

        q: "可以按我们自己的品牌生产吗？",

        a: "可以。接口处雕刻 logo、印刷包装与定制纸箱均属 OEM 贴牌范畴。完整 ODM 则按您的规格开发。",

      },

      {

        q: "可以拿样品吗？",

        a: "可以。我们提供免费样品（每项 2 pcs），运费由您承担。若项目需要定制打样或开模，该费用可在首个生产订单中抵扣。",

      },

      { q: "接受哪些付款方式？", a: "T/T（30% 定金，70% 凭提单副本付款）、即期信用证、信用卡与借记卡、Apple Pay、Google Pay、Afterpay 与 Alipay。" },

      { q: "服务哪些市场？", a: "目前出口 60 多个国家。我们的团队在工作日 12 小时内回复。" },

    ],

    ctaTitle: "开启您的自有品牌项目",

    ctaText: "告诉我们目标数量、产品类型与包装构想 —— 我们在工作日 12 小时内回复。",

    btnQuote: "获取报价",

    btnCatalog: "下载电子目录（PDF）",

    marketsTitle: "我们的买家来自哪里",

    marketsLead:

      "过去 12 个月，我们收到来自 108 个国家的 534 条询盘。下方标注的五个市场，是我们 OEM 与贴牌业务的重点所在——那里的买家备货雨刮片的逻辑和备滤清器、刹车片一样：看车型覆盖，而不是看促销活动。",

    markets: ["美国", "加拿大", "澳大利亚", "新西兰", "俄罗斯"],
    mapFocusLabel: "重点市场",
    mapHitLabel: "过去 12 个月有询盘",
    mapRestLabel: "暂无询盘",
    mapNote: "108 个国家中有 102 个显示在地图上；毛里求斯、新加坡、巴林、马提尼克、瓜德罗普、法属波利尼西亚 6 个岛屿市场在此比例下过小，无法绘制。",

    blogLead: "关于贴牌项目的更多内容，见我们的指南：",

    blogLink: "OEM 与贴牌雨刮片：完整指南",

  },

};

const PAGE_LOCALES = ["en", "es", "ru", "fr", "de", "zh"];

function pickPack(map: Record<PackagingLocale, string>, lang: string): string {
  const key = PAGE_LOCALES.indexOf(lang) >= 0 ? (lang as PackagingLocale) : "en";
  return map[key] || map.en;
}

type PageUi = {
  factory: string;
  quality: string;
  certifications: string;
  packing: string;
  certLink: string;
  workshopAlt: string;
  iso: string;
  ce: string;
  badge: string;
};

const pageUi: Record<string, PageUi> = {
  en: {
    factory: "Factory",
    quality: "Quality",
    certifications: "Certifications",
    packing: "Carton specifications",
    certLink: "View our certifications",
    workshopAlt: "Lelion windshield wiper blade production floor in Ningbo, China",
    iso: "Quality management system",
    ce: "European conformity",
    badge: "OEM / ODM",
  },
  es: {
    factory: "Fábrica",
    quality: "Calidad",
    certifications: "Certificaciones",
    packing: "Especificaciones de cajas",
    certLink: "Ver nuestras certificaciones",
    workshopAlt: "Planta de producción de escobillas Lelion en Ningbo, China",
    iso: "Sistema de gestión de la calidad",
    ce: "Conformidad europea",
    badge: "OEM / ODM",
  },
  ru: {
    factory: "Завод",
    quality: "Качество",
    certifications: "Сертификаты",
    packing: "Спецификации коробок",
    certLink: "Посмотреть сертификаты",
    workshopAlt: "Производственный цех Lelion в Нинбо, Китай",
    iso: "Система менеджмента качества",
    ce: "Европейское соответствие",
    badge: "OEM / ODM",
  },
  fr: {
    factory: "Usine",
    quality: "Qualité",
    certifications: "Certifications",
    packing: "Spécifications des cartons",
    certLink: "Voir nos certifications",
    workshopAlt: "Atelier de production Lelion à Ningbo, Chine",
    iso: "Système de management de la qualité",
    ce: "Conformité européenne",
    badge: "OEM / ODM",
  },
  de: {
    factory: "Fabrik",
    quality: "Qualität",
    certifications: "Zertifizierungen",
    packing: "Kartonspezifikationen",
    certLink: "Unsere Zertifizierungen ansehen",
    workshopAlt: "Produktionshalle von Lelion in Ningbo, China",
    iso: "Qualitätsmanagementsystem",
    ce: "Europäische Konformität",
    badge: "OEM / ODM",
  },
  zh: {
    factory: "工厂实力",
    quality: "质量控制",
    certifications: "认证资质",
    packing: "箱规参考",
    certLink: "查看认证资质",
    workshopAlt: "宁波 Lelion 雨刮片生产车间",
    iso: "质量管理体系",
    ce: "欧盟合规认证",
    badge: "OEM / ODM",
  },
};

export default function Page() {
  const params = useParams();
  const lang = (params?.lang as string) || "en";
  const c = oem[lang] || oem.en;
  const l = (p: string) => "/" + lang + p;
  const t = translations[(lang as Locale)] || translations.en;
  const ui = pageUi[lang] || pageUi.en;

  const stats = [
    { value: t.stat1Value, label: t.stat1Label },
    { value: t.stat2Value, label: t.stat2Label },
    { value: t.stat3Value, label: t.stat3Label },
    { value: t.stat4Value, label: t.stat4Label },
  ];

  const trustChips = [t.trustMoa, t.trustLeadTime, t.trustShipping, t.trustCert, t.trustSample];
  const packPreview = packagingOptions.slice(0, 5);

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: c.faq.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: { "@type": "Answer", text: item.a },
    })),
  };

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Lelion",
        item: "https://www.lelionautopart.com/" + lang,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "OEM & ODM",
        item: "https://www.lelionautopart.com/" + lang + "/oem-odm",
      },
    ],
  };

  const sectionTitle: React.CSSProperties = {
    fontSize: "32px",
    fontWeight: 800,
    color: "#0f172a",
    margin: "0 0 14px",
    textAlign: "center",
    lineHeight: 1.25,
  };
  const rule: React.CSSProperties = {
    height: "4px",
    width: "60px",
    background: "#0284c7",
    margin: "0 auto 22px",
  };
  const sectionLead: React.CSSProperties = {
    fontSize: "15.5px",
    lineHeight: 1.75,
    color: "#64748b",
    maxWidth: "720px",
    margin: "0 auto",
    textAlign: "center",
  };
  const btnPrimary: React.CSSProperties = {
    display: "inline-block",
    backgroundColor: "#0284c7",
    color: "#ffffff",
    padding: "16px 34px",
    borderRadius: "8px",
    fontWeight: 700,
    fontSize: "16px",
    textDecoration: "none",
    boxShadow: "0 10px 24px rgba(2,132,199,0.30)",
  };
  const btnGhost: React.CSSProperties = {
    display: "inline-block",
    backgroundColor: "rgba(255,255,255,0.08)",
    border: "1px solid rgba(255,255,255,0.55)",
    color: "#ffffff",
    padding: "16px 34px",
    borderRadius: "8px",
    fontWeight: 700,
    fontSize: "16px",
    textDecoration: "none",
  };
  const autoGrid = (min: number): React.CSSProperties => ({
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(min(" + min + "px, 100%), 1fr))",
  });
  const linkStyle: React.CSSProperties = {
    color: "#0369a1",
    fontWeight: 700,
    textDecoration: "none",
    fontSize: "15px",
  };

  return (
    <main style={{ fontFamily: "system-ui, -apple-system, sans-serif", color: "#1e293b", backgroundColor: "#ffffff" }}>
      <link rel="preload" as="image" href="/banner.webp" fetchPriority="high" />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />

      {/* 1. Hero — real photo background + trust chips so the page opens with imagery */}
      <section
        style={{
          minHeight: "min(631px, 40vw + 180px)",
          display: "flex", flexDirection: "column", justifyContent: "center",
          padding: "112px 20px 96px",
          textAlign: "center",
          color: "#ffffff",
          background:
            "linear-gradient(112deg, rgba(15,23,42,0.94) 0%, rgba(15,23,42,0.88) 44%, rgba(3,105,161,0.76) 100%), url('/banner.webp') center/cover no-repeat",
        }}
      >
        <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
          <span
            style={{
              display: "inline-block",
              backgroundColor: "rgba(2,132,199,0.92)",
              color: "#ffffff",
              padding: "7px 18px",
              borderRadius: "999px",
              fontSize: "12px",
              fontWeight: 800,
              letterSpacing: "1.4px",
              marginBottom: "26px",
            }}
          >
            {ui.badge}
          </span>
          <h1
            style={{
              fontSize: "var(--h1-about, 46px)",
              fontWeight: 800,
              lineHeight: 1.16,
              margin: "0 0 22px",
              textShadow: "0 2px 14px rgba(0,0,0,0.35)",
            }}
          >
            {c.h1}
          </h1>
          <p style={{ fontSize: "18px", color: "#cbd5e1", lineHeight: 1.7, maxWidth: "740px", margin: "0 auto 32px" }}>{c.sub}</p>
          <div style={{ display: "flex", gap: "16px", justifyContent: "center", flexWrap: "wrap", marginBottom: "36px" }}>
            <Link href={l("/contact")} style={btnPrimary}>
              {c.btnQuote}
            </Link>
            <a href="/Catalog.pdf" target="_blank" rel="noopener noreferrer" style={btnGhost}>
              {c.btnCatalog}
            </a>
          </div>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "12px", justifyContent: "center" }}>
            {trustChips.map((chip, i) => (
              <span
                key={i}
                style={{
                  backgroundColor: "rgba(255,255,255,0.12)",
                  border: "1px solid rgba(255,255,255,0.25)",
                  padding: "9px 16px",
                  borderRadius: "8px",
                  fontSize: "13.5px",
                  fontWeight: 600,
                }}
              >
                {chip}
              </span>
            ))}
          </div>
          <p style={{ margin: "16px 0 0", fontSize: "12.5px", color: "#e2e8f0" }}>{t.trustSampleNote}</p>
        </div>
      </section>

      {/* 2. KPI strip — same numeric band used on the factory and quality pages */}
      <section style={{ backgroundColor: "#f1f5f9", padding: "46px 20px" }}>
        <div
          style={{
            maxWidth: "1440px",
            margin: "0 auto",
            display: "flex",
            justifyContent: "space-around",
            textAlign: "center",
            flexWrap: "wrap",
            gap: "30px",
          }}
        >
          {stats.map((s, i) => (
            <div key={i}>
              <span style={{ display: "block", fontSize: "38px", fontWeight: 800, color: "#0284c7", lineHeight: 1.15 }}>{s.value}</span>
              <span style={{ fontSize: "14px", color: "#475569" }}>{s.label}</span>
            </div>
          ))}
        </div>
      </section>

      {/* 3. Intro + certificate card */}
      <section style={{ padding: "90px 20px", backgroundColor: "#ffffff" }}>
        <div style={{ maxWidth: "1440px", margin: "0 auto", ...autoGrid(380), gap: "40px", alignItems: "center" }}>
          <p style={{ margin: 0, fontSize: "16.5px", lineHeight: 1.85, color: "#475569" }}>{c.intro}</p>
          <div style={{ backgroundColor: "#f8fafc", border: "1px solid #e2e8f0", borderRadius: "14px", padding: "30px 28px" }}>
            <div style={{ fontSize: "11.5px", fontWeight: 800, letterSpacing: "1.1px", color: "#0284c7" }}>ISO 9001:2015</div>
            <div style={{ fontSize: "15.5px", color: "#0f172a", fontWeight: 700, marginTop: "5px" }}>NQA &middot; No. 134956</div>
            <div style={{ fontSize: "13px", color: "#64748b", marginTop: "3px" }}>{ui.iso}</div>
            <div style={{ height: "1px", backgroundColor: "#e2e8f0", margin: "18px 0" }} />
            <div style={{ fontSize: "11.5px", fontWeight: 800, letterSpacing: "1.1px", color: "#0284c7" }}>CE</div>
            <div style={{ fontSize: "15.5px", color: "#0f172a", fontWeight: 700, marginTop: "5px" }}>UDEM &middot; No. M.2022.206.C79712</div>
            <div style={{ fontSize: "13px", color: "#64748b", marginTop: "3px" }}>{ui.ce}</div>
            <div style={{ height: "1px", backgroundColor: "#e2e8f0", margin: "18px 0" }} />
            <Link href={l("/certifications")} style={{ ...linkStyle, fontSize: "14.5px" }}>
              {ui.certLink} →
            </Link>
          </div>
        </div>
      </section>

      {/* 4. Why work with LELION — numbered cards */}
      <section style={{ padding: "90px 20px", backgroundColor: "#f1f5f9" }}>
        <div style={{ maxWidth: "1440px", margin: "0 auto" }}>
          <h2 style={sectionTitle}>{c.whyTitle}</h2>
          <div style={rule} />
          <div style={{ ...autoGrid(330), gap: "22px", marginTop: "42px" }}>
            {c.features.map((f, i) => (
              <div key={i} style={{ backgroundColor: "#ffffff", border: "1px solid #e2e8f0", borderRadius: "14px", padding: "30px 28px" }}>
                <div
                  style={{
                    width: "44px",
                    height: "44px",
                    borderRadius: "12px",
                    backgroundColor: "#e0f2fe",
                    color: "#0369a1",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontWeight: 800,
                    fontSize: "15px",
                    marginBottom: "18px",
                  }}
                >
                  {String(i + 1).padStart(2, "0")}
                </div>
                <h3 style={{ margin: "0 0 10px", fontSize: "19px", fontWeight: 800, color: "#0f172a", lineHeight: 1.4 }}>{f.t}</h3>
                <p style={{ margin: 0, fontSize: "15px", lineHeight: 1.75, color: "#475569" }}>{f.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Order terms — one card per row so the table breathes */}
      <section style={{ padding: "90px 20px", backgroundColor: "#ffffff" }}>
        <div style={{ maxWidth: "1440px", margin: "0 auto" }}>
          <h2 style={sectionTitle}>{c.termsTitle}</h2>
          <div style={rule} />
          <div style={{ display: "grid", gap: "12px", marginTop: "42px" }}>
            {c.terms.map((r, i) => (
              <div
                key={i}
                style={{
                  display: "grid",
                  gridTemplateColumns: "minmax(140px, 220px) 1fr",
                  gap: "8px 24px",
                  backgroundColor: "#f8fafc",
                  border: "1px solid #e2e8f0",
                  borderLeft: "4px solid #0284c7",
                  borderRadius: "10px",
                  padding: "20px 24px",
                }}
              >
                <div style={{ fontWeight: 800, color: "#0f172a", fontSize: "15px" }}>{r.k}</div>
                <div style={{ color: "#475569", fontSize: "15px", lineHeight: 1.7 }}>{r.v}</div>
              </div>
            ))}
          </div>
          <p style={{ margin: "26px 0 0", fontSize: "15px" }}>
            <Link href={l("/packing")} style={linkStyle}>
              {t.packingLinkLabel} →
            </Link>
          </p>
        </div>
      </section>

      {/* 6. Process rail.
             Previously five cards stacked in the left column beside a stock photo
             of blades on a table. The photo carried no information about the
             process while taking half the width, and the steps read as five
             unrelated blocks rather than a sequence.
             Now: one horizontal rail on desktop so the order is visible at a
             glance, collapsing to a vertical timeline under 900px where five
             columns would be unreadable. Turnaround chips surface the numbers a
             buyer actually scans for. */}
      <section style={{ padding: "90px 20px", backgroundColor: "#f1f5f9" }}>
        <div style={{ maxWidth: "1440px", margin: "0 auto" }}>
          <h2 style={sectionTitle}>{c.stepsTitle}</h2>
          <div style={rule} />
          <ol className="chat-rail">
            {c.steps.map((s, i) => {
              const dur = (STEP_DURATIONS[lang] || STEP_DURATIONS.en)[i + 1];
              // Step prefix is dropped: the step badge and the two bubbles carry the order.
              const title = s.t.replace(/^[^·]{1,14}·\s*/, "");
              const question = (CHAT_QUESTIONS[lang] || CHAT_QUESTIONS.en)[i];
              return (
                <li className="chat-row" key={i}>
                  <span className="chat-step">{String(i + 1).padStart(2, "0")}</span>
                  <div className="chat-turn chat-turn--buyer">
                    <span className="chat-avatar chat-avatar--buyer" aria-hidden="true">B</span>
                    <div className="chat-bubble">
                      <div className="chat-name">{CHAT_BUYER[lang] || CHAT_BUYER.en} · {title}</div>
                      <p className="chat-text">{question}</p>
                    </div>
                  </div>
                  <div className="chat-turn chat-turn--seller">
                    <span className="chat-avatar chat-avatar--seller" aria-hidden="true">L</span>
                    <div className="chat-bubble">
                      <div className="chat-name">LELION</div>
                      <p className="chat-text">{s.d}</p>
                      {dur ? <span className="chat-chip">{dur}</span> : null}
                    </div>
                  </div>
                </li>
              );
            })}
          </ol>
        </div>
      </section>

      {/* 7. Private-label packaging preview — images on a page that previously had none */}
      <section style={{ padding: "90px 20px", backgroundColor: "#ffffff" }}>
        <div style={{ maxWidth: "1440px", margin: "0 auto" }}>
          <h2 style={sectionTitle}>{t.packagingTitle}</h2>
          <div style={rule} />
          <p style={sectionLead}>{t.packagingDesc}</p>
          <div style={{ ...autoGrid(160), gap: "16px", marginTop: "42px" }}>
            {packPreview.map((item) => {
              const name = pickPack(item.name, lang);
              return (
                <div key={item.id} style={{ backgroundColor: "#f8fafc", border: "1px solid #e2e8f0", borderRadius: "12px", padding: "12px" }}>
                  <div
                    style={{
                      backgroundColor: "#ffffff",
                      border: "1px solid #eef2f7",
                      borderRadius: "9px",
                      overflow: "hidden",
                      padding: "8px",
                      marginBottom: "10px",
                    }}
                  >
                    <Image
                      src={item.img}
                      alt={name}
                      width={400}
                      height={400}
                      sizes="(max-width: 560px) 45vw, 180px"
                      style={{ width: "100%", height: "auto", display: "block" }}
                    />
                  </div>
                  <h3 style={{ margin: "0 0 7px", fontSize: "13.5px", fontWeight: 700, color: "#0f172a", lineHeight: 1.4 }}>{name}</h3>
                  <span
                    style={{
                      display: "inline-block",
                      fontSize: "11px",
                      fontWeight: 700,
                      color: "#0369a1",
                      backgroundColor: "#e0f2fe",
                      borderRadius: "4px",
                      padding: "2px 7px",
                    }}
                  >
                    {item.spec}
                  </span>
                </div>
              );
            })}
          </div>
          <p
            style={{
              margin: "26px 0 0",
              padding: "16px 18px",
              borderLeft: "3px solid #0284c7",
              backgroundColor: "#f8fafc",
              borderRadius: "0 8px 8px 0",
              fontSize: "14px",
              lineHeight: 1.7,
              color: "#475569",
            }}
          >
            {pickPack(packagingNote, lang)}
          </p>
        </div>
      </section>

      {/* 7b. Wholesale markets — the five regions the sales team actually
          ships to. Kept as plain text + list so answer engines can quote the
          country names without parsing a card grid. */}
      <section style={{ padding: "90px 20px", backgroundColor: "#ffffff", borderTop: "1px solid #e2e8f0" }}>
        <div style={{ maxWidth: "1100px", margin: "0 auto" }}>
          <h2 style={sectionTitle}>{c.marketsTitle}</h2>
          <div style={rule} />
          <p style={{ ...sectionLead, marginTop: "24px" }}>{c.marketsLead}</p>
          {/* Two-layer coverage map. Base = every country with an enquiry in the past
              12 months; top = the five priority markets. The SVG is a static asset
              (public/world-map.svg), so this page does not carry its path data; only the
              marker coordinates come from app/data/worldMap.ts. */}
          <figure style={{ margin: "32px 0 0" }}>
            <div style={{ position: "relative", width: "100%", aspectRatio: `${MAP_WIDTH} / ${MAP_HEIGHT}` }}>
              <Image
                src="/world-map.svg"
                alt={c.marketsTitle}
                fill
                sizes="(max-width: 1100px) 100vw, 1100px"
                style={{ objectFit: "contain" }}
              />
              {MARKERS.map((mk, i) => {
                /*
                 * Map annotation: a pin dot at the country centroid plus the country
                 * name offset onto open water. The name comes from the same localised
                 * `markets` array the pills below use, matched by index (worldMap.ts
                 * documents that the order must agree); if the two lists ever drift we
                 * skip the label rather than label the wrong country.
                 */
                const label = c.markets.length === MARKERS.length ? c.markets[i] : null;
                return (
                  <span key={mk.key} aria-hidden="true">
                    {/* dot */}
                    <span
                      style={{
                        position: "absolute",
                        left: `${mk.x}%`,
                        top: `${mk.y}%`,
                        width: "8px",
                        height: "8px",
                        marginLeft: "-4px",
                        marginTop: "-4px",
                        borderRadius: "50%",
                        backgroundColor: "#0f172a",
                        border: "2px solid #ffffff",
                        boxShadow: "0 1px 4px rgba(15,23,42,0.4)",
                      }}
                    />
                    {/* label, offset onto open water */}
                    {label ? (
                      <span
                        style={{
                          position: "absolute",
                          left: `${mk.x}%`,
                          top: `${mk.y}%`,
                          transform: `translate(${
                            mk.anchor === "end" ? "calc(-100% + " + mk.dx + "px)"
                              : mk.anchor === "start" ? mk.dx + "px"
                              : "calc(-50% + " + mk.dx + "px)"
                          }, calc(-50% + ${mk.dy}px))`,
                          fontSize: "clamp(9.5px, 1.1vw, 13px)",
                          fontWeight: 700,
                          letterSpacing: "0.01em",
                          color: "#0f172a",
                          whiteSpace: "nowrap",
                          /* a white halo keeps the name legible over land and sea
                             without drawing a label box */
                          textShadow:
                            "0 0 3px #ffffff, 0 0 4px #ffffff, 0 0 6px #ffffff, 0 0 8px #ffffff",
                        }}
                      >
                        {label}
                      </span>
                    ) : null}
                  </span>
                );
              })}
            </div>
            <figcaption
              style={{
                margin: "18px 0 0",
                display: "flex",
                flexWrap: "wrap",
                gap: "10px 22px",
                fontSize: "13.5px",
                color: "#475569",
              }}
            >
              <span style={{ display: "inline-flex", alignItems: "center", gap: "8px" }}>
                <span style={{ width: "14px", height: "14px", borderRadius: "3px", backgroundColor: "#0369a1" }} />
                {c.mapFocusLabel}
              </span>
              <span style={{ display: "inline-flex", alignItems: "center", gap: "8px" }}>
                <span style={{ width: "14px", height: "14px", borderRadius: "3px", backgroundColor: "#7fc4e8" }} />
                {c.mapHitLabel}
              </span>
              <span style={{ display: "inline-flex", alignItems: "center", gap: "8px" }}>
                <span style={{ width: "14px", height: "14px", borderRadius: "3px", backgroundColor: "#dbe6f2", border: "1px solid #c2d3e4" }} />
                {c.mapRestLabel}
              </span>
            </figcaption>
            {/* The country names stay real HTML text: this is what answer engines and
                screen readers quote, which the old pill list provided. */}
            <ul
              style={{
                listStyle: "none",
                padding: 0,
                margin: "20px 0 0",
                display: "flex",
                flexWrap: "wrap",
                gap: "12px",
              }}
            >
              {c.markets.map((m) => (
                <li
                  key={m}
                  style={{
                    border: "1px solid #cbd5e1",
                    borderRadius: "999px",
                    padding: "9px 20px",
                    fontSize: "15px",
                    fontWeight: 600,
                    color: "#0f172a",
                    backgroundColor: "#f8fafc",
                  }}
                >
                  {m}
                </li>
              ))}
            </ul>
            <p style={{ margin: "16px 0 0", fontSize: "13px", lineHeight: 1.7, color: "#64748b" }}>
              {c.mapNote}
            </p>
          </figure>
        </div>
      </section>

      {/* 8. FAQ — answers always visible */}
      <section style={{ padding: "90px 20px", backgroundColor: "#ffffff", borderTop: "1px solid #e2e8f0" }}>
        <div style={{ maxWidth: "1100px", margin: "0 auto" }}>
          <h2 style={sectionTitle}>{c.faqTitle}</h2>
          <div style={rule} />
          <div style={{ marginTop: "40px" }}>
            {c.faq.map((f, i) => (
              <div
                key={i}
                style={{
                  backgroundColor: "#f8fafc",
                  border: "1px solid #e2e8f0",
                  borderLeft: "4px solid #0284c7",
                  borderRadius: "12px",
                  padding: "22px 24px",
                  marginBottom: "14px",
                }}
              >
                <h3 style={{ margin: "0 0 10px", fontSize: "18px", fontWeight: 800, color: "#0f172a", lineHeight: 1.45 }}>{f.q}</h3>
                <p style={{ margin: 0, fontSize: "15.5px", lineHeight: 1.8, color: "#475569" }}>{f.a}</p>
              </div>
            ))}
          </div>
          <p style={{ margin: "30px 0 0", fontSize: "15px", lineHeight: 1.7, color: "#475569" }}>
            {c.blogLead}{" "}
            <Link href={l("/blog/oem-private-label-wiper-blades-guide")} style={linkStyle}>
              {c.blogLink}
            </Link>
          </p>
        </div>
      </section>

      {/* 9. Related evidence pages */}
      <section style={{ padding: "0 20px 70px", backgroundColor: "#ffffff" }}>
        <div style={{ maxWidth: "1100px", margin: "0 auto", display: "flex", gap: "12px 30px", flexWrap: "wrap", justifyContent: "center" }}>
          <Link href={l("/factory")} style={linkStyle}>
            → {ui.factory}
          </Link>
          <Link href={l("/quality")} style={linkStyle}>
            → {ui.quality}
          </Link>
          <Link href={l("/certifications")} style={linkStyle}>
            → {ui.certifications}
          </Link>
          <Link href={l("/packing")} style={linkStyle}>
            → {ui.packing}
          </Link>
        </div>
      </section>

      {/* 10. CTA — generous vertical padding; this is the block the user called cramped */}
      <section
        style={{
          padding: "96px 20px",
          background: "linear-gradient(135deg, #0f172a 0%, #0c4a6e 100%)",
          color: "#ffffff",
          textAlign: "center",
        }}
      >
        <div style={{ maxWidth: "1100px", margin: "0 auto" }}>
          <h2 style={{ fontSize: "32px", fontWeight: 800, color: "#ffffff", margin: "0 0 18px", lineHeight: 1.3 }}>{c.ctaTitle}</h2>
          <p style={{ margin: "0 auto 34px", maxWidth: "640px", color: "#cbd5e1", fontSize: "16px", lineHeight: 1.8 }}>{c.ctaText}</p>
          <div style={{ display: "flex", gap: "16px", justifyContent: "center", flexWrap: "wrap" }}>
            <Link href={l("/contact")} style={btnPrimary}>
              {c.btnQuote}
            </Link>
            <a href="/Catalog.pdf" target="_blank" rel="noopener noreferrer" style={btnGhost}>
              {c.btnCatalog}
            </a>
          </div>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "12px", justifyContent: "center", marginTop: "38px" }}>
            {[t.trustMoa, t.trustLeadTime, t.trustCert].map((chip, i) => (
              <span
                key={i}
                style={{
                  backgroundColor: "rgba(255,255,255,0.10)",
                  border: "1px solid rgba(255,255,255,0.22)",
                  padding: "8px 15px",
                  borderRadius: "999px",
                  fontSize: "13px",
                  fontWeight: 600,
                  color: "#e2e8f0",
                }}
              >
                {chip}
              </span>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
