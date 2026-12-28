import type { FlagCode } from "@/components/ui/flags";
import type { Locale } from "@/i18n/routing";
import { mailbox } from "./email";
import type { Text, WorkflowStep } from "./types";

export const site = {
  name: "Ákos Kappel",
  title: "Ing.",
  phone: "+421 918 727 886",
  headline: "Full-Stack Software Engineer",
  /** The main stack, shown under the headline. */
  stack: ["TypeScript", "React", "TanStack", "Tailwind CSS", "Node.js", "Python", "PostgreSQL"],
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://akoskappel.dev",
  get email() {
    return mailbox.address;
  },
  repository: "https://github.com/AkosKappel/portfolio",
  location: {
    en: "Bratislava, Slovakia",
    sk: "Bratislava, Slovensko",
    de: "Bratislava, Slowakei",
    cs: "Bratislava, Slovensko",
    hu: "Pozsony, Szlovákia",
  } satisfies Text,
  /** Keep the years in step with `experienceYears` (tested). */
  intro: {
    en: "I build web and mobile products, from the first plan to production. My 3+ years of experience cover React and TypeScript frontends, backends in Node.js, Python and Kotlin, and Kotlin Multiplatform apps for Android and iOS. I like interfaces that are fast and accessible, and code that is easy to change. AI coding agents help me deliver faster: I plan the work and review every change.",
    sk: "Vyvíjam webové a mobilné produkty, od prvého plánu až po produkciu. Za viac ako 3 roky praxe som pracoval na frontendoch v Reacte a TypeScripte, backendoch v Node.js, Pythone a Kotline a na aplikáciách pre Android a iOS v Kotlin Multiplatform. Mám rád rozhrania, ktoré sú rýchle a prístupné, a kód, ktorý sa ľahko mení. S AI agentmi dodávam rýchlejšie: prácu naplánujem a každú zmenu skontrolujem.",
    de: "Ich entwickle Web- und Mobile-Produkte, vom ersten Plan bis in die Produktion. In über 3 Jahren Berufserfahrung habe ich an Frontends mit React und TypeScript, Backends mit Node.js, Python und Kotlin sowie an Android- und iOS-Apps mit Kotlin Multiplatform gearbeitet. Ich mag Oberflächen, die schnell und barrierefrei sind, und Code, der sich leicht ändern lässt. Mit KI-Coding-Agenten liefere ich schneller: Ich plane die Arbeit und prüfe jede Änderung.",
    cs: "Vyvíjím webové a mobilní produkty, od prvního plánu až po produkci. Za více než 3 roky praxe jsem pracoval na frontendech v Reactu a TypeScriptu, backendech v Node.js, Pythonu a Kotlinu a na aplikacích pro Android a iOS v Kotlin Multiplatform. Mám rád rozhraní, která jsou rychlá a přístupná, a kód, který se snadno mění. S AI agenty dodávám rychleji: práci naplánuji a každou změnu zkontroluji.",
    hu: "Webes és mobilos termékeket fejlesztek, az első tervtől az éles üzemig. Több mint 3 év alatt React és TypeScript frontendeken, Node.js, Python és Kotlin backendeken, valamint Kotlin Multiplatformban írt Android- és iOS-alkalmazásokon dolgoztam. Szeretem a gyors és akadálymentes felületeket és a könnyen módosítható kódot. Az AI kódoló ágensekkel gyorsabban szállítok: a munkát én tervezem meg, és minden változtatást átnézek.",
  } satisfies Text,
  /** For search results, which cut off after about 160 characters. */
  metaDescription: {
    en: "Full-stack software engineer in Bratislava. I build web and mobile products with React, TypeScript, Node.js, Python and Kotlin. Projects, experience and CV.",
    sk: "Full-stack vývojár z Bratislavy. Vyvíjam webové a mobilné produkty v Reacte, TypeScripte, Node.js, Pythone a Kotline. Projekty, skúsenosti a životopis.",
    de: "Full-Stack-Entwickler in Bratislava für Web- und Mobile-Produkte mit React, TypeScript, Node.js, Python und Kotlin. Projekte, Berufserfahrung und Lebenslauf.",
    cs: "Full-stack vývojář z Bratislavy. Vyvíjím webové a mobilní produkty v Reactu, TypeScriptu, Node.js, Pythonu a Kotlinu. Projekty, zkušenosti a životopis.",
    hu: "Full-stack fejlesztő Pozsonyból. Webes és mobilos termékek Reacttal, TypeScripttel, Node.js-szel, Pythonnal és Kotlinnal. Projektek, tapasztalat, önéletrajz.",
  } satisfies Text,
  timezone: {
    en: "CET (UTC+1)",
    sk: "SEČ (UTC+1)",
    de: "MEZ (UTC+1)",
    cs: "SEČ (UTC+1)",
    hu: "CET (UTC+1)",
  } satisfies Text,
  /** The stages shown on the home page, each one done with AI coding agents. */
  workflow: [
    {
      id: "define",
      title: { en: "Define", sk: "Zadanie", de: "Definieren", cs: "Zadání", hu: "Meghatározás" },
      text: {
        en: "Understand the problem and agree on what to build and how we will know it works.",
        sk: "Pochopiť problém a dohodnúť sa, čo postaviť a podľa čoho spoznáme, že to funguje.",
        de: "Das Problem verstehen und festlegen, was gebaut wird und woran wir erkennen, dass es funktioniert.",
        cs: "Pochopit problém a domluvit se, co postavit a podle čeho poznáme, že to funguje.",
        hu: "Megérteni a problémát, és megegyezni, mit készítünk, és miből látjuk majd, hogy működik.",
      },
    },
    {
      id: "plan",
      title: { en: "Plan", sk: "Plánovanie", de: "Planen", cs: "Plánování", hu: "Tervezés" },
      text: {
        en: "Split the work into small tasks and sketch the architecture.",
        sk: "Rozdeliť prácu na malé úlohy a navrhnúť architektúru.",
        de: "Die Arbeit in kleine Aufgaben aufteilen und die Architektur skizzieren.",
        cs: "Rozdělit práci na malé úkoly a navrhnout architekturu.",
        hu: "A munkát kis feladatokra bontani, és felvázolni az architektúrát.",
      },
    },
    {
      id: "build",
      title: { en: "Build", sk: "Vývoj", de: "Entwickeln", cs: "Vývoj", hu: "Fejlesztés" },
      text: {
        en: "Frontend, backend and database, with types checked from end to end.",
        sk: "Frontend, backend aj databáza, s typmi kontrolovanými od začiatku do konca.",
        de: "Frontend, Backend und Datenbank, mit durchgehend geprüften Typen.",
        cs: "Frontend, backend i databáze, s typy kontrolovanými od začátku do konce.",
        hu: "Frontend, backend és adatbázis, végig ellenőrzött típusokkal.",
      },
    },
    {
      id: "test",
      title: { en: "Test", sk: "Testovanie", de: "Testen", cs: "Testování", hu: "Tesztelés" },
      text: {
        en: "Unit, integration and end-to-end tests, plus accessibility checks.",
        sk: "Unit, integračné a end-to-end testy, plus kontrola prístupnosti.",
        de: "Unit-, Integrations- und End-to-End-Tests sowie Prüfungen der Barrierefreiheit.",
        cs: "Unit, integrační a end-to-end testy a k tomu kontrola přístupnosti.",
        hu: "Unit-, integrációs és end-to-end tesztek, valamint akadálymentességi ellenőrzés.",
      },
    },
    {
      id: "ship",
      title: { en: "Ship", sk: "Nasadenie", de: "Ausliefern", cs: "Nasazení", hu: "Élesítés" },
      text: {
        en: "Containers, CI/CD pipelines and deployments to the cloud or my own server.",
        sk: "Kontajnery, CI/CD pipeline a nasadenie do cloudu alebo na vlastný server.",
        de: "Container, CI/CD-Pipelines und Deployments in die Cloud oder auf meinen eigenen Server.",
        cs: "Kontejnery, CI/CD pipeline a nasazení do cloudu nebo na vlastní server.",
        hu: "Konténerek, CI/CD pipeline-ok és telepítés a felhőbe vagy a saját szerveremre.",
      },
    },
    {
      id: "run",
      title: { en: "Run", sk: "Prevádzka", de: "Betreiben", cs: "Provoz", hu: "Üzemeltetés" },
      text: {
        en: "Monitoring, updates and the next round of improvements.",
        sk: "Monitorovanie, aktualizácie a ďalšie vylepšenia.",
        de: "Monitoring, Updates und die nächste Runde an Verbesserungen.",
        cs: "Monitorování, aktualizace a další vylepšení.",
        hu: "Monitorozás, frissítések és a következő fejlesztési kör.",
      },
    },
  ] satisfies WorkflowStep[],
  about: [
    {
      id: "how-i-work",
      title: {
        en: "How I work",
        sk: "Ako pracujem",
        de: "Wie ich arbeite",
        cs: "Jak pracuji",
        hu: "Hogyan dolgozom",
      },
      paragraphs: [
        {
          en: "I work across the whole stack, from the database to the interface people use. Before I write code, I want to understand the problem and sketch a solution, and I leave tests behind so the next change is safe. I take my own projects from the first idea to deployment alone, and at work I share reviews, decisions and knowledge with my team.",
          sk: "Pracujem naprieč celým stackom, od databázy až po rozhranie, ktoré ľudia používajú. Skôr než začnem programovať, chcem pochopiť problém a načrtnúť riešenie, a nechávam po sebe testy, aby bola ďalšia zmena bezpečná. Vlastné projekty dotiahnem sám od prvého nápadu po nasadenie a v práci zdieľam s tímom code review, rozhodnutia aj vedomosti.",
          de: "Ich arbeite über den gesamten Stack, von der Datenbank bis zur Oberfläche, die Menschen nutzen. Bevor ich Code schreibe, will ich das Problem verstehen und eine Lösung skizzieren, und ich hinterlasse Tests, damit die nächste Änderung sicher ist. Eigene Projekte bringe ich allein von der ersten Idee bis zum Deployment, und im Beruf teile ich Code-Reviews, Entscheidungen und Wissen mit meinem Team.",
          cs: "Pracuji napříč celým stackem, od databáze až po rozhraní, které lidé používají. Než začnu programovat, chci pochopit problém a načrtnout řešení, a nechávám po sobě testy, aby byla další změna bezpečná. Vlastní projekty dotáhnu sám od prvního nápadu po nasazení a v práci sdílím s týmem code review, rozhodnutí i znalosti.",
          hu: "A teljes stacken dolgozom, az adatbázistól a felületig, amelyet az emberek használnak. Mielőtt kódot írok, meg akarom érteni a problémát és felvázolni egy megoldást, és teszteket hagyok magam után, hogy a következő változtatás biztonságos legyen. A saját projektjeimet egyedül viszem végig az első ötlettől a telepítésig, a munkahelyemen pedig a csapattal közösen nézzük át a kódot, hozzuk a döntéseket és osztjuk meg a tudást.",
        },
        {
          en: "AI coding agents make me much faster. I plan the work, build it with their help and review every change the way I would review a colleague's code. I use Claude Code and Codex, with agents, skills and MCP servers.",
          sk: "AI agenti na programovanie ma výrazne zrýchľujú. Prácu naplánujem, s ich pomocou ju vytvorím a každú zmenu skontrolujem tak, ako by som kontroloval kód kolegu. Používam Claude Code a Codex s agentmi, skills a MCP servermi.",
          de: "KI-Coding-Agenten machen mich deutlich schneller. Ich plane die Arbeit, setze sie mit ihrer Hilfe um und prüfe jede Änderung so, wie ich den Code eines Kollegen prüfen würde. Ich nutze Claude Code und Codex mit Agenten, Skills und MCP-Servern.",
          cs: "AI agenti na programování mě výrazně zrychlují. Práci naplánuji, s jejich pomocí ji vytvořím a každou změnu zkontroluji tak, jak bych kontroloval kód kolegy. Používám Claude Code a Codex s agenty, skills a MCP servery.",
          hu: "Az AI kódoló ágensek jóval gyorsabbá tesznek. Megtervezem a munkát, a segítségükkel elkészítem, és minden változtatást úgy nézek át, ahogy egy kolléga kódját nézném át. A Claude Code-ot és a Codexet használom ágensekkel, skillekkel és MCP-szerverekkel.",
        },
      ],
    },
    {
      id: "what-i-enjoy",
      title: {
        en: "What I enjoy",
        sk: "Čo ma baví",
        de: "Was mir Spaß macht",
        cs: "Co mě baví",
        hu: "Amit szeretek",
      },
      paragraphs: [
        {
          en: "The details users feel without noticing them: a page that loads faster than expected, search that understands a typo, a transition that shows where you came from, a form that works with the keyboard, an app that keeps working offline.",
          sk: "Detaily, ktoré používatelia cítia, aj keď si ich nevšimnú: stránka, ktorá sa načíta rýchlejšie, než čakali, vyhľadávanie, ktoré rozumie preklepu, prechod, ktorý ukáže, odkiaľ prišli, formulár, ktorý funguje s klávesnicou, aplikácia, ktorá funguje aj offline.",
          de: "Die Details, die Nutzer spüren, ohne sie zu bemerken: eine Seite, die schneller lädt als erwartet, eine Suche, die einen Tippfehler versteht, ein Übergang, der zeigt, woher man kommt, ein Formular, das mit der Tastatur funktioniert, eine App, die auch offline weiterläuft.",
          cs: "Detaily, které uživatelé cítí, i když si jich nevšimnou: stránka, která se načte rychleji, než čekali, vyhledávání, které rozumí překlepu, přechod, který ukáže, odkud přišli, formulář, který funguje s klávesnicí, aplikace, která funguje i offline.",
          hu: "Azok a részletek, amelyeket a felhasználók éreznek, még ha észre sem veszik őket: egy oldal, amely gyorsabban betölt, mint várták, egy keresés, amely megérti az elírást, egy átmenet, amely megmutatja, honnan jöttek, egy űrlap, amely billentyűzettel is működik, egy alkalmazás, amely offline is működik.",
        },
        {
          en: "I also like the work behind it: finding why a page is slow, putting an app into a container and onto a server, and making accessibility and SEO part of the build instead of an afterthought.",
          sk: "Baví ma aj práca za tým: zistiť, prečo je stránka pomalá, zabaliť aplikáciu do kontajnera a nasadiť ju na server, a robiť prístupnosť a SEO súčasťou vývoja, nie dodatočnou úlohou.",
          de: "Mir gefällt auch die Arbeit dahinter: herausfinden, warum eine Seite langsam ist, eine App in einen Container packen und auf einen Server bringen, und Barrierefreiheit und SEO von Anfang an mitdenken statt nachträglich.",
          cs: "Baví mě i práce za tím: zjistit, proč je stránka pomalá, zabalit aplikaci do kontejneru a nasadit ji na server, a dělat z přístupnosti a SEO součást vývoje, ne dodatečný úkol.",
          hu: "A mögötte lévő munkát is szeretem: kideríteni, miért lassú egy oldal, konténerbe csomagolni és szerverre telepíteni egy alkalmazást, és az akadálymentességet és a SEO-t a fejlesztés részévé tenni, nem utólagos feladattá.",
        },
      ],
    },
    {
      id: "how-i-got-here",
      title: {
        en: "How I got here",
        sk: "Ako som sa sem dostal",
        de: "Mein Weg hierher",
        cs: "Jak jsem se sem dostal",
        hu: "Hogyan jutottam ide",
      },
      paragraphs: [
        {
          en: "I studied computer science at the Faculty of Informatics and Information Technologies in Bratislava and then intelligent software systems, where my master's thesis used neural networks to help detect glaucoma in eye images.",
          sk: "Študoval som informatiku na Fakulte informatiky a informačných technológií v Bratislave a potom inteligentné softvérové systémy, kde som v diplomovej práci použil neurónové siete na pomoc pri odhaľovaní glaukómu na snímkach oka.",
          de: "Ich habe Informatik an der Fakultät für Informatik und Informationstechnologien in Bratislava studiert und danach Intelligente Softwaresysteme. In meiner Masterarbeit habe ich neuronale Netze eingesetzt, um Glaukom auf Augenaufnahmen besser zu erkennen.",
          cs: "Studoval jsem informatiku na Fakultě informatiky a informačních technologií v Bratislavě a potom inteligentní softwarové systémy, kde jsem v diplomové práci použil neuronové sítě jako pomoc při odhalování glaukomu na snímcích oka.",
          hu: "Informatikát tanultam a pozsonyi Informatikai és Információtechnológiai Karon, majd intelligens szoftverrendszereket, ahol a diplomamunkámban neurális hálókat használtam a glaukóma felismerésének segítésére szemfelvételeken.",
        },
        {
          en: "My first job was in Python, building data pipelines for a large e-shop, where I also learned Ruby for an automation task. Then I built a REST API and React app as a full-stack developer, and at IGT Systems I learned Elixir and Kotlin Multiplatform for new projects. Picking up a new stack when a project needs it has become a normal part of my work.",
          sk: "Prvá práca bola v Pythone, dátové pipeline pre veľký e-shop, kde som sa kvôli automatizácii naučil aj Ruby. Potom som ako full-stack vývojár robil REST API a aplikáciu v Reacte a v IGT Systems som sa pre nové projekty naučil Elixir a Kotlin Multiplatform. Naučiť sa nový stack, keď ho projekt potrebuje, je pre mňa bežná súčasť práce.",
          de: "Mein erster Job war in Python: Datenpipelines für einen großen Onlineshop, wo ich für eine Automatisierungsaufgabe auch Ruby gelernt habe. Danach habe ich als Full-Stack-Entwickler eine REST-API und eine React-App gebaut, und bei IGT Systems habe ich für neue Projekte Elixir und Kotlin Multiplatform gelernt. Einen neuen Stack zu lernen, wenn ein Projekt ihn braucht, ist für mich ein normaler Teil der Arbeit geworden.",
          cs: "První práce byla v Pythonu, datové pipeline pro velký e-shop, kde jsem se kvůli automatizaci naučil i Ruby. Potom jsem jako full-stack vývojář dělal REST API a aplikaci v Reactu a v IGT Systems jsem se pro nové projekty naučil Elixir a Kotlin Multiplatform. Naučit se nový stack, když ho projekt potřebuje, je pro mě běžná součást práce.",
          hu: "Az első munkahelyemen Pythonban dolgoztam, adatpipeline-okat építettem egy nagy webáruháznak, ahol egy automatizálási feladat miatt a Rubyt is megtanultam. Utána full-stack fejlesztőként REST API-t és React alkalmazást készítettem, az IGT Systemsnél pedig új projektekhez megtanultam az Elixirt és a Kotlin Multiplatformot. Új stacket tanulni, amikor egy projektnek szüksége van rá, a munkám természetes része lett.",
        },
      ],
    },
    {
      id: "outside-work",
      title: {
        en: "Outside work",
        sk: "Mimo práce",
        de: "Außerhalb der Arbeit",
        cs: "Mimo práci",
        hu: "Munkán kívül",
      },
      paragraphs: [
        {
          en: "Technology interests me outside work too. I run demos of my projects on my own home server, and every December I solve Advent of Code, each year in a different programming language. Lately I have started building small gadgets for fun, to learn more about hardware. Raspberry Pi and 3D printing attract me most.",
          sk: "Technika ma baví aj mimo práce. Na vlastnom domácom serveri mi bežia demá projektov a každý december riešim Advent of Code, každý rok v inom programovacom jazyku. Nedávno som si pre zábavu začal stavať malé zariadenia, aby som lepšie spoznal hardvér. Najviac ma lákajú Raspberry Pi a 3D tlač.",
          de: "Technik begeistert mich auch außerhalb des Jobs. Auf meinem eigenen Heimserver betreibe ich Demos meiner Projekte, und jeden Dezember löse ich Advent of Code, jedes Jahr in einer anderen Programmiersprache. Seit Kurzem baue ich zum Spaß kleine Geräte, um mehr über Hardware zu lernen. Am meisten reizen mich Raspberry Pi und 3D-Druck.",
          cs: "Technika mě baví i mimo práci. Na vlastním domácím serveru mi běží dema projektů a každý prosinec řeším Advent of Code, každý rok v jiném programovacím jazyce. Nedávno jsem si pro zábavu začal stavět malá zařízení, abych lépe poznal hardware. Nejvíc mě lákají Raspberry Pi a 3D tisk.",
          hu: "A technika a munkán kívül is érdekel. Saját otthoni szerveren futtatok demókat a projektjeimből, és minden decemberben megoldom az Advent of Code feladatait, minden évben más programozási nyelven. Mostanában szórakozásból kis eszközöket kezdtem építeni, hogy jobban megismerjem a hardvert. Leginkább a Raspberry Pi és a 3D nyomtatás vonz.",
        },
        {
          en: "I like to stay active, whether it is football, climbing or another sport. I also love travelling: seeing places I have not been to yet and how people live there. On the side, I am learning Spanish, just for the joy of it.",
          sk: "Rád sa hýbem, či už pri futbale, lezení alebo inom športe. Rád aj cestujem: objavujem miesta, kde som ešte nebol, a spoznávam, ako tam ľudia žijú. Popritom sa učím po španielsky, len tak pre radosť.",
          de: "Ich bewege mich gern, ob beim Fußball, beim Klettern oder bei einem anderen Sport. Außerdem reise ich sehr gern: Ich entdecke Orte, an denen ich noch nicht war, und sehe, wie die Menschen dort leben. Nebenbei lerne ich Spanisch, einfach aus Freude daran.",
          cs: "Rád se hýbu, ať už u fotbalu, lezení nebo jiného sportu. Rád také cestuji: objevuji místa, kde jsem ještě nebyl, a poznávám, jak tam lidé žijí. Vedle toho se učím španělsky, jen tak pro radost.",
          hu: "Szeretek aktív maradni, legyen szó fociról, mászásról vagy más sportról. Utazni is nagyon szeretek: olyan helyeket látni, ahol még nem jártam, és megnézni, hogyan élnek ott az emberek. Mellette spanyolul tanulok, csak úgy, kedvtelésből.",
        },
      ],
    },
  ] satisfies { id: string; title: Text; paragraphs: Text[] }[],
  availability: {
    en: "Open to remote roles anywhere, hybrid roles in the EU and relocation.",
    sk: "Otvorený pracovným ponukám na diaľku odkiaľkoľvek, hybridne v rámci EÚ aj relokácii.",
    de: "Offen für Remote-Stellen weltweit, hybride Stellen in der EU und einen Umzug.",
    cs: "Otevřený pracovním nabídkám na dálku odkudkoli, hybridně v rámci EU i relokaci.",
    hu: "Nyitott vagyok távmunkára bárhonnan, hibrid munkára az EU-n belül és költözésre is.",
  } satisfies Text,
  links: {
    github: "https://github.com/AkosKappel",
    gitlab: "https://gitlab.com/AkosKappel",
    linkedin: "https://www.linkedin.com/in/akos-kappel",
    buyMeACoffee: "https://buymeacoffee.com/akoskappel",
    status: "https://stats.uptimerobot.com/ij6rbxvfcb",
  },
  /** PDFs and their page images, both built by `scripts/build-cv.sh`. */
  cv: [
    { locale: "en", href: "/CV_Akos_Kappel_(EN).pdf", pages: ["/images/cv/cv-en-1.webp"] },
    { locale: "sk", href: "/CV_Akos_Kappel_(SK).pdf", pages: ["/images/cv/cv-sk-1.webp"] },
  ] satisfies { locale: Locale; href: string; pages: string[] }[],
  languages: [
    {
      flag: "sk",
      name: { en: "Slovak", sk: "Slovenčina", de: "Slowakisch", cs: "Slovenština", hu: "Szlovák" },
      level: {
        en: "Native",
        sk: "Rodný jazyk",
        de: "Muttersprache",
        cs: "Rodný jazyk",
        hu: "Anyanyelv",
      },
    },
    {
      flag: "hu",
      name: { en: "Hungarian", sk: "Maďarčina", de: "Ungarisch", cs: "Maďarština", hu: "Magyar" },
      level: { en: "Fluent", sk: "Plynulo", de: "Fließend", cs: "Plynule", hu: "Folyékony" },
      cefr: "C2",
    },
    {
      flag: "en",
      name: { en: "English", sk: "Angličtina", de: "Englisch", cs: "Angličtina", hu: "Angol" },
      level: {
        en: "Advanced",
        sk: "Pokročilý",
        de: "Fortgeschritten",
        cs: "Pokročilý",
        hu: "Haladó",
      },
      cefr: "C1",
    },
    {
      flag: "de",
      name: { en: "German", sk: "Nemčina", de: "Deutsch", cs: "Němčina", hu: "Német" },
      level: { en: "Basic", sk: "Základy", de: "Grundkenntnisse", cs: "Základy", hu: "Alapszint" },
      cefr: "A2",
    },
  ] satisfies { flag: FlagCode; name: Text; level: Text; cefr?: string }[],
} as const;
