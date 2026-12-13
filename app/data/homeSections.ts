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
  /**
   * Plural forms of the counted unit, as [one, few, many]. English/Spanish/
   * French/German use [0] and [2]; Russian needs all three (4 модели but
   * 84 моделей); Chinese repeats one form.
   */
  modelUnit: [string, string, string];
  /** Count-first family CTA. Placeholders: {n} count, {u} unit, {name} series. */
  viewAllCount: string;
  certTitle: string;
  certSub: string;
  certCta: string;
  /** Shown where a certificate has no published scan. */
  certNoScan: string;
  /** Third card: the rubber physical-property test report. */
  certReportName: string;
  certReportIssuer: string;
  certReportAlt: string;
  /** Chip on a third-party certificate card. */
  certBadgeCert: string;
  /** Chip on the in-house test report card. */
  certBadgeReport: string;
  /** Link label: open the issuing body's public lookup. */
  certVerify: string;
  /** Link label: save the scan. */
  certDownload: string;
  /** Button label for copying the certificate number. */
  certCopy: string;
  /** Shown briefly after a successful copy. */
  certCopied: string;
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
  /** Back-to-top control in the floating stack. */
  floatBackToTop: string;
  steps: ProcessStep[];
}

export const homeSections: Record<HomeSectionsLang, HomeSectionsCopy> = {
  en: {
    tabsTitle: "What we manufacture",
    tabsSubtitle: "Eight product families, 300+ model numbers in total. Each series is shown with three representative models — open a series for every size and vehicle application in it.",
    viewAll: "View all",
    viewAllIn: "View all in",
    modelUnit: ["model", "models", "models"],
    viewAllCount: "{name} — see all {n} {u}",
    certTitle: "Certified and independently audited",
    certSub: "ISO 9001:2015 quality management system and CE conformity, with certificate numbers published in full so your QA team can verify them.",
    certCta: "See the certificates and their numbers",
    certNoScan: "Scan of this assessment is not published; the certificate numbers above are the verifiable reference.",
    certReportName: "Rubber physical-property test report",
    certReportIssuer: "Rubber compound test · 23 Jun 2023",
    certReportAlt: "Physics-property test report sheet for the rubber strip, standard Q/TD-2016, tested 23 June 2023",
    certBadgeCert: "Certification",
    certBadgeReport: "Test report",
    certVerify: "Verify at issuer",
    certDownload: "Download scan",
    certCopy: "Copy number",
    certCopied: "Copied",
    stepsTitle: "How to start — 5 steps",
    stepsSub: "From first enquiry to a shipped container. No account, no minimum commitment to get a quote.",
    stepsCta: "See the full OEM/ODM process",
    stepsNote: "Typical timing: quote within 12 hours, samples in 7–10 days.",
    searchPlaceholder: "Model or OE no.",
    searchLabel: "Search products",
    searchResults: "Search results",
    searchNoResults: "No model matches that number. Try the model prefix (for example BW-861), the vehicle name, or open the full catalogue.",
    searchClear: "Clear search",

    floatEmail: "Email us",
    floatInquiry: "Send inquiry",
    floatBackToTop: "Back to top",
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
    tabsSubtitle: "Ocho familias de producto, más de 300 referencias en total. Cada serie se muestra con tres modelos representativos: abra una serie para ver todas sus medidas y aplicaciones de vehículo.",
    viewAll: "Ver todo",
    viewAllIn: "Ver todo en",
    modelUnit: ["modelo", "modelos", "modelos"],
    viewAllCount: "{name} — ver los {n} {u}",
    certTitle: "Certificados y auditados por terceros",
    certSub: "Sistema de gestión de la calidad ISO 9001:2015 y conformidad CE, con los números de certificado publicados íntegramente para que su equipo de calidad pueda verificarlos.",
    certCta: "Ver los certificados y sus números",
    certNoScan: "El escaneo de esta evaluación no está publicado; los números de certificado anteriores son la referencia verificable.",
    certReportName: "Informe de propiedades físicas del caucho",
    certReportIssuer: "Ensayo del compuesto · 23 jun 2023",
    certReportAlt: "Informe de ensayo de propiedades físicas de la goma, norma Q/TD-2016, ensayado el 23 de junio de 2023",
    certBadgeCert: "Certificación",
    certBadgeReport: "Informe de ensayo",
    certVerify: "Verificar en el emisor",
    certDownload: "Descargar escaneo",
    certCopy: "Copiar número",
    certCopied: "Copiado",
    stepsTitle: "Cómo empezar — 5 pasos",
    stepsSub: "Desde la primera consulta hasta el contenedor embarcado. Sin cuenta y sin compromiso mínimo para recibir una cotización.",
    stepsCta: "Ver el proceso OEM/ODM completo",
    stepsNote: "Plazos habituales: cotización en 12 horas, muestras en 7–10 días.",
    searchPlaceholder: "Modelo o n.º OE",
    searchLabel: "Buscar productos",
    searchResults: "Resultados de la búsqueda",
    searchNoResults: "Ningún modelo coincide con ese número. Pruebe con el prefijo del modelo (por ejemplo BW-861), el nombre del vehículo o abra el catálogo completo.",
    searchClear: "Borrar búsqueda",

    floatEmail: "Escríbanos",
    floatInquiry: "Enviar consulta",
    floatBackToTop: "Volver arriba",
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
    tabsSubtitle: "Восемь семейств продукции, более 300 артикулов. Каждая серия показана тремя характерными моделями — откройте серию, чтобы увидеть все размеры и применяемость по автомобилям.",
    viewAll: "Смотреть все",
    viewAllIn: "Смотреть все в",
    modelUnit: ["модель", "модели", "моделей"],
    viewAllCount: "{name} — все {n} {u}",
    certTitle: "Сертифицировано и проверено независимым аудитом",
    certSub: "Система менеджмента качества ISO 9001:2015 и соответствие CE; номера сертификатов опубликованы полностью, чтобы ваша служба качества могла их проверить.",
    certCta: "Смотреть сертификаты и их номера",
    certNoScan: "Скан этой оценки не опубликован; номера сертификатов выше служат проверяемой ссылкой.",
    certReportName: "Протокол физических испытаний резины",
    certReportIssuer: "Испытание компаунда · 23.06.2023",
    certReportAlt: "Протокол испытаний физических свойств резиновой пластины, стандарт Q/TD-2016, дата 23.06.2023",
    certBadgeCert: "Сертификация",
    certBadgeReport: "Протокол испытаний",
    certVerify: "Проверить у органа",
    certDownload: "Скачать скан",
    certCopy: "Копировать номер",
    certCopied: "Скопировано",
    stepsTitle: "Как начать — 5 шагов",
    stepsSub: "От первого запроса до отгруженного контейнера. Без регистрации и без минимальных обязательств для получения цены.",
    stepsCta: "Смотреть полный процесс OEM/ODM",
    stepsNote: "Обычные сроки: цена в течение 12 часов, образцы за 7–10 дней.",
    searchPlaceholder: "Модель или OE",
    searchLabel: "Поиск продукции",
    searchResults: "Результаты поиска",
    searchNoResults: "Ни одна модель не совпадает с этим номером. Попробуйте префикс модели (например, BW-861), название автомобиля или откройте полный каталог.",
    searchClear: "Сбросить поиск",

    floatEmail: "Написать нам",
    floatInquiry: "Отправить запрос",
    floatBackToTop: "Наверх",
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
    tabsSubtitle: "Huit familles de produits, plus de 300 références au total. Chaque série est présentée avec trois modèles représentatifs : ouvrez une série pour voir toutes ses dimensions et applications véhicules.",
    viewAll: "Tout voir",
    viewAllIn: "Tout voir en",
    modelUnit: ["modèle", "modèles", "modèles"],
    viewAllCount: "{name} — voir les {n} {u}",
    certTitle: "Certifié et audité par un tiers",
    certSub: "Système de management de la qualité ISO 9001:2015 et conformité CE, avec les numéros de certificat publiés intégralement pour que votre service qualité puisse les vérifier.",
    certCta: "Voir les certificats et leurs numéros",
    certNoScan: "Le scan de cette évaluation n'est pas publié ; les numéros de certificat ci-dessus font référence.",
    certReportName: "Rapport de propriétés physiques du caoutchouc",
    certReportIssuer: "Essai du mélange · 23 juin 2023",
    certReportAlt: "Rapport d'essai des propriétés physiques de la bande de caoutchouc, norme Q/TD-2016, essai du 23 juin 2023",
    certBadgeCert: "Certification",
    certBadgeReport: "Rapport d'essai",
    certVerify: "Vérifier chez l'émetteur",
    certDownload: "Télécharger le scan",
    certCopy: "Copier le numéro",
    certCopied: "Copié",
    stepsTitle: "Comment démarrer — 5 étapes",
    stepsSub: "De la première demande au conteneur expédié. Sans compte et sans engagement minimum pour obtenir un devis.",
    stepsCta: "Voir le processus OEM/ODM complet",
    stepsNote: "Délais habituels : devis sous 12 heures, échantillons en 7 à 10 jours.",
    searchPlaceholder: "Modèle / réf. OE",
    searchLabel: "Rechercher des produits",
    searchResults: "Résultats de recherche",
    searchNoResults: "Aucun modèle ne correspond à ce numéro. Essayez le préfixe du modèle (par exemple BW-861), le nom du véhicule, ou ouvrez le catalogue complet.",
    searchClear: "Effacer la recherche",

    floatEmail: "Écrivez-nous",
    floatInquiry: "Envoyer une demande",
    floatBackToTop: "Retour en haut",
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
    tabsSubtitle: "Acht Produktfamilien, über 300 Artikelnummern insgesamt. Jede Serie ist mit drei repräsentativen Modellen gezeigt – öffnen Sie eine Serie für alle Größen und Fahrzeuganwendungen.",
    viewAll: "Alle ansehen",
    viewAllIn: "Alle ansehen in",
    modelUnit: ["Modell", "Modelle", "Modelle"],
    viewAllCount: "{name} — alle {n} {u} ansehen",
    certTitle: "Zertifiziert und unabhängig auditiert",
    certSub: "ISO 9001:2015-Qualitätsmanagementsystem und CE-Konformität — die Zertifikatsnummern sind vollständig veröffentlicht, damit Ihre Qualitätssicherung sie prüfen kann.",
    certCta: "Zertifikate und Nummern ansehen",
    certNoScan: "Ein Scan dieser Bewertung ist nicht veröffentlicht; die Zertifikatsnummern oben sind der prüfbare Nachweis.",
    certReportName: "Prüfbericht physikalische Eigenschaften",
    certReportIssuer: "Gummimischung · 23.06.2023",
    certReportAlt: "Prüfbericht der physikalischen Eigenschaften des Gummistreifens, Norm Q/TD-2016, geprüft am 23.06.2023",
    certBadgeCert: "Zertifizierung",
    certBadgeReport: "Prüfbericht",
    certVerify: "Beim Aussteller prüfen",
    certDownload: "Scan herunterladen",
    certCopy: "Nummer kopieren",
    certCopied: "Kopiert",
    stepsTitle: "So starten Sie — 5 Schritte",
    stepsSub: "Von der ersten Anfrage bis zum verladenen Container. Kein Konto und keine Mindestabnahme, um ein Angebot zu erhalten.",
    stepsCta: "Den vollständigen OEM/ODM-Prozess ansehen",
    stepsNote: "Übliche Zeiten: Angebot innerhalb von 12 Stunden, Muster in 7–10 Tagen.",
    searchPlaceholder: "Modell / OE-Nr.",
    searchLabel: "Produkte suchen",
    searchResults: "Suchergebnisse",
    searchNoResults: "Kein Modell entspricht dieser Nummer. Versuchen Sie das Modellpräfix (zum Beispiel BW-861), den Fahrzeugnamen, oder öffnen Sie den Gesamtkatalog.",
    searchClear: "Suche zurücksetzen",

    floatEmail: "Schreiben Sie uns",
    floatInquiry: "Anfrage senden",
    floatBackToTop: "Nach oben",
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
    tabsSubtitle: "八大产品系列，共 300 多款型号。每个系列展示三款代表型号，点开系列可查看该系列全部尺寸与车型适配。",
    viewAll: "查看全部",
    viewAllIn: "查看全部",
    modelUnit: ["款型号", "款型号", "款型号"],
    viewAllCount: "{name} — 查看全部 {n} {u}",
    certTitle: "已认证，并经第三方审核",
    certSub: "ISO 9001:2015 质量管理体系与 CE 合规，证书编号完整公开，方便贵司质量部门核验。",
    certCta: "查看证书及编号",
    certNoScan: "该评估报告暂未公布扫描件，以上证书编号可作为核验依据。",
    certReportName: "橡胶物理性能试验报告",
    certReportIssuer: "胶料试验 · 2023年6月23日",
    certReportAlt: "橡胶胶条物理性能试验报告，执行标准 Q/TD-2016，测试日期 2023年6月23日",
    certBadgeCert: "第三方认证",
    certBadgeReport: "检测报告",
    certVerify: "到签发机构核验",
    certDownload: "下载扫描件",
    certCopy: "复制编号",
    certCopied: "已复制",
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
    floatBackToTop: "返回顶部",
    steps: [
      { title: "第 1 步 · 需求沟通", desc: "告知目标数量、产品类型、目标市场与包装构想。我们确认可行性并报价。" },
      { title: "第 2 步 · 图纸与材料确认", desc: "我们制作技术图纸，并确认胶料等级、骨架结构与接口类型。" },
      { title: "第 3 步 · 打样与样品", desc: "制作样品并测试贴合度、刮拭表现与外观。" },
      { title: "第 4 步 · 确认订单与生产", desc: "确认后安排生产。" },
      { title: "第 5 步 · 验货、包装与出货", desc: "出货前验货、您的品牌包装与运输单据。" },
    ],
  },
};
