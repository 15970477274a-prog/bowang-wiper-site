// Certificate scan gallery for app/[lang]/certifications/page.tsx.
//
// Language-neutral identifiers (certificate numbers, image paths, validity
// dates written in ISO form) live in `certificateScans` so they cannot drift
// between locales. Only the human-readable label, issuing body, validity
// phrasing and description are localized.
//
// PUBLISHING RULES — read before editing:
//  * Only certificates that are currently valid may be listed here.
//    The Alibaba "Verified Supplier" certificate (No. 474126614, assessed by
//    Intertek) expired on 17 June 2026 and is therefore NOT published.
//  * The trademark certificate shows an individual registrant. Their identity
//    number and private address are masked in the published image; do not
//    re-introduce them in copy.
//  * The business licence was issued 6 May 2010, which is later than the 2007
//    date used elsewhere on the site for manufacturing experience. The licence
//    description states both facts explicitly so the two do not read as a
//    contradiction.

export type CertificateScanLang = "en" | "es" | "ru" | "fr" | "de" | "zh";

export interface CertificateScanCopy {
  name: string;
  issuer: string;
  validity: string;
  description: string;
  alt: string;
}

export interface CertificateScan {
  id: string;
  image: string;
  width: number;
  height: number;
  /** Certificate / registration number, language-neutral. */
  number: string;
  copy: Record<CertificateScanLang, CertificateScanCopy>;
}

export const certificateScansSection: Record<
  CertificateScanLang,
  {
    title: string;
    intro: string;
    note: string;
    numberLabel: string;
    issuerLabel: string;
    validityLabel: string;
    viewLabel: string;
  }
> = {
  en: {
    title: "Certificate scans: business licence, trademark and safety certificate",
    intro:
      "Scans of the documents behind the numbers above. Each image opens at full size, and the certificate number, issuing body and validity period are repeated in text beside it so they can be read, copied and checked without opening the image.",
    note:
      "Scans are published at 1400 px on the long edge. The identity number and private address on the trademark certificate have been masked; the certificate number and validity dates are unaltered.",
    numberLabel: "Number",
    issuerLabel: "Issuing body",
    viewLabel: "Open the scan at full size",
    validityLabel: "Validity",
  },
  es: {
    title: "Escaneos de certificados: licencia, marca registrada y certificado de seguridad",
    intro:
      "Escaneos de los documentos que respaldan los números anteriores. Cada imagen se abre a tamaño completo y el número de certificado, el organismo emisor y el período de validez se repiten en texto junto a ella para poder leerlos, copiarlos y verificarlos sin abrir la imagen.",
    note:
      "Los escaneos se publican a 1400 px en el lado mayor. En el certificado de marca se han ocultado el número de identidad y la dirección privada; el número de registro y las fechas de validez no se han modificado.",
    numberLabel: "Número",
    issuerLabel: "Organismo emisor",
    viewLabel: "Abrir el escaneo a tamaño completo",
    validityLabel: "Validez",
  },
  ru: {
    title: "Сканы сертификатов: лицензия, товарный знак и сертификат безопасности",
    intro:
      "Сканы документов, подтверждающих указанные выше номера. Каждое изображение открывается в полном размере, а номер сертификата, выдавший орган и срок действия продублированы текстом рядом, чтобы их можно было прочитать, скопировать и проверить, не открывая изображение.",
    note:
      "Сканы опубликованы с длинной стороной 1400 px. На свидетельстве о товарном знаке номер удостоверения личности и частный адрес скрыты; номер регистрации и сроки действия не изменены.",
    numberLabel: "Номер",
    issuerLabel: "Выдавший орган",
    viewLabel: "Открыть скан в полном размере",
    validityLabel: "Срок действия",
  },
  fr: {
    title: "Scans des certificats : licence, marque déposée et certificat de sécurité",
    intro:
      "Scans des documents correspondant aux numéros ci-dessus. Chaque image s'ouvre en taille réelle, et le numéro de certificat, l'organisme émetteur et la période de validité sont repris en texte à côté afin de pouvoir les lire, les copier et les vérifier sans ouvrir l'image.",
    note:
      "Les scans sont publiés à 1400 px sur le grand côté. Le numéro d'identité et l'adresse privée figurant sur le certificat de marque ont été masqués ; le numéro d'enregistrement et les dates de validité sont inchangés.",
    numberLabel: "Numéro",
    issuerLabel: "Organisme émetteur",
    viewLabel: "Ouvrir le scan en taille réelle",
    validityLabel: "Validité",
  },
  de: {
    title: "Zertifikat-Scans: Gewerbeerlaubnis, Marke und Sicherheitszertifikat",
    intro:
      "Scans der Dokumente hinter den oben genannten Nummern. Jedes Bild lässt sich in voller Größe öffnen; Zertifikatsnummer, ausstellende Stelle und Gültigkeitszeitraum stehen zusätzlich als Text daneben, damit sie ohne Öffnen des Bildes gelesen, kopiert und geprüft werden können.",
    note:
      "Die Scans werden mit 1400 px an der langen Kante veröffentlicht. Auf der Markenurkunde sind Ausweisnummer und Privatadresse maskiert; Registernummer und Gültigkeitsdaten sind unverändert.",
    numberLabel: "Nummer",
    issuerLabel: "Ausstellende Stelle",
    viewLabel: "Scan in voller Größe öffnen",
    validityLabel: "Gültigkeit",
  },
  zh: {
    title: "证照扫描件：营业执照、商标注册证、安全生产标准化证书",
    intro:
      "以上编号对应的证照扫描件。每张图片都可以打开查看原尺寸，证书编号、发证机构与有效期在图片旁以文字重述，无需打开图片即可阅读、复制和核验。",
    note:
      "扫描件按长边 1400 像素发布。商标注册证上的身份证号与私人住址已作遮蔽处理，证书编号与有效期日期未作任何改动。",
    numberLabel: "证书编号",
    issuerLabel: "发证机构",
    viewLabel: "查看原尺寸扫描件",
    validityLabel: "有效期",
  },
};

