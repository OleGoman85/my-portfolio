import type { PortfolioContent } from './types'

export const fiContent: PortfolioContent = {
  languageName: 'Suomi',
  nav: [
    { label: 'Profiili', target: 'profile' },
    { label: 'Kokemus', target: 'experience' },
    { label: 'Ohjelmistokehitys', target: 'software' },
    { label: 'Pätevyydet', target: 'credentials' },
    { label: 'Yhteys', target: 'contact' },
  ],
  hero: {
    location: 'Helsinki, Finland',
    name: 'Oleg Goman',
    roles: ['Esihenkilötyö', 'Turvallisuus', 'Ohjelmistokehitys'],
    intro:
      'Monipuolinen ammattilainen, jolla on vahva käytännön kokemus henkilöstön johtamisesta, turvallisuudesta ja operatiivisesta työstä sekä ohjelmistokehityksen koulutus Hive Helsingistä.',
    primaryAction: 'Tutustu profiiliini',
    secondaryAction: 'Ota yhteyttä',
    portraitAlt: 'Oleg Gomanin profiilikuva',
    stats: [
      { value: '50', label: 'henkilön tiimejä johdettuna' },
      { value: '3 000+', label: 'Hive-projektituntia' },
      { value: '3', label: 'työkieltä' },
    ],
  },
  profile: {
    eyebrow: 'Profiili',
    title: 'Yksi profiili, kolme vahvaa osaamisaluetta',
    intro:
      'Yhdistän ihmisten johtamisen, vastuullisen toiminnan ja teknisen ongelmanratkaisun. Pitkä käytännön kokemus antaa vahvan pohjan myös uudelle uralle teknologian parissa.',
    areas: [
      {
        key: 'leadership',
        title: 'Esihenkilötyö ja operatiivinen johtaminen',
        text:
          'Olen johtanut monikulttuurisia työryhmiä matkustaja-aluksilla, koordinoinut henkilöstöresursseja ydinvoimalaitoksen vuosihuollossa ja vastannut oman ravintolan toiminnasta.',
        highlights: [
          '30–50 henkilön työryhmät',
          'Resurssi- ja työvuorosuunnittelu',
          'Perehdytys, laatu ja asiakasyhteistyö',
        ],
      },
      {
        key: 'security',
        title: 'Turvallisuus ja toiminta paineen alla',
        text:
          'Kokemukseni kattaa Helsingin vankilan, matkustaja-alukset, tapahtumat, ravintolat ja kansainvälisen turvallisuuskoulutuksen. Toimin rauhallisesti, tarkasti ja ohjeiden mukaisesti.',
        highlights: [
          'Säännellyt toimintaympäristöt',
          'Haastavien tilanteiden hallinta',
          'Vuorovaikutus ja vastuullinen päätöksenteko',
        ],
      },
      {
        key: 'software',
        title: 'Ohjelmistokehitys',
        text:
          'Valmistuin Hive Helsingistä vuonna 2025. Rakennan web-, mobiili- ja backend-ratkaisuja TypeScriptillä, Reactilla, React Nativella ja Node.js:llä sekä hyödynnän vahvaa C- ja C++-pohjaa.',
        highlights: [
          'Full stack- ja mobiiliprojektit',
          'C, C++, TypeScript ja JavaScript',
          'Linux, Git, REST API:t ja tietokannat',
        ],
      },
    ],
  },
  experience: {
    eyebrow: 'Työkokemus',
    title: 'Kokemus vastuusta, ihmisistä ja muuttuvista tilanteista',
    intro:
      'Työurani on rakentunut tehtävistä, joissa luottamus, selkeä viestintä ja kyky ratkaista ongelmia käytännössä ovat olleet keskeisiä.',
    items: [
      {
        period: '2023–2025',
        role: 'Ohjelmistokehitys',
        company: 'Hive Helsinki · 42 Network',
        description:
          'Yli 3 000 tuntia projektioppimista C:llä ja C++:lla: algoritmit, Unix, monisäikeisyys, verkot, Docker, Git, vertaisarviointi ja tiimityö.',
      },
      {
        period: '2020–2022',
        role: 'Vartija',
        company: 'Rikosseuraamuslaitos · Helsingin vankila',
        description:
          'Turvallisuus- ja valvontatehtävät tarkasti säännellyssä ympäristössä. Vastuullista päätöksentekoa, yhteistyötä ja haastavien tilanteiden rauhallista ratkaisemista.',
      },
      {
        period: '2020',
        role: 'Vuosihuollon työnjohtaja',
        company: 'Loviisan ydinvoimalaitos',
        description:
          'Työryhmien ja henkilöstöresurssien koordinointi, tehtävien priorisointi sekä turvallisten toimintatapojen varmistaminen.',
      },
      {
        period: '2016–2019',
        role: 'Yrittäjä ja ravintolapäällikkö',
        company: 'Ravintolaliiketoiminta',
        description:
          'Vastuu henkilöstöstä, työvuoroista, asiakaspalvelusta, hankinnoista, varastosta sekä myynnin, kustannusten ja kannattavuuden seurannasta.',
      },
      {
        period: '2012–2016',
        role: 'Ryhmänvetäjä, palveluvastaava ja työnjohtaja',
        company: 'SOL Palvelut Oy · Viking Line',
        description:
          'Monikulttuuristen 30–50 henkilön työryhmien päivittäinen johtaminen matkustaja-aluksilla, työn suunnittelu ja laadun varmistaminen.',
      },
      {
        period: '2007–2020',
        role: 'Järjestyksenvalvoja',
        company: 'Narikka Oy · Silja Line · toimeksiannot',
        description:
          'Asiakaspalvelu- ja turvallisuustehtävät ravintoloissa, tapahtumissa, kasinoilla ja matkustaja-aluksilla.',
      },
    ],
  },
  software: {
    eyebrow: 'Ohjelmistokehitys',
    title: 'Tekninen osaaminen käytännön projekteissa',
    intro:
      'Ohjelmistokehitys on uusin ammatillinen suuntani. Hive Helsingin järjestelmäprojektien lisäksi rakennan omia full stack -mobiilisovelluksia.',
    projectsTitle: 'Valitut projektit',
    skillsTitle: 'Teknologiat ja työkalut',
    projects: [
      {
        title: 'SportBody',
        status: 'Kehitteillä',
        description:
          'Mobiilisovellus urheilutapahtumien löytämiseen ja järjestämiseen. Karttahaku, käyttäjäprofiilit, keskustelut, tunnistautuminen, kuvien hallinta ja PostgreSQL-backend.',
        tags: ['React Native', 'Expo', 'TypeScript', 'Express', 'PostgreSQL'],
      },
      {
        title: 'CarePing',
        status: 'Kehitteillä',
        description:
          'Kahden käyttäjäroolin turvallisuus- ja lääkemuistutussovellus. Paikalliset ilmoitukset, safety check-in, SOS-toiminnot ja Fastify API.',
        tags: ['React Native', 'Expo', 'Fastify', 'REST API', 'Notifications'],
      },
      {
        title: 'Hive Helsinki -projektit',
        description:
          'Pitkäkestoisia C- ja C++-projekteja Linux-ympäristössä: shell, grafiikka, monisäikeisyys, verkot, kontit ja full stack -lopputyö.',
        tags: ['C', 'C++', 'Linux', 'Docker', 'Git'],
      },
    ],
    skills: [
      {
        title: 'Web ja mobiili',
        items: [
          'HTML5',
          'CSS3',
          'TypeScript',
          'JavaScript',
          'React',
          'Next.js',
          'React Native',
          'Expo',
          'Flutter',
        ],
      },
      {
        title: 'Backend ja data',
        items: ['Node.js', 'Express', 'Fastify', 'REST API', 'PostgreSQL', 'Firebase', 'SQL'],
      },
      {
        title: 'Järjestelmät ja työkalut',
        items: ['C', 'C++', 'Linux', 'Git', 'GitHub', 'Docker (perusteet)', 'Bash', 'VS Code'],
      },
    ],
    githubAction: 'Katso GitHub-profiili',
  },
  credentials: {
    eyebrow: 'Pätevyydet',
    title: 'Koulutus, sertifikaatit ja suositukset',
    intro:
      'Osaamiseni taustalla on projektipohjainen tekninen koulutus sekä käytännön työ ja sertifioitu turvallisuuskoulutus.',
    items: [
      {
        title: 'Hive Helsinki Alumni',
        detail: 'Ohjelmistokehityksen pakolliset opinnot suoritettu',
        year: '2025',
      },
      {
        title: 'Close Protection Operative',
        detail: 'European Security Academy · 140 tuntia',
        year: '2014',
      },
      {
        title: 'Private Military Contractor',
        detail: 'European Security Academy · 70 tuntia',
        year: '2014',
      },
      {
        title: 'Vartijan koulutukset',
        detail: 'Amiedu · vartijan työn perusteet ja peruskurssi',
        year: '2014',
      },
      {
        title: 'STCW Security Training',
        detail: 'Security Awareness ja Designated Security Duties',
        year: '2015',
      },
    ],
    recommendationsTitle: 'Mitä minusta on sanottu',
    recommendations: [
      {
        quote:
          'Tarkka, täsmällinen ja luotettava työntekijä, jolle voi antaa haastaviakin tehtäviä.',
        source: 'Rikosseuraamusesimies · Helsingin vankila',
      },
      {
        quote:
          'Hän on hoitanut tehtävänsä tunnollisesti ja kiitettävin tuloksin sekä osoittanut olevansa luotettava yhteistyökumppani.',
        source: 'Housekeeper · Viking Line',
      },
    ],
    documentsTitle: 'Todistukset ja suositukset',
    recommendationsAction: 'Suositukset (PDF)',
    languagesTitle: 'Kielet',
    languages: [
      { language: 'Venäjä', level: 'Äidinkieli' },
      { language: 'Suomi', level: 'Sujuva työskentelytaso' },
      { language: 'Englanti', level: 'Sujuva työskentelytaso' },
    ],
    certificatesAction: 'Todistukset (PDF)',
  },
  contact: {
    eyebrow: 'Yhteystiedot',
    title: 'Otetaan yhteyttä',
    intro:
      'Olen kiinnostunut tehtävistä, joissa voin hyödyntää johtamis-, turvallisuus- tai ohjelmistokehitysosaamistani ja jatkaa ammatillista kehittymistä.',
    emailLabel: 'Sähköposti',
    phoneLabel: 'Puhelin',
    locationLabel: 'Sijainti',
    closing: 'Kiitos vierailustasi.',
  },
  footer: 'Suunniteltu ja rakennettu Next.js:llä ja TypeScriptillä.',
}
