/**
 * Six-language copy for the homepage sections added in the browse/trust pass:
 * the category tab wall, the certification strip, the five-step process rail,
 * the header search field and the floating contact stack.
 *
 * This lives apart from app/translations because those files are one flat
 * `Record<Locale, string>` and the step copy is structured (five title/desc
 * pairs per locale). The step text is copied verbatim from the OEM/ODM page
 * Copy table so the homepage summary cannot drift from the full process page.
 */

export type HomeSectionsLang = "en" | "es" | "ru" | "fr" | "de" | "zh";

export type ProcessStep = { title: string; desc: string };

export interface HomeSectionsCopy {
  tabsTitle: string;
  tabsSubtitle: string;
  viewAll: string;
  viewAllIn: string;
  certTitle: string;
  certSub: string;
  certCta: string;
  stepsTitle: string;
  stepsSub: string;
  stepsCta: string;
  stepsNote: string;
  searchPlaceholder: string;
  searchLabel: string;
  searchResults: string;
  searchNoResults: string;
  searchClear: string;
  floatEmail: string;
  floatInquiry: string;
  steps: ProcessStep[];
}

export const homeSections: Record<HomeSectionsLang, HomeSectionsCopy> = {
  en: {
    tabsTitle: "What we manufacture",
    tabsSubtitle: "Eight product families, 300+ models. Pick a series to see the models that represent it, or open the full catalogue.",
    viewAll: "View all",
    viewAllIn: "View all in",
    certTitle: "Certified and independently audited",
    certSub: "ISO 9001:2015 quality management system and CE conformity, with certificate numbers published in full so your QA team can verify them.",
    certCta: "See the certificates and their numbers",
    stepsTitle: "How to start — 5 steps",
    stepsSub: "From first enquiry to a shipped container. No account, no minimum commitment to get a quote.",
    stepsCta: "See the full OEM/ODM process",
    stepsNote: "Typical timing: quote within 12 hours, samples in 7–10 days.",
    searchPlaceholder: "Search models or OE numbers",
    searchLabel: "Search products",
    searchResults: "Search results",
    searchNoResults: "No model matches that number. Try the model prefix (for example BW-861), the vehicle name, or open the full catalogue.",
    searchClear: "Clear search",

    floatEmail: "Email us",
    floatInquiry: "Send inquiry",
    steps: [
      { title: "Step 1 · Requirement discussion", desc: "Tell us your target quantity, product type, target market and packaging idea. We confirm feasibility and quote." },
      { title: "Step 2 · Drawing & material confirmation", desc: "We prepare technical drawings and confirm rubber grade, frame style and connector type." },
      { title: "Step 3 · Prototyping & samples", desc: "Samples are produced and tested for fit, wipe performance and appearance." },
      { title: "Step 4 · Order confirmation & production", desc: "On approval we schedule production." },
      { title: "Step 5 · Inspection, packaging & shipment", desc: "Pre-shipment inspection, your branded packaging, and shipping documentation." },
    ],
  },
  es: {
    tabsTitle: "Lo que fabricamos",
    tabsSubtitle: "Ocho familias de producto, más de 300 modelos. Elija una serie para ver los modelos que la representan o abra el catálogo completo.",
    viewAll: "Ver todo",
    viewAllIn: "Ver todo en",
    certTitle: "Certificados y auditados por terceros",
    certSub: "Sistema de gestión de la calidad ISO 9001:2015 y conformidad CE, con los números de certificado publicados íntegramente para que su equipo de calidad pueda verificarlos.",
    certCta: "Ver los certificados y sus números",
    stepsTitle: "Cómo empezar — 5 pasos",
    stepsSub: "Desde la primera consulta hasta el contenedor embarcado. Sin cuenta y sin compromiso mínimo para recibir una cotización.",
    stepsCta: "Ver el proceso OEM/ODM completo",
    stepsNote: "Plazos habituales: cotización en 12 horas, muestras en 7–10 días.",
    searchPlaceholder: "Buscar modelos o números OE",
    searchLabel: "Buscar productos",
    searchResults: "Resultados de la búsqueda",
    searchNoResults: "Ningún modelo coincide con ese número. Pruebe con el prefijo del modelo (por ejemplo BW-861), el nombre del vehículo o abra el catálogo completo.",
    searchClear: "Borrar búsqueda",

    floatEmail: "Escríbanos",
    floatInquiry: "Enviar consulta",
    steps: [
      { title: "Paso 1 · Análisis de requisitos", desc: "Indíquenos su cantidad objetivo, tipo de producto, mercado de destino e idea de embalaje. Confirmamos la viabilidad y presupuesto." },
      { title: "Paso 2 · Planos y confirmación de materiales", desc: "Preparamos los planos técnicos y confirmamos la calidad de la goma, el tipo de armazón y el tipo de conector." },
      { title: "Paso 3 · Prototipos y muestras", desc: "Se producen y ensayan muestras de ajuste, rendimiento de barrido y aspecto." },
      { title: "Paso 4 · Confirmación del pedido y producción", desc: "Tras la aprobación programamos la producción." },
      { title: "Paso 5 · Inspección, embalaje y envío", desc: "Inspección previa al envío, su embalaje de marca y la documentación de transporte." },
    ],
  },
  ru: {
    tabsTitle: "Что мы производим",
    tabsSubtitle: "Восемь семейств продукции, более 300 моделей. Выберите серию, чтобы увидеть её модели, или откройте полный каталог.",
    viewAll: "Смотреть все",
    viewAllIn: "Смотреть все в",
    certTitle: "Сертифицировано и проверено независимым аудитом",
    certSub: "Система менеджмента качества ISO 9001:2015 и соответствие CE; номера сертификатов опубликованы полностью, чтобы ваша служба качества могла их проверить.",
    certCta: "Смотреть сертификаты и их номера",
    stepsTitle: "Как начать — 5 шагов",
    stepsSub: "От первого запроса до отгруженного контейнера. Без регистрации и без минимальных обязательств для получения цены.",
    stepsCta: "Смотреть полный процесс OEM/ODM",
    stepsNote: "Обычные сроки: цена в течение 12 часов, образцы за 7–10 дней.",
    searchPlaceholder: "Поиск моделей или номеров OE",
    searchLabel: "Поиск продукции",
    searchResults: "Результаты поиска",
    searchNoResults: "Ни одна модель не совпадает с этим номером. Попробуйте префикс модели (например, BW-861), название автомобиля или откройте полный каталог.",
    searchClear: "Сбросить поиск",

    floatEmail: "Написать нам",
    floatInquiry: "Отправить запрос",
    steps: [
      { title: "Шаг 1 · Обсуждение требований", desc: "Сообщите нам желаемый объём, тип продукта, целевой рынок и идею упаковки. Мы подтверждаем возможность и даём цену." },
      { title: "Шаг 2 · Чертёж и подтверждение материалов", desc: "Мы готовим технические чертежи и подтверждаем класс резины, тип каркаса и тип адаптера." },
      { title: "Шаг 3 · Опытные образцы", desc: "Образцы изготавливаются и проверяются на посадку, качество очистки и внешний вид." },
      { title: "Шаг 4 · Подтверждение заказа и производство", desc: "После утверждения мы планируем производство." },
      { title: "Шаг 5 · Инспекция, упаковка и отгрузка", desc: "Инспекция перед отгрузкой, ваша брендированная упаковка и транспортные документы." },
    ],
  },
  fr: {
    tabsTitle: "Ce que nous fabriquons",
    tabsSubtitle: "Huit familles de produits, plus de 300 modèles. Choisissez une série pour voir les modèles qui la représentent, ou ouvrez le catalogue complet.",
    viewAll: "Tout voir",
    viewAllIn: "Tout voir en",
    certTitle: "Certifié et audité par un tiers",
    certSub: "Système de management de la qualité ISO 9001:2015 et conformité CE, avec les numéros de certificat publiés intégralement pour que votre service qualité puisse les vérifier.",
    certCta: "Voir les certificats et leurs numéros",
    stepsTitle: "Comment démarrer — 5 étapes",
    stepsSub: "De la première demande au conteneur expédié. Sans compte et sans engagement minimum pour obtenir un devis.",
    stepsCta: "Voir le processus OEM/ODM complet",
    stepsNote: "Délais habituels : devis sous 12 heures, échantillons en 7 à 10 jours.",
    searchPlaceholder: "Rechercher des modèles ou numéros OE",
    searchLabel: "Rechercher des produits",
    searchResults: "Résultats de recherche",
    searchNoResults: "Aucun modèle ne correspond à ce numéro. Essayez le préfixe du modèle (par exemple BW-861), le nom du véhicule, ou ouvrez le catalogue complet.",
    searchClear: "Effacer la recherche",

    floatEmail: "Écrivez-nous",
    floatInquiry: "Envoyer une demande",
    steps: [
      { title: "Étape 1 · Analyse du besoin", desc: "Indiquez-nous votre quantité cible, le type de produit, le marché visé et votre idée d'emballage. Nous confirmons la faisabilité et chiffrons." },
      { title: "Étape 2 · Plans et confirmation des matériaux", desc: "Nous préparons les plans techniques et confirmons la qualité de caoutchouc, le type d'armature et le type de connecteur." },
      { title: "Étape 3 · Prototypes et échantillons", desc: "Les échantillons sont produits et testés pour l'ajustement, la performance d'essuyage et l'aspect." },
      { title: "Étape 4 · Confirmation de commande et production", desc: "Après validation, nous planifions la production." },
      { title: "Étape 5 · Contrôle, emballage et expédition", desc: "Contrôle avant expédition, votre emballage de marque et les documents d'expédition." },
    ],
  },
  de: {
    tabsTitle: "Was wir fertigen",
    tabsSubtitle: "Acht Produktfamilien, über 300 Modelle. Wählen Sie eine Serie, um die passenden Modelle zu sehen, oder öffnen Sie den Gesamtkatalog.",
    viewAll: "Alle ansehen",
    viewAllIn: "Alle ansehen in",
    certTitle: "Zertifiziert und unabhängig auditiert",
    certSub: "ISO 9001:2015-Qualitätsmanagementsystem und CE-Konformität — die Zertifikatsnummern sind vollständig veröffentlicht, damit Ihre Qualitätssicherung sie prüfen kann.",
    certCta: "Zertifikate und Nummern ansehen",
    stepsTitle: "So starten Sie — 5 Schritte",
    stepsSub: "Von der ersten Anfrage bis zum verladenen Container. Kein Konto und keine Mindestabnahme, um ein Angebot zu erhalten.",
    stepsCta: "Den vollständigen OEM/ODM-Prozess ansehen",
    stepsNote: "Übliche Zeiten: Angebot innerhalb von 12 Stunden, Muster in 7–10 Tagen.",
    searchPlaceholder: "Modelle oder OE-Nummern suchen",
    searchLabel: "Produkte suchen",
    searchResults: "Suchergebnisse",
    searchNoResults: "Kein Modell entspricht dieser Nummer. Versuchen Sie das Modellpräfix (zum Beispiel BW-861), den Fahrzeugnamen, oder öffnen Sie den Gesamtkatalog.",
    searchClear: "Suche zurücksetzen",

    floatEmail: "Schreiben Sie uns",
    floatInquiry: "Anfrage senden",
    steps: [
      { title: "Schritt 1 · Anforderungsgespräch", desc: "Nennen Sie uns Ihre Zielmenge, Produktart, Zielmarkt und Verpackungsidee. Wir prüfen die Machbarkeit und kalkulieren." },
      { title: "Schritt 2 · Zeichnung und Materialbestätigung", desc: "Wir erstellen technische Zeichnungen und bestätigen Gummiqualität, Rahmenart und Anschlusstyp." },
      { title: "Schritt 3 · Prototypen und Muster", desc: "Muster werden gefertigt und auf Passform, Wischleistung und Aussehen geprüft." },
      { title: "Schritt 4 · Auftragsbestätigung und Produktion", desc: "Nach Freigabe planen wir die Produktion." },
      { title: "Schritt 5 · Prüfung, Verpackung und Versand", desc: "Prüfung vor Versand, Ihre Markenverpackung und die Versanddokumente." },
    ],
  },
  zh: {
    tabsTitle: "我们生产什么",
    tabsSubtitle: "八大产品系列，300 多款型号。选择一个系列查看代表型号，或打开完整产品目录。",
    viewAll: "查看全部",
    viewAllIn: "查看全部",
    certTitle: "已认证，并经第三方审核",
    certSub: "ISO 9001:2015 质量管理体系与 CE 合规，证书编号完整公开，方便贵司质量部门核验。",
    certCta: "查看证书及编号",
    stepsTitle: "合作流程 —— 5 步",
    stepsSub: "从第一次询价到装柜出运。无需注册账号，询价不设最低起订量门槛。",
    stepsCta: "查看完整 OEM/ODM 流程",
    stepsNote: "常规时效：12 小时内报价，7–10 天出样。",
    searchPlaceholder: "搜索型号或 OE 号",
    searchLabel: "搜索产品",
    searchResults: "搜索结果",
    searchNoResults: "没有匹配该编号的型号。可尝试型号前缀（例如 BW-861）、车型名称，或打开完整产品目录。",
    searchClear: "清除搜索",

    floatEmail: "发送邮件",
    floatInquiry: "发送询价",
    steps: [
      { title: "第 1 步 · 需求沟通", desc: "告知目标数量、产品类型、目标市场与包装构想。我们确认可行性并报价。" },
      { title: "第 2 步 · 图纸与材料确认", desc: "我们制作技术图纸，并确认胶料等级、骨架结构与接口类型。" },
      { title: "第 3 步 · 打样与样品", desc: "制作样品并测试贴合度、刮拭表现与外观。" },
      { title: "第 4 步 · 确认订单与生产", desc: "确认后安排生产。" },
      { title: "第 5 步 · 验货、包装与出货", desc: "出货前验货、您的品牌包装与运输单据。" },
    ],
  },
};
