import { jobs } from "./experience";
import type { CaseStudy, Job, WorkItem } from "./types";

/**
 * Detail pages for work projects. They describe the problem, my part and the approach in my own
 * words, without internal names, code or screenshots the employer has not cleared.
 */
export const caseStudies: CaseStudy[] = [
  {
    id: "core3",
    summary: {
      en: "Business platform with nine modules, from project management to a warehouse. I started the ticketing and HR modules, work mainly on project management and build features across the platform.",
      sk: "Firemná platforma s deviatimi modulmi, od projektového riadenia po sklad. Založil som moduly ticketingu a HR, hlavne pracujem na projektovom riadení a robím funkcie naprieč celou platformou.",
      de: "Unternehmensplattform mit neun Modulen, vom Projektmanagement bis zum Lager. Ich habe die Module Ticketing und HR begonnen, arbeite vor allem am Projektmanagement und baue Funktionen in der ganzen Plattform.",
      cs: "Firemní platforma s devíti moduly, od projektového řízení po sklad. Založil jsem moduly ticketingu a HR, hlavně pracuji na projektovém řízení a dělám funkce napříč celou platformou.",
      hu: "Üzleti platform kilenc modullal, a projektmenedzsmenttől a raktárig. Én indítottam a ticketing és a HR modult, főleg a projektmenedzsmenten dolgozom, és az egész platformon készítek funkciókat.",
    },
    description: [
      {
        en: "Core3 is a modular business platform built with Elixir and Phoenix LiveView. Its modules cover project management, ticketing, HR, attendance, finance, CRM, employee benefits, planning and a warehouse, on a shared core with settings, search and permissions. I work on it in a team of 8 developers.",
        sk: "Core3 je modulárna firemná platforma postavená na Elixire a Phoenix LiveView. Jej moduly pokrývajú projektové riadenie, ticketing, HR, dochádzku, financie, CRM, zamestnanecké benefity, plánovanie a sklad, nad spoločným jadrom s nastaveniami, vyhľadávaním a oprávneniami. Pracujem na nej v tíme 8 vývojárov.",
        de: "Core3 ist eine modulare Unternehmensplattform auf Basis von Elixir und Phoenix LiveView. Ihre Module decken Projektmanagement, Ticketing, HR, Anwesenheit, Finanzen, CRM, Mitarbeiterbenefits, Planung und ein Lager ab, auf einem gemeinsamen Kern mit Einstellungen, Suche und Berechtigungen. Ich arbeite daran in einem Team von 8 Entwicklern.",
        cs: "Core3 je modulární firemní platforma postavená na Elixiru a Phoenix LiveView. Její moduly pokrývají projektové řízení, ticketing, HR, docházku, finance, CRM, zaměstnanecké benefity, plánování a sklad, nad společným jádrem s nastaveními, vyhledáváním a oprávněními. Pracuji na ní v týmu 8 vývojářů.",
        hu: "A Core3 egy moduláris üzleti platform Elixirben és Phoenix LiveView-ban. A moduljai lefedik a projektmenedzsmentet, a ticketinget, a HR-t, a jelenlétet, a pénzügyeket, a CRM-et, a munkavállalói juttatásokat, a tervezést és a raktárt, egy közös magra építve beállításokkal, kereséssel és jogosultságokkal. Egy 8 fős fejlesztőcsapatban dolgozom rajta.",
      },
      {
        en: "I joined in February 2025 as an Elixir developer and have worked in every module since. I started the ticketing and HR modules from scratch, project management is my main area, and I also build features for attendance, finance, CRM and the shared core.",
        sk: "Nastúpil som vo februári 2025 ako vývojár v Elixire a odvtedy som pracoval vo všetkých moduloch. Moduly ticketingu a HR som založil od nuly, mojou hlavnou oblasťou je projektové riadenie a robím aj funkcie pre dochádzku, financie, CRM a spoločné jadro.",
        de: "Ich bin im Februar 2025 als Elixir-Entwickler eingestiegen und habe seitdem in allen Modulen gearbeitet. Die Module Ticketing und HR habe ich von Grund auf begonnen, das Projektmanagement ist mein Hauptbereich, und ich baue auch Funktionen für Anwesenheit, Finanzen, CRM und den gemeinsamen Kern.",
        cs: "Nastoupil jsem v únoru 2025 jako vývojář v Elixiru a od té doby jsem pracoval ve všech modulech. Moduly ticketingu a HR jsem založil od nuly, mou hlavní oblastí je projektové řízení a dělám i funkce pro docházku, finance, CRM a společné jádro.",
        hu: "2025 februárjában kezdtem Elixir-fejlesztőként, és azóta minden modulban dolgoztam. A ticketing és a HR modult a nulláról indítottam, a fő területem a projektmenedzsment, és a jelenléthez, a pénzügyekhez, a CRM-hez és a közös maghoz is készítek funkciókat.",
      },
    ],
    facts: [
      {
        en: "Since February 2025",
        sk: "Od februára 2025",
        de: "Seit Februar 2025",
        cs: "Od února 2025",
        hu: "2025 februárja óta",
      },
      { en: "9 modules", sk: "9 modulov", de: "9 Module", cs: "9 modulů", hu: "9 modul" },
      { en: "Team of 8", sk: "Tím 8 ľudí", de: "Team von 8", cs: "Tým 8 lidí", hu: "8 fős csapat" },
      {
        en: "Started 2 modules",
        sk: "Založil 2 moduly",
        de: "2 Module begonnen",
        cs: "Založil 2 moduly",
        hu: "2 modult indítottam",
      },
    ],
    contributions: [
      {
        en: "Project management, my main area, where I am the second largest contributor: kanban boards with drag and drop and status rules, task permissions for creators, assignees and project leads, Scrum and Waterfall workflows, the task detail drawer, project spaces and activity feeds",
        sk: "Projektové riadenie, moja hlavná oblasť, kde som druhý najväčší prispievateľ: kanban tabule s drag and drop a pravidlami stavov, oprávnenia úloh pre autorov, riešiteľov a vedúcich projektov, workflow Scrum a Waterfall, detail úlohy, projektové priestory a prehľady aktivít",
        de: "Projektmanagement, mein Hauptbereich, in dem ich der zweitgrößte Beitragende bin: Kanban-Boards mit Drag and Drop und Statusregeln, Aufgabenrechte für Ersteller, Zuständige und Projektleiter, Scrum- und Wasserfall-Abläufe, die Aufgabendetails, Projektbereiche und Aktivitätsfeeds",
        cs: "Projektové řízení, moje hlavní oblast, kde jsem druhý největší přispěvatel: kanban tabule s drag and drop a pravidly stavů, oprávnění úkolů pro autory, řešitele a vedoucí projektů, workflow Scrum a Waterfall, detail úkolu, projektové prostory a přehledy aktivit",
        hu: "Projektmenedzsment, a fő területem, ahol a második legtöbbet hozzájáruló fejlesztő vagyok: kanban táblák drag and droppal és státuszszabályokkal, feladatjogosultságok a létrehozónak, a felelősnek és a projektvezetőnek, Scrum és Waterfall munkafolyamatok, a feladat részletei, projektterek és aktivitásfolyamok",
      },
      {
        en: "Ticketing, which I started and where I wrote the largest share: ticket types and statuses, the service desk, a form for new tickets, assignment, a watchlist and rich-text comments that update live",
        sk: "Ticketing, ktorý som založil a kde som napísal najväčšiu časť: typy a stavy tiketov, zákaznícka podpora, formulár na nové tikety, priraďovanie, sledovanie a komentáre s formátovaným textom, ktoré sa aktualizujú naživo",
        de: "Ticketing, das ich begonnen und zum größten Teil geschrieben habe: Ticket-Typen und Status, der Service Desk, ein Formular für neue Tickets, die Zuweisung, eine Beobachtungsliste und Rich-Text-Kommentare, die sich live aktualisieren",
        cs: "Ticketing, který jsem založil a kde jsem napsal největší část: typy a stavy tiketů, zákaznická podpora, formulář pro nové tikety, přiřazování, sledování a komentáře s formátovaným textem, které se aktualizují živě",
        hu: "Ticketing, amelyet én indítottam és amelynek a legnagyobb részét én írtam: jegytípusok és státuszok, az ügyfélszolgálat, űrlap új jegyekhez, hozzárendelés, figyelőlista és élőben frissülő, formázott szöveges kommentek",
      },
      {
        en: "HR, which I also started, as the second largest contributor: payroll and time sheet approvals with steps you can go back to, employee funds created from approved payroll, contract validation and end-to-end tests for the approvals",
        sk: "HR, ktoré som tiež založil, ako druhý najväčší prispievateľ: schvaľovanie miezd a výkazov s krokmi, ku ktorým sa dá vrátiť, zamestnanecké fondy vytvárané zo schválených miezd, validácia zmlúv a end-to-end testy schvaľovania",
        de: "HR, das ich ebenfalls begonnen habe, als zweitgrößter Beitragender: Freigaben für Lohnabrechnungen und Stundenzettel mit Schritten, zu denen man zurückkehren kann, Mitarbeiterfonds aus freigegebenen Abrechnungen, Vertragsprüfung und End-to-End-Tests für die Freigaben",
        cs: "HR, které jsem také založil, jako druhý největší přispěvatel: schvalování mezd a výkazů s kroky, ke kterým se lze vrátit, zaměstnanecké fondy vytvářené ze schválených mezd, validace smluv a end-to-end testy schvalování",
        hu: "HR, amelyet szintén én indítottam, a második legtöbbet hozzájáruló fejlesztőként: bér- és munkaidő-jóváhagyások visszaléphető lépésekkel, a jóváhagyott bérből létrejövő munkavállalói alapok, szerződésellenőrzés és end-to-end tesztek a jóváhagyásokhoz",
      },
      {
        en: "Attendance, finance and CRM: home office planning by month and team, invoice filters kept in the URL, drag-and-drop attachments, and links between customers, projects and cost centres",
        sk: "Dochádzka, financie a CRM: plánovanie home office podľa mesiaca a tímu, filtre faktúr uložené v URL, prílohy cez drag and drop a prepojenie zákazníkov, projektov a nákladových stredísk",
        de: "Anwesenheit, Finanzen und CRM: Homeoffice-Planung nach Monat und Team, Rechnungsfilter in der URL, Anhänge per Drag and Drop und Verknüpfungen zwischen Kunden, Projekten und Kostenstellen",
        cs: "Docházka, finance a CRM: plánování home office podle měsíce a týmu, filtry faktur uložené v URL, přílohy přes drag and drop a propojení zákazníků, projektů a nákladových středisek",
        hu: "Jelenlét, pénzügyek és CRM: home office tervezés hónap és csapat szerint, az URL-ben tárolt számlaszűrők, drag and drop mellékletek, valamint kapcsolatok az ügyfelek, a projektek és a költséghelyek között",
      },
      {
        en: "Benefits, planning and warehouse: smaller changes, mostly shared fixes such as safe search and caching",
        sk: "Benefity, plánovanie a sklad: menšie zmeny, väčšinou spoločné opravy, napríklad bezpečné vyhľadávanie a cache",
        de: "Benefits, Planung und Lager: kleinere Änderungen, meist gemeinsame Korrekturen wie sichere Suche und Caching",
        cs: "Benefity, plánování a sklad: menší změny, většinou společné opravy, například bezpečné vyhledávání a cache",
        hu: "Juttatások, tervezés és raktár: kisebb változtatások, főleg közös javítások, például biztonságos keresés és gyorsítótár",
      },
      {
        en: "Shared core: dynamic settings with caching and a screen to manage the cache, audit logs, an error dashboard, fuzzy search by record ID, form components in Storybook, a PDF viewer and the first PWA setup",
        sk: "Spoločné jadro: dynamické nastavenia s cache a obrazovkou na jej správu, auditné logy, prehľad chýb, fuzzy vyhľadávanie podľa ID záznamu, formulárové komponenty v Storybooku, prehliadač PDF a prvé nastavenie PWA",
        de: "Gemeinsamer Kern: dynamische Einstellungen mit Caching und einer Verwaltungsseite für den Cache, Audit-Logs, ein Fehler-Dashboard, unscharfe Suche nach Datensatz-ID, Formularkomponenten in Storybook, ein PDF-Viewer und die erste PWA-Einrichtung",
        cs: "Společné jádro: dynamická nastavení s cache a obrazovkou pro její správu, auditní logy, přehled chyb, fuzzy vyhledávání podle ID záznamu, formulářové komponenty ve Storybooku, prohlížeč PDF a první nastavení PWA",
        hu: "Közös mag: dinamikus beállítások gyorsítótárral és kezelőfelülettel, auditnaplók, hibairányítópult, fuzzy keresés rekordazonosító alapján, űrlapkomponensek Storybookban, PDF-megjelenítő és az első PWA-beállítás",
      },
      {
        en: "Across modules: found and fixed the slowest pages, moved real-time updates to one PubSub, and documented async loading with infinite scroll for the team, along with loading skeletons, optimistic UI and type-safe URL parameters",
        sk: "Naprieč modulmi: našiel a opravil som najpomalšie stránky, presunul aktualizácie v reálnom čase do jedného PubSub a zdokumentoval pre tím asynchrónne načítavanie s nekonečným scrollom, spolu so skeletonmi pri načítavaní, optimistickým UI a typovo bezpečnými parametrami v URL",
        de: "Über alle Module: die langsamsten Seiten gefunden und beschleunigt, Echtzeit-Updates in ein PubSub verlegt und asynchrones Laden mit Infinite Scroll für das Team dokumentiert, dazu Lade-Skeletons, optimistische UI und typsichere URL-Parameter",
        cs: "Napříč moduly: našel a opravil jsem nejpomalejší stránky, přesunul aktualizace v reálném čase do jednoho PubSub a zdokumentoval pro tým asynchronní načítání s nekonečným scrollem, spolu se skeletony při načítání, optimistickým UI a typově bezpečnými parametry v URL",
        hu: "Modulokon át: megtaláltam és felgyorsítottam a leglassabb oldalakat, a valós idejű frissítéseket egyetlen PubSubba tettem, és dokumentáltam a csapatnak az aszinkron betöltést végtelen görgetéssel, a betöltési skeletonokkal, az optimista UI-jal és a típusbiztos URL-paraméterekkel együtt",
      },
    ],
    modules: [
      {
        name: {
          en: "Project management",
          sk: "Projektové riadenie",
          de: "Projektmanagement",
          cs: "Projektové řízení",
          hu: "Projektmenedzsment",
        },
        part: "main",
      },
      {
        name: {
          en: "Ticketing",
          sk: "Ticketing",
          de: "Ticketing",
          cs: "Ticketing",
          hu: "Ticketing",
        },
        part: "started",
      },
      { name: { en: "HR", sk: "HR", de: "HR", cs: "HR", hu: "HR" }, part: "started" },
      {
        name: {
          en: "Attendance",
          sk: "Dochádzka",
          de: "Anwesenheit",
          cs: "Docházka",
          hu: "Jelenlét",
        },
        part: "features",
      },
      {
        name: { en: "Finance", sk: "Financie", de: "Finanzen", cs: "Finance", hu: "Pénzügyek" },
        part: "features",
      },
      { name: { en: "CRM", sk: "CRM", de: "CRM", cs: "CRM", hu: "CRM" }, part: "features" },
      {
        name: {
          en: "Shared core",
          sk: "Spoločné jadro",
          de: "Gemeinsamer Kern",
          cs: "Společné jádro",
          hu: "Közös mag",
        },
        part: "features",
      },
      {
        name: { en: "Benefits", sk: "Benefity", de: "Benefits", cs: "Benefity", hu: "Juttatások" },
        part: "small",
      },
      {
        name: { en: "Planning", sk: "Plánovanie", de: "Planung", cs: "Plánování", hu: "Tervezés" },
        part: "small",
      },
      {
        name: { en: "Warehouse", sk: "Sklad", de: "Lager", cs: "Sklad", hu: "Raktár" },
        part: "small",
      },
    ],
    measurements: {
      lead: {
        en: "Users complained about slow pages. Flame graphs showed hundreds of small queries, many repeating the same label lookup for each row, so I fixed the slowest screens in steps. Later I rebuilt the version before and after each step and measured both on the same data:",
        sk: "Používatelia sa sťažovali na pomalé stránky. Flame grafy ukázali stovky malých dopytov, mnohé opakovali to isté dohľadanie štítku pre každý riadok, a tak som najpomalšie obrazovky opravoval po krokoch. Neskôr som zostavil verziu pred každým krokom aj po ňom a obe zmeral na rovnakých dátach:",
        de: "Nutzer beschwerten sich über langsame Seiten. Flame Graphs zeigten Hunderte kleine Abfragen, viele davon dieselbe Label-Abfrage für jede Zeile, also habe ich die langsamsten Ansichten Schritt für Schritt verbessert. Später habe ich die Version vor und nach jedem Schritt neu gebaut und beide mit denselben Daten gemessen:",
        cs: "Uživatelé si stěžovali na pomalé stránky. Flame grafy ukázaly stovky malých dotazů, mnohé opakovaly totéž dohledání štítku pro každý řádek, a tak jsem nejpomalejší obrazovky opravoval po krocích. Později jsem sestavil verzi před každým krokem i po něm a obě změřil na stejných datech:",
        hu: "A felhasználók lassú oldalakra panaszkodtak. A flame graphok több száz kis lekérdezést mutattak, sokuk minden sorra ugyanazt a címkét kereste ki, ezért a leglassabb képernyőket lépésenként javítottam. Később minden lépés előtti és utáni verziót újra felépítettem, és mindkettőt ugyanazokon az adatokon mértem meg:",
      },
      steps: [
        {
          title: {
            en: "Task details and the Scrum board",
            sk: "Detail úlohy a Scrum tabuľa",
            de: "Aufgabendetails und das Scrum-Board",
            cs: "Detail úkolu a Scrum tabule",
            hu: "Feladat részletei és a Scrum tábla",
          },
          date: "2026-02",
          text: {
            en: "The task drawer loaded far more than it showed, and the Scrum board rendered every sprint up front. Now sprints load when they are expanded, one at a time. The same measurement also showed what got worse: cached lookups stopped helping on some pages and the filters became slower, which is what I am tracking down next.",
            sk: "Detail úlohy načítaval oveľa viac, než zobrazoval, a Scrum tabuľa hneď vykreslila všetky šprinty. Teraz sa šprint načíta až po rozbalení, vždy jeden. To isté meranie ukázalo aj to, čo sa zhoršilo: cache na niektorých stránkach prestala pomáhať a filtre sa spomalili. Na tom pracujem ďalej.",
            de: "Die Aufgabendetails luden weit mehr, als sie zeigten, und das Scrum-Board renderte alle Sprints sofort. Jetzt lädt ein Sprint erst beim Aufklappen, einer nach dem anderen. Dieselbe Messung zeigte auch, was schlechter wurde: Der Cache half auf einigen Seiten nicht mehr und die Filter wurden langsamer. Daran arbeite ich als Nächstes.",
            cs: "Detail úkolu načítal mnohem víc, než zobrazoval, a Scrum tabule hned vykreslila všechny sprinty. Teď se sprint načte až po rozbalení, vždy jeden. Stejné měření ukázalo i to, co se zhoršilo: cache na některých stránkách přestala pomáhat a filtry se zpomalily. Na tom pracuji dál.",
            hu: "A feladat részletei sokkal többet töltöttek be, mint amennyit mutattak, a Scrum tábla pedig rögtön minden sprintet kirajzolt. Most egy sprint csak kinyitáskor töltődik be, egyszerre egy. Ugyanez a mérés azt is megmutatta, mi lett rosszabb: a gyorsítótár néhány oldalon már nem segített, és a szűrők lassabbak lettek. Ezen dolgozom tovább.",
          },
          rows: [
            {
              label: {
                en: "Expanding a sprint",
                sk: "Rozbalenie šprintu",
                de: "Sprint aufklappen",
                cs: "Rozbalení sprintu",
                hu: "Sprint kinyitása",
              },
              ms: [5586, 732],
              queries: [719, 120],
            },
            {
              label: {
                en: "Opening a project",
                sk: "Otvorenie projektu",
                de: "Projekt öffnen",
                cs: "Otevření projektu",
                hu: "Projekt megnyitása",
              },
              ms: [16985, 7061],
              queries: [2036, 6007],
            },
          ],
        },
        {
          title: {
            en: "Project spaces and labels in the query",
            sk: "Projektové priestory a štítky v dopyte",
            de: "Projektbereiche und Labels in der Abfrage",
            cs: "Projektové prostory a štítky v dotazu",
            hu: "Projekttér és címkék a lekérdezésben",
          },
          date: "2026-05",
          text: {
            en: "The list of project spaces made separate lookups for every space, and every table row looked up its labels on its own. One database aggregation now loads the spaces with infinite scroll, and the labels come with the rows. The shared table and task components use the same lookup, so the task screens got faster too.",
            sk: "Zoznam projektových priestorov robil samostatné dopyty pre každý priestor a každý riadok tabuľky si štítky dohľadával sám. Teraz priestory načíta jedna agregácia v databáze s nekonečným scrollom a štítky prídu spolu s riadkami. Spoločná tabuľka a komponenty úloh používajú to isté dohľadanie, takže sa zrýchlili aj obrazovky úloh.",
            de: "Die Liste der Projektbereiche fragte jeden Bereich einzeln ab, und jede Tabellenzeile suchte ihre Labels selbst. Jetzt lädt eine einzige Datenbank-Aggregation die Bereiche mit Infinite Scroll, und die Labels kommen mit den Zeilen. Die gemeinsame Tabelle und die Aufgabenkomponenten nutzen dieselbe Abfrage, daher wurden auch die Aufgabenansichten schneller.",
            cs: "Seznam projektových prostorů dělal samostatné dotazy pro každý prostor a každý řádek tabulky si štítky dohledával sám. Teď prostory načte jedna agregace v databázi s nekonečným scrollem a štítky přijdou spolu s řádky. Společná tabulka a komponenty úkolů používají stejné dohledání, takže se zrychlily i obrazovky úkolů.",
            hu: "A projekttér-lista minden térhez külön lekérdezést futtatott, és a táblázat minden sora maga kereste ki a címkéit. Most egyetlen adatbázis-aggregáció tölti be a tereket végtelen görgetéssel, és a címkék a sorokkal együtt érkeznek. A közös táblázat és a feladatkomponensek ugyanezt a lekérdezést használják, így a feladatképernyők is gyorsabbak lettek.",
          },
          rows: [
            {
              label: {
                en: "Projects in a space",
                sk: "Projekty v priestore",
                de: "Projekte in einem Bereich",
                cs: "Projekty v prostoru",
                hu: "Egy tér projektjei",
              },
              ms: [11842, 1347],
              queries: [14021, 742],
            },
            {
              label: {
                en: "Opening a project",
                sk: "Otvorenie projektu",
                de: "Projekt öffnen",
                cs: "Otevření projektu",
                hu: "Projekt megnyitása",
              },
              ms: [14847, 4191],
              queries: [14357, 6260],
            },
            {
              label: {
                en: "List of project spaces",
                sk: "Zoznam projektových priestorov",
                de: "Liste der Projektbereiche",
                cs: "Seznam projektových prostorů",
                hu: "Projekttér-lista",
              },
              ms: [3054, 627],
              queries: [3410, 216],
            },
          ],
        },
        {
          title: {
            en: "Activity feeds and labels in the pipeline",
            sk: "Prehľady aktivít a štítky v pipeline",
            de: "Aktivitätsfeeds und Labels in der Pipeline",
            cs: "Přehledy aktivit a štítky v pipeline",
            hu: "Aktivitásfolyamok és címkék a pipeline-ban",
          },
          date: "2026-06",
          text: {
            en: "The project activity feed resolved every audit entry separately. New audit log columns let it read what it needs directly, and it now shows twice as many entries in less time. Task labels moved from application code into the database pipeline, which made expanding a sprint faster again. The space activity feed also shows more now but loads a little slower, so it is next on the list.",
            sk: "Prehľad aktivít projektu dohľadával každý záznam auditu zvlášť. Nové stĺpce v auditnom logu mu dovolia čítať potrebné údaje priamo a teraz zobrazí dvakrát viac záznamov za kratší čas. Štítky úloh sa presunuli z kódu aplikácie do databázovej pipeline, čo znova zrýchlilo rozbalenie šprintu. Prehľad aktivít priestoru teraz tiež ukazuje viac, no načíta sa o niečo pomalšie, preto je ďalší na rade.",
            de: "Der Aktivitätsfeed eines Projekts löste jeden Audit-Eintrag einzeln auf. Neue Spalten im Audit-Log lassen ihn das Nötige direkt lesen, und er zeigt jetzt doppelt so viele Einträge in kürzerer Zeit. Die Labels der Aufgaben wanderten aus dem Anwendungscode in die Datenbank-Pipeline, wodurch das Aufklappen eines Sprints noch einmal schneller wurde. Der Aktivitätsfeed eines Bereichs zeigt jetzt ebenfalls mehr, lädt aber etwas langsamer, daher ist er als Nächstes dran.",
            cs: "Přehled aktivit projektu dohledával každý záznam auditu zvlášť. Nové sloupce v auditním logu mu dovolí číst potřebné údaje přímo a teď zobrazí dvakrát víc záznamů za kratší čas. Štítky úkolů se přesunuly z kódu aplikace do databázové pipeline, což znovu zrychlilo rozbalení sprintu. Přehled aktivit prostoru teď také ukazuje víc, ale načítá se o něco pomaleji, proto je další na řadě.",
            hu: "A projekt aktivitásfolyama minden auditbejegyzést külön oldott fel. Az auditnapló új oszlopaiból közvetlenül kiolvassa, amire szüksége van, és most kétszer annyi bejegyzést mutat rövidebb idő alatt. A feladatcímkék az alkalmazáskódból az adatbázis pipeline-jába kerültek, így a sprint kinyitása újra gyorsabb lett. A tér aktivitásfolyama most szintén többet mutat, de kicsit lassabban töltődik be, ezért ez következik.",
          },
          rows: [
            {
              label: {
                en: "Project activity, with twice the entries",
                sk: "Aktivita projektu s dvojnásobkom záznamov",
                de: "Projektaktivität mit doppelt so vielen Einträgen",
                cs: "Aktivita projektu s dvojnásobkem záznamů",
                hu: "Projektaktivitás kétszer annyi bejegyzéssel",
              },
              ms: [11861, 6680],
              queries: [1183, 7227],
            },
            {
              label: {
                en: "Expanding a sprint",
                sk: "Rozbalenie šprintu",
                de: "Sprint aufklappen",
                cs: "Rozbalení sprintu",
                hu: "Sprint kinyitása",
              },
              ms: [589, 264],
              queries: [676, 267],
            },
          ],
        },
      ],
      note: {
        en: "Measured on 2026-12-12 with generated data and no real users: about 6,000 tasks in 400 projects and 24,000 time entries. A headless browser repeated each action five times; the times are medians until the data is on screen. Step 1 ran on a copy of the data made for the older database schema, so compare bars within a step, not across steps.",
        sk: "Merané 2026-12-12 na vygenerovaných dátach bez skutočných používateľov: asi 6 000 úloh v 400 projektoch a 24 000 záznamov času. Prehliadač bez rozhrania zopakoval každú akciu päťkrát; časy sú mediány, kým sa dáta zobrazia. Krok 1 bežal na kópii dát pre staršiu databázovú schému, preto porovnávajte stĺpce v rámci kroku, nie medzi krokmi.",
        de: "Gemessen am 2026-12-12 mit generierten Daten ohne echte Nutzer: etwa 6.000 Aufgaben in 400 Projekten und 24.000 Zeiteinträge. Ein Headless-Browser wiederholte jede Aktion fünfmal; die Zeiten sind Mediane, bis die Daten zu sehen sind. Schritt 1 lief auf einer Kopie der Daten für das ältere Datenbankschema, daher sind nur die Balken innerhalb eines Schritts vergleichbar.",
        cs: "Měřeno 2026-12-12 na vygenerovaných datech bez skutečných uživatelů: asi 6 000 úkolů ve 400 projektech a 24 000 záznamů času. Prohlížeč bez rozhraní zopakoval každou akci pětkrát; časy jsou mediány, než se data zobrazí. Krok 1 běžel na kopii dat pro starší databázové schéma, proto porovnávejte sloupce v rámci kroku, ne mezi kroky.",
        hu: "Mérve 2026-12-12-én generált adatokon, valódi felhasználók nélkül: körülbelül 6000 feladat 400 projektben és 24 000 időbejegyzés. Egy fej nélküli böngésző minden műveletet ötször ismételt meg; az idők mediánok, amíg az adatok megjelennek. Az 1. lépés a régebbi adatbázisséma szerinti adatmásolaton futott, ezért a sávokat csak egy lépésen belül érdemes összevetni.",
      },
    },
    decisions: [
      {
        title: {
          en: "Profile first, then fix",
          sk: "Najprv merať, potom opravovať",
          de: "Erst messen, dann beheben",
          cs: "Nejdřív měřit, pak opravovat",
          hu: "Előbb mérni, aztán javítani",
        },
        text: {
          en: "Users only said the pages were slow. Flame graphs showed where the time went: hundreds of small queries, many repeating the same lookup for each row. That pointed to batching and caching instead of rewriting the pages.",
          sk: "Používatelia hovorili len to, že stránky sú pomalé. Flame grafy ukázali, kam čas ide: stovky malých dopytov, mnohé opakovali to isté dohľadanie pre každý riadok. To ukázalo na spájanie dopytov a cache namiesto prepisovania stránok.",
          de: "Die Nutzer sagten nur, dass die Seiten langsam sind. Die Flame Graphs zeigten, wohin die Zeit ging: Hunderte kleine Abfragen, viele davon dieselbe Abfrage für jede Zeile. Das sprach für Bündeln und Caching statt für ein Neuschreiben der Seiten.",
          cs: "Uživatelé říkali jen to, že stránky jsou pomalé. Flame grafy ukázaly, kam čas jde: stovky malých dotazů, mnohé opakovaly totéž dohledání pro každý řádek. To ukázalo na spojování dotazů a cache místo přepisování stránek.",
          hu: "A felhasználók csak annyit mondtak, hogy lassúak az oldalak. A flame graphok megmutatták, hová megy az idő: több száz kis lekérdezés, sokuk minden sorra ugyanazt kereste ki. Ez az összevonás és a gyorsítótár felé mutatott, nem az oldalak újraírása felé.",
        },
      },
      {
        title: {
          en: "One PubSub with ordered updates",
          sk: "Jeden PubSub s usporiadanými aktualizáciami",
          de: "Ein PubSub mit geordneten Updates",
          cs: "Jeden PubSub s uspořádanými aktualizacemi",
          hu: "Egy PubSub, sorrendben érkező frissítésekkel",
        },
        text: {
          en: "Real-time updates came through several channels and could arrive out of order, so an older update sometimes replaced a newer one and the screen flickered. I moved them to one shared PubSub and made sure an older message never overwrites a newer one.",
          sk: "Aktualizácie v reálnom čase chodili cez viac kanálov a mohli prísť v zlom poradí, takže staršia niekedy prepísala novšiu a obrazovka blikala. Presunul som ich do jedného spoločného PubSub a zabezpečil, že staršia správa nikdy neprepíše novšiu.",
          de: "Echtzeit-Updates kamen über mehrere Kanäle und konnten in falscher Reihenfolge eintreffen, sodass ein älteres Update manchmal ein neueres ersetzte und der Bildschirm flackerte. Ich habe sie in ein gemeinsames PubSub verlegt und sichergestellt, dass eine ältere Nachricht nie eine neuere überschreibt.",
          cs: "Aktualizace v reálném čase chodily přes více kanálů a mohly přijít ve špatném pořadí, takže starší někdy přepsala novější a obrazovka blikala. Přesunul jsem je do jednoho společného PubSub a zajistil, že starší zpráva nikdy nepřepíše novější.",
          hu: "A valós idejű frissítések több csatornán jöttek és rossz sorrendben is érkezhettek, így egy régebbi frissítés néha felülírta az újabbat, és a képernyő villogott. Egyetlen közös PubSubba tettem őket, és gondoskodtam róla, hogy régebbi üzenet soha ne írjon felül újabbat.",
        },
      },
      {
        title: {
          en: "Caching with invalidation designed in",
          sk: "Cache s invalidáciou od začiatku",
          de: "Caching mit eingeplanter Invalidierung",
          cs: "Cache s invalidací od začátku",
          hu: "Gyorsítótár eleve invalidálással",
        },
        text: {
          en: "Caching labels and settings removed many queries, but a stale cache is worse than a slow page. Every cached entry is cleared when its data changes, and administrators can see and clear the cache in the app.",
          sk: "Cache pre štítky a nastavenia odstránila veľa dopytov, no zastaraná cache je horšia ako pomalá stránka. Každý záznam sa vymaže, keď sa zmenia jeho dáta, a administrátori môžu cache v aplikácii vidieť a vyčistiť.",
          de: "Das Cachen von Labels und Einstellungen sparte viele Abfragen, aber ein veralteter Cache ist schlimmer als eine langsame Seite. Jeder Eintrag wird gelöscht, wenn sich seine Daten ändern, und Administratoren können den Cache in der App einsehen und leeren.",
          cs: "Cache pro štítky a nastavení odstranila mnoho dotazů, ale zastaralá cache je horší než pomalá stránka. Každý záznam se vymaže, když se změní jeho data, a administrátoři mohou cache v aplikaci vidět a vyčistit.",
          hu: "A címkék és beállítások gyorsítótárazása sok lekérdezést megspórolt, de az elavult gyorsítótár rosszabb a lassú oldalnál. Minden bejegyzés törlődik, amikor az adatai változnak, és az adminisztrátorok az alkalmazásban láthatják és üríthetik a gyorsítótárat.",
        },
      },
    ],
    lessons: [
      {
        en: "Measure before optimizing. The profile, not a guess, decided what to fix first.",
        sk: "Pred optimalizáciou merať. O tom, čo opraviť ako prvé, rozhodol profil, nie odhad.",
        de: "Vor dem Optimieren messen. Was zuerst behoben wurde, entschied das Profil, nicht eine Vermutung.",
        cs: "Před optimalizací měřit. O tom, co opravit jako první, rozhodl profil, ne odhad.",
        hu: "Optimalizálás előtt mérni kell. Azt, hogy mit javítsak először, a profil döntötte el, nem a találgatás.",
      },
      {
        en: "Measure after each step too. Running the same benchmark on every version showed what got faster and also what got slower, which a single number before the work would have hidden.",
        sk: "Merať aj po každom kroku. Rovnaký benchmark na každej verzii ukázal, čo sa zrýchlilo, aj to, čo sa spomalilo. Jediné číslo pred začatím práce by to skrylo.",
        de: "Auch nach jedem Schritt messen. Derselbe Benchmark auf jeder Version zeigte, was schneller und was langsamer wurde. Eine einzige Zahl vor der Arbeit hätte das verborgen.",
        cs: "Měřit i po každém kroku. Stejný benchmark na každé verzi ukázal, co se zrychlilo, i to, co se zpomalilo. Jediné číslo před začátkem práce by to skrylo.",
        hu: "Minden lépés után is mérni kell. Ugyanaz a benchmark minden verzión megmutatta, mi lett gyorsabb és mi lassabb. Egyetlen, a munka előtti szám ezt elrejtette volna.",
      },
      {
        en: "In a large codebase, a written-down pattern such as infinite scroll helps the whole team build the same thing the same way in every module.",
        sk: "Vo veľkom kóde pomáha zapísaný vzor, napríklad nekonečný scroll, aby celý tím robil rovnakú vec rovnako v každom module.",
        de: "In einer großen Codebasis hilft ein aufgeschriebenes Muster wie Infinite Scroll dem ganzen Team, dasselbe in jedem Modul gleich zu bauen.",
        cs: "Ve velkém kódu pomáhá zapsaný vzor, například nekonečný scroll, aby celý tým dělal stejnou věc stejně v každém modulu.",
        hu: "Egy nagy kódbázisban egy leírt minta, például a végtelen görgetés, segít, hogy az egész csapat minden modulban ugyanúgy építse meg ugyanazt.",
      },
    ],
  },
  {
    id: "wydo",
    summary: {
      en: "App for finding sports activities and people to play with. I work on the Android and iOS app and the web app in a team of three.",
      sk: "Aplikácia na hľadanie športových aktivít a ľudí na hru. V trojčlennom tíme sa podieľam na vývoji aplikácie pre Android a iOS aj webovej aplikácie.",
      de: "App, um Sportaktivitäten und Mitspieler zu finden. Im Dreierteam arbeite ich an der Android- und iOS-App und an der Web-App.",
      cs: "Aplikace pro hledání sportovních aktivit a lidí na hru. V týmu tří se podílím na vývoji aplikace pro Android a iOS i webové aplikace.",
      hu: "Alkalmazás sporttevékenységek és játszótársak kereséséhez. Egy háromfős csapatban az Android- és iOS-alkalmazáson és a webes alkalmazáson dolgozom.",
    },
    description: [
      {
        en: "WYDO helps people find sports activities nearby, join groups and meet others to play with. It runs on Android, iOS and the web in four languages, on a Kotlin and Spring Boot backend.",
        sk: "WYDO pomáha ľuďom nájsť športové aktivity v okolí, pridať sa do skupín a stretnúť ďalších ľudí na hru. Funguje na Androide, iOS aj webe v štyroch jazykoch, s backendom v Kotline a Spring Boote.",
        de: "WYDO hilft Menschen, Sportaktivitäten in der Nähe zu finden, Gruppen beizutreten und Mitspieler kennenzulernen. Die App läuft auf Android, iOS und im Web in vier Sprachen, mit einem Backend in Kotlin und Spring Boot.",
        cs: "WYDO pomáhá lidem najít sportovní aktivity v okolí, přidat se do skupin a potkat další lidi na hru. Funguje na Androidu, iOS i webu ve čtyřech jazycích, s backendem v Kotlinu a Spring Bootu.",
        hu: "A WYDO segít a közeli sporttevékenységek megtalálásában, csoportokhoz csatlakozni és játszótársakat találni. Androidon, iOS-en és a weben fut négy nyelven, Kotlin és Spring Boot backenddel.",
      },
      {
        en: "Since February 2026 I have worked on the mobile app in Kotlin Multiplatform, and later also on the React web app. I also built the promo site and added backend features in Spring Boot. The team has 3 developers.",
        sk: "Od februára 2026 pracujem na mobilnej aplikácii v Kotlin Multiplatform, neskôr aj na webovej aplikácii v Reacte. Postavil som aj promo stránku a pridával funkcie do backendu v Spring Boote. Tím má 3 vývojárov.",
        de: "Seit Februar 2026 arbeite ich an der mobilen App in Kotlin Multiplatform, später auch an der React-Web-App. Außerdem habe ich die Promo-Website gebaut und Backend-Funktionen in Spring Boot ergänzt. Das Team hat 3 Entwickler.",
        cs: "Od února 2026 pracuji na mobilní aplikaci v Kotlin Multiplatform, později i na webové aplikaci v Reactu. Postavil jsem také promo stránku a přidával funkce do backendu ve Spring Bootu. Tým má 3 vývojáře.",
        hu: "2026 februárja óta dolgozom a Kotlin Multiplatformos mobilalkalmazáson, később a React webes alkalmazáson is. Én készítettem a promóciós oldalt is, és Spring Bootban backendfunkciókat adtam hozzá. A csapat 3 fejlesztőből áll.",
      },
    ],
    facts: [
      {
        en: "Since February 2026",
        sk: "Od februára 2026",
        de: "Seit Februar 2026",
        cs: "Od února 2026",
        hu: "2026 februárja óta",
      },
      {
        en: "Android, iOS and web",
        sk: "Android, iOS a web",
        de: "Android, iOS und Web",
        cs: "Android, iOS a web",
        hu: "Android, iOS és web",
      },
      { en: "4 languages", sk: "4 jazyky", de: "4 Sprachen", cs: "4 jazyky", hu: "4 nyelv" },
      { en: "Team of 3", sk: "Tím 3 ľudí", de: "Team von 3", cs: "Tým 3 lidí", hu: "3 fős csapat" },
    ],
    contributions: [
      {
        en: "Mobile app in Kotlin and Compose Multiplatform: a map that clusters activities and loads them as you move, search with filters, a location picker with address search, groups with posts, comments and reactions, ratings, calendar export and chat over WebSockets that reconnects on its own",
        sk: "Mobilná aplikácia v Kotline a Compose Multiplatform: mapa, ktorá zhlukuje aktivity a načítava ich pri posúvaní, vyhľadávanie s filtrami, výber miesta s hľadaním adresy, skupiny s príspevkami, komentármi a reakciami, hodnotenia, export do kalendára a chat cez WebSockety, ktorý sa sám znovu pripojí",
        de: "Mobile App in Kotlin und Compose Multiplatform: eine Karte, die Aktivitäten clustert und beim Verschieben nachlädt, Suche mit Filtern, eine Ortsauswahl mit Adresssuche, Gruppen mit Beiträgen, Kommentaren und Reaktionen, Bewertungen, Kalenderexport und ein Chat über WebSockets, der sich selbst neu verbindet",
        cs: "Mobilní aplikace v Kotlinu a Compose Multiplatform: mapa, která shlukuje aktivity a načítá je při posouvání, vyhledávání s filtry, výběr místa s hledáním adresy, skupiny s příspěvky, komentáři a reakcemi, hodnocení, export do kalendáře a chat přes WebSockety, který se sám znovu připojí",
        hu: "Mobilalkalmazás Kotlinban és Compose Multiplatformban: térkép, amely csoportosítja a tevékenységeket és mozgatás közben tölti be őket, keresés szűrőkkel, helyválasztó címkereséssel, csoportok bejegyzésekkel, kommentekkel és reakciókkal, értékelések, naptárexport és WebSocketes chat, amely magától újracsatlakozik",
      },
      {
        en: "Web app in React and TanStack: a map page, a location wizard with GPS, virtualized infinite feeds, chat that writes new messages straight into the query cache, browser push notifications, social and passkey login, Stripe checkout and per-page SEO with real 404 pages",
        sk: "Webová aplikácia v Reacte a TanStacku: stránka s mapou, sprievodca výberom miesta s GPS, virtualizované nekonečné feedy, chat, ktorý zapisuje nové správy priamo do cache dopytov, push notifikácie v prehliadači, prihlásenie cez sociálne siete a passkeys, platby cez Stripe a SEO pre každú stránku so skutočnými stránkami 404",
        de: "Web-App in React und TanStack: eine Kartenseite, ein Standort-Assistent mit GPS, virtualisierte endlose Feeds, ein Chat, der neue Nachrichten direkt in den Query-Cache schreibt, Browser-Push-Benachrichtigungen, Social- und Passkey-Login, Stripe-Checkout und SEO pro Seite mit echten 404-Seiten",
        cs: "Webová aplikace v Reactu a TanStacku: stránka s mapou, průvodce výběrem místa s GPS, virtualizované nekonečné feedy, chat, který zapisuje nové zprávy přímo do cache dotazů, push notifikace v prohlížeči, přihlášení přes sociální sítě a passkeys, platby přes Stripe a SEO pro každou stránku se skutečnými stránkami 404",
        hu: "Webes alkalmazás Reactban és TanStackkel: térképoldal, GPS-es helyválasztó varázsló, virtualizált végtelen hírfolyamok, chat, amely az új üzeneteket közvetlenül a lekérdezési gyorsítótárba írja, böngészős push-értesítések, közösségi és passkey-bejelentkezés, Stripe-fizetés és oldalankénti SEO valódi 404-es oldalakkal",
      },
      {
        en: "Promo site in React with language routes, a sitemap, social sharing images and Lighthouse work",
        sk: "Promo stránka v Reacte s jazykovými cestami, sitemapou, obrázkami na zdieľanie a optimalizáciou podľa Lighthouse",
        de: "Promo-Website in React mit Sprachrouten, Sitemap, Vorschaubildern zum Teilen und Lighthouse-Optimierung",
        cs: "Promo stránka v Reactu s jazykovými cestami, sitemapou, obrázky pro sdílení a optimalizací podle Lighthouse",
        hu: "Promóciós oldal Reactban nyelvi útvonalakkal, oldaltérképpel, megosztási képekkel és Lighthouse-optimalizálással",
      },
      {
        en: "Backend features in Spring Boot: passkeys (WebAuthn), translated error codes in the API docs, blocking users, follower roles, group join modes and a seed system for test data",
        sk: "Funkcie backendu v Spring Boote: passkeys (WebAuthn), preložené chybové kódy v dokumentácii API, blokovanie používateľov, roly sledujúcich, režimy pridávania do skupín a systém testovacích dát",
        de: "Backend-Funktionen in Spring Boot: Passkeys (WebAuthn), übersetzte Fehlercodes in der API-Dokumentation, Blockieren von Nutzern, Follower-Rollen, Beitrittsmodi für Gruppen und ein System für Testdaten",
        cs: "Funkce backendu ve Spring Bootu: passkeys (WebAuthn), přeložené chybové kódy v dokumentaci API, blokování uživatelů, role sledujících, režimy přidávání do skupin a systém testovacích dat",
        hu: "Backendfunkciók Spring Bootban: passkey-k (WebAuthn), lefordított hibakódok az API-dokumentációban, felhasználók tiltása, követői szerepek, csoportcsatlakozási módok és tesztadat-rendszer",
      },
      {
        en: "Four languages everywhere, with tests that keep the translations in sync, and unit and end-to-end tests in Vitest and Playwright",
        sk: "Štyri jazyky všade, s testami, ktoré udržiavajú preklady zosúladené, a unit a end-to-end testy vo Viteste a Playwrighte",
        de: "Vier Sprachen überall, mit Tests, die die Übersetzungen synchron halten, sowie Unit- und End-to-End-Tests mit Vitest und Playwright",
        cs: "Čtyři jazyky všude, s testy, které udržují překlady sladěné, a unit a end-to-end testy ve Vitestu a Playwrightu",
        hu: "Négy nyelv mindenhol, a fordításokat szinkronban tartó tesztekkel, valamint unit és end-to-end tesztek Vitesttel és Playwrighttal",
      },
    ],
    architecture: [
      {
        name: {
          en: "Compose Multiplatform",
          sk: "Compose Multiplatform",
          de: "Compose Multiplatform",
          cs: "Compose Multiplatform",
          hu: "Compose Multiplatform",
        },
        detail: {
          en: "The Android and iOS app, from one Kotlin codebase",
          sk: "Aplikácia pre Android a iOS z jedného kódu v Kotline",
          de: "Die Android- und iOS-App aus einer Kotlin-Codebasis",
          cs: "Aplikace pro Android a iOS z jednoho kódu v Kotlinu",
          hu: "Az Android- és iOS-alkalmazás egyetlen Kotlin-kódbázisból",
        },
      },
      {
        name: { en: "React", sk: "React", de: "React", cs: "React", hu: "React" },
        detail: {
          en: "The web app, a second client of the same API, with its client code generated from OpenAPI",
          sk: "Webová aplikácia, druhý klient toho istého API, s kódom klienta generovaným z OpenAPI",
          de: "Die Web-App, ein zweiter Client derselben API, mit aus OpenAPI generiertem Client-Code",
          cs: "Webová aplikace, druhý klient stejného API, s kódem klienta generovaným z OpenAPI",
          hu: "A webes alkalmazás, ugyanannak az API-nak a második kliense, OpenAPI-ból generált klienskóddal",
        },
      },
      {
        name: {
          en: "Spring Boot",
          sk: "Spring Boot",
          de: "Spring Boot",
          cs: "Spring Boot",
          hu: "Spring Boot",
        },
        detail: {
          en: "One REST API for both apps, and WebSockets (STOMP) for chat and notifications",
          sk: "Jedno REST API pre obe aplikácie a WebSockety (STOMP) pre chat a notifikácie",
          de: "Eine REST-API für beide Apps und WebSockets (STOMP) für Chat und Benachrichtigungen",
          cs: "Jedno REST API pro obě aplikace a WebSockety (STOMP) pro chat a notifikace",
          hu: "Egy REST API mindkét alkalmazásnak, és WebSocket (STOMP) a chathez és az értesítésekhez",
        },
      },
      {
        name: { en: "RabbitMQ", sk: "RabbitMQ", de: "RabbitMQ", cs: "RabbitMQ", hu: "RabbitMQ" },
        detail: {
          en: "Message broker that relays the WebSocket messages",
          sk: "Message broker, ktorý preposiela správy z WebSocketov",
          de: "Message Broker, der die WebSocket-Nachrichten weiterleitet",
          cs: "Message broker, který přeposílá zprávy z WebSocketů",
          hu: "Üzenetközvetítő, amely továbbítja a WebSocket-üzeneteket",
        },
      },
      {
        name: {
          en: "PostgreSQL",
          sk: "PostgreSQL",
          de: "PostgreSQL",
          cs: "PostgreSQL",
          hu: "PostgreSQL",
        },
        detail: {
          en: "The data, with Flyway migrations and a Redis cache",
          sk: "Dáta, s migráciami cez Flyway a cache v Redise",
          de: "Die Daten, mit Flyway-Migrationen und einem Redis-Cache",
          cs: "Data, s migracemi přes Flyway a cache v Redisu",
          hu: "Az adatok, Flyway-migrációkkal és Redis-gyorsítótárral",
        },
      },
    ],
    decisions: [
      {
        title: {
          en: "From Compose on the web to React",
          sk: "Z Compose na webe na React",
          de: "Von Compose im Web zu React",
          cs: "Z Compose na webu na React",
          hu: "A webes Compose-tól a Reactig",
        },
        text: {
          en: "The first web version was the same Compose Multiplatform app compiled to WebAssembly. It had no proper URL routing, its text was drawn on a canvas and could not be selected, and its tooling was thin compared with web-native options. I rewrote the web app in React and TanStack with an improved UI, on the same backend API.",
          sk: "Prvá webová verzia bola tá istá aplikácia v Compose Multiplatform skompilovaná do WebAssembly. Nemala poriadne URL routovanie, text sa kreslil na canvas a nedal sa označiť a nástroje boli slabé v porovnaní s webovými. Webovú aplikáciu som prepísal do Reactu a TanStacku s vylepšeným UI, nad tým istým API backendu.",
          de: "Die erste Web-Version war dieselbe Compose-Multiplatform-App, kompiliert zu WebAssembly. Sie hatte kein richtiges URL-Routing, ihr Text wurde auf ein Canvas gezeichnet und ließ sich nicht markieren, und die Werkzeuge waren dünn im Vergleich zu webnativen Lösungen. Ich habe die Web-App in React und TanStack mit verbesserter Oberfläche neu geschrieben, auf derselben Backend-API.",
          cs: "První webová verze byla tatáž aplikace v Compose Multiplatform zkompilovaná do WebAssembly. Neměla pořádné URL routování, text se kreslil na canvas a nešel označit a nástroje byly slabé ve srovnání s webovými. Webovou aplikaci jsem přepsal do Reactu a TanStacku s vylepšeným UI, nad stejným API backendu.",
          hu: "Az első webes verzió ugyanaz a Compose Multiplatform alkalmazás volt WebAssemblyre fordítva. Nem volt rendes URL-útválasztása, a szöveget canvasra rajzolta, így nem lehetett kijelölni, és az eszközkészlete szegényes volt a webes megoldásokhoz képest. A webes alkalmazást Reactban és TanStackkel írtam újra, jobb felülettel, ugyanarra a backend API-ra.",
        },
      },
      {
        title: {
          en: "API types generated from the backend",
          sk: "Typy API generované z backendu",
          de: "API-Typen aus dem Backend generiert",
          cs: "Typy API generované z backendu",
          hu: "A backendből generált API-típusok",
        },
        text: {
          en: "The backend has more than 250 endpoints. Instead of writing request types by hand, the web app generates its API client and types from the backend's OpenAPI spec with Orval, so a changed endpoint shows up as a type error instead of a bug in production.",
          sk: "Backend má viac ako 250 endpointov. Namiesto ručného písania typov webová aplikácia generuje klienta API aj typy zo špecifikácie OpenAPI cez Orval, takže zmenený endpoint sa ukáže ako chyba typov, nie ako chyba v produkcii.",
          de: "Das Backend hat mehr als 250 Endpunkte. Statt die Typen von Hand zu schreiben, generiert die Web-App Client und Typen mit Orval aus der OpenAPI-Spezifikation des Backends, sodass ein geänderter Endpunkt als Typfehler auffällt statt als Fehler in Produktion.",
          cs: "Backend má více než 250 endpointů. Místo ručního psaní typů webová aplikace generuje klienta API i typy ze specifikace OpenAPI pomocí Orvalu, takže změněný endpoint se ukáže jako chyba typů, ne jako chyba v produkci.",
          hu: "A backendnek több mint 250 végpontja van. A típusok kézi írása helyett a webes alkalmazás az Orvallal generálja az API-klienst és a típusokat a backend OpenAPI-specifikációjából, így egy megváltozott végpont típushibaként jelenik meg, nem élesben.",
        },
      },
      {
        title: {
          en: "Real-time data in one cache",
          sk: "Dáta v reálnom čase v jednej cache",
          de: "Echtzeitdaten in einem Cache",
          cs: "Data v reálném čase v jedné cache",
          hu: "Valós idejű adatok egy gyorsítótárban",
        },
        text: {
          en: "Chat messages and notifications arrive over WebSockets (STOMP). They go straight into the TanStack Query cache, so every screen that shows that data updates without keeping its own socket state.",
          sk: "Správy v chate a notifikácie prichádzajú cez WebSockety (STOMP). Idú priamo do cache TanStack Query, takže každá obrazovka s týmito dátami sa aktualizuje bez vlastného stavu socketu.",
          de: "Chatnachrichten und Benachrichtigungen kommen über WebSockets (STOMP). Sie landen direkt im TanStack-Query-Cache, sodass sich jeder Bildschirm mit diesen Daten aktualisiert, ohne eigenen Socket-Zustand.",
          cs: "Zprávy v chatu a notifikace přicházejí přes WebSockety (STOMP). Jdou přímo do cache TanStack Query, takže každá obrazovka s těmito daty se aktualizuje bez vlastního stavu socketu.",
          hu: "A chatüzenetek és az értesítések WebSocketen (STOMP) érkeznek. Közvetlenül a TanStack Query gyorsítótárába kerülnek, így minden képernyő, amely ezeket az adatokat mutatja, saját socketállapot nélkül frissül.",
        },
      },
    ],
    lessons: [
      {
        en: "Sharing code between Android and iOS paid off, but the web needed its own stack to behave like a real website.",
        sk: "Spoločný kód pre Android a iOS sa oplatil, no web potreboval vlastné technológie, aby sa správal ako skutočná webová stránka.",
        de: "Gemeinsamer Code für Android und iOS hat sich gelohnt, aber das Web brauchte einen eigenen Stack, um sich wie eine echte Website zu verhalten.",
        cs: "Společný kód pro Android a iOS se vyplatil, ale web potřeboval vlastní technologie, aby se choval jako skutečná webová stránka.",
        hu: "Megérte közös kódot írni Androidra és iOS-re, de a webnek saját technológia kellett, hogy valódi weboldalként működjön.",
      },
      {
        en: "Generated API types catch backend changes early, which matters when the backend and the apps change at the same time.",
        sk: "Generované typy API zachytia zmeny backendu včas, čo je dôležité, keď sa backend a aplikácie menia naraz.",
        de: "Generierte API-Typen fangen Backend-Änderungen früh ab, was wichtig ist, wenn sich Backend und Apps gleichzeitig ändern.",
        cs: "Generované typy API zachytí změny backendu včas, což je důležité, když se backend a aplikace mění zároveň.",
        hu: "A generált API-típusok korán jelzik a backend változásait, ami számít, amikor a backend és az alkalmazások egyszerre változnak.",
      },
    ],
  },
  {
    id: "cleaneeg",
    summary: {
      en: "Web app for a service that removes noise from EEG recordings, with a WebGL viewer that compares raw and cleaned signals. I built the frontend from scratch.",
      sk: "Webová aplikácia služby, ktorá odstraňuje šum z EEG záznamov, s WebGL prehliadačom na porovnanie pôvodných a vyčistených signálov. Frontend som postavil od nuly.",
      de: "Web-App für einen Dienst, der Rauschen aus EEG-Aufnahmen entfernt, mit einem WebGL-Viewer, der Roh- und bereinigte Signale vergleicht. Ich habe das Frontend von Grund auf gebaut.",
      cs: "Webová aplikace služby, která odstraňuje šum z EEG záznamů, s WebGL prohlížečem pro porovnání původních a vyčištěných signálů. Frontend jsem postavil od nuly.",
      hu: "Webes alkalmazás egy szolgáltatáshoz, amely eltávolítja a zajt az EEG-felvételekből, WebGL-es megjelenítővel, amely összeveti a nyers és a tisztított jeleket. A frontendet a nulláról építettem.",
    },
    description: [
      {
        en: "CleanEEG removes noise and artefacts from EEG recordings (brain signals). Users upload their recordings, the service cleans them, and they need to check that the cleaning removed the noise without damaging the signal.",
        sk: "CleanEEG odstraňuje šum a artefakty z EEG záznamov (mozgových signálov). Používatelia nahrajú svoje záznamy, služba ich vyčistí a oni potrebujú overiť, že čistenie odstránilo šum bez poškodenia signálu.",
        de: "CleanEEG entfernt Rauschen und Artefakte aus EEG-Aufnahmen (Hirnsignalen). Nutzer laden ihre Aufnahmen hoch, der Dienst bereinigt sie, und sie müssen prüfen, ob die Bereinigung das Rauschen entfernt hat, ohne das Signal zu beschädigen.",
        cs: "CleanEEG odstraňuje šum a artefakty z EEG záznamů (mozkových signálů). Uživatelé nahrají své záznamy, služba je vyčistí a oni potřebují ověřit, že čištění odstranilo šum bez poškození signálu.",
        hu: "A CleanEEG eltávolítja a zajt és a műtermékeket az EEG-felvételekből (agyi jelekből). A felhasználók feltöltik a felvételeiket, a szolgáltatás megtisztítja őket, nekik pedig ellenőrizniük kell, hogy a tisztítás eltávolította-e a zajt a jel sérülése nélkül.",
      },
      {
        en: "I built the whole web app from scratch in a team of 2, from December 2025 to March 2026: signup, pricing, billing, the file dashboard and the EEG viewer. The backend in Spring Boot and the Python cleaning worker were built by colleagues.",
        sk: "Celú webovú aplikáciu som postavil od nuly v tíme dvoch, od decembra 2025 do marca 2026: registráciu, cenník, platby, prehľad súborov a EEG prehliadač. Backend v Spring Boote a čistiaci proces v Pythone robili kolegovia.",
        de: "Ich habe die ganze Web-App von Grund auf in einem Zweierteam gebaut, von Dezember 2025 bis März 2026: Registrierung, Preise, Abrechnung, das Datei-Dashboard und den EEG-Viewer. Das Backend in Spring Boot und den Python-Worker für die Bereinigung haben Kollegen gebaut.",
        cs: "Celou webovou aplikaci jsem postavil od nuly v týmu dvou, od prosince 2025 do března 2026: registraci, ceník, platby, přehled souborů a EEG prohlížeč. Backend ve Spring Bootu a čisticí proces v Pythonu dělali kolegové.",
        hu: "Az egész webes alkalmazást a nulláról építettem egy kétfős csapatban, 2025 decemberétől 2026 márciusáig: regisztráció, árak, számlázás, a fájlok áttekintése és az EEG-megjelenítő. A Spring Boot backendet és a Python tisztító folyamatot a kollégáim készítették.",
      },
    ],
    facts: [
      {
        en: "December 2025 to March 2026",
        sk: "December 2025 až marec 2026",
        de: "Dezember 2025 bis März 2026",
        cs: "Prosinec 2025 až březen 2026",
        hu: "2025 decembere és 2026 márciusa között",
      },
      { en: "Team of 2", sk: "Tím 2 ľudí", de: "Team von 2", cs: "Tým 2 lidí", hu: "2 fős csapat" },
      {
        en: "Frontend from scratch",
        sk: "Frontend od nuly",
        de: "Frontend von Grund auf",
        cs: "Frontend od nuly",
        hu: "Frontend a nulláról",
      },
      {
        en: "WebGL viewer",
        sk: "WebGL prehliadač",
        de: "WebGL-Viewer",
        cs: "WebGL prohlížeč",
        hu: "WebGL-megjelenítő",
      },
    ],
    contributions: [
      {
        en: "An EEG viewer that shows raw and cleaned signals over each other, only one of them or their difference, with stacked channels and the true values in tooltips",
        sk: "EEG prehliadač, ktorý zobrazí pôvodný a vyčistený signál cez seba, len jeden z nich alebo ich rozdiel, s kanálmi pod sebou a skutočnými hodnotami v popisoch",
        de: "Ein EEG-Viewer, der Roh- und bereinigtes Signal übereinander, nur eines davon oder ihre Differenz zeigt, mit gestapelten Kanälen und den echten Werten in Tooltips",
        cs: "EEG prohlížeč, který zobrazí původní a vyčištěný signál přes sebe, jen jeden z nich nebo jejich rozdíl, s kanály pod sebou a skutečnými hodnotami v popiscích",
        hu: "EEG-megjelenítő, amely egymásra rajzolja a nyers és a tisztított jelet, csak az egyiket vagy a különbségüket mutatja, egymás alatti csatornákkal és a valódi értékekkel a felugró címkékben",
      },
      {
        en: "Signal filters (high-pass, low-pass and notch) running in the browser, so changing a filter needs no request to the server",
        sk: "Filtre signálu (horná priepusť, dolná priepusť a pásmová zádrž) bežiace v prehliadači, takže zmena filtra nepotrebuje požiadavku na server",
        de: "Signalfilter (Hochpass, Tiefpass und Notch) im Browser, sodass ein geänderter Filter keine Anfrage an den Server braucht",
        cs: "Filtry signálu (horní propust, dolní propust a pásmová zádrž) běžící v prohlížeči, takže změna filtru nepotřebuje požadavek na server",
        hu: "Jelszűrők (felüláteresztő, aluláteresztő és sávzáró) a böngészőben, így a szűrő módosítása nem igényel kérést a szerver felé",
      },
      {
        en: "Full keyboard control for views, panning, amplitude, window size and full screen, plus channel search and file download",
        sk: "Úplné ovládanie klávesnicou pre zobrazenia, posun, amplitúdu, veľkosť okna a celú obrazovku, plus hľadanie kanálov a stiahnutie súboru",
        de: "Volle Tastatursteuerung für Ansichten, Verschieben, Amplitude, Fenstergröße und Vollbild, dazu Kanalsuche und Datei-Download",
        cs: "Úplné ovládání klávesnicí pro zobrazení, posun, amplitudu, velikost okna a celou obrazovku, plus hledání kanálů a stažení souboru",
        hu: "Teljes billentyűzetes vezérlés a nézetekhez, a görgetéshez, az amplitúdóhoz, az ablakmérethez és a teljes képernyőhöz, valamint csatornakeresés és fájlletöltés",
      },
      {
        en: "Multi-step signup, login with route guards, pricing, billing and notifications",
        sk: "Registrácia v niekoľkých krokoch, prihlásenie s ochranou ciest, cenník, platby a notifikácie",
        de: "Mehrstufige Registrierung, Login mit geschützten Routen, Preise, Abrechnung und Benachrichtigungen",
        cs: "Registrace v několika krocích, přihlášení s ochranou cest, ceník, platby a notifikace",
        hu: "Többlépéses regisztráció, bejelentkezés védett útvonalakkal, árak, számlázás és értesítések",
      },
      {
        en: "A file dashboard with drag-and-drop upload, a price estimate before processing and a status stepper for each file",
        sk: "Prehľad súborov s nahrávaním cez drag and drop, odhadom ceny pred spracovaním a krokmi stavu pre každý súbor",
        de: "Ein Datei-Dashboard mit Upload per Drag and Drop, einer Preisschätzung vor der Verarbeitung und einer Statusanzeige für jede Datei",
        cs: "Přehled souborů s nahráváním přes drag and drop, odhadem ceny před zpracováním a kroky stavu pro každý soubor",
        hu: "Fájláttekintő drag and drop feltöltéssel, árbecsléssel a feldolgozás előtt és állapotjelzővel minden fájlhoz",
      },
      {
        en: "TanStack Router, Query, Form, Table and Virtual throughout, with Zod validation and the React Compiler",
        sk: "TanStack Router, Query, Form, Table a Virtual v celej aplikácii, s validáciou cez Zod a React Compilerom",
        de: "TanStack Router, Query, Form, Table und Virtual in der ganzen App, mit Zod-Validierung und dem React Compiler",
        cs: "TanStack Router, Query, Form, Table a Virtual v celé aplikaci, s validací přes Zod a React Compilerem",
        hu: "TanStack Router, Query, Form, Table és Virtual az egész alkalmazásban, Zod-validációval és a React Compilerrel",
      },
    ],
    architecture: [
      {
        name: { en: "React", sk: "React", de: "React", cs: "React", hu: "React" },
        detail: {
          en: "The web app: upload with drag and drop, a price estimate and the status of each file",
          sk: "Webová aplikácia: nahrávanie cez drag and drop, odhad ceny a stav každého súboru",
          de: "Die Web-App: Upload per Drag and Drop, eine Preisschätzung und der Status jeder Datei",
          cs: "Webová aplikace: nahrávání přes drag and drop, odhad ceny a stav každého souboru",
          hu: "A webes alkalmazás: drag and drop feltöltés, árbecslés és minden fájl állapota",
        },
      },
      {
        name: {
          en: "Spring Boot",
          sk: "Spring Boot",
          de: "Spring Boot",
          cs: "Spring Boot",
          hu: "Spring Boot",
        },
        detail: {
          en: "Stores the recording, sends it for cleaning and returns a reduced signal for the viewer",
          sk: "Uloží záznam, pošle ho na čistenie a vráti zredukovaný signál pre prehliadač",
          de: "Speichert die Aufnahme, schickt sie zur Bereinigung und liefert ein reduziertes Signal für den Viewer",
          cs: "Uloží záznam, pošle ho k čištění a vrátí zredukovaný signál pro prohlížeč",
          hu: "Eltárolja a felvételt, elküldi tisztításra, és csökkentett jelet ad vissza a megjelenítőnek",
        },
      },
      {
        name: { en: "Python", sk: "Python", de: "Python", cs: "Python", hu: "Python" },
        detail: {
          en: "The worker that removes noise and artefacts from the recording",
          sk: "Proces, ktorý zo záznamu odstráni šum a artefakty",
          de: "Der Worker, der Rauschen und Artefakte aus der Aufnahme entfernt",
          cs: "Proces, který ze záznamu odstraní šum a artefakty",
          hu: "A feldolgozó, amely eltávolítja a zajt és a műtermékeket a felvételből",
        },
      },
      {
        name: { en: "Plotly", sk: "Plotly", de: "Plotly", cs: "Plotly", hu: "Plotly" },
        detail: {
          en: "The viewer cuts out the visible time window, filters it in the browser and draws it with WebGL",
          sk: "Prehliadač vyreže viditeľné časové okno, prefiltruje ho v prehliadači a vykreslí cez WebGL",
          de: "Der Viewer schneidet das sichtbare Zeitfenster aus, filtert es im Browser und zeichnet es mit WebGL",
          cs: "Prohlížeč vyřízne viditelné časové okno, profiltruje ho v prohlížeči a vykreslí přes WebGL",
          hu: "A megjelenítő kivágja a látható időablakot, a böngészőben szűri, és WebGL-lel rajzolja ki",
        },
      },
    ],
    decisions: [
      {
        title: {
          en: "WebGL instead of SVG charts",
          sk: "WebGL namiesto SVG grafov",
          de: "WebGL statt SVG-Diagrammen",
          cs: "WebGL místo SVG grafů",
          hu: "WebGL az SVG-diagramok helyett",
        },
        text: {
          en: "The first two versions of the viewer used Recharts, which draws every point as an SVG element. EEG recordings have many channels with hundreds of samples per second each, so the third version moved to Plotly's WebGL scatter plots, which draw on the GPU.",
          sk: "Prvé dve verzie prehliadača používali Recharts, ktorý kreslí každý bod ako SVG prvok. EEG záznamy majú veľa kanálov so stovkami vzoriek za sekundu, preto tretia verzia prešla na WebGL grafy z Plotly, ktoré kreslí grafická karta.",
          de: "Die ersten beiden Versionen des Viewers nutzten Recharts, das jeden Punkt als SVG-Element zeichnet. EEG-Aufnahmen haben viele Kanäle mit jeweils Hunderten Messwerten pro Sekunde, daher wechselte die dritte Version zu den WebGL-Diagrammen von Plotly, die auf der GPU zeichnen.",
          cs: "První dvě verze prohlížeče používaly Recharts, který kreslí každý bod jako SVG prvek. EEG záznamy mají mnoho kanálů se stovkami vzorků za sekundu, proto třetí verze přešla na WebGL grafy z Plotly, které kreslí grafická karta.",
          hu: "A megjelenítő első két verziója Rechartsot használt, amely minden pontot SVG-elemként rajzol. Az EEG-felvételeknek sok csatornája van, csatornánként másodpercenként több száz mintával, ezért a harmadik verzió a Plotly WebGL-es diagramjaira váltott, amelyeket a GPU rajzol.",
        },
      },
      {
        title: {
          en: "Draw only what is visible",
          sk: "Kresliť len to, čo je vidieť",
          de: "Nur zeichnen, was sichtbar ist",
          cs: "Kreslit jen to, co je vidět",
          hu: "Csak azt rajzolni, ami látszik",
        },
        text: {
          en: "The backend reduces the data before sending it, and the viewer finds the visible time window with a binary search and passes only that slice to the chart, so panning and zooming stay quick on long recordings.",
          sk: "Backend dáta pred odoslaním zredukuje a prehliadač nájde viditeľné časové okno binárnym vyhľadávaním a do grafu pošle len tento úsek, takže posun a priblíženie zostávajú rýchle aj pri dlhých záznamoch.",
          de: "Das Backend reduziert die Daten vor dem Senden, und der Viewer findet das sichtbare Zeitfenster per binärer Suche und gibt nur diesen Ausschnitt an das Diagramm, sodass Verschieben und Zoomen auch bei langen Aufnahmen flüssig bleiben.",
          cs: "Backend data před odesláním zredukuje a prohlížeč najde viditelné časové okno binárním vyhledáváním a do grafu pošle jen tento úsek, takže posun a přiblížení zůstávají rychlé i u dlouhých záznamů.",
          hu: "A backend küldés előtt csökkenti az adatot, a megjelenítő pedig bináris kereséssel megtalálja a látható időablakot, és csak ezt a szeletet adja át a diagramnak, így a görgetés és a nagyítás hosszú felvételeken is gyors marad.",
        },
      },
      {
        title: {
          en: "Filters in the browser",
          sk: "Filtre v prehliadači",
          de: "Filter im Browser",
          cs: "Filtry v prohlížeči",
          hu: "Szűrők a böngészőben",
        },
        text: {
          en: "The high-pass, low-pass and notch filters are standard biquad filters computed in the browser. Users can compare settings instantly instead of waiting for the server to process the file again.",
          sk: "Filtre hornej a dolnej priepusti a pásmovej zádrže sú štandardné bikvadratické filtre počítané v prehliadači. Používatelia môžu nastavenia porovnávať okamžite a nečakajú, kým server súbor spracuje znova.",
          de: "Hochpass-, Tiefpass- und Notch-Filter sind Standard-Biquad-Filter, die im Browser berechnet werden. Nutzer können Einstellungen sofort vergleichen, statt zu warten, bis der Server die Datei erneut verarbeitet.",
          cs: "Filtry horní a dolní propusti a pásmové zádrže jsou standardní bikvadratické filtry počítané v prohlížeči. Uživatelé mohou nastavení porovnávat okamžitě a nečekají, až server soubor zpracuje znovu.",
          hu: "A felüláteresztő, az aluláteresztő és a sávzáró szűrő szabványos biquad szűrő, amelyet a böngésző számol. A felhasználók azonnal összevethetik a beállításokat, és nem kell megvárniuk, hogy a szerver újra feldolgozza a fájlt.",
        },
      },
    ],
    lessons: [
      {
        en: "Pick the drawing technology for the size of the data. The SVG chart library was quick to start with, but the amount of data called for WebGL.",
        sk: "Technológiu kreslenia treba vyberať podľa objemu dát. S knižnicou SVG grafov sa začínalo rýchlo, no množstvo dát si vyžiadalo WebGL.",
        de: "Die Zeichentechnik muss zur Datenmenge passen. Mit der SVG-Diagrammbibliothek ging der Start schnell, aber die Datenmenge verlangte nach WebGL.",
        cs: "Technologii kreslení je třeba vybírat podle objemu dat. S knihovnou SVG grafů se začínalo rychle, ale množství dat si vyžádalo WebGL.",
        hu: "A rajzolási technológiát az adat méretéhez kell választani. Az SVG-diagramkönyvtárral gyorsan el lehetett indulni, de az adatmennyiség WebGL-t kívánt.",
      },
    ],
    gallery: [
      {
        src: "/images/projects/cleaneeg/overlay.webp",
        width: 1280,
        height: 800,
        alt: {
          en: "EEG viewer showing the raw and cleaned signal of 27 channels drawn over each other",
          sk: "EEG prehliadač s pôvodným a vyčisteným signálom 27 kanálov cez seba",
          de: "EEG-Viewer mit dem rohen und dem bereinigten Signal von 27 Kanälen übereinander",
          cs: "EEG prohlížeč s původním a vyčištěným signálem 27 kanálů přes sebe",
          hu: "EEG-megjelenítő 27 csatorna nyers és tisztított jelével egymásra rajzolva",
        },
        caption: {
          en: "Raw and cleaned signals over each other, so you can see where the noise was removed.",
          sk: "Pôvodný a vyčistený signál cez seba, aby bolo vidieť, kde zmizol šum.",
          de: "Rohes und bereinigtes Signal übereinander, damit man sieht, wo das Rauschen entfernt wurde.",
          cs: "Původní a vyčištěný signál přes sebe, aby bylo vidět, kde zmizel šum.",
          hu: "A nyers és a tisztított jel egymáson, hogy látszódjon, hol tűnt el a zaj.",
        },
      },
      {
        src: "/images/projects/cleaneeg/difference.webp",
        width: 1280,
        height: 800,
        alt: {
          en: "EEG viewer in difference mode, showing only what the cleaning removed from each channel",
          sk: "EEG prehliadač v režime rozdielu, ktorý ukazuje len to, čo čistenie z každého kanála odstránilo",
          de: "EEG-Viewer im Differenzmodus, der nur zeigt, was die Bereinigung aus jedem Kanal entfernt hat",
          cs: "EEG prohlížeč v režimu rozdílu, který ukazuje jen to, co čištění z každého kanálu odstranilo",
          hu: "EEG-megjelenítő különbség módban, amely csak azt mutatja, amit a tisztítás az egyes csatornákból eltávolított",
        },
        caption: {
          en: "The difference view shows only what was removed, with view modes on keyboard shortcuts.",
          sk: "Režim rozdielu ukazuje len to, čo sa odstránilo, a režimy sa prepínajú aj klávesovými skratkami.",
          de: "Die Differenzansicht zeigt nur, was entfernt wurde, die Ansichten lassen sich per Tastenkürzel wechseln.",
          cs: "Režim rozdílu ukazuje jen to, co se odstranilo, a režimy se přepínají i klávesovými zkratkami.",
          hu: "A különbségnézet csak az eltávolított részt mutatja, a nézetek billentyűparanccsal is válthatók.",
        },
      },
      {
        src: "/images/projects/cleaneeg/channels-64.webp",
        width: 1280,
        height: 800,
        alt: {
          en: "EEG viewer with a simulated 64-channel recording where a few channels are much noisier than the rest",
          sk: "EEG prehliadač so simulovaným 64-kanálovým záznamom, kde je niekoľko kanálov oveľa zašumenejších",
          de: "EEG-Viewer mit einer simulierten 64-Kanal-Aufnahme, in der einige Kanäle viel stärker verrauscht sind",
          cs: "EEG prohlížeč se simulovaným 64kanálovým záznamem, kde je několik kanálů mnohem zašuměnějších",
          hu: "EEG-megjelenítő egy szimulált 64 csatornás felvétellel, amelyben néhány csatorna sokkal zajosabb",
        },
        caption: {
          en: "A 64-channel recording drawn with WebGL, where bad channels stand out at once.",
          sk: "64-kanálový záznam vykreslený cez WebGL, v ktorom chybné kanály hneď vidno.",
          de: "Eine 64-Kanal-Aufnahme mit WebGL gezeichnet, in der fehlerhafte Kanäle sofort auffallen.",
          cs: "64kanálový záznam vykreslený přes WebGL, ve kterém jsou vadné kanály hned vidět.",
          hu: "WebGL-lel rajzolt 64 csatornás felvétel, amelyen a hibás csatornák azonnal feltűnnek.",
        },
      },
      {
        src: "/images/projects/cleaneeg/filters.webp",
        width: 1280,
        height: 800,
        alt: {
          en: "EEG viewer with high-pass, low-pass and notch filters set above the chart",
          sk: "EEG prehliadač s nastavenými filtrami horná priepusť, dolná priepusť a pásmová zádrž nad grafom",
          de: "EEG-Viewer mit Hochpass-, Tiefpass- und Kerbfilter über dem Diagramm",
          cs: "EEG prohlížeč s nastavenými filtry horní propust, dolní propust a pásmová zádrž nad grafem",
          hu: "EEG-megjelenítő a diagram fölött beállított felüláteresztő, aluláteresztő és sávzáró szűrővel",
        },
        caption: {
          en: "High-pass, low-pass and notch filters run in the browser, so a change shows up instantly.",
          sk: "Filtre horná a dolná priepusť a pásmová zádrž bežia v prehliadači, takže zmena sa prejaví hneď.",
          de: "Hochpass-, Tiefpass- und Kerbfilter laufen im Browser, eine Änderung ist sofort zu sehen.",
          cs: "Filtry horní a dolní propust a pásmová zádrž běží v prohlížeči, takže se změna projeví hned.",
          hu: "A felüláteresztő, aluláteresztő és sávzáró szűrő a böngészőben fut, így a változás azonnal látszik.",
        },
      },
      {
        src: "/images/projects/cleaneeg/channel-search.webp",
        width: 1280,
        height: 800,
        alt: {
          en: "Channel picker with a search field and a checkbox for each EEG channel",
          sk: "Výber kanálov s vyhľadávaním a zaškrtávacím políčkom pre každý EEG kanál",
          de: "Kanalauswahl mit Suchfeld und einem Kontrollkästchen für jeden EEG-Kanal",
          cs: "Výběr kanálů s vyhledáváním a zaškrtávacím políčkem pro každý EEG kanál",
          hu: "Csatornaválasztó keresőmezővel és jelölőnégyzettel minden EEG-csatornához",
        },
        caption: {
          en: "Channel search for picking which channels to show.",
          sk: "Vyhľadávanie kanálov na výber toho, čo sa zobrazí.",
          de: "Kanalsuche, um auszuwählen, welche Kanäle zu sehen sind.",
          cs: "Vyhledávání kanálů pro výběr toho, co se zobrazí.",
          hu: "Csatornakeresés annak kiválasztásához, mely csatornák látszódjanak.",
        },
      },
      {
        src: "/images/projects/cleaneeg/controls.webp",
        width: 1280,
        height: 800,
        alt: {
          en: "Overlay listing the viewer's keyboard and mouse controls",
          sk: "Prehľad ovládania prehliadača klávesnicou a myšou",
          de: "Übersicht der Tastatur- und Maussteuerung des Viewers",
          cs: "Přehled ovládání prohlížeče klávesnicí a myší",
          hu: "A megjelenítő billentyűzetes és egeres vezérlésének áttekintése",
        },
        caption: {
          en: "Every view, zoom and pan step has a keyboard shortcut, listed in one place.",
          sk: "Každý režim, priblíženie aj posun má klávesovú skratku, prehľadne na jednom mieste.",
          de: "Jede Ansicht, jeder Zoom- und Verschiebeschritt hat ein Tastenkürzel, alle an einem Ort aufgelistet.",
          cs: "Každý režim, přiblížení i posun má klávesovou zkratku, přehledně na jednom místě.",
          hu: "Minden nézetnek, nagyításnak és mozgatásnak van billentyűparancsa, egy helyen összegyűjtve.",
        },
      },
      {
        src: "/images/projects/cleaneeg/dashboard.webp",
        width: 1280,
        height: 844,
        alt: {
          en: "File dashboard with available credits, active cleanings and a table of uploaded recordings with their status",
          sk: "Prehľad súborov s dostupným kreditom, prebiehajúcimi čisteniami a tabuľkou nahraných záznamov a ich stavu",
          de: "Datei-Dashboard mit verfügbarem Guthaben, laufenden Bereinigungen und einer Tabelle der hochgeladenen Aufnahmen mit Status",
          cs: "Přehled souborů s dostupným kreditem, probíhajícími čištěními a tabulkou nahraných záznamů a jejich stavu",
          hu: "Fájl-irányítópult az elérhető kredittel, a folyamatban lévő tisztításokkal és a feltöltött felvételek táblázatával és állapotával",
        },
        caption: {
          en: "The dashboard with credits, running cleanings and the status of each recording.",
          sk: "Prehľad s kreditom, prebiehajúcimi čisteniami a stavom každého záznamu.",
          de: "Das Dashboard mit Guthaben, laufenden Bereinigungen und dem Status jeder Aufnahme.",
          cs: "Přehled s kreditem, probíhajícími čištěními a stavem každého záznamu.",
          hu: "Az irányítópult a kredittel, a futó tisztításokkal és az egyes felvételek állapotával.",
        },
      },
    ],
  },
];

export function getCaseStudy(id: string) {
  const study = caseStudies.find((entry) => entry.id === id);
  if (!study) return undefined;
  const job = jobs.find((entry) => entry.items.some((item) => item.id === id)) as Job;
  const item = job.items.find((entry) => entry.id === id) as WorkItem;
  return { study, job, item };
}

export const hasCaseStudy = (id: string) => caseStudies.some((entry) => entry.id === id);
