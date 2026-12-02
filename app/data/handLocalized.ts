// Localized longDesc + technicalDetails for the products that carry hand-written
// copy in products.ts. The other 335 products already have both fields in
// migratedProductTranslations.ts, so only these nine need a table.
//
// Only labels and human-readable values are translated; model numbers, HS codes,
// OE part numbers, temperature ranges and brand names fall through unchanged.

type Locale = { longDesc: string; technicalDetails: Record<string, string> };

export const handLocalized: Record<string, Record<string, Locale>> = {
  "bw-861-multifunction-wiper-blade": {
    es: {
      longDesc:
        "La BW-861 es una escobilla universal con buje multiadaptador que cubre más del 98 % de los vehículos en circulación: incluye 23 adaptadores (U-Hook 9x3 y 9x4, Push Button, Side Pin, Pinch Tab y BMW) en cada caja, de modo que un distribuidor puede cubrir cuentas de varias marcas sin ampliar el catálogo. El perfil aerodinámico mantiene la escobilla pegada al parabrisas a velocidad de autopista, y el borde de caucho natural con recubrimiento de teflón barre sin saltos ni chirridos. El armazón de acero de resorte con memoria reparte la presión por toda la curva del cristal. Se suministra con embalaje neutro o de marca propia para pedidos OEM/ODM.",
      technicalDetails: {
        "Modelo de producto": "BW-861",
        "Compatibilidad": "Universal · más del 95 % de vehículos (U-Hook, Push Button, Side Pin, Pinch Tab, BMW)",
        "Tipo de escobilla": "Escobilla plana sin armazón · multiadaptador",
        "Material principal": "Caucho natural clase A+ + recubrimiento de teflón",
        "Material del armazón": "Acero de resorte con memoria flexible (alto carbono)",
        "Adaptadores incluidos": "23 piezas (U-Hook 9x3, 9x4, Push Button, Side Pin, Pinch Tab, BMW, etc.)",
        "Opciones de color": "Armazón negro + goma negra (colores personalizados disponibles)",
        "Durabilidad": "1,5 millones de barridos verificados",
        "Código HS": "85124000",
        "Servicio B2B": "Logo de marca OEM / embalaje de marca a medida / marca blanca",
        "Medidas disponibles": "14 a 28 pulgadas",
      },
    },
    ru: {
      longDesc:
        "BW-861 — универсальная щётка с мультиадаптерной ступицей, закрывающая более 98 % автомобилей на дорогах: в каждой коробке 23 адаптера (U-Hook 9x3 и 9x4, Push Button, Side Pin, Pinch Tab, BMW), поэтому дистрибьютор обслуживает несколько марок без расширения склада. Аэродинамический профиль прижимает щётку к стеклу на трассовой скорости, а кромка из натурального каучука с тефлоновым покрытием работает без рывков и скрипа. Пружинный каркас с эффектом памяти распределяет прижим по всей кривизне стекла. Поставляется в нейтральной или собственной упаковке под OEM/ODM.",
      technicalDetails: {
        "Модель": "BW-861",
        "Совместимость": "Универсальная · более 95 % автомобилей (U-Hook, Push Button, Side Pin, Pinch Tab, BMW)",
        "Тип щётки": "Плоская бескаркасная щётка · мультиадаптер",
        "Основной материал": "Натуральный каучук класса A+ + тефлоновое покрытие",
        "Материал каркаса": "Пружинная сталь с эффектом памяти (высокоуглеродистая)",
        "Адаптеры в комплекте": "23 шт. (U-Hook 9x3, 9x4, Push Button, Side Pin, Pinch Tab, BMW и др.)",
        "Варианты цвета": "Чёрный каркас + чёрная резина (возможны другие цвета)",
        "Долговечность": "Подтверждено 1,5 млн циклов",
        "Код ТН ВЭД": "85124000",
        "Услуги для бизнеса": "Логотип OEM / индивидуальная упаковка / private label",
        "Доступные размеры": "от 14 до 28 дюймов",
      },
    },
    fr: {
      longDesc:
        "Le BW-861 est un balai universel à moyeu multi-adaptateurs couvrant plus de 98 % des véhicules en circulation : 23 adaptateurs (U-Hook 9x3 et 9x4, Push Button, Side Pin, Pinch Tab et BMW) sont fournis dans chaque boîte, ce qui permet à un distributeur de servir plusieurs marques sans élargir son catalogue. Le profil aérodynamique plaque le balai au pare-brise à vitesse autoroutière, et le bord en caoutchouc naturel revêtu de téflon essuie sans saut ni sifflement. L’armature en acier ressort à mémoire répartit la pression sur toute la courbure du verre. Livré en emballage neutre ou à votre marque pour les commandes OEM/ODM.",
      technicalDetails: {
        "Modèle": "BW-861",
        "Compatibilité": "Universel · plus de 95 % des véhicules (U-Hook, Push Button, Side Pin, Pinch Tab, BMW)",
        "Type de balai": "Balai plat sans armature · multi-adaptateurs",
        "Matériau principal": "Caoutchouc naturel classe A+ + revêtement téflon",
        "Matériau de l’armature": "Acier ressort à mémoire flexible (haut carbone)",
        "Adaptateurs inclus": "23 pièces (U-Hook 9x3, 9x4, Push Button, Side Pin, Pinch Tab, BMW, etc.)",
        "Options de couleur": "Armature noire + caoutchouc noir (couleurs sur mesure disponibles)",
        "Durabilité": "1,5 million de balayages vérifiés",
        "Code SH": "85124000",
        "Service B2B": "Logo de marque OEM / emballage de marque personnalisé / marque blanche",
        "Tailles disponibles": "de 14 à 28 pouces",
      },
    },
    de: {
      longDesc:
        "Der BW-861 ist ein Universalwischer mit Multi-Adapter-Nabe, der über 98 % der Fahrzeuge auf der Straße abdeckt: 23 Adapter (U-Hook 9x3 und 9x4, Push Button, Side Pin, Pinch Tab, BMW) liegen jeder Schachtel bei, sodass ein Händler mehrere Marken bedient, ohne das Lager zu erweitern. Die aerodynamische Form hält den Wischer bei Autobahngeschwindigkeit am Glas, und die Naturkautschukkante mit Teflonbeschichtung wischt ohne Ruckeln und Quietschen. Der Federstahlrahmen mit Memory-Effekt verteilt den Anpressdruck über die gesamte Wölbung. Lieferung in neutraler oder eigener Verpackung für OEM/ODM-Aufträge.",
      technicalDetails: {
        "Modell": "BW-861",
        "Kompatibilität": "Universal · über 95 % der Fahrzeuge (U-Hook, Push Button, Side Pin, Pinch Tab, BMW)",
        "Wischertyp": "Flacher rahmenloser Balkenwischer · Multi-Adapter",
        "Hauptmaterial": "Naturkautschuk Klasse A+ + Teflonbeschichtung",
        "Rahmenmaterial": "Flexibler Federstahl mit Memory-Effekt (hochgekohlt)",
        "Enthaltene Adapter": "23 Stück (U-Hook 9x3, 9x4, Push Button, Side Pin, Pinch Tab, BMW usw.)",
        "Farboptionen": "Schwarzer Rahmen + schwarzes Gummi (Sonderfarben möglich)",
        "Haltbarkeit": "Nachgewiesene 1,5 Mio. Wischvorgänge",
        "HS-Code": "85124000",
        "B2B-Service": "OEM-Markenlogo / eigene Verkaufsverpackung / Private Label",
        "Verfügbare Größen": "14 bis 28 Zoll",
      },
    },
    zh: {
      longDesc:
        "BW-861 是一款多适配器通用雨刮片，一套即可覆盖全球 98% 以上车型：每箱随附 23 个适配器（U 型钩 9x3/9x4、按扣式、侧销式、捏扣式、BMW 接口），分销商无需扩充 SKU 就能同时供应多个品牌车型。空气动力学外形让刮片在高速行驶时仍紧贴玻璃，天然橡胶胶条加特氟龙涂层，刮拭不跳动、不发响。记忆弹簧钢骨架把压力均匀分布到整条玻璃弧度上。支持中性包装或自有品牌包装，可按 OEM/ODM 定制。",
      technicalDetails: {
        "产品型号": "BW-861",
        "适配车型": "通用型 · 适配 95% 以上车型（U 型钩、按扣式、侧销式、捏扣式、BMW 接口）",
        "雨刮类型": "无骨平刮片 · 多适配器",
        "主要材质": "A+ 级天然橡胶 + 特氟龙表面涂层",
        "骨架材质": "柔性记忆弹簧钢（高碳）",
        "随附适配器": "23 件（U 型钩 9x3、9x4、按扣式、侧销式、捏扣式、BMW 等）",
        "颜色选项": "黑色骨架 + 黑色胶条（可定制颜色）",
        "耐久性": "经实测 150 万次刮拭",
        "HS 编码": "85124000",
        "B2B 服务": "OEM 品牌 logo / 定制品牌包装 / 贴牌",
        "可选尺寸": "14–28 英寸",
      },
    },
  },
  "bw-802-universal-wiper-blade": {
    es: {
      longDesc:
        "La BW-802 es una escobilla plana sin armazón con conector U-Hook preinstalado, disponible de 12 a 28 pulgadas y compatible con brazos 9x3 y 9x4, lo que cubre el 99 % de los vehículos con brazo de gancho. El caucho natural grado AA con recubrimiento de teflón y el alma de acero 65Mn mantienen una presión uniforme y un barrido silencioso en cualquier clima, de -40 °C a +100 °C. Cada lote pasa por ISO 9001, niebla salina, ozono y flexibilidad en frío. El embalaje puede llevar su logo.",
      technicalDetails: {
        "Modelo de producto": "BW-802",
        "Tipo de escobilla": "Escobilla blanda sin armazón aerodinámica",
        "Material principal": "Caucho natural grado AA + recubrimiento de teflón",
        "Armazón de acero": "Acero de resorte de alta elasticidad con memoria (acero al carbono 65Mn)",
        "Tipo de conexión": "U-Hook preinstalado (compatible 9x3 y 9x4)",
        "Cobertura de vehículos": "99 % de vehículos con brazos tipo gancho",
        "Durabilidad": "1,5 millones de barridos verificados / más de 12 meses de uso normal",
        "Temperatura de trabajo": "-40 °C a +100 °C",
        "Normas de ensayo": "ISO 9001, niebla salina, ozono y flexibilidad en frío",
        "Código HS": "85124000",
        "Servicios OEM": "Logo láser personalizado / embalaje de marca a medida / marca blanca",
        "Medidas disponibles": "14 a 28 pulgadas",
      },
    },
    ru: {
      longDesc:
        "BW-802 — плоская бескаркасная щётка с предустановленным креплением U-Hook, размеры от 12 до 28 дюймов, совместима с поводками 9x3 и 9x4, то есть закрывает 99 % автомобилей с крючковым поводком. Натуральный каучук класса AA с тефлоновым покрытием и пружина из стали 65Mn дают равномерный прижим и тихую работу в любую погоду, от -40 °C до +100 °C. Каждая партия проходит ISO 9001, испытания соляным туманом, озоном и на гибкость при низкой температуре. Упаковка — под ваш логотип.",
      technicalDetails: {
        "Модель": "BW-802",
        "Тип щётки": "Мягкая бескаркасная аэродинамическая щётка",
        "Основной материал": "Натуральный каучук класса AA + тефлоновое покрытие",
        "Стальной каркас": "Высокоэластичная пружинная сталь с памятью (65Mn)",
        "Тип крепления": "Предустановленный U-Hook (совместим с 9x3 и 9x4)",
        "Покрытие автомобилей": "99 % автомобилей с крючковыми поводками",
        "Долговечность": "Подтверждено 1,5 млн циклов / более 12 месяцев обычной эксплуатации",
        "Рабочая температура": "от -40 °C до +100 °C",
        "Стандарты испытаний": "ISO 9001, соляной туман, озон, гибкость на холоде",
        "Код ТН ВЭД": "85124000",
        "Услуги OEM": "Лазерный логотип / индивидуальная упаковка / private label",
        "Доступные размеры": "от 14 до 28 дюймов",
      },
    },
    fr: {
      longDesc:
        "Le BW-802 est un balai plat sans armature avec connecteur U-Hook préinstallé, proposé de 12 à 28 pouces et compatible avec les bras 9x3 et 9x4, soit 99 % des véhicules à bras crochet. Le caoutchouc naturel grade AA revêtu de téflon et l’âme en acier 65Mn assurent une pression régulière et un essuyage silencieux par tous les temps, de -40 °C à +100 °C. Chaque lot passe les essais ISO 9001, brouillard salin, ozone et flexibilité à froid. Emballage personnalisable à votre logo.",
      technicalDetails: {
        "Modèle": "BW-802",
        "Type de balai": "Balai souple sans armature aérodynamique",
        "Matériau principal": "Caoutchouc naturel grade AA + revêtement téflon",
        "Armature acier": "Acier ressort à mémoire très élastique (acier au carbone 65Mn)",
        "Type de fixation": "U-Hook préinstallé (compatible 9x3 et 9x4)",
        "Taux de couverture": "99 % des véhicules à bras crochet",
        "Durabilité": "1,5 million de balayages vérifiés / plus de 12 mois d’usage normal",
        "Température de service": "de -40 °C à +100 °C",
        "Normes d’essai": "ISO 9001, brouillard salin, ozone, flexibilité à froid",
        "Code SH": "85124000",
        "Services OEM": "Logo laser sur mesure / emballage de marque personnalisé / marque blanche",
        "Tailles disponibles": "de 14 à 28 pouces",
      },
    },
    de: {
      longDesc:
        "Der BW-802 ist ein flacher rahmenloser Wischer mit vormontiertem U-Hook-Anschluss, lieferbar von 12 bis 28 Zoll und kompatibel mit 9x3- und 9x4-Armen — das sind 99 % der Fahrzeuge mit Hakenarm. Naturkautschuk Klasse AA mit Teflonbeschichtung und eine Seele aus 65Mn-Federstahl sorgen für gleichmäßigen Anpressdruck und leises Wischen bei jedem Wetter, von -40 °C bis +100 °C. Jede Charge durchläuft ISO 9001, Salzspray-, Ozon- und Kälteflexibilitätsprüfungen. Verpackung mit Ihrem Logo möglich.",
      technicalDetails: {
        "Modell": "BW-802",
        "Wischertyp": "Weicher rahmenloser aerodynamischer Balkenwischer",
        "Hauptmaterial": "Naturkautschuk Klasse AA + Teflonbeschichtung",
        "Stahlrahmen": "Hochelastischer Federstahl mit Memory (65Mn-Kohlenstoffstahl)",
        "Anschlusstyp": "Vormontierter U-Hook (kompatibel mit 9x3 und 9x4)",
        "Fahrzeugabdeckung": "99 % der Fahrzeuge mit Hakenarm",
        "Haltbarkeit": "Nachgewiesene 1,5 Mio. Wischvorgänge / über 12 Monate normaler Nutzung",
        "Betriebstemperatur": "-40 °C bis +100 °C",
        "Prüfnormen": "ISO 9001, Salzsprühtest, Ozontest, Kälteflexibilität",
        "HS-Code": "85124000",
        "OEM-Services": "Individuelles Laserl-Logo / eigene Verkaufsverpackung / Private Label",
        "Verfügbare Größen": "14 bis 28 Zoll",
      },
    },
    zh: {
      longDesc:
        "BW-802 是无骨平刮片，预装 U 型钩接口，提供 12–28 英寸全尺寸，兼容 9x3 与 9x4 钩臂，可覆盖 99% 的 U 型钩车型。AA 级天然橡胶胶条加特氟龙涂层，配 65Mn 弹簧钢片，压力均匀、刮拭安静，-40°C 至 +100°C 全天候可用。每批产品均通过 ISO 9001、盐雾、臭氧与低温柔韧测试。包装可印您的品牌。",
      technicalDetails: {
        "产品型号": "BW-802",
        "雨刮类型": "柔软无骨空气动力学刮片",
        "主要材质": "AA 级天然橡胶 + 特氟龙表面涂层",
        "钢片骨架": "高弹性记忆弹簧钢（65Mn 碳钢）",
        "连接方式": "预装 U 型钩（兼容 9x3 与 9x4）",
        "适配覆盖率": "适配 99% 的 U 型钩臂车型",
        "耐久性": "经实测 150 万次刮拭 / 正常使用 12 个月以上",
        "工作温度": "-40°C 至 +100°C",
        "测试标准": "ISO 9001、盐雾测试、臭氧测试、低温柔韧测试",
        "HS 编码": "85124000",
        "OEM 服务": "激光定制 logo / 定制品牌包装 / 贴牌",
        "可选尺寸": "14–28 英寸",
      },
    },
  },
  "bw-027-toyota-corolla-wiper-arm": {
    es: {
      longDesc:
        "La BW-027 es el brazo limpiaparabrisas delantero derecho para Toyota Corolla 1993-1996 con volante a la derecha, referencia 8521112300. Se fabrica en acero con recubrimiento anticorrosión y se monta atornillado en el anclaje original, sin modificar nada. Es la pieza que se oxida o se agarrota primero en un Corolla de esa generación, y sustituirla devuelve la presión correcta al brazo. Disponible desde 100 piezas, con opción de logo.",
      technicalDetails: {
        "Modelo de producto": "BW-027",
        "Tipo de producto": "Conjunto de brazo limpiaparabrisas delantero",
        "Posición": "Delantero derecho (lado acompañante en RHD)",
        "Vehículos compatibles": "Toyota Corolla (1993-1996) RHD",
        "Número de pieza": "8521112300",
        "Material": "Acero premium con recubrimiento resistente a la corrosión",
        "Instalación": "Sustitución directa atornillada",
        "Montaje": "Estándar OEM · sin modificaciones",
        "Código HS": "85129000",
        "Servicio OEM": "Logo personalizado / pedidos al por mayor disponibles",
      },
    },
    ru: {
      longDesc:
        "BW-027 — передний правый поводок стеклоочистителя для Toyota Corolla 1993-1996 с правым рулём, номер 8521112300. Изготовлен из стали с антикоррозийным покрытием и ставится болтовым креплением в штатное место без доработок. Именно эта деталь у Corolla того поколения ржавеет и закисает первой, а её замена возвращает правильный прижим щётки. Поставляется от 100 шт., возможен логотип.",
      technicalDetails: {
        "Модель": "BW-027",
        "Тип изделия": "Передний поводок в сборе",
        "Положение": "Передний правый (сторона пассажира при RHD)",
        "Совместимые автомобили": "Toyota Corolla (1993-1996) RHD",
        "Номер детали": "8521112300",
        "Материал": "Сталь премиум-класса с коррозионностойким покрытием",
        "Установка": "Прямая замена болтовым креплением",
        "Посадка": "Стандарт OEM · без доработок",
        "Код ТН ВЭД": "85129000",
        "Услуга OEM": "Индивидуальный логотип / оптовые заказы",
      },
    },
    fr: {
      longDesc:
        "Le BW-027 est le bras d’essuie-glace avant droit pour Toyota Corolla 1993-1996 à conduite à droite, référence 8521112300. Fabriqué en acier avec revêtement anticorrosion, il se monte vissé sur la fixation d’origine sans modification. C’est la pièce qui rouille ou se grippe en premier sur une Corolla de cette génération ; la remplacer rétablit la bonne pression du balai. Disponible à partir de 100 pièces, logo possible.",
      technicalDetails: {
        "Modèle": "BW-027",
        "Type de produit": "Ensemble bras d’essuie-glace avant",
        "Position": "Avant droit (côté passager en RHD)",
        "Véhicules compatibles": "Toyota Corolla (1993-1996) RHD",
        "Référence": "8521112300",
        "Matériau": "Acier premium avec revêtement résistant à la corrosion",
        "Installation": "Remplacement direct vissé",
        "Montage": "Norme OEM · sans modification",
        "Code SH": "85129000",
        "Service OEM": "Logo personnalisé / commandes en gros disponibles",
      },
    },
    de: {
      longDesc:
        "Der BW-027 ist der vordere rechte Wischerarm für Toyota Corolla 1993-1996 mit Rechtslenkung, Teilenummer 8521112300. Gefertigt aus Stahl mit Korrosionsschutzbeschichtung, wird er ohne Änderungen an der Originalaufnahme verschraubt. Genau dieses Teil rostet oder klemmt bei einem Corolla dieser Baureihe zuerst — ein Austausch stellt den richtigen Anpressdruck wieder her. Lieferbar ab 100 Stück, Logo möglich.",
      technicalDetails: {
        "Modell": "BW-027",
        "Produkttyp": "Vorderer Wischerarm komplett",
        "Position": "Vorne rechts (Beifahrerseite bei RHD)",
        "Fahrzeugkompatibilität": "Toyota Corolla (1993-1996) RHD",
        "Teilenummer": "8521112300",
        "Material": "Premiumstahl mit korrosionsbeständiger Beschichtung",
        "Montage": "Direkter Austausch mit Schraubmontage",
        "Passung": "OEM-Standard · keine Änderungen nötig",
        "HS-Code": "85129000",
        "OEM-Service": "Individuelles Logo / Großbestellungen möglich",
      },
    },
    zh: {
      longDesc:
        "BW-027 是丰田卡罗拉 1993–1996 右舵车型的前右雨刮臂，原厂件号 8521112300。采用带防腐涂层的高强度钢，按原车孔位螺栓直装，无需改装。这一代卡罗拉的雨刮臂最容易先锈蚀、卡滞，换新后可恢复正确压紧力。100 支起订，可定制 logo。",
      technicalDetails: {
        "产品型号": "BW-027",
        "产品类型": "前雨刮臂总成",
        "安装位置": "前右（右舵车型副驾侧）",
        "适配车型": "丰田卡罗拉（1993-1996）右舵",
        "原厂件号": "8521112300",
        "材质": "优质钢材 + 耐腐蚀涂层",
        "安装方式": "螺栓直装替换",
        "装配标准": "原厂标准 · 无需改装",
        "HS 编码": "85129000",
        "OEM 服务": "可定制 logo / 支持批量订单",
      },
    },
  },
  "bw-808-hybrid-wiper": {
    es: {
      longDesc:
        "La BW-808 es una escobilla híbrida de tres secciones, de 12 a 28 pulgadas, que combina la cobertura de una escobilla tradicional con la estabilidad de una viga: la carcasa aerodinámica y el núcleo metálico mantienen el caucho grafítico apoyado en todo el cristal. Con adaptador U-Hook universal cubre el 95 % de los vehículos de brazo de gancho y sirve como alternativa directa a Denso Hybrid, Trico Sentry, Michelin Stealth y Bosch Vantage. Disponible con logo y embalaje propio.",
      technicalDetails: {
        "Modelo de producto": "BW-808",
        "Tipo de escobilla": "Híbrida (diseño de tres secciones)",
        "Diseño del armazón": "Híbrida · carcasa de viga + núcleo de armazón metálico",
        "Material de la goma": "Caucho natural con recubrimiento de grafito",
        "Tipo de adaptador": "U-Hook universal (válido para 9x3 y 9x4)",
        "Cobertura de vehículos": "95 % de vehículos con brazos tipo gancho",
        "Medidas disponibles": "14 a 28 pulgadas",
        "Temperatura de trabajo": "-40 °C a +100 °C",
        "Series compatibles": "Denso Hybrid, Trico Sentry, Michelin Stealth, Bosch Vantage",
        "Código HS": "85124000",
        "Servicio OEM": "Logo personalizado / embalaje personalizado disponible",
      },
    },
    ru: {
      longDesc:
        "BW-808 — гибридная трёхсекционная щётка от 12 до 28 дюймов, соединяющая охват классической щётки с устойчивостью балочной: аэродинамический корпус и металлический каркас держат графитовую резину прижатой по всей длине стекла. Универсальный адаптер U-Hook закрывает 95 % автомобилей с крючковым поводком и позволяет предлагать её как прямую альтернативу Denso Hybrid, Trico Sentry, Michelin Stealth и Bosch Vantage. Возможны логотип и своя упаковка.",
      technicalDetails: {
        "Модель": "BW-808",
        "Тип щётки": "Гибридная (трёхсекционная конструкция)",
        "Конструкция каркаса": "Гибрид · балочный корпус + металлический каркас",
        "Материал резины": "Натуральный каучук с графитовым покрытием",
        "Тип адаптера": "Универсальный U-Hook (9x3 и 9x4)",
        "Покрытие автомобилей": "95 % автомобилей с крючковыми поводками",
        "Доступные размеры": "от 14 до 28 дюймов",
        "Рабочая температура": "от -40 °C до +100 °C",
        "Совместимые серии": "Denso Hybrid, Trico Sentry, Michelin Stealth, Bosch Vantage",
        "Код ТН ВЭД": "85124000",
        "Услуга OEM": "Индивидуальный логотип / упаковка",
      },
    },
    fr: {
      longDesc:
        "Le BW-808 est un balai hybride à trois sections, de 12 à 28 pouces, qui associe la couverture d’un balai classique à la tenue d’une lame : la coque aérodynamique et le cœur métallique maintiennent le caoutchouc graphité plaqué sur tout le pare-brise. Son adaptateur U-Hook universel couvre 95 % des véhicules à bras crochet et il se propose comme alternative directe aux Denso Hybrid, Trico Sentry, Michelin Stealth et Bosch Vantage. Disponible avec logo et emballage propre.",
      technicalDetails: {
        "Modèle": "BW-808",
        "Type de balai": "Hybride (conception en trois sections)",
        "Conception de l’armature": "Hybride · coque à lame + cœur d’armature métallique",
        "Matériau du caoutchouc": "Caoutchouc naturel revêtu de graphite",
        "Type d’adaptateur": "U-Hook universel (9x3 et 9x4)",
        "Couverture véhicules": "95 % des véhicules à bras crochet",
        "Tailles disponibles": "de 14 à 28 pouces",
        "Température de service": "de -40 °C à +100 °C",
        "Séries compatibles": "Denso Hybrid, Trico Sentry, Michelin Stealth, Bosch Vantage",
        "Code SH": "85124000",
        "Service OEM": "Logo personnalisé / emballage personnalisé disponible",
      },
    },
    de: {
      longDesc:
        "Der BW-808 ist ein dreiteiliger Hybridwischer von 12 bis 28 Zoll, der die Abdeckung eines klassischen Wischers mit der Stabilität eines Balkenwischers verbindet: aerodynamische Schale und Metallkern halten das Graphitgummi über die ganze Scheibe anliegend. Mit universellem U-Hook-Adapter deckt er 95 % der Fahrzeuge mit Hakenarm ab und ist eine direkte Alternative zu Denso Hybrid, Trico Sentry, Michelin Stealth und Bosch Vantage. Mit Logo und eigener Verpackung lieferbar.",
      technicalDetails: {
        "Modell": "BW-808",
        "Wischertyp": "Hybrid (Dreiteilige Konstruktion)",
        "Rahmenkonstruktion": "Hybrid · Balkenwischer-Schale + Metallrahmenkern",
        "Gummimaterial": "Naturkautschuk mit Graphitbeschichtung",
        "Adaptertyp": "Universeller U-Hook (9x3 und 9x4)",
        "Fahrzeugabdeckung": "95 % der Fahrzeuge mit Hakenarm",
        "Verfügbare Größen": "14 bis 28 Zoll",
        "Betriebstemperatur": "-40 °C bis +100 °C",
        "Kompatible Serien": "Denso Hybrid, Trico Sentry, Michelin Stealth, Bosch Vantage",
        "HS-Code": "85124000",
        "OEM-Service": "Individuelles Logo / individuelle Verpackung möglich",
      },
    },
    zh: {
      longDesc:
        "BW-808 是三段式混合雨刮片，尺寸覆盖 12–28 英寸，既有传统刮片的贴合度，又有无骨刮片的稳定性：空气动力学外壳加金属骨架芯，让石墨胶条整条压实在玻璃上。通用 U 型钩适配器覆盖 95% 的钩臂车型，可直接对标 Denso Hybrid、Trico Sentry、Michelin Stealth、Bosch Vantage。支持定制 logo 与包装。",
      technicalDetails: {
        "产品型号": "BW-808",
        "雨刮类型": "三段式混合结构",
        "骨架结构": "混合式 · 无骨外壳 + 金属骨架芯",
        "胶条材质": "石墨涂层天然橡胶",
        "适配器类型": "通用 U 型钩（兼容 9x3 与 9x4）",
        "适配覆盖": "适配 95% 的 U 型钩臂车型",
        "可选尺寸": "14–28 英寸",
        "工作温度": "-40°C 至 +100°C",
        "可替代系列": "Denso Hybrid, Trico Sentry, Michelin Stealth, Bosch Vantage",
        "HS 编码": "85124000",
        "OEM 服务": "可定制 logo / 可定制包装",
      },
    },
  },
  "bw-160-rear-wiper-blade": {
    es: {
      longDesc:
        "La BW-160 es una escobilla trasera multifunción que cubre el 98 % de los vehículos con limpiaparabrisas trasero gracias a un juego de adaptadores Rocker, Slide y Button incluido en la caja. El caucho sintético tratado con grafito y el perfil de viga aerodinámico evitan saltos y ruido en la luneta, donde el brazo suele tener menos presión. El montaje es por clip, sin herramientas, lo que simplifica el reemplazo en taller. Disponible con logo y embalaje propio.",
      technicalDetails: {
        "Modelo de producto": "BW-160",
        "Tipo de escobilla": "Escobilla trasera multifunción",
        "Cobertura de vehículos": "98 % de vehículos con limpiaparabrisas trasero",
        "Tipos de adaptador": "Rocker, Slide y Button (varios adaptadores incluidos)",
        "Material de la goma": "Caucho sintético tratado con grafito",
        "Diseño del armazón": "Diseño aerodinámico de viga",
        "Norma de diseño": "Diseño según especificación OE",
        "Instalación": "Clip rápido, sin herramientas",
        "Código HS": "85124000",
        "Servicio OEM": "Logo personalizado / embalaje personalizado disponible",
        "Medidas disponibles": "9 a 16 pulgadas",
      },
    },
    ru: {
      longDesc:
        "BW-160 — многофункциональная задняя щётка, закрывающая 98 % автомобилей с задним стеклоочистителем: комплект адаптеров Rocker, Slide и Button уже в коробке. Синтетическая резина с графитовой обработкой и аэродинамический балочный профиль убирают рывки и шум на заднем стекле, где прижим поводка обычно слабее. Установка на защёлке, без инструментов — замена занимает минуты. Возможны логотип и своя упаковка.",
      technicalDetails: {
        "Модель": "BW-160",
        "Тип щётки": "Многофункциональная задняя щётка",
        "Покрытие автомобилей": "98 % автомобилей с задним стеклоочистителем",
        "Типы адаптеров": "Rocker, Slide, Button (несколько адаптеров в комплекте)",
        "Материал резины": "Синтетическая резина с графитовой обработкой",
        "Конструкция каркаса": "Аэродинамическая балочная конструкция",
        "Стандарт конструкции": "Конструкция по спецификации OE",
        "Установка": "Быстрая защёлка, без инструментов",
        "Код ТН ВЭД": "85124000",
        "Услуга OEM": "Индивидуальный логотип / упаковка",
        "Доступные размеры": "от 9 до 16 дюймов",
      },
    },
    fr: {
      longDesc:
        "Le BW-160 est un balai arrière multifonction couvrant 98 % des véhicules équipés d’un essuie-glace arrière, grâce à un jeu d’adaptateurs Rocker, Slide et Button fourni dans la boîte. Le caoutchouc synthétique traité au graphite et le profil à lame aérodynamique évitent sauts et bruit sur la lunette, où le bras appuie souvent moins fort. Le montage se fait par clip, sans outil, ce qui simplifie le remplacement en atelier. Disponible avec logo et emballage propre.",
      technicalDetails: {
        "Modèle": "BW-160",
        "Type de balai": "Balai arrière multifonction",
        "Couverture véhicules": "98 % des véhicules à essuie-glace arrière",
        "Types d’adaptateurs": "Rocker, Slide, Button (plusieurs adaptateurs inclus)",
        "Matériau du caoutchouc": "Caoutchouc synthétique traité au graphite",
        "Conception de l’armature": "Conception à lame aérodynamique",
        "Norme de conception": "Conception selon spécification OE",
        "Installation": "Clip rapide, sans outil",
        "Code SH": "85124000",
        "Service OEM": "Logo personnalisé / emballage personnalisé disponible",
        "Tailles disponibles": "de 9 à 16 pouces",
      },
    },
    de: {
      longDesc:
        "Der BW-160 ist ein multifunktionaler Heckwischer, der 98 % der Fahrzeuge mit Heckscheibenwischer abdeckt — ein Satz Adapter (Rocker, Slide, Button) liegt der Schachtel bei. Graphitbehandelter Synthetikkautschuk und das aerodynamische Balkenprofil verhindern Ruckeln und Geräusche an der Heckscheibe, wo der Arm oft weniger Druck aufbaut. Die Montage erfolgt per Clip ohne Werkzeug und ist damit im Workshop schnell erledigt. Mit Logo und eigener Verpackung lieferbar.",
      technicalDetails: {
        "Modell": "BW-160",
        "Wischertyp": "Multifunktionaler Heckwischer",
        "Fahrzeugabdeckung": "98 % der Fahrzeuge mit Heckscheibenwischer",
        "Adaptertypen": "Rocker, Slide, Button (mehrere Adapter enthalten)",
        "Gummimaterial": "Graphitbehandelter Synthetikkautschuk",
        "Rahmenkonstruktion": "Aerodynamische Balkenkonstruktion",
        "Konstruktionsnorm": "Konstruktion nach OE-Spezifikation",
        "Montage": "Schnellclip, werkzeuglos",
        "HS-Code": "85124000",
        "OEM-Service": "Individuelles Logo / individuelle Verpackung möglich",
        "Verfügbare Größen": "9 bis 16 Zoll",
      },
    },
    zh: {
      longDesc:
        "BW-160 是多功能后雨刮片，随箱附 Rocker、Slide、Button 三类适配器，可覆盖 98% 的后雨刮车型。石墨处理合成橡胶配空气动力学无骨结构，在后挡玻璃这种刮臂压力偏小的位置也不跳动、不发响。卡扣式安装，免工具，售后更换更省事。支持定制 logo 与包装。",
      technicalDetails: {
        "产品型号": "BW-160",
        "雨刮类型": "多功能后雨刮片",
        "适配覆盖": "适配 98% 的后雨刮车型",
        "适配器类型": "摇臂式、滑入式、按扣式（含多个适配器）",
        "胶条材质": "石墨处理合成橡胶",
        "骨架结构": "空气动力学无骨结构",
        "设计标准": "按原厂规格设计",
        "安装方式": "卡扣快装，免工具",
        "HS 编码": "85124000",
        "OEM 服务": "可定制 logo / 可定制包装",
        "可选尺寸": "9–16 英寸",
      },
    },
  },
  "bw-161-rear-wiper-blade": {
    es: {
      longDesc:
        "La BW-161 es una escobilla trasera universal pensada para volumen: un solo modelo cubre la mayoría de vehículos con limpiaparabrisas trasero, con perfil de viga aerodinámico y caucho sintético duradero que mantiene el barrido limpio con el uso. Al reducir referencias, el distribuidor baja inventario y evita roturas de stock en un artículo de baja rotación pero obligatorio. Se suministra desde 1.000 piezas, con logo y embalaje personalizados.",
      technicalDetails: {
        "Modelo de producto": "BW-161",
        "Tipo de escobilla": "Escobilla trasera multifunción",
        "Color": "Negro",
        "Diseño del armazón": "Diseño aerodinámico de viga",
        "Material de la goma": "Caucho sintético duradero",
        "Cobertura de vehículos": "Montaje universal · la mayoría de vehículos",
        "Código HS": "85124000",
        "Servicio OEM": "Logo personalizado / embalaje personalizado disponible",
        "Medidas disponibles": "9 a 16 pulgadas",
      },
    },
    ru: {
      longDesc:
        "BW-161 — универсальная задняя щётка, рассчитанная на объём: одна позиция закрывает большинство автомобилей с задним стеклоочистителем. Аэродинамический балочный профиль и износостойкая синтетическая резина сохраняют чистый след по мере эксплуатации. Сокращая число артикулов, дистрибьютор уменьшает склад и избегает дефицита по ходовой, но обязательной позиции. Поставка от 1000 шт., логотип и упаковка под заказ.",
      technicalDetails: {
        "Модель": "BW-161",
        "Тип щётки": "Многофункциональная задняя щётка",
        "Цвет": "Чёрный",
        "Конструкция каркаса": "Аэродинамическая балочная конструкция",
        "Материал резины": "Износостойкая синтетическая резина",
        "Покрытие автомобилей": "Универсальная установка · большинство автомобилей",
        "Код ТН ВЭД": "85124000",
        "Услуга OEM": "Индивидуальный логотип / упаковка",
        "Доступные размеры": "от 9 до 16 дюймов",
      },
    },
    fr: {
      longDesc:
        "Le BW-161 est un balai arrière universel pensé pour le volume : une seule référence couvre la majorité des véhicules à essuie-glace arrière, avec profil à lame aérodynamique et caoutchouc synthétique durable qui garde un essuyage net à l’usage. En réduisant le nombre de références, le distributeur baisse son stock et évite les ruptures sur un article à faible rotation mais indispensable. Livré à partir de 1 000 pièces, logo et emballage personnalisés.",
      technicalDetails: {
        "Modèle": "BW-161",
        "Type de balai": "Balai arrière multifonction",
        "Couleur": "Noir",
        "Conception de l’armature": "Conception à lame aérodynamique",
        "Matériau du caoutchouc": "Caoutchouc synthétique durable",
        "Couverture véhicules": "Montage universel · la plupart des véhicules",
        "Code SH": "85124000",
        "Service OEM": "Logo personnalisé / emballage personnalisé disponible",
        "Tailles disponibles": "de 9 à 16 pouces",
      },
    },
    de: {
      longDesc:
        "Der BW-161 ist ein universeller Heckwischer für Stückzahlen: eine einzige Referenz deckt die meisten Fahrzeuge mit Heckscheibenwischer ab — mit aerodynamischem Balkenprofil und langlebigem Synthetikkautschuk, der auch nach langer Nutzung sauber wischt. Weniger Artikel bedeuten weniger Lager und keine Ausfälle bei einem zwar selten nachgefragten, aber unverzichtbaren Teil. Lieferbar ab 1.000 Stück, Logo und Verpackung nach Wunsch.",
      technicalDetails: {
        "Modell": "BW-161",
        "Wischertyp": "Multifunktionaler Heckwischer",
        "Farbe": "Schwarz",
        "Rahmenkonstruktion": "Aerodynamische Balkenkonstruktion",
        "Gummimaterial": "Langlebiger Synthetikkautschuk",
        "Fahrzeugabdeckung": "Universalmontage · die meisten Fahrzeuge",
        "HS-Code": "85124000",
        "OEM-Service": "Individuelles Logo / individuelle Verpackung möglich",
        "Verfügbare Größen": "9 bis 16 Zoll",
      },
    },
    zh: {
      longDesc:
        "BW-161 是走量的通用后雨刮片：一个型号即可覆盖大多数带后雨刮的车型，空气动力学无骨结构配耐用合成橡胶，长期使用仍能刮干净。SKU 越少，库存越轻，也不容易在一个周转不快却必须备货的品类上断供。1000 支起订，可定制 logo 与包装。",
      technicalDetails: {
        "产品型号": "BW-161",
        "雨刮类型": "多功能后窗雨刮片",
        "颜色": "黑色",
        "骨架结构": "空气动力学无骨结构",
        "胶条材质": "耐用合成橡胶",
        "适配覆盖": "通用安装 · 适配多数车型",
        "HS 编码": "85124000",
        "OEM 服务": "可定制 logo / 可定制包装",
        "可选尺寸": "9–16 英寸",
      },
    },
  },
  "bw-001-audi-q7-rhd-wiper-arm": {
    es: {
      longDesc:
        "La BW-001 es el brazo limpiaparabrisas delantero específico para Audi Q7 2007-2016 con volante a la derecha. La versión RHD y la LHD no son intercambiables: el ángulo y el anclaje cambian, y montar la pieza equivocada deja una zona sin barrer. Fabricado en acero de alta resistencia con recubrimiento anticorrosión y montaje directo en el eje original, sin adaptadores. Se sirve desde 10 piezas, con opción de logo.",
      technicalDetails: {
        "Modelo de producto": "BW-001",
        "Compatibilidad": "Audi Q7 2007-2016 · específico para RHD",
        "Tipo de escobilla": "Brazo limpiaparabrisas delantero",
        "Configuración de dirección": "RHD (volante a la derecha)",
        "Color": "Negro",
        "Material": "Acero de alta resistencia con recubrimiento resistente a la corrosión",
        "Instalación": "Sustitución directa de equipo original · sin modificaciones",
        "Código HS": "85124000",
        "Servicio OEM": "Logo personalizado / embalaje personalizado disponible",
      },
    },
    ru: {
      longDesc:
        "BW-001 — передний поводок стеклоочистителя специально для Audi Q7 2007-2016 с правым рулём. Версии RHD и LHD не взаимозаменяемы: отличаются угол и посадка, и неверная деталь оставляет неочищенную зону. Изготовлен из высокопрочной стали с антикоррозийным покрытием, ставится прямо на штатный вал без переходников. Поставка от 10 шт., возможен логотип.",
      technicalDetails: {
        "Модель": "BW-001",
        "Совместимость": "Audi Q7 2007-2016 · для RHD",
        "Тип щётки": "Передний поводок стеклоочистителя",
        "Тип рулевого управления": "RHD (правый руль)",
        "Цвет": "Чёрный",
        "Материал": "Высокопрочная сталь с коррозионностойким покрытием",
        "Установка": "Прямая замена оригинальной детали · без доработок",
        "Код ТН ВЭД": "85124000",
        "Услуга OEM": "Индивидуальный логотип / упаковка",
      },
    },
    fr: {
      longDesc:
        "Le BW-001 est le bras d’essuie-glace avant spécifique Audi Q7 2007-2016 à conduite à droite. Les versions RHD et LHD ne sont pas interchangeables : l’angle et la fixation diffèrent, et une pièce inadaptée laisse une zone non essuyée. Fabriqué en acier haute résistance avec revêtement anticorrosion, il se monte directement sur l’axe d’origine, sans adaptateur. Livré à partir de 10 pièces, logo possible.",
      technicalDetails: {
        "Modèle": "BW-001",
        "Compatibilité": "Audi Q7 2007-2016 · spécifique RHD",
        "Type de balai": "Bras d’essuie-glace avant",
        "Configuration de conduite": "RHD (conduite à droite)",
        "Couleur": "Noir",
        "Matériau": "Acier haute résistance avec revêtement résistant à la corrosion",
        "Installation": "Remplacement direct d’origine · sans modification",
        "Code SH": "85124000",
        "Service OEM": "Logo personnalisé / emballage personnalisé disponible",
      },
    },
    de: {
      longDesc:
        "Der BW-001 ist der vordere Wischerarm speziell für Audi Q7 2007-2016 mit Rechtslenkung. RHD- und LHD-Ausführung sind nicht austauschbar: Winkel und Aufnahme unterscheiden sich, und das falsche Teil lässt einen Bereich unbewischt. Gefertigt aus hochfestem Stahl mit Korrosionsschutzbeschichtung, wird er ohne Adapter direkt auf die Originalwelle gesetzt. Lieferbar ab 10 Stück, Logo möglich.",
      technicalDetails: {
        "Modell": "BW-001",
        "Kompatibilität": "Audi Q7 2007-2016 · speziell für RHD",
        "Wischertyp": "Vorderer Wischerarm",
        "Lenkungsausführung": "RHD (Rechtslenker)",
        "Farbe": "Schwarz",
        "Material": "Hochfester Stahl mit korrosionsbeständiger Beschichtung",
        "Montage": "Direkter OE-Ersatz · keine Änderungen nötig",
        "HS-Code": "85124000",
        "OEM-Service": "Individuelles Logo / individuelle Verpackung möglich",
      },
    },
    zh: {
      longDesc:
        "BW-001 是奥迪 Q7 2007–2016 右舵车型专用的前雨刮臂。右舵与左舵版本不能互换——角度和安装位都不同，装错会在玻璃上留下一道刮不到的区域。采用高强度钢加防腐涂层，直接装在原车轴上，无需转接件。10 支起订，可定制 logo。",
      technicalDetails: {
        "产品型号": "BW-001",
        "适配车型": "奥迪 Q7 2007-2016 · 右舵专用",
        "雨刮类型": "前挡风玻璃雨刮臂",
        "舵向": "右舵（RHD）",
        "颜色": "黑色",
        "材质": "高强度钢 + 耐腐蚀涂层",
        "安装方式": "原厂位直接替换 · 无需改装",
        "HS 编码": "85124000",
        "OEM 服务": "可定制 logo / 可定制包装",
      },
    },
  },
  "bw-002-audi-q7-lhd-wiper-arm": {
    es: {
      longDesc:
        "La BW-002 es el brazo limpiaparabrisas delantero específico para Audi Q7 2007-2016 con volante a la izquierda, la pareja del BW-001. Se fabrica en acero de alta resistencia con recubrimiento resistente a la corrosión y se monta directamente en el eje original. Mantener ambas referencias en catálogo evita el error de enviar la versión RHD a un mercado LHD, un fallo caro en devoluciones. Disponible desde 10 piezas.",
      technicalDetails: {
        "Modelo de producto": "BW-002",
        "Compatibilidad": "Audi Q7 2007-2016 · específico para LHD",
        "Tipo de escobilla": "Brazo limpiaparabrisas delantero",
        "Configuración de dirección": "LHD (volante a la izquierda)",
        "Color": "Negro",
        "Material": "Acero de alta resistencia con recubrimiento anticorrosión",
        "Instalación": "Sustitución directa de equipo original",
        "Código HS": "85124000",
        "Servicio OEM": "Logo personalizado / embalaje personalizado disponible",
      },
    },
    ru: {
      longDesc:
        "BW-002 — передний поводок стеклоочистителя для Audi Q7 2007-2016 с левым рулём, пара к BW-001. Высокопрочная сталь с коррозионностойким покрытием, установка прямо на штатный вал. Держать обе позиции в каталоге стоит уже потому, что это исключает отправку RHD-версии на рынок с левым рулём — дорогую ошибку по возвратам. Поставка от 10 шт.",
      technicalDetails: {
        "Модель": "BW-002",
        "Совместимость": "Audi Q7 2007-2016 · для LHD",
        "Тип щётки": "Передний поводок стеклоочистителя",
        "Тип рулевого управления": "LHD (левый руль)",
        "Цвет": "Чёрный",
        "Материал": "Высокопрочная сталь с антикоррозийным покрытием",
        "Установка": "Прямая замена оригинальной детали",
        "Код ТН ВЭД": "85124000",
        "Услуга OEM": "Индивидуальный логотип / упаковка",
      },
    },
    fr: {
      longDesc:
        "Le BW-002 est le bras d’essuie-glace avant spécifique Audi Q7 2007-2016 à conduite à gauche, pendant du BW-001. Acier haute résistance avec revêtement résistant à la corrosion, montage direct sur l’axe d’origine. Garder les deux références au catalogue évite d’expédier une version RHD sur un marché LHD — une erreur coûteuse en retours. Disponible à partir de 10 pièces.",
      technicalDetails: {
        "Modèle": "BW-002",
        "Compatibilité": "Audi Q7 2007-2016 · spécifique LHD",
        "Type de balai": "Bras d’essuie-glace avant",
        "Configuration de conduite": "LHD (conduite à gauche)",
        "Couleur": "Noir",
        "Matériau": "Acier haute résistance avec revêtement anticorrosion",
        "Installation": "Remplacement direct d’origine",
        "Code SH": "85124000",
        "Service OEM": "Logo personnalisé / emballage personnalisé disponible",
      },
    },
    de: {
      longDesc:
        "Der BW-002 ist der vordere Wischerarm speziell für Audi Q7 2007-2016 mit Linkslenkung, das Gegenstück zum BW-001. Hochfester Stahl mit korrosionsbeständiger Beschichtung, Montage direkt auf der Originalwelle. Beide Referenzen im Katalog zu führen verhindert, dass eine RHD-Version in einen LHD-Markt geht — ein teurer Fehler bei Rücksendungen. Lieferbar ab 10 Stück.",
      technicalDetails: {
        "Modell": "BW-002",
        "Kompatibilität": "Audi Q7 2007-2016 · speziell für LHD",
        "Wischertyp": "Vorderer Wischerarm",
        "Lenkungsausführung": "LHD (Linkslenker)",
        "Farbe": "Schwarz",
        "Material": "Hochfester Stahl mit Korrosionsschutzbeschichtung",
        "Montage": "Direkter OE-Ersatz",
        "HS-Code": "85124000",
        "OEM-Service": "Individuelles Logo / individuelle Verpackung möglich",
      },
    },
    zh: {
      longDesc:
        "BW-002 是奥迪 Q7 2007–2016 左舵车型专用的前雨刮臂，与 BW-001 配套。高强度钢加耐腐蚀涂层，直接装在原车轴上。两个型号都备货，才不会把右舵件发到左舵市场——这类错发在退运上代价很高。10 支起订。",
      technicalDetails: {
        "产品型号": "BW-002",
        "适配车型": "奥迪 Q7 2007-2016 · 左舵专用",
        "雨刮类型": "前挡风玻璃雨刮臂",
        "舵向": "左舵（LHD）",
        "颜色": "黑色",
        "材质": "高强度钢 + 防腐涂层",
        "安装方式": "原厂位直接替换",
        "HS 编码": "85124000",
        "OEM 服务": "可定制 logo / 可定制包装",
      },
    },
  },
  "bw3002-mini-cooper-rear-wiper-arm": {
    es: {
      longDesc:
        "El BW3002 es el brazo limpiaparabrisas trasero para MINI Cooper R50 y R53 2001-2004. Va fabricado en acero de alta resistencia con recubrimiento resistente a la intemperie, porque en el portón trasero la pieza recibe agua, sal y sol de forma constante. El montaje es directo en el eje original, sin modificaciones, y devuelve el recorrido y la presión correctos al balai trasero. Se sirve desde 500 piezas, con logo disponible.",
      technicalDetails: {
        "Modelo de producto": "BW3002",
        "Compatibilidad": "MINI COOPER R50 R53 2001-2004 · trasero",
        "Tipo de escobilla": "Brazo limpiaparabrisas trasero",
        "Marca del vehículo": "MINI / BMW Group",
        "Color": "Negro",
        "Material": "Acero de alta resistencia con recubrimiento resistente a la intemperie",
        "Instalación": "Sustitución directa de equipo original",
        "Código HS": "85124000",
        "Servicio OEM": "Logo personalizado / embalaje personalizado disponible",
      },
    },
    ru: {
      longDesc:
        "BW3002 — задний поводок стеклоочистителя для MINI Cooper R50 и R53 2001-2004. Изготовлен из высокопрочной стали с атмосферостойким покрытием: на двери багажника деталь постоянно получает воду, соль и солнце. Установка прямая, на штатный вал, без доработок, и возвращает щётке правильный ход и прижим. Поставка от 500 шт., логотип возможен.",
      technicalDetails: {
        "Модель": "BW3002",
        "Совместимость": "MINI COOPER R50 R53 2001-2004 · задний",
        "Тип щётки": "Задний поводок стеклоочистителя",
        "Марка автомобиля": "MINI / BMW Group",
        "Цвет": "Чёрный",
        "Материал": "Высокопрочная сталь с атмосферостойким покрытием",
        "Установка": "Прямая замена оригинальной детали",
        "Код ТН ВЭД": "85124000",
        "Услуга OEM": "Индивидуальный логотип / упаковка",
      },
    },
    fr: {
      longDesc:
        "Le BW3002 est le bras d’essuie-glace arrière pour MINI Cooper R50 et R53 2001-2004. Il est fabriqué en acier haute résistance avec revêtement résistant aux intempéries, car sur le hayon la pièce subit en permanence eau, sel et soleil. Le montage se fait directement sur l’axe d’origine, sans modification, et redonne au balai sa course et sa pression correctes. Livré à partir de 500 pièces, logo disponible.",
      technicalDetails: {
        "Modèle": "BW3002",
        "Compatibilité": "MINI COOPER R50 R53 2001-2004 · arrière",
        "Type de balai": "Bras d’essuie-glace arrière",
        "Marque": "MINI / BMW Group",
        "Couleur": "Noir",
        "Matériau": "Acier haute résistance avec revêtement résistant aux intempéries",
        "Installation": "Remplacement direct d’origine",
        "Code SH": "85124000",
        "Service OEM": "Logo personnalisé / emballage personnalisé disponible",
      },
    },
    de: {
      longDesc:
        "Der BW3002 ist der hintere Wischerarm für MINI Cooper R50 und R53 2001-2004. Er besteht aus hochfestem Stahl mit witterungsbeständiger Beschichtung, weil das Teil an der Heckklappe ständig Wasser, Salz und Sonne ausgesetzt ist. Die Montage erfolgt direkt auf der Originalwelle ohne Änderungen und stellt Hub und Anpressdruck des Heckwischers wieder her. Lieferbar ab 500 Stück, Logo möglich.",
      technicalDetails: {
        "Modell": "BW3002",
        "Kompatibilität": "MINI COOPER R50 R53 2001-2004 · hinten",
        "Wischertyp": "Hinterer Wischerarm",
        "Fahrzeugmarke": "MINI / BMW Group",
        "Farbe": "Schwarz",
        "Material": "Hochfester Stahl mit witterungsbeständiger Beschichtung",
        "Montage": "Direkter OE-Ersatz",
        "HS-Code": "85124000",
        "OEM-Service": "Individuelles Logo / individuelle Verpackung möglich",
      },
    },
    zh: {
      longDesc:
        "BW3002 是 MINI Cooper R50、R53（2001–2004）的后雨刮臂。尾门上的零件常年受水、盐和日晒，因此采用高强度钢加耐候涂层。直接装在原车轴上，无需改装，可恢复后雨刮的正确行程与压紧力。500 支起订，可定制 logo。",
      technicalDetails: {
        "产品型号": "BW3002",
        "适配车型": "MINI COOPER R50 R53 2001-2004 · 后窗",
        "雨刮类型": "后挡风玻璃雨刮臂",
        "车辆品牌": "MINI / BMW Group",
        "颜色": "黑色",
        "材质": "高强度钢 + 耐候涂层",
        "安装方式": "原厂位直接替换",
        "HS 编码": "85124000",
        "OEM 服务": "可定制 logo / 可定制包装",
      },
    },
  },
};