export const certificateScans: CertificateScan[] = [
  {
    id: "business-license",
    image: "/media/cert-business-license.webp",
    width: 1400,
    height: 924,
    number: "91330211554512032L",
    copy: {
      en: {
        name: "Business Licence (营业执照)",
        issuer: "Ningbo Zhenhai District Market Supervision Administration",
        validity: "Incorporated 6 May 2010 · in force",
        description:
          "Registered as Ningbo Zhenhai Bowang Autoparts Co., Ltd. on 6 May 2010 with registered capital of RMB 500,000. The licensed scope covers manufacture of automotive parts and accessories, machining of mechanical parts, mould making and the sale of plastic products, plus import and export. Wiper blade manufacturing predates the current legal entity: the business has been producing wiper blades since 2007. This copy was re-issued on 25 April 2024.",
        alt: "Business licence of Ningbo Zhenhai Bowang Autoparts Co., Ltd. (Lelion Autoparts), unified social credit code 91330211554512032L",
      },
      es: {
        name: "Licencia de actividad (营业执照)",
        issuer: "Administración de Supervisión del Mercado del Distrito de Zhenhai, Ningbo",
        validity: "Constituida el 6 de mayo de 2010 · vigente",
        description:
          "Registrada como Ningbo Zhenhai Bowang Autoparts Co., Ltd. el 6 de mayo de 2010 con un capital registrado de 500.000 RMB. El objeto social autorizado abarca la fabricación de piezas y accesorios de automoción, el mecanizado de piezas mecánicas, la fabricación de moldes y la venta de productos plásticos, además de importación y exportación. La fabricación de escobillas es anterior a la sociedad actual: la empresa produce escobillas desde 2007. Esta copia se expidió de nuevo el 25 de abril de 2024.",
        alt: "Licencia de actividad de Ningbo Zhenhai Bowang Autoparts Co., Ltd. (Lelion Autoparts), código de crédito social unificado 91330211554512032L",
      },
      ru: {
        name: "Свидетельство о регистрации предприятия (营业执照)",
        issuer: "Управление надзора за рынком района Чжэньхай, Нинбо",
        validity: "Зарегистрировано 6 мая 2010 г. · действует",
        description:
          "Компания зарегистрирована как Ningbo Zhenhai Bowang Autoparts Co., Ltd. 6 мая 2010 года с уставным капиталом 500 000 юаней. Разрешённые виды деятельности охватывают производство автомобильных деталей и принадлежностей, механическую обработку деталей, изготовление пресс-форм и продажу изделий из пластмасс, а также импорт и экспорт. Производство щёток стеклоочистителя началось раньше, чем существует текущее юридическое лицо: компания выпускает щётки с 2007 года. Этот экземпляр перевыдан 25 апреля 2024 года.",
        alt: "Свидетельство о регистрации Ningbo Zhenhai Bowang Autoparts Co., Ltd. (Lelion Autoparts), единый код 91330211554512032L",
      },
      fr: {
        name: "Licence d'exploitation (营业执照)",
        issuer: "Administration de supervision du marché du district de Zhenhai, Ningbo",
        validity: "Constituée le 6 mai 2010 · en vigueur",
        description:
          "Enregistrée sous le nom de Ningbo Zhenhai Bowang Autoparts Co., Ltd. le 6 mai 2010 avec un capital social de 500 000 RMB. L'objet social autorisé couvre la fabrication de pièces et accessoires automobiles, l'usinage de pièces mécaniques, la fabrication de moules et la vente de produits plastiques, ainsi que l'import-export. La fabrication de balais d'essuie-glace est antérieure à la société actuelle : l'entreprise produit des balais depuis 2007. Le présent exemplaire a été délivré à nouveau le 25 avril 2024.",
        alt: "Licence d'exploitation de Ningbo Zhenhai Bowang Autoparts Co., Ltd. (Lelion Autoparts), code de crédit social unifié 91330211554512032L",
      },
      de: {
        name: "Gewerbeerlaubnis / Handelsregisterauszug (营业执照)",
        issuer: "Marktaufsichtsbehörde des Bezirks Zhenhai, Ningbo",
        validity: "Gegründet am 6. Mai 2010 · gültig",
        description:
          "Eingetragen als Ningbo Zhenhai Bowang Autoparts Co., Ltd. am 6. Mai 2010 mit einem Stammkapital von 500.000 RMB. Der zugelassene Geschäftsbereich umfasst die Herstellung von Kfz-Teilen und -Zubehör, die Bearbeitung mechanischer Teile, den Formenbau und den Verkauf von Kunststoffprodukten sowie Import und Export. Die Wischerblattfertigung ist älter als die heutige Gesellschaft: Wischerblätter werden seit 2007 produziert. Diese Ausfertigung wurde am 25. April 2024 neu ausgestellt.",
        alt: "Gewerbeerlaubnis der Ningbo Zhenhai Bowang Autoparts Co., Ltd. (Lelion Autoparts), einheitlicher Sozialkreditcode 91330211554512032L",
      },
      zh: {
        name: "营业执照",
        issuer: "宁波市镇海区市场监督管理局",
        validity: "2010年5月6日成立 · 持续有效",
        description:
          "公司于2010年5月6日登记设立为宁波市镇海博王汽车配件有限公司，注册资本人民币50万元。经营范围包括汽车零部件及配件制造；机械零件、零部件加工；模具制造；塑料制品销售；货物进出口、技术进出口、进出口代理。雨刮片生产早于现法人主体：公司自2007年起即从事雨刮片制造。本执照为2024年4月25日换发。",
        alt: "宁波市镇海博王汽车配件有限公司（LELION）营业执照，统一社会信用代码91330211554512032L",
      },
    },
  },
  {
    id: "trademark",
    image: "/media/cert-trademark-lelion.webp",
    width: 1248,
    height: 832,
    number: "5978320",
    copy: {
      en: {
        name: "LELION Registered Trademark (商标注册证)",
        issuer: "China National Intellectual Property Administration (CNIPA)",
        validity: "Class 12 · renewed to November 2029",
        description:
          "LELION is a registered trademark in Class 12, covering windscreen wipers, wiper blades and vehicle fittings. The registration has been renewed and runs to November 2029, so the brand name shown on Lelion packaging is protected in the market where your customers resell it.",
        alt: "LELION trademark registration certificate No. 5978320, Class 12, renewed to November 2029",
      },
      es: {
        name: "Marca registrada LELION (商标注册证)",
        issuer: "Administración Nacional de Propiedad Intelectual de China (CNIPA)",
        validity: "Clase 12 · renovada hasta noviembre de 2029",
        description:
          "LELION es una marca registrada en la clase 12, que cubre limpiaparabrisas, escobillas y accesorios de vehículos. El registro ha sido renovado y está vigente hasta noviembre de 2029, de modo que el nombre de marca que aparece en el embalaje de Lelion está protegido en el mercado donde sus clientes lo revenden.",
        alt: "Certificado de registro de la marca LELION n.º 5978320, clase 12, renovado hasta noviembre de 2029",
      },
      ru: {
        name: "Зарегистрированный товарный знак LELION (商标注册证)",
        issuer: "Национальное управление интеллектуальной собственности Китая (CNIPA)",
        validity: "Класс 12 · продлён до ноября 2029 г.",
        description:
          "LELION — зарегистрированный товарный знак в классе 12, охватывающий стеклоочистители, щётки стеклоочистителя и принадлежности транспортных средств. Регистрация продлена и действует до ноября 2029 года, поэтому бренд, указанный на упаковке Lelion, защищён на рынке, где его перепродают ваши клиенты.",
        alt: "Свидетельство о регистрации товарного знака LELION № 5978320, класс 12, продлено до ноября 2029 г.",
      },
      fr: {
        name: "Marque déposée LELION (商标注册证)",
        issuer: "Administration nationale de la propriété intellectuelle de Chine (CNIPA)",
        validity: "Classe 12 · renouvelée jusqu'en novembre 2029",
        description:
          "LELION est une marque déposée en classe 12, couvrant les essuie-glaces, les balais d'essuie-glace et les accessoires de véhicules. L'enregistrement a été renouvelé et court jusqu'en novembre 2029 : le nom de marque figurant sur l'emballage Lelion est donc protégé sur le marché où vos clients le revendent.",
        alt: "Certificat d'enregistrement de la marque LELION n° 5978320, classe 12, renouvelé jusqu'en novembre 2029",
      },
      de: {
        name: "Eingetragene Marke LELION (商标注册证)",
        issuer: "Staatliche Behörde für geistiges Eigentum Chinas (CNIPA)",
        validity: "Klasse 12 · verlängert bis November 2029",
        description:
          "LELION ist eine eingetragene Marke der Klasse 12 für Scheibenwischer, Wischerblätter und Fahrzeugzubehör. Die Eintragung wurde verlängert und läuft bis November 2029, sodass der Markenname auf der Lelion-Verpackung auf dem Markt geschützt ist, auf dem Ihre Kunden ihn weiterverkaufen.",
        alt: "Markenurkunde LELION Nr. 5978320, Klasse 12, verlängert bis November 2029",
      },
      zh: {
        name: "LELION 注册商标（商标注册证）",
        issuer: "国家知识产权局商标局（CNIPA）",
        validity: "第12类 · 续展有效期至2029年11月",
        description:
          "LELION 为第12类注册商标，核定使用商品涵盖挡风玻璃刮水器、雨刮片及车辆配件。该注册已完成续展，有效期至2029年11月，因此 Lelion 包装上使用的品牌名称在客户转售的市场中受保护。",
        alt: "LELION 商标注册证，注册号5978320，第12类，续展有效期至2029年11月",
      },
    },
  },
  {
    id: "work-safety",
    image: "/media/cert-safety-standardization.webp",
    width: 864,
    height: 1152,
    number: "宁AQBQGⅣ202420531",
    copy: {
      en: {
        name: "Work Safety Standardization Certificate (安全生产标准化)",
        issuer: "Work Safety Standardization assessment authority, Ningbo",
        validity: "Level IV (light industry) · valid to 8 December 2027",
        description:
          "Certifies the company as a Level IV Work Safety Standardization enterprise in the light industry category, issued 9 December 2024 and valid to 8 December 2027. Work safety assessment is carried out by a provincial evaluation body rather than a product certification body, which is why this certificate has no CE or ISO mark.",
        alt: "Work Safety Standardization Certificate for Ningbo Zhenhai Bowang Autoparts Co., Ltd., Level IV light industry, valid to 8 December 2027",
      },
      es: {
        name: "Certificado de normalización de seguridad laboral (安全生产标准化)",
        issuer: "Organismo de evaluación de normalización de seguridad laboral, Ningbo",
        validity: "Nivel IV (industria ligera) · válido hasta el 8 de diciembre de 2027",
        description:
          "Certifica a la empresa como empresa de normalización de seguridad laboral de nivel IV en la categoría de industria ligera, emitido el 9 de diciembre de 2024 y válido hasta el 8 de diciembre de 2027. La evaluación de seguridad laboral la realiza un organismo provincial de evaluación y no un organismo de certificación de producto, por lo que este certificado no lleva marca CE ni ISO.",
        alt: "Certificado de normalización de seguridad laboral de Ningbo Zhenhai Bowang Autoparts Co., Ltd., nivel IV industria ligera, válido hasta el 8 de diciembre de 2027",
      },
      ru: {
        name: "Сертификат стандартизации безопасности труда (安全生产标准化)",
        issuer: "Орган оценки стандартизации безопасности труда, Нинбо",
        validity: "IV уровень (лёгкая промышленность) · действует до 8 декабря 2027 г.",
        description:
          "Подтверждает, что компания является предприятием IV уровня стандартизации безопасности труда в категории лёгкой промышленности; выдан 9 декабря 2024 года, действует до 8 декабря 2027 года. Оценку безопасности труда проводит провинциальный оценочный орган, а не орган сертификации продукции, поэтому на этом сертификате нет знака CE или ISO.",
        alt: "Сертификат стандартизации безопасности труда Ningbo Zhenhai Bowang Autoparts Co., Ltd., IV уровень, лёгкая промышленность, действует до 8 декабря 2027 г.",
      },
      fr: {
        name: "Certificat de normalisation de la sécurité au travail (安全生产标准化)",
        issuer: "Organisme d'évaluation de la normalisation de la sécurité au travail, Ningbo",
        validity: "Niveau IV (industrie légère) · valable jusqu'au 8 décembre 2027",
        description:
          "Atteste que l'entreprise est certifiée niveau IV en normalisation de la sécurité au travail dans la catégorie industrie légère, délivré le 9 décembre 2024 et valable jusqu'au 8 décembre 2027. L'évaluation de la sécurité au travail est réalisée par un organisme d'évaluation provincial et non par un organisme de certification de produit : ce certificat ne porte donc ni marque CE ni marque ISO.",
        alt: "Certificat de normalisation de la sécurité au travail de Ningbo Zhenhai Bowang Autoparts Co., Ltd., niveau IV industrie légère, valable jusqu'au 8 décembre 2027",
      },
      de: {
        name: "Zertifikat für Arbeitssicherheits-Standardisierung (安全生产标准化)",
        issuer: "Bewertungsstelle für Arbeitssicherheits-Standardisierung, Ningbo",
        validity: "Stufe IV (Leichtindustrie) · gültig bis 8. Dezember 2027",
        description:
          "Bestätigt das Unternehmen als Unternehmen der Stufe IV für Arbeitssicherheits-Standardisierung in der Kategorie Leichtindustrie, ausgestellt am 9. Dezember 2024 und gültig bis 8. Dezember 2027. Die Arbeitssicherheitsbewertung erfolgt durch eine provinziale Bewertungsstelle und nicht durch eine Produktzertifizierungsstelle; deshalb trägt dieses Zertifikat weder CE- noch ISO-Kennzeichen.",
        alt: "Zertifikat für Arbeitssicherheits-Standardisierung der Ningbo Zhenhai Bowang Autoparts Co., Ltd., Stufe IV Leichtindustrie, gültig bis 8. Dezember 2027",
      },
      zh: {
        name: "安全生产标准化证书",
        issuer: "宁波市安全生产标准化评审机构",
        validity: "四级（轻工）· 有效期至2027年12月8日",
        description:
          "认定公司为轻工行业安全生产标准化四级企业，2024年12月9日发证，有效期至2027年12月8日。安全生产标准化由省级评审机构组织评审，而非产品认证机构，因此该证书不带 CE 或 ISO 标志。",
        alt: "宁波市镇海博王汽车配件有限公司安全生产标准化证书，四级（轻工），有效期至2027年12月8日",
      },
    },
  },
];
