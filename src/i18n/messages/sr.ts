import type { Education, Role } from '../../data/types.ts'
import type { Messages } from './en.ts'

/** Serbian plural: 1 / 2–4 / 5+ (with 11–14 taking the 5+ form). */
const plural = (n: number, one: string, few: string, many: string) => {
  const d = n % 10
  const t = n % 100
  if (d === 1 && t !== 11) return one
  if (d >= 2 && d <= 4 && (t < 12 || t > 14)) return few
  return many
}

export const sr: Messages = {
  meta: {
    title: 'Miloš Milinkov — Softverski inženjer i veb programer',
    description:
      'Softverski inženjer u kompaniji Euronet Worldwide i samostalni veb programer iz Beograda. Pogledajte moje iskustvo, sajtove za klijente i aplikacije.',
    ogImageAlt: 'Miloš Milinkov — Softverski inženjer i veb programer',
    jobTitle: 'Softverski inženjer',
  },
  a11y: {
    skip: 'Preskoči na sadržaj',
    newTab: '(otvara se u novoj kartici)',
    toTop: 'Miloš Milinkov — na vrh stranice',
  },
  header: {
    menu: 'Meni',
    cta: 'Kontakt',
    languages: 'Jezik',
  },
  nav: {
    projects: 'Projekti',
    experience: 'Iskustvo',
    skills: 'Veštine',
    services: 'Usluge',
    about: 'O meni',
  },
  hero: {
    headline: 'Miloš Milinkov',
    roleLine: 'Softverski inženjer i veb programer',
    lead: 'Od 2022. u kompaniji Euronet Worldwide razvijam sisteme za fakturisanje i izveštavanje. Samostalno izrađujem i održavam sajtove i veb aplikacije za firme.',
    primary: 'Moji projekti',
    secondary: 'Pošaljite upit',
    portraitAlt: 'Portret Miloša Milinkova',
  },
  services: {
    title: 'Veb rešenja za firme',
    lede: 'Sarađujete direktno sa mnom, od dogovora o tome šta vam treba do izmena posle objave sajta.',
    includesLabel: (title: string) => `${title} — uključeno`,
    items: {
      websites: {
        title: 'Sajtovi za firme',
        summary: 'Brz sajt prilagođen telefonima, koji jasno objašnjava čime se bavite i olakšava kupcima da vas kontaktiraju.',
        includes: ['Dizajn po meri vašeg brenda', 'Prilagođen telefonima', 'SEO i mapa sajta', 'Linkovi za kontakt i zakazivanje'],
      },
      'web-apps': {
        title: 'Veb aplikacije i kontrolne table',
        summary: 'Pravim portale za klijente i kontrolne table prema načinu rada vašeg tima, sa zasebnim dozvolama za svaku ulogu.',
        includes: ['Prilagodljive kontrolne table', 'Server i API', 'Dizajn baze podataka', 'Prijava i korisničke uloge'],
      },
      content: {
        title: 'Sadržaj koji sami menjate',
        summary: 'Objavljujte tekstove i menjajte stranice sami, kroz jednostavan admin editor sa pregledom uživo.',
        includes: ['Jednostavan admin editor', 'Tekstovi sa slikama', 'SEO za svaku stranicu', 'Slike optimizovane za brzinu'],
      },
      care: {
        title: 'Hosting, brzina i održavanje',
        summary: 'Povezujem domen, objavljujem sajt i ažuriram ga kako se vaše poslovanje menja.',
        includes: ['Podešavanje hostinga', 'Domen i SSL', 'Bezbednosna zaglavlja', 'Izmene i ispravke'],
      },
    },
    ctaText: 'Recite mi kome je sajt namenjen i šta posetioci treba da urade. Predložiću obim posla i poslati besplatnu ponudu.',
    ctaButton: 'Zatražite besplatnu ponudu',
  },
  projects: {
    title: 'Izdvojeni projekti',
    navigation: 'Kategorije projekata',
    archiveTitle: 'Još projekata na GitHub-u',
    highlightsLabel: 'Glavne funkcije',
    enlarge: (title: string) => `Uvećajte prikaz projekta ${title}`,
    actualSize: 'Stvarna veličina',
    close: 'Zatvori prikaz',
    status: { live: 'Online', source: 'Samo kod', classified: 'Interno' },
    groups: {
      client: { title: 'Sajtovi za klijente', label: 'Klijenti' },
      apps: { title: 'Aplikacije i sistemi', label: 'Aplikacije' },
      concept: { title: 'Demo sajtovi', label: 'Demo' },
    },
    links: {
      visit: 'Posetite sajt',
      source: 'Kod',
      viewSource: 'Pogledajte kod na GitHub-u',
      noteSource: 'Bez javne demo verzije',
      noteDesktop: 'Lični projekat za Windows',
      noteClassified: 'Podaci su zaštićeni ugovorom o poverljivosti.',
    },
    screenshotAlt: (title: string) => `Snimak ekrana sajta ${title}`,
    appScreenshotAlt: (title: string) => `Snimak ekrana aplikacije ${title}`,
    items: {
      'advokat-vladic': {
        kind: 'Advokatska kancelarija',
        summary: 'Napravio sam editor sa pregledom uživo da bi advokati mogli sami da provere i objave tekstove. Sa starog sajta preneo sam 11 članaka.',
        highlights: [
          'Svaka oblast prava i svaki članak imaju zasebne podatke za pretraživače.',
          'Mapa sajta pomaže pretraživačima da pronađu obe vrste stranica.',
        ],
      },
      arizonalifts: {
        kind: 'Lični treninzi',
        summary: 'Programe treninga i objave trenerke objedinio sam na stranici prilagođenoj telefonima. Potencijalnim klijentima sada može da pošalje jedan link.',
        highlights: [
          'Na stranici se vide objave sa Instagrama i TikToka, a deljeni link ima prilagođen prikaz.',
          'Brinem o hostingu i održavanju sajta na domenu trenerke.',
        ],
      },
      'little-fern-coffee': {
        kind: 'Demo sajt · kafić',
        summary: 'Da li kafić sada radi? Stranica proverava vreme u Beogradu i ističe današnje radno vreme uz meni u stilu školske table.',
        highlights: [
          'Posebne kartice za kafu, druga pića i peciva.',
          'Ilustrovana mapa i najava događaja olakšavaju planiranje posete.',
        ],
      },
      'mabels-chair': {
        kind: 'Demo sajt · frizerski salon',
        summary: 'Posetioci mogu da uporede cene, pogledaju radove tima i isprobaju zakazivanje pored prikaza radnog vremena.',
        highlights: [
          'Uvodnu fotografiju uokviruje osvetljeno ogledalo. Oznaka pokazuje da li salon radi.',
          'Demo forma ne šalje zahteve.',
        ],
      },
      'lovely-layers': {
        kind: 'Demo sajt · poslastičarnica',
        summary: 'Sastavite tortu i pratite kako se crtež, presek i cena menjaju sa svakim izborom.',
        highlights: [
          'Pregledač iscrtava svaku kombinaciju ukusa, veličine, glazure i ukrasa.',
          'Demo forma ne šalje porudžbine.',
        ],
      },
      'prime-mover': {
        kind: 'Lični projekat · 3D anatomija',
        summary: 'Koji mišići rade tokom čučnja? Povezao sam 128 vežbi sa 86 mišića na interaktivnom modelu koji treneri mogu da podele sa klijentima.',
        highlights: [
          'Svaka uloga mišića ima posebnu šaru, pa se razlikuje i bez oslanjanja na boju.',
          'Rotirajte model ili sklanjajte slojeve da biste videli dublje mišiće.',
          'Aplikacija navodi 71 studiju. Svaka vežba i svaki mišić imaju svoj link na srpskom i engleskom.',
        ],
      },
      framedoctor: {
        kind: 'Performanse igara',
        summary: 'Povezao sam vreme iscrtavanja svakog kadra sa aktivnostima na računaru da bi igrači lakše otkrili zašto igra zastajkuje.',
        highlights: [
          'Prepoznaje kada je monitor sa visokom stopom osvežavanja podešen na 60 Hz.',
          'Vraća prethodna podešavanja po izlasku iz igre, čak i posle pada.',
        ],
      },
      keepitincheck: {
        kind: 'Praćenje resursa',
        summary: 'Bočni panel grupiše prozore po aplikaciji i pokazuje koji neaktivni procesi još zauzimaju memoriju. Vi birate šta da zatvorite.',
        highlights: [
          'Izuzima aktivnu aplikaciju, sistemske procese i zaštitni softver.',
          'Lokalno prati opterećenje procesora i zauzeće memorije i daje nedeljni izveštaj.',
        ],
      },
      disksweep: {
        kind: 'Čišćenje diska',
        summary: 'DiskSweep uz svaki fajl prikazuje procenu rizika i razlog za uklanjanje. Posebnu pažnju posvetio sam mogućnosti vraćanja fajlova.',
        highlights: [
          'Sistemski folderi, repozitorijumi koda i folderi sinhronizovani sa oblakom su izuzeti.',
          'Fajlovi se premeštaju u korpu ili karantin iz kog ih možete vratiti.',
        ],
      },
      projectanvil: {
        kind: 'Lični projekat · timski rad',
        summary: 'Osmislio sam arhitekturu aplikacije koja povezuje zadatke, beleške i odluke i radi i bez interneta. AI agenti su razvijali funkcije uz moj pregled koda.',
        highlights: [
          'Zajedničko uređivanje uživo uz odvojene dozvole za čitaoce, urednike i administratore.',
          'Podsetnici prate vremenske zone. Rezervne kopije se proveravaju i omogućavaju povratak na prethodno stanje.',
        ],
      },
      euronet: {
        kind: 'Euronet Worldwide',
        year: '2022 — danas',
        summary: 'Automatizovao sam slanje izveštaja finansijama i računovodstvu, a logiku izveštavanja smestio u bazu podataka.',
        highlights: [],
      },
      'silicon-lottery': {
        kind: 'Veb prodavnica (diplomski rad)',
        summary: 'Online prodavnica računarskih komponenti, napravljena kao moj diplomski rad.',
        highlights: ['Odvojeni bekend i frontend, sa slojevitom arhitekturom.', 'Pokreće se u kontejnerima, jednom komandom.'],
      },
    },
  },
  process: {
    title: 'Kako ćemo sarađivati',
    steps: [
      { title: 'Dogovor', text: 'Kratak razgovor ili mejl o vašim ciljevima, stranicama i roku. Dobijate jasnu, besplatnu ponudu.' },
      { title: 'Dizajn', text: 'Izgled koji odgovara vašem brendu, koji zajedno pregledamo pre nego što napišem ijednu liniju koda.' },
      { title: 'Izrada', text: 'Brze, pristupačne stranice, testirane na telefonima i računarima, sa SEO podešavanjima od početka.' },
      { title: 'Objava i održavanje', text: 'Hosting, domen i analitika su podešeni. Ostajem tu za izmene, ispravke i nove funkcije.' },
    ],
  },
  hosting: {
    title: 'Hosting na vašem nalogu',
    lede: 'Sajt objavljujem na vašem Cloudflare nalogu. Vi upravljate domenom, plaćanjem i dozvolama. U vodiču je objašnjeno kako da mi omogućite pristup bez deljenja lozinke.',
    guideButton: 'Preuzmite vodič (PDF)',
    guideOther: 'Drugi jezici',
  },
  about: {
    title: 'O meni',
    bio: [
      'Video-igre igram od detinjstva. Kad igra zastane, zanima me šta je računar radio baš u tom trenutku. Tim pitanjem se bavi FrameDoctor.',
      'Bavim se i fitnesom. U aplikaciji Prime Mover trener može na telefonu da pokaže klijentu koji mišići rade tokom vežbe.',
    ],
    factsLabel: 'Ukratko o meni',
    basedIn: 'Lokacija',
    location: 'Beograd, Srbija',
    languagesTitle: 'Jezici',
    languages: ['Srpski — maternji', 'Engleski — tečno'],
    interestsTitle: 'Interesovanja',
    interests: ['Video-igre', 'Fitnes'],
  },
  skills: {
    title: 'Tehničke veštine',
    lede: 'U kompaniji Euronet koristim C#, .NET i SQL Server. Sajtove za klijente pravim pomoću Vue-a i Vite-a. Izaberite alat da vidite na kojim projektima sam ga koristio.',
    tablistLabel: 'Grupe veština',
    groups: {
      backend: { label: 'Bekend', blurb: 'Za finansijske sisteme koristim C# i .NET, a za samostalne veb projekte Node.js i Express.' },
      frontend: { label: 'Frontend', blurb: 'Za sajt advokatske kancelarije koristio sam TypeScript, a za Prime Mover React i three.js.' },
      data: { label: 'Podaci', blurb: 'Pišem uskladištene procedure, optimizujem upite i pravim SSIS pakete za obradu finansijskih podataka.' },
      ai: { label: 'AI', blurb: 'Za ProjectAnvil sam definisao arhitekturu i standarde za pisanje koda, a zatim pregledao kod koji su napisali agenti.' },
      tools: { label: 'Alati', blurb: 'Za proveru u pregledačima koristim Playwright, a za hosting sajtova Cloudflare Workers.' },
    },
    tiers: { core: 'Glavno', proficient: 'Napredno', familiar: 'Osnovno' },
    usedIn: (n: number) => `Korišćeno u ${n} ${plural(n, 'projektu', 'projekta', 'projekata')}`,
    readoutIn: 'Povezani projekti',
    workflowText: 'Za razvoj, testove i dokumentaciju koristim Claude Code i OpenAI Codex. Objavio sam i pravila po kojima pregledam kod.',
    workflowLink: 'claude-workflow na GitHub-u',
  },
  experience: {
    title: 'Iskustvo i obrazovanje',
    roles: [
      {
        title: 'Programer softverskih aplikacija',
        org: 'Euronet Worldwide',
        place: 'Beograd',
        period: '2022 — danas',
        points: [
          {
            label: 'Fakturisanje i plaćanja',
            text: 'Razvijam i održavam sistem koji automatski izdaje fakture i prati plaćanja za potrebe finansija i računovodstva.',
          },
          {
            label: 'DCC izveštaji',
            text: 'Automatizovao sam slanje izveštaja mejlom. Obračune sam realizovao u uskladištenim procedurama koje optimizujem i puštam u rad.',
          },
          {
            label: 'Povezivanje sistema',
            text: 'Projektujem tokove za prenos i obradu finansijskih podataka između internih i eksternih sistema.',
          },
        ],
      },
      {
        title: 'Frilens veb programer',
        org: 'Samostalno',
        place: 'Beograd',
        period: '2024 — danas',
        points: [
          {
            text: 'Pravim sajtove za male firme — advokatsku kancelariju, građevinsku firmu i fitnes trenerku — od zahteva i izrade do SEO-a, objave i održavanja.',
          },
        ],
      },
      {
        title: 'Predavač programiranja',
        org: 'Kliker IT centar za decu',
        place: 'Beograd',
        period: '2021 — 2023',
        points: [
          { label: 'Kursevi', text: 'Osmislio sam i predavao početne kurseve programiranja i izrade igara za decu različitog uzrasta.' },
          {
            label: 'Nastava i materijali',
            text: 'Prilagođavao sam metode nivou svake grupe i održavao materijale u skladu sa trendovima u programiranju.',
          },
          { label: 'Mentorstvo', text: 'Obučavao sam i mentorisao nove predavače.' },
        ],
      },
    ] as Role[],
    education: [
      {
        degree: 'Diplomirani inženjer računarstva (osnovne studije)',
        school: 'Visoka škola elektrotehnike i računarstva',
        place: 'Beograd',
        period: '2019 — 2023',
        points: [
          'Usmerenje na objektno orijentisano programiranje, uz uravnotežen rad na bekendu i frontendu.',
          'Za diplomski rad izradio sam Silicon Lottery, veb prodavnicu računarskih komponenti.',
        ],
      },
    ] as Education[],
  },
  contact: {
    title: 'Hajde da razgovaramo',
    lede: 'Tražite inženjera? Napišite mi nešto o timu i poziciji. Ako vam treba sajt ili aplikacija, pošaljite kratak opis i željeni rok.',
    emailButton: 'Pišite mi',
    copyButton: 'Kopiraj mejl',
    copyAria: 'Kopiraj e-mail adresu',
    copied: 'E-mail adresa je kopirana',
    copyFailed: (email: string) => `Kopiranje nije uspelo — adresa je ${email}`,
    mailSubject: 'Upit preko portfolija',
    labels: { email: 'E-mail', linkedin: 'LinkedIn', github: 'GitHub', location: 'Lokacija' },
  },
  error: {
    code: 'Greška 404',
    title: 'Stranica nije pronađena',
    message: 'Link je možda zastareo ili je stranica premeštena.',
    back: 'Povratak na portfolio',
  },
  footer: {
    built: 'Ovaj sajt sam dizajnirao i izradio.',
    source: 'Izvorni kod na GitHub-u',
    top: 'Na vrh',
  },
}
