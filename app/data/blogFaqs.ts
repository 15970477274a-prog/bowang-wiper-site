// Blog FAQ content. Question/answer pairs are rendered on the article page
// and emitted as FAQPage structured data, so the two always match.

export type BlogFaqPair = { q: string; a: string };

export type BlogFaqText = {
  heading: string;
  intro: string;
  pairs: BlogFaqPair[];
};

export const BLOG_FAQ_HEADING: Record<string, string> = {
  en: "Frequently asked questions",
  es: "Preguntas frecuentes",
  ru: "Частые вопросы",
  fr: "Questions fréquentes",
  de: "Häufige Fragen",
  zh: "常见问题",
};

export const BLOG_FAQ_INTRO: Record<string, string> = {
  en: "Quick answers to what buyers ask most about this topic.",
  es: "Respuestas rápidas a lo que más preguntan los compradores sobre este tema.",
  ru: "Короткие ответы на вопросы, которые покупатели задают чаще всего.",
  fr: "Réponses rapides aux questions les plus fréquentes des acheteurs.",
  de: "Kurze Antworten auf die häufigsten Fragen von Einkäufern.",
  zh: "针对采购商在这一主题上最常问的问题，给出简明回答。",
};

const data: Record<string, Record<string, BlogFaqText>> = {
  "how-to-choose-wiper-blade-manufacturer": {
    en: {
      heading: "Frequently asked questions",
      intro: "Quick answers to what buyers ask most about this topic.",
      pairs: [
        { q: "What should a buyer verify first when choosing a wiper blade manufacturer?", a: "Start with factory evidence: production area, annual capacity and audit certificates. Lelion runs two plants totalling 20,000+ m2 with 10M+ blades a year and holds ISO 9001:2015 certificate No.134956." },
        { q: "What MOQ and lead time apply to a first order?", a: "500 pcs per order, and 100 pcs per size for most models. In-stock items ship in 7 working days; OEM/ODM orders take 15-35 working days." },
        { q: "How can a distributor check quality before a bulk order?", a: "Request free samples, which take 7-15 days, then test wipe cycles, noise and streaking. Lelion blades are tested to 1,500,000+ wipe cycles before release." },
      ],
    },
    es: {
      heading: "Preguntas frecuentes",
      intro: "Respuestas rápidas a lo que más preguntan los compradores sobre este tema.",
      pairs: [
        { q: "¿Qué debe verificar primero un comprador al elegir un fabricante de escobillas?", a: "Empiece por las pruebas de fábrica: superficie de producción, capacidad anual y certificados de auditoría. Lelion opera dos plantas con 20,000+ m2 en total y 10M+ escobillas al año, y cuenta con el certificado ISO 9001:2015 No.134956." },
        { q: "¿Qué MOQ y plazo de entrega se aplican a un primer pedido?", a: "500 pcs por pedido y 100 pcs por medida en la mayoría de los modelos. Los artículos en stock salen en 7 días hábiles; los pedidos OEM/ODM requieren de 15 a 35 días hábiles." },
        { q: "¿Cómo puede un distribuidor comprobar la calidad antes de un pedido grande?", a: "Solicite muestras gratuitas, que tardan de 7 a 15 días, y pruebe ciclos de barrido, ruido y rayas. Las escobillas Lelion se ensayan a 1,500,000+ ciclos de barrido antes de salir." },
      ],
    },
    ru: {
      heading: "Частые вопросы",
      intro: "Короткие ответы на вопросы, которые покупатели задают чаще всего.",
      pairs: [
        { q: "Что покупателю проверить в первую очередь при выборе производителя щёток стеклоочистителя?", a: "Начните с подтверждений по заводу: производственная площадь, годовая мощность и сертификаты аудита. У Lelion два завода общей площадью 20,000+ m2 и 10M+ щёток в год, есть сертификат ISO 9001:2015 No.134956." },
        { q: "Какой MOQ и срок поставки действуют для первого заказа?", a: "500 pcs за заказ и 100 pcs на размер для большинства моделей. Позиции со склада отгружаются за 7 рабочих дней; заказы OEM/ODM занимают 15-35 рабочих дней." },
        { q: "Как дистрибьютору проверить качество до крупного заказа?", a: "Запросите бесплатные образцы — их подготовка занимает 7-15 дней, — затем проверьте циклы очистки, шум и полосы. Щётки Lelion испытываются до 1,500,000+ циклов очистки перед выпуском." },
      ],
    },
    fr: {
      heading: "Questions fréquentes",
      intro: "Réponses rapides aux questions les plus fréquentes des acheteurs.",
      pairs: [
        { q: "Que doit vérifier en premier un acheteur qui choisit un fabricant de balais d'essuie-glace ?", a: "Commencez par les preuves de l'usine : surface de production, capacité annuelle et certificats d'audit. Lelion exploite deux usines totalisant 20,000+ m2 et 10M+ balais par an, et détient le certificat ISO 9001:2015 No.134956." },
        { q: "Quel MOQ et quel délai s'appliquent à une première commande ?", a: "500 pcs par commande et 100 pcs par taille pour la plupart des modèles. Les articles en stock partent en 7 jours ouvrés ; les commandes OEM/ODM demandent 15-35 jours ouvrés." },
        { q: "Comment un distributeur peut-il contrôler la qualité avant une commande en volume ?", a: "Demandez des échantillons gratuits, sous 7-15 jours, puis testez les cycles de balayage, le bruit et les traces. Les balais Lelion sont testés à 1,500,000+ cycles de balayage avant livraison." },
      ],
    },
    de: {
      heading: "Häufige Fragen",
      intro: "Kurze Antworten auf die häufigsten Fragen von Einkäufern.",
      pairs: [
        { q: "Was sollte ein Einkäufer bei der Wahl eines Wischblatt-Herstellers zuerst prüfen?", a: "Beginnen Sie mit den Werksnachweisen: Produktionsfläche, Jahreskapazität und Audit-Zertifikate. Lelion betreibt zwei Werke mit insgesamt 20,000+ m2 und 10M+ Wischblättern pro Jahr und ist nach ISO 9001:2015 zertifiziert, Zertifikat No.134956." },
        { q: "Welche MOQ und Lieferzeit gelten für eine erste Bestellung?", a: "500 pcs pro Bestellung und 100 pcs pro Größe bei den meisten Modellen. Lagerware wird in 7 Werktagen versandt; OEM/ODM-Aufträge dauern 15-35 Werktage." },
        { q: "Wie kann ein Händler die Qualität vor einer Großbestellung prüfen?", a: "Fordern Sie kostenlose Muster an, die 7-15 Tage brauchen, und testen Sie Wischzyklen, Geräusche und Schlieren. Lelion-Wischblätter werden vor der Freigabe auf 1,500,000+ Wischzyklen geprüft." },
      ],
    },
    zh: {
      heading: "常见问题",
      intro: "针对采购商在这一主题上最常问的问题，给出简明回答。",
      pairs: [
        { q: "选择雨刮片厂家时，采购方应先核实什么？", a: "先看工厂实证：生产面积、年产能和审核证书。Lelion 有两个工厂，总面积 20,000+ m2，年产量 10M+ 支，并持有 ISO 9001:2015 证书 No.134956。" },
        { q: "首次下单的 MOQ 和交期是多少？", a: "每单 500 pcs，多数型号每个尺寸 100 pcs。现货 7 个工作日发货；OEM/ODM 订单需 15-35 个工作日。" },
        { q: "经销商如何在大货下单前验证质量？", a: "先申请免费样品，约需 7-15 天，然后测试刮拭循环、噪音和留痕。Lelion 雨刮片出厂前需通过 1,500,000+ 次刮拭测试。" },
      ],
    },
  },
  "wiper-blade-rubber-materials-guide": {
    en: {
      heading: "Frequently asked questions",
      intro: "Quick answers to what buyers ask most about this topic.",
      pairs: [
        { q: "Is silicone always better than natural rubber?", a: "No. Silicone lasts two to three times longer and works from -50 to 150 C, but costs more. Natural rubber wipes well in mild climates at a lower price." },
        { q: "Which material suits hot or cold export markets?", a: "For high UV and heat, choose silicone or a coated blade. For cold winters, a snow or hybrid blade keeps the rubber flexible below -20 C." },
        { q: "Can both materials be supplied in one order?", a: "Yes. Both are produced in-house, so one container can mix natural rubber, silicone and coated blades within the same 500 pcs MOQ." },
      ],
    },
    es: {
      heading: "Preguntas frecuentes",
      intro: "Respuestas rápidas a lo que más preguntan los compradores sobre este tema.",
      pairs: [
        { q: "¿La silicona es siempre mejor que el caucho natural?", a: "No. La silicona dura dos o tres veces más y trabaja de -50 a 150 C, pero cuesta más. El caucho natural barre bien en climas templados a un precio menor." },
        { q: "¿Qué material conviene para mercados de exportación cálidos o fríos?", a: "Para mucho UV y calor, elija silicona o una escobilla recubierta. Para inviernos fríos, una escobilla de nieve o híbrida mantiene el caucho flexible por debajo de -20 C." },
        { q: "¿Se pueden suministrar ambos materiales en un mismo pedido?", a: "Sí. Ambos se producen en fábrica, así que un contenedor puede mezclar caucho natural, silicona y escobillas recubiertas dentro del mismo MOQ de 500 pcs." },
      ],
    },
    ru: {
      heading: "Частые вопросы",
      intro: "Короткие ответы на вопросы, которые покупатели задают чаще всего.",
      pairs: [
        { q: "Силикон всегда лучше натуральной резины?", a: "Нет. Силикон служит в два-три раза дольше и работает от -50 до 150 C, но стоит дороже. Натуральная резина хорошо очищает в мягком климате и дешевле." },
        { q: "Какой материал подходит для жарких или холодных экспортных рынков?", a: "При высоком UV и жаре выбирайте силикон или щётку с покрытием. Для холодных зим снежная или гибридная щётка сохраняет эластичность резины ниже -20 C." },
        { q: "Можно ли поставить оба материала в одном заказе?", a: "Да. Оба производятся на заводе, поэтому в один контейнер можно включить натуральную резину, силикон и щётки с покрытием в рамках одного MOQ 500 pcs." },
      ],
    },
    fr: {
      heading: "Questions fréquentes",
      intro: "Réponses rapides aux questions les plus fréquentes des acheteurs.",
      pairs: [
        { q: "Le silicone est-il toujours meilleur que le caoutchouc naturel ?", a: "Non. Le silicone dure deux à trois fois plus longtemps et travaille de -50 à 150 C, mais coûte plus cher. Le caoutchouc naturel balaie bien en climat tempéré, à un prix inférieur." },
        { q: "Quel matériau convient aux marchés d'export chauds ou froids ?", a: "Pour les forts UV et la chaleur, choisissez le silicone ou un balai revêtu. Pour les hivers froids, un balai neige ou hybride garde le caoutchouc souple sous -20 C." },
        { q: "Les deux matériaux peuvent-ils être fournis dans une même commande ?", a: "Oui. Les deux sont produits en interne : un conteneur peut donc mélanger caoutchouc naturel, silicone et balais revêtus dans le même MOQ de 500 pcs." },
      ],
    },
    de: {
      heading: "Häufige Fragen",
      intro: "Kurze Antworten auf die häufigsten Fragen von Einkäufern.",
      pairs: [
        { q: "Ist Silikon immer besser als Naturkautschuk?", a: "Nein. Silikon hält zwei- bis dreimal länger und arbeitet von -50 bis 150 C, kostet aber mehr. Naturkautschuk wischt in milden Klimazonen gut und ist günstiger." },
        { q: "Welches Material passt zu heißen oder kalten Exportmärkten?", a: "Bei starker UV-Belastung und Hitze wählen Sie Silikon oder ein beschichtetes Wischblatt. Für kalte Winter hält ein Schnee- oder Hybridblatt den Gummi unter -20 C flexibel." },
        { q: "Können beide Materialien in einer Bestellung geliefert werden?", a: "Ja. Beide werden im Haus gefertigt, daher lässt sich in einem Container Naturkautschuk, Silikon und beschichtete Wischblätter innerhalb derselben MOQ von 500 pcs mischen." },
      ],
    },
    zh: {
      heading: "常见问题",
      intro: "针对采购商在这一主题上最常问的问题，给出简明回答。",
      pairs: [
        { q: "硅胶一定比天然橡胶好吗？", a: "不一定。硅胶寿命是天然橡胶的两到三倍，可在 -50 至 150 C 下工作，但成本更高。天然橡胶在温和气候下刮拭效果良好，价格更低。" },
        { q: "出口到炎热或寒冷市场该选哪种材料？", a: "强紫外线和高温市场选硅胶或涂层雨刮片。寒冷冬季用雪天款或混合款，橡胶在 -20 C 以下仍保持柔软。" },
        { q: "两种材料能否在同一订单中供货？", a: "可以。两种材料均为自有工厂生产，同一个货柜可在 500 pcs 的 MOQ 内混装天然橡胶、硅胶和涂层雨刮片。" },
      ],
    },
  },
  "b2b-wiper-blade-import-guide": {
    en: {
      heading: "Frequently asked questions",
      intro: "Quick answers to what buyers ask most about this topic.",
      pairs: [
        { q: "What documents are needed to import wiper blades from China?", a: "Commercial invoice, packing list, bill of lading and certificate of origin. Wiper blades fall under HS code 85124000, which sets the duty rate in your market." },
        { q: "Which Incoterm should a first-time importer use?", a: "FOB Ningbo is the usual start: the supplier handles export clearance and you control freight. Move to CIF only if you want the supplier to book shipping." },
        { q: "How long does a first shipment take?", a: "In-stock goods leave in 7 working days. OEM/ODM production takes 15-35 working days, then sea transit from Ningbo port." },
      ],
    },
    es: {
      heading: "Preguntas frecuentes",
      intro: "Respuestas rápidas a lo que más preguntan los compradores sobre este tema.",
      pairs: [
        { q: "¿Qué documentos se necesitan para importar escobillas desde China?", a: "Factura comercial, lista de empaque, conocimiento de embarque y certificado de origen. Las escobillas se clasifican en el HS code 85124000, que determina el arancel en su mercado." },
        { q: "¿Qué Incoterm debería usar un importador primerizo?", a: "FOB Ningbo es el punto de partida habitual: el proveedor gestiona el despacho de exportación y usted controla el flete. Pase a CIF solo si quiere que el proveedor reserve el transporte." },
        { q: "¿Cuánto tarda el primer embarque?", a: "La mercancía en stock sale en 7 días hábiles. La producción OEM/ODM tarda de 15 a 35 días hábiles y luego el tránsito marítimo desde el puerto de Ningbo." },
      ],
    },
    ru: {
      heading: "Частые вопросы",
      intro: "Короткие ответы на вопросы, которые покупатели задают чаще всего.",
      pairs: [
        { q: "Какие документы нужны для импорта щёток стеклоочистителя из Китая?", a: "Коммерческий инвойс, упаковочный лист, коносамент и сертификат происхождения. Щётки стеклоочистителя относятся к HS code 85124000, который определяет ставку пошлины на вашем рынке." },
        { q: "Какой Incoterm выбрать импортёру с первым заказом?", a: "FOB Ningbo — обычный старт: поставщик оформляет экспорт, а фрахт контролируете вы. Переходите на CIF, только если хотите, чтобы перевозку бронировал поставщик." },
        { q: "Сколько занимает первая отгрузка?", a: "Товар со склада уходит за 7 рабочих дней. Производство OEM/ODM занимает 15-35 рабочих дней, затем морская перевозка из порта Ningbo." },
      ],
    },
    fr: {
      heading: "Questions fréquentes",
      intro: "Réponses rapides aux questions les plus fréquentes des acheteurs.",
      pairs: [
        { q: "Quels documents faut-il pour importer des balais d'essuie-glace depuis la Chine ?", a: "Facture commerciale, liste de colisage, connaissement et certificat d'origine. Les balais d'essuie-glace relèvent du HS code 85124000, qui fixe le taux de douane sur votre marché." },
        { q: "Quel Incoterm un importateur débutant doit-il utiliser ?", a: "FOB Ningbo est le point de départ habituel : le fournisseur gère l'export et vous gardez la main sur le fret. Passez à CIF seulement si vous voulez que le fournisseur réserve le transport." },
        { q: "Combien de temps prend un premier envoi ?", a: "Les articles en stock partent en 7 jours ouvrés. La production OEM/ODM demande 15-35 jours ouvrés, puis le transport maritime depuis le port de Ningbo." },
      ],
    },
    de: {
      heading: "Häufige Fragen",
      intro: "Kurze Antworten auf die häufigsten Fragen von Einkäufern.",
      pairs: [
        { q: "Welche Dokumente braucht man für die Einfuhr von Wischblättern aus China?", a: "Handelsrechnung, Packliste, Konnossement und Ursprungszeugnis. Wischblätter fallen unter HS code 85124000, der den Zollsatz in Ihrem Markt bestimmt." },
        { q: "Welchen Incoterm sollte ein Neueinsteiger nutzen?", a: "FOB Ningbo ist der übliche Start: Der Lieferant übernimmt die Ausfuhr, Sie steuern die Fracht. Wechseln Sie erst zu CIF, wenn der Lieferant die Verschiffung buchen soll." },
        { q: "Wie lange dauert eine erste Sendung?", a: "Lagerware geht in 7 Werktagen raus. Die OEM/ODM-Produktion dauert 15-35 Werktage, danach die Seefracht ab Hafen Ningbo." },
      ],
    },
    zh: {
      heading: "常见问题",
      intro: "针对采购商在这一主题上最常问的问题，给出简明回答。",
      pairs: [
        { q: "从中国进口雨刮片需要哪些单证？", a: "商业发票、装箱单、提单和原产地证。雨刮片归入 HS 编码 85124000，该编码决定贵市场的关税税率。" },
        { q: "首次进口商应选用哪种 Incoterm？", a: "通常从 FOB 宁波 起步：供应商负责出口报关，海运由您掌控。只有在希望供应商订舱时才改用 CIF。" },
        { q: "首批货物需要多长时间？", a: "现货 7 个工作日发出。OEM/ODM 生产需 15-35 个工作日，之后从宁波港海运。" },
      ],
    },
  },
  "wiper-blade-quality-certifications-explained": {
    en: {
      heading: "Frequently asked questions",
      intro: "Quick answers to what buyers ask most about this topic.",
      pairs: [
        { q: "Which certificates actually matter for wiper blades?", a: "ISO 9001:2015 for the quality system and CE for European market access. Lelion holds ISO 9001:2015 No.134956 (NQA) and CE No.M.2022.206.C79712 (UDEM)." },
        { q: "Does CE marking mean the blade passed a durability test?", a: "No. CE is a conformity declaration, not a durability test. Ask separately for wipe-cycle, salt-spray and ozone test reports." },
        { q: "Can a buyer verify a certificate number?", a: "Yes. Numbers are issued by the certification body, so check them with NQA or UDEM directly instead of trusting a scanned copy." },
      ],
    },
    es: {
      heading: "Preguntas frecuentes",
      intro: "Respuestas rápidas a lo que más preguntan los compradores sobre este tema.",
      pairs: [
        { q: "¿Qué certificados importan realmente en las escobillas?", a: "ISO 9001:2015 para el sistema de calidad y CE para acceder al mercado europeo. Lelion cuenta con ISO 9001:2015 No.134956 (NQA) y CE No.M.2022.206.C79712 (UDEM)." },
        { q: "¿La marca CE significa que la escobilla superó una prueba de durabilidad?", a: "No. CE es una declaración de conformidad, no una prueba de durabilidad. Solicite por separado los informes de ciclos de barrido, niebla salina y ozono." },
        { q: "¿Puede un comprador verificar el número de un certificado?", a: "Sí. Los números los emite el organismo certificador; compruébelos directamente con NQA o UDEM en lugar de fiarse de una copia escaneada." },
      ],
    },
    ru: {
      heading: "Частые вопросы",
      intro: "Короткие ответы на вопросы, которые покупатели задают чаще всего.",
      pairs: [
        { q: "Какие сертификаты действительно важны для щёток стеклоочистителя?", a: "ISO 9001:2015 для системы качества и CE для доступа на европейский рынок. У Lelion есть ISO 9001:2015 No.134956 (NQA) и CE No.M.2022.206.C79712 (UDEM)." },
        { q: "Означает ли маркировка CE, что щётка прошла испытание на долговечность?", a: "Нет. CE — это декларация соответствия, а не испытание на долговечность. Отдельно запросите отчёты по циклам очистки, соляному туману и озону." },
        { q: "Может ли покупатель проверить номер сертификата?", a: "Да. Номера выдаёт орган по сертификации, поэтому проверяйте их напрямую в NQA или UDEM, а не по скану." },
      ],
    },
    fr: {
      heading: "Questions fréquentes",
      intro: "Réponses rapides aux questions les plus fréquentes des acheteurs.",
      pairs: [
        { q: "Quels certificats comptent vraiment pour les balais d'essuie-glace ?", a: "ISO 9001:2015 pour le système qualité et CE pour l'accès au marché européen. Lelion détient ISO 9001:2015 No.134956 (NQA) et CE No.M.2022.206.C79712 (UDEM)." },
        { q: "Le marquage CE signifie-t-il que le balai a passé un test de durabilité ?", a: "Non. Le CE est une déclaration de conformité, pas un test de durabilité. Demandez séparément les rapports de cycles de balayage, de brouillard salin et d'ozone." },
        { q: "Un acheteur peut-il vérifier un numéro de certificat ?", a: "Oui. Les numéros sont délivrés par l'organisme certificateur : vérifiez-les directement auprès de NQA ou UDEM plutôt que de vous fier à une copie scannée." },
      ],
    },
    de: {
      heading: "Häufige Fragen",
      intro: "Kurze Antworten auf die häufigsten Fragen von Einkäufern.",
      pairs: [
        { q: "Welche Zertifikate sind bei Wischblättern wirklich wichtig?", a: "ISO 9001:2015 für das Qualitätssystem und CE für den Zugang zum europäischen Markt. Lelion hat ISO 9001:2015 No.134956 (NQA) und CE No.M.2022.206.C79712 (UDEM)." },
        { q: "Bedeutet die CE-Kennzeichnung, dass das Wischblatt einen Dauerhaltbarkeitstest bestanden hat?", a: "Nein. CE ist eine Konformitätserklärung, kein Haltbarkeitstest. Fordern Sie Wischzyklen-, Salzsprüh- und Ozonprüfberichte separat an." },
        { q: "Kann ein Käufer eine Zertifikatsnummer prüfen?", a: "Ja. Die Nummern werden von der Zertifizierungsstelle vergeben, prüfen Sie sie also direkt bei NQA oder UDEM statt einer gescannten Kopie zu vertrauen." },
      ],
    },
    zh: {
      heading: "常见问题",
      intro: "针对采购商在这一主题上最常问的问题，给出简明回答。",
      pairs: [
        { q: "雨刮片真正重要的是哪些证书？", a: "质量管理体系看 ISO 9001:2015，欧洲市场准入看 CE。Lelion 持有 ISO 9001:2015 No.134956（NQA）和 CE No.M.2022.206.C79712（UDEM）。" },
        { q: "有 CE 标识就说明雨刮片通过了耐久测试吗？", a: "不是。CE 是合规声明，不是耐久测试。刮拭循环、盐雾和臭氧测试报告需另行索取。" },
        { q: "采购方可以核验证书编号吗？", a: "可以。编号由认证机构签发，应直接向 NQA 或 UDEM 核验，不要只相信扫描件。" },
      ],
    },
  },
  "automotive-aftermarket-trends-2026": {
    en: {
      heading: "Frequently asked questions",
      intro: "Quick answers to what buyers ask most about this topic.",
      pairs: [
        { q: "What is driving wiper blade demand in 2026?", a: "An ageing global car park and longer service intervals. Blades are a high-turnover consumable, so distributors reorder several times a year." },
        { q: "Which product types are growing fastest?", a: "Hybrid and multi-adapter universal blades, because a single SKU covers more vehicles and cuts the breadth of stock a distributor must carry." },
        { q: "How should a distributor plan stock for the year?", a: "Keep fast-moving universal lengths all year, and schedule specific-fit and private-label runs 15-35 working days ahead of the season." },
      ],
    },
    es: {
      heading: "Preguntas frecuentes",
      intro: "Respuestas rápidas a lo que más preguntan los compradores sobre este tema.",
      pairs: [
        { q: "¿Qué impulsa la demanda de escobillas en 2026?", a: "Un parque automotor global que envejece y intervalos de servicio más largos. Las escobillas son un consumible de alta rotación, así que los distribuidores reponen varias veces al año." },
        { q: "¿Qué tipos de producto crecen más rápido?", a: "Las escobillas híbridas y universales multiadaptador, porque un solo SKU cubre más vehículos y reduce la cantidad de referencias que debe almacenar el distribuidor." },
        { q: "¿Cómo debe planear su stock anual un distribuidor?", a: "Mantenga todo el año las medidas universales de alta rotación y programe las series de ajuste específico y marca privada 15-35 días hábiles antes de la temporada." },
      ],
    },
    ru: {
      heading: "Частые вопросы",
      intro: "Короткие ответы на вопросы, которые покупатели задают чаще всего.",
      pairs: [
        { q: "Что определяет спрос на щётки стеклоочистителя в 2026 году?", a: "Старение мирового автопарка и более длинные сервисные интервалы. Щётки — расходник с высокой оборачиваемостью, поэтому дистрибьюторы заказывают их несколько раз в год." },
        { q: "Какие типы продукции растут быстрее всего?", a: "Гибридные и универсальные щётки с мультиадаптером: один SKU охватывает больше автомобилей и сокращает число позиций на складе дистрибьютора." },
        { q: "Как дистрибьютору планировать запас на год?", a: "Держите ходовые универсальные длины весь год, а партии под конкретные модели и private label запускайте за 15-35 рабочих дней до сезона." },
      ],
    },
    fr: {
      heading: "Questions fréquentes",
      intro: "Réponses rapides aux questions les plus fréquentes des acheteurs.",
      pairs: [
        { q: "Qu'est-ce qui tire la demande de balais d'essuie-glace en 2026 ?", a: "Un parc automobile mondial vieillissant et des intervalles d'entretien plus longs. Le balai est un consommable à forte rotation : les distributeurs recommandent plusieurs fois par an." },
        { q: "Quels types de produits progressent le plus vite ?", a: "Les balais hybrides et universels multi-adaptateurs : une seule SKU couvre plus de véhicules et réduit le nombre de références que le distributeur doit stocker." },
        { q: "Comment un distributeur doit-il planifier son stock annuel ?", a: "Gardez toute l'année les longueurs universelles à forte rotation et lancez les séries spécifiques et marque distributeur 15-35 jours ouvrés avant la saison." },
      ],
    },
    de: {
      heading: "Häufige Fragen",
      intro: "Kurze Antworten auf die häufigsten Fragen von Einkäufern.",
      pairs: [
        { q: "Was treibt die Nachfrage nach Wischblättern 2026?", a: "Ein alternder globaler Fahrzeugbestand und längere Serviceintervalle. Wischblätter sind ein schnell drehender Verbrauchsartikel, Händler bestellen mehrmals pro Jahr nach." },
        { q: "Welche Produkttypen wachsen am schnellsten?", a: "Hybrid- und Universalblätter mit Multi-Adapter, weil eine SKU mehr Fahrzeuge abdeckt und die Lagerbreite beim Händler reduziert." },
        { q: "Wie sollte ein Händler den Jahresbedarf planen?", a: "Schnelldrehende Universal-Längen ganzjährig vorhalten und Sonderpassungen sowie Private-Label-Chargen 15-35 Werktage vor der Saison einplanen." },
      ],
    },
    zh: {
      heading: "常见问题",
      intro: "针对采购商在这一主题上最常问的问题，给出简明回答。",
      pairs: [
        { q: "2026 年雨刮片需求由什么驱动？", a: "全球车龄老化加上保养周期延长。雨刮片属于高周转易耗品，经销商一年要补货多次。" },
        { q: "哪类产品增长最快？", a: "混合款和多适配器通用款，因为一个 SKU 覆盖更多车型，能减少经销商需要备的品类宽度。" },
        { q: "经销商应如何规划全年库存？", a: "高周转的通用长度全年常备；专用型号和贴牌订单按旺季提前 15-35 个工作日排产。" },
      ],
    },
  },
  "oem-private-label-wiper-blades-guide": {
    en: {
      heading: "Frequently asked questions",
      intro: "Quick answers to what buyers ask most about this topic.",
      pairs: [
        { q: "What can be customised on a private-label wiper blade?", a: "Logo, colour, blade length, adapter set and printed packaging. Lelion prints the brand on the blade spoiler and on the box." },
        { q: "What is the minimum order for a private-label run?", a: "500 pcs per order, with 100 pcs per size for most models. Custom printed packaging has its own minimum, quoted per project." },
        { q: "How long does private-label production take?", a: "15-35 working days after artwork approval, plus 7-15 days for the pre-production sample you approve." },
      ],
    },
    es: {
      heading: "Preguntas frecuentes",
      intro: "Respuestas rápidas a lo que más preguntan los compradores sobre este tema.",
      pairs: [
        { q: "¿Qué se puede personalizar en una escobilla de marca privada?", a: "Logotipo, color, longitud, juego de adaptadores y empaque impreso. Lelion imprime la marca en el spoiler de la escobilla y en la caja." },
        { q: "¿Cuál es el pedido mínimo para una producción de marca privada?", a: "500 pcs por pedido, con 100 pcs por medida en la mayoría de los modelos. El empaque impreso personalizado tiene su propio mínimo, cotizado por proyecto." },
        { q: "¿Cuánto tarda la producción de marca privada?", a: "De 15 a 35 días hábiles tras la aprobación del arte, más de 7 a 15 días para la muestra de preproducción que usted aprueba." },
      ],
    },
    ru: {
      heading: "Частые вопросы",
      intro: "Короткие ответы на вопросы, которые покупатели задают чаще всего.",
      pairs: [
        { q: "Что можно персонализировать в щётке под private label?", a: "Логотип, цвет, длину щётки, набор адаптеров и печатную упаковку. Lelion наносит бренд на спойлер щётки и на коробку." },
        { q: "Каков минимальный заказ для партии private label?", a: "500 pcs за заказ, по 100 pcs на размер для большинства моделей. У печатной упаковки свой минимум, рассчитывается по проекту." },
        { q: "Сколько занимает производство private label?", a: "15-35 рабочих дней после утверждения макета плюс 7-15 дней на предпроизводственный образец, который вы утверждаете." },
      ],
    },
    fr: {
      heading: "Questions fréquentes",
      intro: "Réponses rapides aux questions les plus fréquentes des acheteurs.",
      pairs: [
        { q: "Que peut-on personnaliser sur un balai en marque distributeur ?", a: "Logo, couleur, longueur, jeu d'adaptateurs et emballage imprimé. Lelion imprime la marque sur le spoiler du balai et sur la boîte." },
        { q: "Quelle est la commande minimum pour une série en marque distributeur ?", a: "500 pcs par commande, avec 100 pcs par taille pour la plupart des modèles. L'emballage imprimé sur mesure a son propre minimum, chiffré au projet." },
        { q: "Combien de temps prend la production en marque distributeur ?", a: "15-35 jours ouvrés après validation du fichier, plus 7-15 jours pour l'échantillon de préproduction que vous approuvez." },
      ],
    },
    de: {
      heading: "Häufige Fragen",
      intro: "Kurze Antworten auf die häufigsten Fragen von Einkäufern.",
      pairs: [
        { q: "Was lässt sich an einem Private-Label-Wischblatt individualisieren?", a: "Logo, Farbe, Länge, Adapterset und bedruckte Verpackung. Lelion druckt die Marke auf den Spoiler des Wischblatts und auf die Box." },
        { q: "Wie hoch ist die Mindestmenge für eine Private-Label-Serie?", a: "500 pcs pro Bestellung, bei den meisten Modellen 100 pcs pro Größe. Bedruckte Verpackung hat eine eigene Mindestmenge, die pro Projekt kalkuliert wird." },
        { q: "Wie lange dauert die Private-Label-Produktion?", a: "15-35 Werktage nach Druckfreigabe, dazu 7-15 Tage für das Vorproduktionsmuster, das Sie freigeben." },
      ],
    },
    zh: {
      heading: "常见问题",
      intro: "针对采购商在这一主题上最常问的问题，给出简明回答。",
      pairs: [
        { q: "贴牌雨刮片可以定制哪些内容？", a: "logo、颜色、长度、适配器组合和印刷包装。Lelion 可将品牌印在雨刮片导流条和包装盒上。" },
        { q: "贴牌订单的起订量是多少？", a: "每单 500 pcs，多数型号每个尺寸 100 pcs。定制印刷包装另有起订量，按项目单独报价。" },
        { q: "贴牌生产需要多长时间？", a: "稿件确认后 15-35 个工作日，另加 7-15 天制作您确认的产前样品。" },
      ],
    },
  },
  "wiper-blade-import-cost-guide": {
    en: {
      heading: "Frequently asked questions",
      intro: "Quick answers to what buyers ask most about this topic.",
      pairs: [
        { q: "What makes up the landed cost of a wiper blade order?", a: "FOB price plus sea freight, insurance, import duty and destination charges. Duty depends on HS code 85124000 in most markets." },
        { q: "How much does freight add to the price?", a: "Freight moves with route and season, so it is quoted per shipment. Lelion ships FOB Ningbo and can quote CIF on request." },
        { q: "Where can a buyer cut cost without hurting quality?", a: "Consolidate sizes into one container, use standard printed packaging, and order in-stock lengths instead of full custom runs." },
      ],
    },
    es: {
      heading: "Preguntas frecuentes",
      intro: "Respuestas rápidas a lo que más preguntan los compradores sobre este tema.",
      pairs: [
        { q: "¿Qué compone el costo puesto en destino de un pedido de escobillas?", a: "Precio FOB más flete marítimo, seguro, arancel de importación y gastos en destino. El arancel depende del HS code 85124000 en la mayoría de los mercados." },
        { q: "¿Cuánto suma el flete al precio?", a: "El flete varía según ruta y temporada, por eso se cotiza por embarque. Lelion embarca FOB Ningbo y puede cotizar CIF a solicitud." },
        { q: "¿Dónde puede un comprador recortar costos sin afectar la calidad?", a: "Consolide medidas en un solo contenedor, use empaque impreso estándar y pida medidas en stock en lugar de producciones totalmente personalizadas." },
      ],
    },
    ru: {
      heading: "Частые вопросы",
      intro: "Короткие ответы на вопросы, которые покупатели задают чаще всего.",
      pairs: [
        { q: "Из чего складывается себестоимость доставки заказа щёток?", a: "Цена FOB плюс морской фрахт, страхование, импортная пошлина и расходы в пункте назначения. Пошлина зависит от HS code 85124000 на большинстве рынков." },
        { q: "Насколько фрахт увеличивает цену?", a: "Фрахт зависит от маршрута и сезона, поэтому рассчитывается на каждую отгрузку. Lelion отгружает FOB Ningbo и по запросу даёт цену CIF." },
        { q: "Где покупатель может снизить затраты без потери качества?", a: "Объедините размеры в один контейнер, используйте стандартную печатную упаковку и заказывайте складские длины вместо полностью индивидуальных партий." },
      ],
    },
    fr: {
      heading: "Questions fréquentes",
      intro: "Réponses rapides aux questions les plus fréquentes des acheteurs.",
      pairs: [
        { q: "Qu'est-ce qui compose le coût rendu d'une commande de balais ?", a: "Prix FOB plus fret maritime, assurance, droits d'importation et frais à destination. Les droits dépendent du HS code 85124000 sur la plupart des marchés." },
        { q: "Combien le fret ajoute-t-il au prix ?", a: "Le fret varie selon la route et la saison : il est chiffré par expédition. Lelion expédie FOB Ningbo et peut coter CIF sur demande." },
        { q: "Où un acheteur peut-il réduire les coûts sans nuire à la qualité ?", a: "Regroupez les tailles dans un seul conteneur, utilisez un emballage imprimé standard et commandez des longueurs en stock plutôt que des séries entièrement sur mesure." },
      ],
    },
    de: {
      heading: "Häufige Fragen",
      intro: "Kurze Antworten auf die häufigsten Fragen von Einkäufern.",
      pairs: [
        { q: "Woraus setzen sich die Landed Costs einer Wischblatt-Bestellung zusammen?", a: "FOB-Preis plus Seefracht, Versicherung, Einfuhrzoll und Kosten am Bestimmungsort. Der Zoll hängt in den meisten Märkten vom HS code 85124000 ab." },
        { q: "Wie viel schlägt die Fracht auf den Preis auf?", a: "Die Fracht richtet sich nach Route und Saison und wird pro Sendung kalkuliert. Lelion liefert FOB Ningbo und kann auf Anfrage CIF anbieten." },
        { q: "Wo kann ein Käufer Kosten senken, ohne die Qualität zu beeinträchtigen?", a: "Bündeln Sie Größen in einem Container, nutzen Sie Standardverpackung mit Druck und bestellen Sie Lagerlängen statt kompletter Sonderläufe." },
      ],
    },
    zh: {
      heading: "常见问题",
      intro: "针对采购商在这一主题上最常问的问题，给出简明回答。",
      pairs: [
        { q: "雨刮片订单的到岸成本由哪些部分构成？", a: "FOB 价格加海运费、保险、进口关税和目的港费用。多数市场的关税取决于 HS 编码 85124000。" },
        { q: "运费会让价格增加多少？", a: "运费随航线和季节浮动，因此按每票询价。Lelion 以 FOB 宁波 出货，也可应要求报 CIF。" },
        { q: "采购方可以在哪些环节降本而不影响质量？", a: "把各尺寸并柜成一个货柜、使用标准印刷包装、优先订现货长度而不是全定制生产。" },
      ],
    },
  },
  "wiper-blade-quality-testing-guide": {
    en: {
      heading: "Frequently asked questions",
      intro: "Quick answers to what buyers ask most about this topic.",
      pairs: [
        { q: "Which tests should a bulk order pass before shipment?", a: "Wipe-cycle durability, salt-spray corrosion, ozone ageing and a visual check for streaks and noise. Lelion tests to 1,500,000+ wipe cycles." },
        { q: "Can a buyer request or attend the inspection?", a: "Yes. Pre-shipment inspection can be arranged at the factory, and third-party inspection reports are accepted." },
        { q: "How many pieces are inspected?", a: "Sampling follows the AQL plan agreed in the order confirmation, drawn per size and per batch." },
      ],
    },
    es: {
      heading: "Preguntas frecuentes",
      intro: "Respuestas rápidas a lo que más preguntan los compradores sobre este tema.",
      pairs: [
        { q: "¿Qué pruebas debe superar un pedido grande antes del embarque?", a: "Durabilidad por ciclos de barrido, corrosión en niebla salina, envejecimiento por ozono y una revisión visual de rayas y ruido. Lelion ensaya a 1,500,000+ ciclos de barrido." },
        { q: "¿Puede un comprador solicitar o presenciar la inspección?", a: "Sí. La inspección previa al embarque puede organizarse en la fábrica y se aceptan informes de inspección de terceros." },
        { q: "¿Cuántas piezas se inspeccionan?", a: "El muestreo sigue el plan AQL acordado en la confirmación del pedido, tomado por medida y por lote." },
      ],
    },
    ru: {
      heading: "Частые вопросы",
      intro: "Короткие ответы на вопросы, которые покупатели задают чаще всего.",
      pairs: [
        { q: "Какие испытания должен пройти крупный заказ до отгрузки?", a: "Износостойкость по циклам очистки, коррозия в соляном тумане, старение под озоном и визуальная проверка на полосы и шум. Lelion испытывает до 1,500,000+ циклов очистки." },
        { q: "Может ли покупатель запросить инспекцию или присутствовать на ней?", a: "Да. Предотгрузочную инспекцию можно организовать на заводе, отчёты независимой инспекции принимаются." },
        { q: "Сколько штук проверяется?", a: "Выборка идёт по плану AQL, согласованному в подтверждении заказа, отдельно по размеру и по партии." },
      ],
    },
    fr: {
      heading: "Questions fréquentes",
      intro: "Réponses rapides aux questions les plus fréquentes des acheteurs.",
      pairs: [
        { q: "Quels tests une commande en volume doit-elle passer avant expédition ?", a: "Durabilité en cycles de balayage, corrosion au brouillard salin, vieillissement à l'ozone et contrôle visuel des traces et du bruit. Lelion teste à 1,500,000+ cycles de balayage." },
        { q: "Un acheteur peut-il demander ou assister à l'inspection ?", a: "Oui. L'inspection avant expédition peut être organisée à l'usine et les rapports d'inspection tiers sont acceptés." },
        { q: "Combien de pièces sont inspectées ?", a: "L'échantillonnage suit le plan AQL convenu dans la confirmation de commande, prélevé par taille et par lot." },
      ],
    },
    de: {
      heading: "Häufige Fragen",
      intro: "Kurze Antworten auf die häufigsten Fragen von Einkäufern.",
      pairs: [
        { q: "Welche Tests muss eine Großbestellung vor dem Versand bestehen?", a: "Wischzyklen-Haltbarkeit, Salzsprühkorrosion, Ozonalterung und eine Sichtprüfung auf Schlieren und Geräusche. Lelion prüft auf 1,500,000+ Wischzyklen." },
        { q: "Kann ein Käufer die Inspektion anfordern oder daran teilnehmen?", a: "Ja. Die Vorversandinspektion kann im Werk stattfinden, Berichte von Drittprüfern werden akzeptiert." },
        { q: "Wie viele Stück werden geprüft?", a: "Die Stichprobe folgt dem in der Auftragsbestätigung vereinbarten AQL-Plan, gezogen pro Größe und pro Charge." },
      ],
    },
    zh: {
      heading: "常见问题",
      intro: "针对采购商在这一主题上最常问的问题，给出简明回答。",
      pairs: [
        { q: "大货发运前需要做哪些测试？", a: "刮拭循环耐久、盐雾腐蚀、臭氧老化，以及留痕和噪音的目视检查。Lelion 按 1,500,000+ 次刮拭进行测试。" },
        { q: "采购方可以要求验货或到场验货吗？", a: "可以。可安排在工厂进行出货前验货，也接受第三方验货报告。" },
        { q: "抽检多少件？", a: "抽样按订单确认书中约定的 AQL 方案执行，按尺寸和批次分别抽取。" },
      ],
    },
  },
  "common-mistakes-sourcing-auto-parts-china": {
    en: {
      heading: "Frequently asked questions",
      intro: "Quick answers to what buyers ask most about this topic.",
      pairs: [
        { q: "What is the most common sourcing mistake?", a: "Choosing on price alone. A blade that fails at 200,000 wipes costs more in returns than the few cents saved per unit." },
        { q: "Why is a trading company risky for wiper blades?", a: "You lose control of the production line. Ask for the factory address, production area and certificate numbers, then verify them with the issuer." },
        { q: "How do buyers avoid packaging and labelling errors?", a: "Approve a physical pre-production sample with the final artwork before the run starts, and keep that sample as the reference." },
      ],
    },
    es: {
      heading: "Preguntas frecuentes",
      intro: "Respuestas rápidas a lo que más preguntan los compradores sobre este tema.",
      pairs: [
        { q: "¿Cuál es el error de compra más común?", a: "Elegir solo por precio. Una escobilla que falla a los 200,000 barridos cuesta más en devoluciones que los pocos centavos ahorrados por unidad." },
        { q: "¿Por qué es riesgoso un trader para las escobillas?", a: "Pierde el control de la línea de producción. Pida la dirección de la fábrica, la superficie de producción y los números de certificado, y verifíquelos con el emisor." },
        { q: "¿Cómo evitan los compradores errores de empaque y etiquetado?", a: "Apruebe una muestra física de preproducción con el arte final antes de que arranque la producción y guárdela como referencia." },
      ],
    },
    ru: {
      heading: "Частые вопросы",
      intro: "Короткие ответы на вопросы, которые покупатели задают чаще всего.",
      pairs: [
        { q: "Какая самая частая ошибка при закупке?", a: "Выбор только по цене. Щётка, которая отказывает на 200,000 циклах, обходится в возвратах дороже, чем сэкономленные центы за штуку." },
        { q: "Почему торговая компания рискованна для щёток?", a: "Вы теряете контроль над производственной линией. Запросите адрес завода, производственную площадь и номера сертификатов и проверьте их у эмитента." },
        { q: "Как покупатели избегают ошибок в упаковке и маркировке?", a: "Утвердите физический предпроизводственный образец с финальным макетом до запуска партии и храните его как эталон." },
      ],
    },
    fr: {
      heading: "Questions fréquentes",
      intro: "Réponses rapides aux questions les plus fréquentes des acheteurs.",
      pairs: [
        { q: "Quelle est l'erreur d'achat la plus fréquente ?", a: "Choisir sur le seul prix. Un balai qui lâche à 200,000 balayages coûte plus cher en retours que les quelques centimes gagnés par unité." },
        { q: "Pourquoi une société de négoce est-elle risquée pour les balais ?", a: "Vous perdez la maîtrise de la ligne de production. Demandez l'adresse de l'usine, la surface de production et les numéros de certificat, puis vérifiez-les auprès de l'émetteur." },
        { q: "Comment les acheteurs évitent-ils les erreurs d'emballage et d'étiquetage ?", a: "Validez un échantillon physique de préproduction avec le fichier final avant le lancement, et conservez-le comme référence." },
      ],
    },
    de: {
      heading: "Häufige Fragen",
      intro: "Kurze Antworten auf die häufigsten Fragen von Einkäufern.",
      pairs: [
        { q: "Was ist der häufigste Beschaffungsfehler?", a: "Allein nach dem Preis zu entscheiden. Ein Wischblatt, das bei 200,000 Wischvorgängen ausfällt, kostet über Rücksendungen mehr als die wenigen Cent Ersparnis pro Stück." },
        { q: "Warum ist eine Handelsfirma bei Wischblättern riskant?", a: "Sie verlieren die Kontrolle über die Produktionslinie. Fragen Sie nach Werkadresse, Produktionsfläche und Zertifikatsnummern und prüfen Sie diese beim Aussteller." },
        { q: "Wie vermeiden Käufer Fehler bei Verpackung und Kennzeichnung?", a: "Geben Sie ein physisches Vorproduktionsmuster mit dem finalen Druckbild vor Serienstart frei und bewahren Sie es als Referenz auf." },
      ],
    },
    zh: {
      heading: "常见问题",
      intro: "针对采购商在这一主题上最常问的问题，给出简明回答。",
      pairs: [
        { q: "最常见的采购错误是什么？", a: "只看价格。一支在 200,000 次刮拭时就失效的雨刮片，售后退货的代价远高于每支省下的几分钱。" },
        { q: "为什么通过贸易商采购雨刮片有风险？", a: "您会失去对产线的掌控。应索取工厂地址、生产面积和证书编号，并向发证机构核验。" },
        { q: "采购方如何避免包装和标签出错？", a: "量产前确认一件带最终稿的实物产前样，并留存作为标准样。" },
      ],
    },
  },
  "universal-vs-beam-vs-hybrid-wiper-blades": {
    en: {
      heading: "Frequently asked questions",
      intro: "Quick answers to what buyers ask most about this topic.",
      pairs: [
        { q: "What is the difference between universal, beam and hybrid blades?", a: "Universal blades use a multi-adapter fitting to cover many vehicles. Beam blades have a one-piece curved spine. Hybrid blades combine a metal frame with a beam cover." },
        { q: "Which type should a distributor stock first?", a: "Universal multi-adapter blades, because one SKU covers the widest vehicle range and keeps stock investment low." },
        { q: "Do all three types use the same adapter?", a: "No. Universal and hybrid ranges usually ship with an adapter set, while beam blades often use a fixed U-hook or push-button connector." },
      ],
    },
    es: {
      heading: "Preguntas frecuentes",
      intro: "Respuestas rápidas a lo que más preguntan los compradores sobre este tema.",
      pairs: [
        { q: "¿Cuál es la diferencia entre escobillas universal, beam e híbrida?", a: "Las universales usan un adaptador múltiple para cubrir muchos vehículos. Las beam tienen una varilla curva de una pieza. Las híbridas combinan armazón metálico con cubierta tipo beam." },
        { q: "¿Qué tipo debería almacenar primero un distribuidor?", a: "Escobillas universales multiadaptador, porque un SKU cubre el mayor rango de vehículos y mantiene baja la inversión en stock." },
        { q: "¿Las tres usan el mismo adaptador?", a: "No. Las gamas universal e híbrida suelen incluir un juego de adaptadores, mientras que las beam usan a menudo un gancho U fijo o un conector de botón." },
      ],
    },
    ru: {
      heading: "Частые вопросы",
      intro: "Короткие ответы на вопросы, которые покупатели задают чаще всего.",
      pairs: [
        { q: "Чем отличаются универсальные, beam и гибридные щётки?", a: "Универсальные используют мультиадаптер и подходят ко многим автомобилям. Beam имеют цельную изогнутую пружину. Гибридные сочетают металлический каркас с накладкой beam." },
        { q: "Какой тип дистрибьютору закупать первым?", a: "Универсальные щётки с мультиадаптером: один SKU покрывает самый широкий парк и снижает вложения в склад." },
        { q: "У всех трёх типов одинаковый адаптер?", a: "Нет. Универсальные и гибридные линейки обычно идут с набором адаптеров, а beam часто с фиксированным U-крючком или кнопочным коннектором." },
      ],
    },
    fr: {
      heading: "Questions fréquentes",
      intro: "Réponses rapides aux questions les plus fréquentes des acheteurs.",
      pairs: [
        { q: "Quelle différence entre balais universel, beam et hybride ?", a: "Les universels utilisent un adaptateur multiple pour couvrir de nombreux véhicules. Les beam ont une lame courbe d'une seule pièce. Les hybrides associent une armature métallique et un capot type beam." },
        { q: "Quel type un distributeur doit-il stocker en premier ?", a: "Les balais universels multi-adaptateurs : une SKU couvre la plus large plage de véhicules et limite l'investissement en stock." },
        { q: "Les trois types utilisent-ils le même adaptateur ?", a: "Non. Les gammes universelle et hybride sont souvent livrées avec un jeu d'adaptateurs, tandis que les beam utilisent souvent un crochet U fixe ou un connecteur bouton." },
      ],
    },
    de: {
      heading: "Häufige Fragen",
      intro: "Kurze Antworten auf die häufigsten Fragen von Einkäufern.",
      pairs: [
        { q: "Was unterscheidet Universal-, Beam- und Hybridblätter?", a: "Universalblätter nutzen einen Multi-Adapter für viele Fahrzeuge. Beam-Blätter haben einen einteiligen gebogenen Rücken. Hybridblätter verbinden Metallrahmen mit Beam-Abdeckung." },
        { q: "Welchen Typ sollte ein Händler zuerst bevorraten?", a: "Universelle Multi-Adapter-Blätter, weil eine SKU die größte Fahrzeugabdeckung bietet und die Kapitalbindung niedrig hält." },
        { q: "Nutzen alle drei Typen denselben Adapter?", a: "Nein. Universal- und Hybridprogramm kommen meist mit Adapterset, Beam-Blätter oft mit festem U-Haken oder Druckknopf-Anschluss." },
      ],
    },
    zh: {
      heading: "常见问题",
      intro: "针对采购商在这一主题上最常问的问题，给出简明回答。",
      pairs: [
        { q: "通用款、无骨款和混合款雨刮片有什么区别？", a: "通用款用多适配器接口覆盖多种车型；无骨款为一体式弧形弹片；混合款是金属骨架加无骨导流罩。" },
        { q: "经销商应先备哪一类？", a: "通用多适配器款，因为一个 SKU 覆盖的车型最广，库存投入最低。" },
        { q: "三类产品的适配器通用吗？", a: "不通用。通用款和混合款通常随附适配器套装，无骨款多用固定 U 型钩或按扣式接头。" },
      ],
    },
  },
  "how-to-vet-a-wiper-blade-manufacturer": {
    en: {
      heading: "Frequently asked questions",
      intro: "Quick answers to what buyers ask most about this topic.",
      pairs: [
        { q: "What proof should a manufacturer provide on request?", a: "Business licence, factory photos showing production lines, ISO 9001 and CE certificates, and a recent test report." },
        { q: "How can a buyer confirm the factory is real?", a: "Ask for a video call on the production floor, or book a third-party factory audit before placing the first order." },
        { q: "What red flags suggest a trading company?", a: "No factory address, certificates issued to a different company name, and refusal to show the production line." },
      ],
    },
    es: {
      heading: "Preguntas frecuentes",
      intro: "Respuestas rápidas a lo que más preguntan los compradores sobre este tema.",
      pairs: [
        { q: "¿Qué pruebas debe aportar un fabricante cuando se le piden?", a: "Licencia comercial, fotos de la fábrica con las líneas de producción, certificados ISO 9001 y CE, y un informe de ensayo reciente." },
        { q: "¿Cómo puede un comprador confirmar que la fábrica es real?", a: "Pida una videollamada en la planta de producción o contrate una auditoría de fábrica de terceros antes del primer pedido." },
        { q: "¿Qué señales de alerta indican un trader?", a: "Sin dirección de fábrica, certificados emitidos a nombre de otra empresa y negativa a mostrar la línea de producción." },
      ],
    },
    ru: {
      heading: "Частые вопросы",
      intro: "Короткие ответы на вопросы, которые покупатели задают чаще всего.",
      pairs: [
        { q: "Какие доказательства производитель должен предоставить по запросу?", a: "Бизнес-лицензию, фото завода с производственными линиями, сертификаты ISO 9001 и CE и свежий протокол испытаний." },
        { q: "Как покупателю убедиться, что завод реальный?", a: "Попросите видеозвонок из производственного цеха или закажите независимый аудит завода до первого заказа." },
        { q: "Какие тревожные признаки указывают на торговую компанию?", a: "Нет адреса завода, сертификаты оформлены на другое юрлицо, отказ показать производственную линию." },
      ],
    },
    fr: {
      heading: "Questions fréquentes",
      intro: "Réponses rapides aux questions les plus fréquentes des acheteurs.",
      pairs: [
        { q: "Quelles preuves un fabricant doit-il fournir sur demande ?", a: "Licence commerciale, photos de l'usine montrant les lignes de production, certificats ISO 9001 et CE, et un rapport d'essai récent." },
        { q: "Comment un acheteur peut-il confirmer que l'usine est réelle ?", a: "Demandez un appel vidéo sur la ligne de production ou réservez un audit d'usine tiers avant la première commande." },
        { q: "Quels signaux alertent sur une société de négoce ?", a: "Pas d'adresse d'usine, des certificats au nom d'une autre société et un refus de montrer la ligne de production." },
      ],
    },
    de: {
      heading: "Häufige Fragen",
      intro: "Kurze Antworten auf die häufigsten Fragen von Einkäufern.",
      pairs: [
        { q: "Welche Nachweise sollte ein Hersteller auf Anfrage liefern?", a: "Gewerbeerlaubnis, Werksfotos mit Produktionslinien, ISO 9001- und CE-Zertifikate sowie einen aktuellen Prüfbericht." },
        { q: "Wie kann ein Käufer bestätigen, dass das Werk echt ist?", a: "Bitten Sie um einen Videoanruf in der Produktion oder buchen Sie vor der ersten Bestellung ein Werksaudit durch Dritte." },
        { q: "Welche Warnsignale deuten auf eine Handelsfirma hin?", a: "Keine Werksadresse, Zertifikate auf einen anderen Firmennamen und die Weigerung, die Produktionslinie zu zeigen." },
      ],
    },
    zh: {
      heading: "常见问题",
      intro: "针对采购商在这一主题上最常问的问题，给出简明回答。",
      pairs: [
        { q: "厂家应要求需提供哪些证明？", a: "营业执照、显示产线的工厂照片、ISO 9001 和 CE 证书，以及近期检测报告。" },
        { q: "采购方如何确认工厂是真实的？", a: "要求在生产车间视频通话，或在首单前安排第三方工厂审核。" },
        { q: "哪些危险信号说明对方是贸易商？", a: "没有工厂地址、证书签发给其他公司名称、拒绝展示生产线。" },
      ],
    },
  },
  "what-is-a-coated-silicone-wiper": {
    en: {
      heading: "Frequently asked questions",
      intro: "Quick answers to what buyers ask most about this topic.",
      pairs: [
        { q: "What does coated mean on a silicone wiper?", a: "A thin graphite or Teflon layer on the wiping edge that lowers friction, so the blade glides and leaves fewer streaks." },
        { q: "How long does a coated silicone blade last?", a: "Typically two to three times longer than natural rubber. Lelion tests blades to 1,500,000+ wipe cycles." },
        { q: "Is a coated blade worth the higher price?", a: "In hot, high-UV or coastal markets yes: the coating resists ozone and UV, which wear a rubber edge fastest." },
      ],
    },
    es: {
      heading: "Preguntas frecuentes",
      intro: "Respuestas rápidas a lo que más preguntan los compradores sobre este tema.",
      pairs: [
        { q: "¿Qué significa recubierta en una escobilla de silicona?", a: "Una capa fina de grafito o Teflon en el borde de barrido que reduce la fricción, de modo que la escobilla se desliza y deja menos rayas." },
        { q: "¿Cuánto dura una escobilla de silicona recubierta?", a: "Normalmente dos o tres veces más que el caucho natural. Lelion ensaya las escobillas a 1,500,000+ ciclos de barrido." },
        { q: "¿Vale la pena pagar más por una escobilla recubierta?", a: "En mercados cálidos, de alto UV o costeros, sí: el recubrimiento resiste el ozono y el UV, que son lo que más desgasta el borde de caucho." },
      ],
    },
    ru: {
      heading: "Частые вопросы",
      intro: "Короткие ответы на вопросы, которые покупатели задают чаще всего.",
      pairs: [
        { q: "Что значит «с покрытием» у силиконовой щётки?", a: "Тонкий слой графита или тефлона на кромке, который снижает трение: щётка скользит легче и оставляет меньше полос." },
        { q: "Сколько служит силиконовая щётка с покрытием?", a: "Обычно в два-три раза дольше натуральной резины. Lelion испытывает щётки до 1,500,000+ циклов очистки." },
        { q: "Стоит ли переплачивать за щётку с покрытием?", a: "На жарких рынках, при высоком UV или у моря — да: покрытие сопротивляется озону и УФ, которые быстрее всего изнашивают резиновую кромку." },
      ],
    },
    fr: {
      heading: "Questions fréquentes",
      intro: "Réponses rapides aux questions les plus fréquentes des acheteurs.",
      pairs: [
        { q: "Que signifie « revêtu » sur un balai en silicone ?", a: "Une fine couche de graphite ou de Teflon sur l'arête de balayage qui réduit le frottement : le balai glisse et laisse moins de traces." },
        { q: "Combien de temps dure un balai en silicone revêtu ?", a: "En général deux à trois fois plus longtemps que le caoutchouc naturel. Lelion teste les balais à 1,500,000+ cycles de balayage." },
        { q: "Le balai revêtu justifie-t-il un prix plus élevé ?", a: "Sur les marchés chauds, à fort UV ou côtiers, oui : le revêtement résiste à l'ozone et aux UV, qui usent le plus vite l'arête en caoutchouc." },
      ],
    },
    de: {
      heading: "Häufige Fragen",
      intro: "Kurze Antworten auf die häufigsten Fragen von Einkäufern.",
      pairs: [
        { q: "Was bedeutet beschichtet bei einem Silikonwischblatt?", a: "Eine dünne Graphit- oder Teflonschicht auf der Wischkante, die die Reibung senkt, sodass das Blatt gleitet und weniger Schlieren hinterlässt." },
        { q: "Wie lange hält ein beschichtetes Silikonwischblatt?", a: "In der Regel zwei- bis dreimal länger als Naturkautschuk. Lelion prüft Wischblätter auf 1,500,000+ Wischzyklen." },
        { q: "Ist ein beschichtetes Blatt den höheren Preis wert?", a: "In heißen, UV-starken oder küstennahen Märkten ja: Die Beschichtung widersteht Ozon und UV, die eine Gummikante am schnellsten verschleißen." },
      ],
    },
    zh: {
      heading: "常见问题",
      intro: "针对采购商在这一主题上最常问的问题，给出简明回答。",
      pairs: [
        { q: "硅胶雨刮片的“涂层”指什么？", a: "在刮拭刃口上覆一层薄石墨或 Teflon，降低摩擦，使雨刮片滑动更顺、留痕更少。" },
        { q: "涂层硅胶雨刮片能用多久？", a: "通常是天然橡胶的两到三倍。Lelion 按 1,500,000+ 次刮拭进行测试。" },
        { q: "涂层款贵一些值得吗？", a: "在高温、强紫外或沿海市场值得：涂层能抵抗臭氧和紫外线，而这两者是橡胶刃口磨损最快的原因。" },
      ],
    },
  },
  "hybrid-vs-beam-wiper-blades-stocking-guide": {
    en: {
      heading: "Frequently asked questions",
      intro: "Quick answers to what buyers ask most about this topic.",
      pairs: [
        { q: "Should a distributor stock hybrid or beam blades?", a: "Both, split by market. Beam suits modern curved windscreens. Hybrid suits older vehicles and buyers who want the familiar frame look." },
        { q: "How many SKUs does each range need?", a: "A beam range usually covers 14-28 inch with one adapter. Hybrid ranges add length and adapter variants per market." },
        { q: "How much stock should be held per size?", a: "Start with the top five lengths in each range, then reorder against the 15-35 working day lead time for custom runs." },
      ],
    },
    es: {
      heading: "Preguntas frecuentes",
      intro: "Respuestas rápidas a lo que más preguntan los compradores sobre este tema.",
      pairs: [
        { q: "¿Conviene almacenar escobillas híbridas o beam?", a: "Ambas, según el mercado. La beam va bien en parabrisas curvos modernos. La híbrida va bien en vehículos antiguos y para compradores que buscan el aspecto de armazón de siempre." },
        { q: "¿Cuántos SKU necesita cada gama?", a: "Una gama beam suele cubrir de 14 a 28 inch con un adaptador. Las gamas híbridas añaden variantes de longitud y adaptador por mercado." },
        { q: "¿Cuánto stock mantener por medida?", a: "Empiece con las cinco medidas más vendidas de cada gama y reponga según el plazo de 15-35 días hábiles de las producciones personalizadas." },
      ],
    },
    ru: {
      heading: "Частые вопросы",
      intro: "Короткие ответы на вопросы, которые покупатели задают чаще всего.",
      pairs: [
        { q: "Что закупать дистрибьютору — гибридные или beam?", a: "И то, и другое, с разделением по рынкам. Beam подходит для современных изогнутых стёкол. Гибрид — для старых автомобилей и покупателей, которым привычен каркасный вид." },
        { q: "Сколько SKU нужно каждой линейке?", a: "Линейка beam обычно покрывает 14-28 inch с одним адаптером. Гибридные добавляют варианты длины и адаптеров под каждый рынок." },
        { q: "Сколько запаса держать на размер?", a: "Начните с пяти самых ходовых длин в каждой линейке и пополняйте с учётом срока 15-35 рабочих дней для индивидуальных партий." },
      ],
    },
    fr: {
      heading: "Questions fréquentes",
      intro: "Réponses rapides aux questions les plus fréquentes des acheteurs.",
      pairs: [
        { q: "Un distributeur doit-il stocker des balais hybrides ou beam ?", a: "Les deux, selon le marché. Le beam convient aux pare-brise courbés modernes. L'hybride convient aux véhicules anciens et aux acheteurs attachés au look à armature." },
        { q: "Combien de SKU chaque gamme demande-t-elle ?", a: "Une gamme beam couvre en général 14-28 inch avec un adaptateur. Les gammes hybrides ajoutent des variantes de longueur et d'adaptateur par marché." },
        { q: "Quel stock prévoir par taille ?", a: "Commencez par les cinq longueurs les plus vendues de chaque gamme, puis réapprovisionnez selon le délai de 15-35 jours ouvrés des séries sur mesure." },
      ],
    },
    de: {
      heading: "Häufige Fragen",
      intro: "Kurze Antworten auf die häufigsten Fragen von Einkäufern.",
      pairs: [
        { q: "Sollte ein Händler Hybrid- oder Beam-Blätter bevorraten?", a: "Beides, getrennt nach Markt. Beam passt zu modernen gewölbten Scheiben. Hybrid passt zu älteren Fahrzeugen und zu Käufern, die den vertrauten Rahmenlook wollen." },
        { q: "Wie viele SKUs braucht jedes Programm?", a: "Ein Beam-Programm deckt meist 14-28 inch mit einem Adapter ab. Hybrid-Programme ergänzen Längen- und Adaptervarianten je Markt." },
        { q: "Wie viel Lager pro Größe ist sinnvoll?", a: "Starten Sie mit den fünf stärksten Längen je Programm und bestellen Sie nach, entsprechend 15-35 Werktagen für Sonderläufe." },
      ],
    },
    zh: {
      heading: "常见问题",
      intro: "针对采购商在这一主题上最常问的问题，给出简明回答。",
      pairs: [
        { q: "经销商该备混合款还是无骨款？", a: "两者都备，按市场划分。无骨款适合现代弧形风挡；混合款适合老车型，以及偏好传统骨架外观的客户。" },
        { q: "每个系列需要多少个 SKU？", a: "无骨系列通常一个适配器覆盖 14-28 inch。混合系列按市场增加长度和适配器规格。" },
        { q: "每个尺寸应备多少库存？", a: "先备每个系列销量前五的长度，再按定制订单 15-35 个工作日的交期补货。" },
      ],
    },
  },
};

export function getBlogFaq(id: string, lang: string): BlogFaqText | undefined {
  const byLang = data[id];
  if (!byLang) return undefined;
  return byLang[lang] || byLang.en;
}

export const BLOG_FAQ_IDS = Object.keys(data);
