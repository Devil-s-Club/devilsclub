window.I18N = (function () {
  const STORAGE_KEY = "devilsclub-lang";
  const DEFAULT_LOCALE = "pt-BR";
  // The list's flags are only fetched once it opens: a hidden element loads no
  // background.
  const FLAGS = "https://cdn.jsdelivr.net/gh/lipis/flag-icons@7.2.3/flags/4x3";
  const LANG_OPTIONS = [
    { value: "pt-BR", code: "PT", name: "Português", flag: "br" },
    { value: "en", code: "EN", name: "English", flag: "us" },
    { value: "es", code: "ES", name: "Español", flag: "es" },
    { value: "fr", code: "FR", name: "Français", flag: "fr" },
    { value: "de", code: "DE", name: "Deutsch", flag: "de" },
    { value: "it", code: "IT", name: "Italiano", flag: "it" },
    { value: "pl", code: "PL", name: "Polski", flag: "pl" },
    { value: "ru", code: "RU", name: "Русский", flag: "ru" },
    { value: "tr", code: "TR", name: "Türkçe", flag: "tr" },
    { value: "zh", code: "简", name: "简体中文", flag: "cn" },
    { value: "zh-TW", code: "繁", name: "繁體中文", flag: "tw" },
    { value: "ko", code: "KO", name: "한국어", flag: "kr" },
    { value: "ja", code: "JA", name: "日本語", flag: "jp" },
    { value: "th", code: "TH", name: "ไทย", flag: "th" },
  ];
  const SUPPORTED = LANG_OPTIONS.map((option) => option.value);
  const LANG_LABELS = Object.fromEntries(LANG_OPTIONS.map((option) => [option.value, option.code]));

  function getLangOption(locale) {
    return LANG_OPTIONS.find((option) => option.value === locale) || LANG_OPTIONS[0];
  }

  const messages = {
    "pt-BR": {
      "meta.title": "Devil's Club | Estúdio de jogos de São Paulo",
      "meta.description": "Devil's Club: estúdio independente de jogos de São Paulo. Jogos feitos nos detalhes, para serem lembrados. The devil is in the details.",
      "aria.logo": "Devil's Club: início",
      "aria.nav": "Principal",
      "aria.menuOpen": "Abrir menu",
      "aria.menuClose": "Fechar menu",
      "aria.close": "Fechar",
      "aria.lang": "Selecionar idioma",
      "nav.products": "Jogos",
      "nav.about": "Quem somos",
      "nav.events": "Eventos",
      "nav.contact": "Contato",
      "hero.ctaGames": "Nossos jogos",
      "games.title": "Jogos",
      "game.mel.desc":
        "Sem emprego e com o braço mecânico danificado, Conor encontra uma loja à beira da falência e Nano, seu dono misterioso.",
      "game.mel.trailer": "Trailer",
      "game.mel.trailerAria": "Assistir ao trailer de My Eternal Lily",
      "game.mel.cta": "Jogar no itch.io",
      "game.ent.desc":
        "Brasil, 1972. Esconda os recados da resistência nas manchetes de lendas urbanas.",
      "game.ent.jam": "Vencedor da game jam do SENAC de 2026, com o tema Mitos Brasileiros. Exibido na Brasil Game Show 2026.",
      "game.ent.credits": "Com Daniela Marochitte Graciani, Bianca Alves e Ani Kaori.",
      "game.ent.cta": "Jogar no itch.io",
      "game.pbs.desc":
        "Um platformer 3D fofo e veloz sobre um pinguim tentando conquistar sua amada.",
      "game.pbs.release": "Chega em meados de 2027 para Steam, Android e iOS.",
      "game.pbs.trailer": "Trailer",
      "game.pbs.cta": "Jogar a demo",
      "game.pbs.trailerAria": "Assistir ao trailer de Pebbleshore",
      "about.tag": "Quem somos",
      "about.p1": "Devil's Club é um estúdio independente de jogos de São Paulo, Brasil. O nome vem de Devil, apelido do fundador, Fabio Ferro, e inspirou nosso lema: o ditado popular <em lang='en'>the devil is in the details</em>, que une o nome aos nossos valores.",
      "values.title": "Nossos valores",
      "about.val1": "<strong>Nos Detalhes</strong> Cada escolha tem um motivo, do tamanho de um pulo ao tempo de uma animação.",
      "about.val2": "<strong>Jogos que Marcam</strong> Queremos ser lembrados depois dos créditos.",
      "about.val3": "<strong>Selo de Qualidade</strong> Ser referência entre os estúdios do Brasil e uma marca em que jogadores e parceiros confiam.",
      "event.bgs.text": "Entrelinhas foi jogado pelo público da Brasil Game Show, no estande do SENAC.",
      "event.bgs.alt": "Visitantes jogando Entrelinhas no estande do SENAC, na BGS 2026",
      "team.fabio.role": "Fundador\nDiretor criativo\nLead programmer",
      "team.ani.role": "Lead artist\nPersonagens",
      "reach.title": "Contato & imprensa",
      "contact.general.label": "Geral",
      "contact.general.hint": "Dúvidas, convites e assuntos diversos.",
      "contact.biz.label": "Parcerias & negócios",
      "contact.biz.hint": "Publishers, investidores e colaborações B2B.",
      "press.title": "Imprensa",
      "contact.press.hint": "Jornalistas, criadores de conteúdo e curadores de lojas.",
      "footer.location": "São Paulo, Brasil",
    },
    en: {
      "meta.title": "Devil's Club | Game studio from São Paulo, Brazil",
      "meta.description": "Devil's Club: independent game studio from São Paulo. Games built on the details, made to be remembered. The devil is in the details.",
      "aria.logo": "Devil's Club: home",
      "aria.nav": "Main",
      "aria.menuOpen": "Open menu",
      "aria.menuClose": "Close menu",
      "aria.close": "Close",
      "aria.lang": "Select language",
      "nav.products": "Games",
      "nav.about": "Who we are",
      "nav.events": "Events",
      "nav.contact": "Contact",
      "hero.ctaGames": "Our games",
      "games.title": "Games",
      "game.mel.desc":
        "Out of work and with a damaged mechanical arm, Conor finds a repair shop on the brink of bankruptcy and Nano, its mysterious owner.",
      "game.mel.trailer": "Trailer",
      "game.mel.trailerAria": "Watch the My Eternal Lily trailer",
      "game.mel.cta": "Play on itch.io",
      "game.ent.desc":
        "Brazil, 1972. Hide the resistance's messages in the headlines of urban legends.",
      "game.ent.jam": "Winner of SENAC's 2026 game jam, on the theme Brazilian Myths. Shown at Brasil Game Show 2026.",
      "game.ent.credits": "With Daniela Marochitte Graciani, Bianca Alves and Ani Kaori.",
      "game.ent.cta": "Play on itch.io",
      "game.pbs.desc":
        "A cute, fast-paced 3D platformer about a penguin trying to win over his sweetheart.",
      "game.pbs.release": "Coming mid-2027 to Steam, Android and iOS.",
      "game.pbs.trailer": "Trailer",
      "game.pbs.cta": "Play the demo",
      "game.pbs.trailerAria": "Watch the Pebbleshore trailer",
      "about.tag": "Who we are",
      "about.p1": "Devil's Club is an independent game studio based in São Paulo, Brazil. The name comes from Devil, the nickname of our founder, Fabio Ferro. It inspired our motto, the popular saying <em lang='en'>the devil is in the details</em>, which ties the name to our values.",
      "values.title": "Our values",
      "about.val1": "<strong>In the Details</strong> Every choice has a reason, from the length of a jump to the timing of an animation.",
      "about.val2": "<strong>Games That Stay With You</strong> We want to be remembered after the credits.",
      "about.val3": "<strong>A Mark of Quality</strong> To be a reference among Brazil's studios, and a brand players and partners trust.",
      "event.bgs.text": "Visitors played Entrelinhas at Brasil Game Show, at SENAC's booth.",
      "event.bgs.alt": "Visitors playing Entrelinhas at SENAC's booth, BGS 2026",
      "team.fabio.role": "Founder\nCreative director\nLead programmer",
      "team.ani.role": "Lead artist\nCharacters",
      "reach.title": "Contact & press",
      "contact.general.label": "General",
      "contact.general.hint": "Questions, invitations, and other matters.",
      "contact.biz.label": "Partnerships & business",
      "contact.biz.hint": "Publishers, investors, and B2B collaborations.",
      "press.title": "Press",
      "contact.press.hint": "Journalists, content creators and store curators.",
      "footer.location": "São Paulo, Brazil",
    },
    fr: {
      "meta.title": "Devil's Club | Studio de jeux vidéo de São Paulo, Brésil",
      "meta.description": "Devil's Club : studio de jeux indépendant de São Paulo. Des jeux construits sur les détails, faits pour marquer. The devil is in the details.",
      "aria.logo": "Devil's Club: accueil",
      "aria.nav": "Principal",
      "aria.menuOpen": "Ouvrir le menu",
      "aria.menuClose": "Fermer le menu",
      "aria.close": "Fermer",
      "aria.lang": "Choisir la langue",
      "nav.products": "Jeux",
      "nav.about": "Qui nous sommes",
      "nav.events": "Événements",
      "nav.contact": "Contact",
      "hero.ctaGames": "Nos jeux",
      "games.title": "Jeux",
      "game.mel.desc":
        "Sans emploi et le bras mécanique endommagé, Conor trouve un atelier au bord de la faillite et Nano, son mystérieux propriétaire.",
      "game.mel.trailer": "Bande-annonce",
      "game.mel.trailerAria": "Regarder la bande-annonce de My Eternal Lily",
      "game.mel.cta": "Jouer sur itch.io",
      "game.ent.desc":
        "Brésil, 1972. Cachez les messages de la résistance dans les gros titres de légendes urbaines.",
      "game.ent.jam": "Vainqueur de la game jam 2026 du SENAC, sur le thème Mythes brésiliens. Présenté au Brasil Game Show 2026.",
      "game.ent.credits": "Avec Daniela Marochitte Graciani, Bianca Alves et Ani Kaori.",
      "game.ent.cta": "Jouer sur itch.io",
      "game.pbs.desc":
        "Un jeu de plateforme 3D mignon et rapide sur un manchot qui veut conquérir sa bien-aimée.",
      "game.pbs.release": "Sortie mi-2027 sur Steam, Android et iOS.",
      "game.pbs.trailer": "Bande-annonce",
      "game.pbs.cta": "Jouer à la démo",
      "game.pbs.trailerAria": "Regarder la bande-annonce de Pebbleshore",
      "about.tag": "Qui nous sommes",
      "about.p1": "Devil's Club est un studio de jeux indépendant basé à São Paulo, au Brésil. Le nom vient de Devil, le surnom de son fondateur, Fabio Ferro. Il a inspiré notre devise, le dicton anglais <em lang='en'>the devil is in the details</em>, qui unit le nom à nos valeurs.",
      "values.title": "Nos valeurs",
      "about.val1": "<strong>Dans les Détails</strong> Chaque choix a une raison, de la longueur d'un saut au rythme d'une animation.",
      "about.val2": "<strong>Des Jeux qui Marquent</strong> Nous voulons qu'on se souvienne de nous après le générique.",
      "about.val3": "<strong>Un Gage de Qualité</strong> Devenir une référence parmi les studios brésiliens et une marque en laquelle joueurs et partenaires ont confiance.",
      "event.bgs.text": "Les visiteurs du Brasil Game Show ont joué à Entrelinhas sur le stand du SENAC.",
      "event.bgs.alt": "Des visiteurs jouent à Entrelinhas sur le stand du SENAC, BGS 2026",
      "team.fabio.role": "Fondateur\nDirecteur créatif\nLead programmer",
      "team.ani.role": "Lead artist\nPersonnages",
      "reach.title": "Contact & presse",
      "contact.general.label": "Général",
      "contact.general.hint": "Questions, invitations et autres sujets.",
      "contact.biz.label": "Partenariats & business",
      "contact.biz.hint": "Publishers, investisseurs et collaborations B2B.",
      "press.title": "Presse",
      "contact.press.hint": "Journalistes, créateurs de contenu et curateurs de boutiques.",
      "footer.location": "São Paulo, Brésil",
    },
    es: {
      "meta.title": "Devil's Club | Estudio de videojuegos de São Paulo, Brasil",
      "meta.description": "Devil's Club: estudio independiente de videojuegos de São Paulo. Juegos hechos en los detalles, para ser recordados. The devil is in the details.",
      "aria.logo": "Devil's Club: inicio",
      "aria.nav": "Principal",
      "aria.menuOpen": "Abrir menú",
      "aria.menuClose": "Cerrar menú",
      "aria.close": "Cerrar",
      "aria.lang": "Seleccionar idioma",
      "nav.products": "Juegos",
      "nav.about": "Quiénes somos",
      "nav.events": "Eventos",
      "nav.contact": "Contacto",
      "hero.ctaGames": "Nuestros juegos",
      "games.title": "Juegos",
      "game.mel.desc":
        "Sin empleo y con el brazo mecánico dañado, Conor encuentra una tienda al borde de la quiebra y a Nano, su misterioso dueño.",
      "game.mel.trailer": "Tráiler",
      "game.mel.trailerAria": "Ver el tráiler de My Eternal Lily",
      "game.mel.cta": "Jugar en itch.io",
      "game.ent.desc":
        "Brasil, 1972. Esconde los mensajes de la resistencia en los titulares de leyendas urbanas.",
      "game.ent.jam": "Ganador de la game jam del SENAC de 2026, con el tema Mitos Brasileños. Expuesto en Brasil Game Show 2026.",
      "game.ent.credits": "Con Daniela Marochitte Graciani, Bianca Alves y Ani Kaori.",
      "game.ent.cta": "Jugar en itch.io",
      "game.pbs.desc":
        "Un plataformas 3D tierno y veloz sobre un pingüino que intenta conquistar a su amada.",
      "game.pbs.release": "Llega a mediados de 2027 a Steam, Android e iOS.",
      "game.pbs.trailer": "Tráiler",
      "game.pbs.cta": "Jugar la demo",
      "game.pbs.trailerAria": "Ver el tráiler de Pebbleshore",
      "about.tag": "Quiénes somos",
      "about.p1": "Devil's Club es un estudio independiente de videojuegos con sede en São Paulo, Brasil. El nombre viene de Devil, el apodo de su fundador, Fabio Ferro, e inspiró nuestro lema: el dicho inglés <em lang='en'>the devil is in the details</em>, que une el nombre con nuestros valores.",
      "values.title": "Nuestros valores",
      "about.val1": "<strong>En los Detalles</strong> Cada decisión tiene un motivo, del largo de un salto al ritmo de una animación.",
      "about.val2": "<strong>Juegos que Marcan</strong> Queremos que nos recuerden después de los créditos.",
      "about.val3": "<strong>Sello de Calidad</strong> Ser un referente entre los estudios de Brasil y una marca en la que jugadores y socios confían.",
      "event.bgs.text": "El público de Brasil Game Show jugó a Entrelinhas en el stand del SENAC.",
      "event.bgs.alt": "Visitantes jugando a Entrelinhas en el stand del SENAC, BGS 2026",
      "team.fabio.role": "Fundador\nDirector creativo\nLead programmer",
      "team.ani.role": "Lead artist\nPersonajes",
      "reach.title": "Contacto y prensa",
      "contact.general.label": "General",
      "contact.general.hint": "Dudas, invitaciones y otros asuntos.",
      "contact.biz.label": "Alianzas y negocios",
      "contact.biz.hint": "Publishers, inversores y colaboraciones B2B.",
      "press.title": "Prensa",
      "contact.press.hint": "Periodistas, creadores de contenido y curadores de tiendas.",
      "footer.location": "São Paulo, Brasil",
    },
    zh: {
      "meta.title": "Devil's Club | 巴西圣保罗游戏工作室",
      "meta.description": "Devil's Club：来自圣保罗的独立游戏工作室。在细节中打磨，只为被记住的游戏。The devil is in the details.",
      "aria.logo": "Devil's Club: 首页",
      "aria.nav": "主导航",
      "aria.menuOpen": "打开菜单",
      "aria.menuClose": "关闭菜单",
      "aria.close": "关闭",
      "aria.lang": "选择语言",
      "nav.products": "游戏",
      "nav.about": "关于我们",
      "nav.events": "活动",
      "nav.contact": "联系",
      "hero.ctaGames": "我们的游戏",
      "games.title": "游戏",
      "game.mel.desc":
        "失去工作、机械臂受损的 Conor，遇见了一家濒临倒闭的维修店，和它神秘的店主 Nano。",
      "game.mel.trailer": "预告片",
      "game.mel.trailerAria": "观看 My Eternal Lily 预告片",
      "game.mel.cta": "在 itch.io 游玩",
      "game.ent.desc":
        "巴西，1972 年。把抵抗组织的密信藏进都市传说的新闻标题里。",
      "game.ent.jam": "2026 年 SENAC 游戏 jam 冠军，主题为巴西神话。曾在 Brasil Game Show 2026 展出。",
      "game.ent.credits": "与 Daniela Marochitte Graciani、Bianca Alves 和 Ani Kaori 共同制作。",
      "game.ent.cta": "在 itch.io 游玩",
      "game.pbs.desc":
        "一款可爱又快节奏的 3D 平台跳跃游戏，讲述一只企鹅努力赢得心上人的故事。",
      "game.pbs.release": "2027 年年中登陆 Steam、Android 和 iOS。",
      "game.pbs.trailer": "预告片",
      "game.pbs.cta": "游玩试玩版",
      "game.pbs.trailerAria": "观看 Pebbleshore 预告片",
      "about.tag": "关于我们",
      "about.p1": "Devil's Club 是一家位于巴西圣保罗的独立游戏工作室。名字来自创始人 Fabio Ferro 的昵称 Devil，也启发了我们的座右铭：英语谚语 <em lang='en'>the devil is in the details</em>，将名字与我们的价值观连在一起。",
      "values.title": "我们的价值观",
      "about.val1": "<strong>细节之中</strong> 每个选择都有理由，从一次跳跃的距离到一段动画的节奏。",
      "about.val2": "<strong>让人记住的游戏</strong> 我们希望在片尾字幕之后仍被记住。",
      "about.val3": "<strong>品质之印</strong> 成为巴西游戏工作室中的标杆，一个玩家和合作伙伴都信赖的品牌。",
      "event.bgs.text": "参观者在 Brasil Game Show 的 SENAC 展台试玩了 Entrelinhas。",
      "event.bgs.alt": "参观者在 SENAC 展台游玩 Entrelinhas，BGS 2026",
      "team.fabio.role": "创始人\n创意总监\n首席程序员",
      "team.ani.role": "首席美术\n角色",
      "reach.title": "联系与媒体",
      "contact.general.label": "综合",
      "contact.general.hint": "疑问、邀请及其他事宜。",
      "contact.biz.label": "合作与商务",
      "contact.biz.hint": "发行商、投资人与 B2B 合作。",
      "press.title": "媒体",
      "contact.press.hint": "记者、内容创作者与商店编辑。",
      "footer.location": "巴西圣保罗",
    },
    ja: {
      "meta.title": "Devil's Club | ブラジル・サンパウロのゲームスタジオ",
      "meta.description": "Devil's Club：サンパウロのインディーゲームスタジオ。細部にこだわり、記憶に残るゲームを。The devil is in the details.",
      "aria.logo": "Devil's Club: ホーム",
      "aria.nav": "メイン",
      "aria.menuOpen": "メニューを開く",
      "aria.menuClose": "メニューを閉じる",
      "aria.close": "閉じる",
      "aria.lang": "言語を選択",
      "nav.products": "ゲーム",
      "nav.about": "私たちについて",
      "nav.events": "イベント",
      "nav.contact": "お問い合わせ",
      "hero.ctaGames": "ゲーム一覧",
      "games.title": "ゲーム",
      "game.mel.desc":
        "仕事を失い、機械の腕も傷めた Conor は、倒産寸前の修理店と謎めいた店主 Nano に出会う。",
      "game.mel.trailer": "トレーラー",
      "game.mel.trailerAria": "My Eternal Lily のトレーラーを見る",
      "game.mel.cta": "itch.io でプレイ",
      "game.ent.desc":
        "1972年、ブラジル。都市伝説の見出しに、レジスタンスの伝言を隠せ。",
      "game.ent.jam": "2026年 SENACゲームジャム優勝。テーマは「ブラジルの神話」。Brasil Game Show 2026に出展。",
      "game.ent.credits": "Daniela Marochitte Graciani、Bianca Alves、Ani Kaori との共作。",
      "game.ent.cta": "itch.io でプレイ",
      "game.pbs.desc":
        "愛しい相手の心をつかもうとするペンギンの、かわいくてスピーディーな3Dプラットフォーマー。",
      "game.pbs.release": "2027年半ば、Steam・Android・iOSで発売予定。",
      "game.pbs.trailer": "トレーラー",
      "game.pbs.cta": "デモをプレイ",
      "game.pbs.trailerAria": "Pebbleshore のトレーラーを見る",
      "about.tag": "私たちについて",
      "about.p1": "Devil's Club はブラジル・サンパウロのインディーゲームスタジオです。名前は創設者 Fabio Ferro のニックネーム「Devil」に由来します。そこから生まれたモットーが、英語のことわざ <em lang='en'>the devil is in the details</em>。名前と私たちの価値観を結ぶ言葉です。",
      "values.title": "私たちの価値観",
      "about.val1": "<strong>細部にこそ</strong> ジャンプの距離からアニメーションのタイミングまで、すべての選択に理由があります。",
      "about.val2": "<strong>心に残るゲーム</strong> エンドロールの後も覚えていてもらいたい。",
      "about.val3": "<strong>品質の証</strong> ブラジルのスタジオの指標となり、プレイヤーとパートナーが信頼できるブランドになること。",
      "event.bgs.text": "Brasil Game ShowのSENACブースで、来場者がEntrelinhasをプレイしました。",
      "event.bgs.alt": "SENACのブースでEntrelinhasを遊ぶ来場者、BGS 2026",
      "team.fabio.role": "創設者\nクリエイティブディレクター\nリードプログラマー",
      "team.ani.role": "リードアーティスト\nキャラクター",
      "reach.title": "連絡先とプレス",
      "contact.general.label": "一般",
      "contact.general.hint": "質問、招待、その他の件。",
      "contact.biz.label": "パートナーシップとビジネス",
      "contact.biz.hint": "パブリッシャー、投資家、B2B コラボレーション。",
      "press.title": "プレス",
      "contact.press.hint": "ジャーナリスト、クリエイター、ストアのキュレーターの方へ。",
      "footer.location": "ブラジル・サンパウロ",
    },
    ...(window.I18N_LOCALES_EXTRA || {}),
  };

  function htmlLang(locale) {
    if (locale === "zh") return "zh-Hans";
    if (locale === "zh-TW") return "zh-Hant";
    return locale;
  }

  function normalizeLocale(raw) {
    if (!raw) return DEFAULT_LOCALE;
    const lower = raw.toLowerCase();
    if (lower.startsWith("pt")) return "pt-BR";
    if (lower.startsWith("en")) return "en";
    if (lower.startsWith("es")) return "es";
    if (lower.startsWith("fr")) return "fr";
    if (lower.startsWith("de")) return "de";
    if (lower.startsWith("it")) return "it";
    if (lower.startsWith("pl")) return "pl";
    if (lower.startsWith("ru")) return "ru";
    if (lower.startsWith("tr")) return "tr";
    if (lower.startsWith("ko")) return "ko";
    if (lower.startsWith("th")) return "th";
    if (lower === "zh-tw" || lower === "zh-hk" || lower === "zh-hant") return "zh-TW";
    if (lower.startsWith("zh")) return "zh";
    if (lower.startsWith("ja")) return "ja";
    return DEFAULT_LOCALE;
  }

  function detectLocale() {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored && SUPPORTED.includes(stored)) return stored;
    return normalizeLocale(navigator.language || navigator.userLanguage);
  }

  function t(locale, key) {
    const bundle = messages[locale] || messages[DEFAULT_LOCALE];
    return bundle[key] ?? messages[DEFAULT_LOCALE][key] ?? key;
  }

  let currentLocale = DEFAULT_LOCALE;

  function applyLocale(locale) {
    const resolved = SUPPORTED.includes(locale) ? locale : DEFAULT_LOCALE;
    currentLocale = resolved;
    document.documentElement.lang = htmlLang(resolved);

    document.title = t(resolved, "meta.title");

    const desc = document.querySelector('meta[name="description"]');
    if (desc) desc.setAttribute("content", t(resolved, "meta.description"));

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      el.textContent = t(resolved, key);
    });

    document.querySelectorAll("[data-i18n-html]").forEach((el) => {
      const key = el.getAttribute("data-i18n-html");
      el.innerHTML = t(resolved, key);
    });

    document.querySelectorAll("[data-i18n-attr]").forEach((el) => {
      const pairs = el.getAttribute("data-i18n-attr").split(";");
      pairs.forEach((pair) => {
        const [attr, key] = pair.split(":").map((s) => s.trim());
        if (attr && key) el.setAttribute(attr, t(resolved, key));
      });
    });

    document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
      const key = el.getAttribute("data-i18n-placeholder");
      el.setAttribute("placeholder", t(resolved, key));
    });

    syncLangDropdowns(resolved);

    localStorage.setItem(STORAGE_KEY, resolved);
    return resolved;
  }

  function syncLangDropdowns(locale) {
    const active = getLangOption(locale);

    document.querySelectorAll("[data-lang-dropdown]").forEach((dropdown) => {
      const codeEl = dropdown.querySelector(".lang-dropdown-code");
      if (codeEl) codeEl.textContent = active.code;
      const flagEl = dropdown.querySelector(".lang-dropdown-btn .lang-dropdown-flag");
      if (flagEl) flagEl.style.backgroundImage = `url(${FLAGS}/${active.flag}.svg)`;

      dropdown.querySelectorAll(".lang-dropdown-option").forEach((option) => {
        const selected = option.getAttribute("data-lang") === locale;
        option.setAttribute("aria-selected", String(selected));
      });
    });
  }

  function closeLangDropdown(dropdown) {
    const btn = dropdown.querySelector(".lang-dropdown-btn");
    const menu = dropdown.querySelector(".lang-dropdown-menu");
    dropdown.classList.remove("is-open");
    if (btn) btn.setAttribute("aria-expanded", "false");
    if (menu) menu.hidden = true;
  }

  function closeAllLangDropdowns(except) {
    document.querySelectorAll("[data-lang-dropdown].is-open").forEach((dropdown) => {
      if (dropdown !== except) closeLangDropdown(dropdown);
    });
  }

  function openLangDropdown(dropdown) {
    closeAllLangDropdowns(dropdown);
    const btn = dropdown.querySelector(".lang-dropdown-btn");
    const menu = dropdown.querySelector(".lang-dropdown-menu");
    dropdown.classList.add("is-open");
    if (btn) btn.setAttribute("aria-expanded", "true");
    if (menu) menu.hidden = false;
  }

  function buildLangMenus() {
    document.querySelectorAll("[data-lang-menu]").forEach((menu) => {
      menu.innerHTML = LANG_OPTIONS.map(
        ({ value, name, flag }, index) => `
        <li role="presentation" style="--i: ${index}">
          <button type="button" class="lang-dropdown-option" role="option" data-lang="${value}" lang="${value}" aria-selected="false">
            <span class="lang-dropdown-flag" style="background-image: url(${FLAGS}/${flag}.svg)" aria-hidden="true"></span>
            ${name}
          </button>
        </li>`
      ).join("");
    });
  }

  function initLangDropdowns() {
    document.querySelectorAll("[data-lang-dropdown]").forEach((dropdown) => {
      const btn = dropdown.querySelector(".lang-dropdown-btn");
      const menu = dropdown.querySelector(".lang-dropdown-menu");

      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        if (dropdown.classList.contains("is-open")) {
          closeLangDropdown(dropdown);
        } else {
          openLangDropdown(dropdown);
        }
      });

      menu.querySelectorAll(".lang-dropdown-option").forEach((option) => {
        option.addEventListener("click", () => {
          const locale = option.getAttribute("data-lang");
          if (locale) applyLocale(locale);
          closeLangDropdown(dropdown);
        });
      });
    });

    document.addEventListener("click", () => {
      closeAllLangDropdowns();
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") closeAllLangDropdowns();
    });
  }

  function init() {
    buildLangMenus();
    const locale = detectLocale();
    applyLocale(locale);
    initLangDropdowns();
  }

  return {
    init,
    applyLocale,
    t: (key) => t(currentLocale, key),
    getLocale: () => currentLocale,
    SUPPORTED,
    DEFAULT_LOCALE,
  };
})();
