# JNV dashboard – instruksjoner for Claude Code

Statisk nettside (GitHub Pages) som viser kinobesøk for filmen «Julenissens verksted» i 14 land.

## Filer
- `index.html` – layout, stil og grafer (ren SVG, ingen biblioteker). Endres sjelden.
- `data.js` – ALLE tall, titler, datoer og lenker. Oppdater tall her.
- `favicon.svg` – faneikon (nisselue).
- `scripts/daglig-sjekk.sh` – kjøres kl. 09:30 hver dag av launchd på Haralds Mac
  (`~/Library/LaunchAgents/no.jnv-dashboard.daglig.plist`). Kjører Claude med
  `scripts/daglig-sjekk-prompt.md`, validerer data.js, committer og pusher. Logg: `~/Library/Logs/jnv-dashboard.log`.
  Jobben bruker en egen klone i `~/Library/Application Support/jnv-dashboard` (macOS blokkerer
  bakgrunnsjobber fra Dokumenter). Kjør derfor `git pull` her før du endrer noe.

## Regler ved oppdatering av tall
- Legg til ny uke i `uker` (ISO-uke, f.eks. `{ id: "2026-U47", navn: "Uke 47", periode: "16.–22. nov" }`).
- `seere` per land er besøk *i den uka*, ikke akkumulert. Hvis kilden bare gir akkumulert tall,
  regn ut differansen mot forrige uke og skriv det i `merknad`.
- Ikke endre rekkefølgen i `land` – rekkefølgen bestemmer fargen.
- Oppdater `oppdatert` til dagens dato.
- Bruk bare tall fra kildene under. Ikke finn på tall; la `seere: {}` stå tom hvis tall mangler.

## Kilder
- Norge: filmweb.no/kinotoppen (helgetall «Besøk» og akkumulert «Totalt» per film). Siden lages med
  JavaScript, så hent tallene fra Filmwebs GraphQL-API med GET (fungerer med WebFetch):
  `https://movieinfoqs.filmweb.no/graphql?query={movieQuery{getMovieChart(date:"2026-12-07",chartType:"weekend",max:50){periodStart periodEnd movieChartItem{admissions admissionsToDate weeksOnList movie{title}}}}}`
  `date` = en dag etter helgen du vil ha (gir siste helg før datoen). `admissionsToDate` = totalt per søndag.
  Ukas tall = totalt denne søndagen minus totalt forrige søndag. (`chartType:"week"` går fredag–torsdag og passer ikke ISO-uker.)
- Sverige: bioguiden.se (Biotoppen), filminstitutet.se
- Danmark: dfi.dk (aktuelt billetsalg), kino.dk
- Finland: ses.fi (Top 20 / katsojaluvut), filmikamari.fi
- Tyskland: FFA (ffa.de), insidekino.de (helgetopp, f.eks. insidekino.de/DTop10/26/DTop2026NOV26.htm –
  «Besucher bis Sonntag» = akkumulert)
- Slovakia: ufd.sk (aktuálny top 20). PDF-ene (f.eks. ufd.sk/wp/wp-content/uploads/2026/12/vikend-10.12.2026.pdf) har
  ikke tekstlag for WebFetch, men kan leses ved å laste dem ned og åpne fila med Read-verktøyet (det viser PDF-sider).
  Ufd.sk blokkerer curl. Tsjekkisk XLS kan leses med Python + xlrd (installer i en venv).
- Polen: kinometrics.pl/en/film/warsztat-swietego-mikolaja (KinoMetrics-anslag; dagstabell «Last 7 days»
  og «Box Office Total»). Siden viser bare de siste 7 dagene, så les den minst én gang i uka.
  «Box Office Total» tar med dagens (ufullstendige) tall; dagstallet blir justert dagen etter. Ellers boxoffice.pl / Vivarto.
- Sveits: procinema.ch/de/statistics/top50weekly/ (filmen heter «Santa's Workshop» der; filmside
  procinema.ch/de/statistics/filmdb/1024944.html). ProCinema-uker går torsdag–onsdag.
- Tsjekkia: ufd.cz (TOP 20 ČR, månedsartikkel med XLS per uke, f.eks. ufd.cz/files/article/1580/top20-2026-48cz.xls).
  Kolonnen «Min. týden diváci» = hele forrige uke (tor–ons), «Víkend diváci» = siste helg. Uker starter torsdag.
- Latvia, Litauen, Estland, Hellas: ingen fast kilde for besøkstall ennå. For Litauen er Lietuvos kino centras (lkc.lt)
  et naturlig sted å lete; ellers be brukeren om tall.
- Østerrike: ingen fast kilde ennå (tall opplyst av brukeren). Distributør Polyfilm, premiere 26.11.

## Etter endring
Åpne `index.html` i nettleseren og sjekk at tallene stemmer. Commit med en kort melding,
f.eks. «Oppdatert tall uke 47», og push til GitHub.

## Bakgrunn
- Film: «Julenissens verksted» (Qvisten Animation, 2026), regi Rasmus A. Sivertsen og Mette Tange.
- Lokale titler og premierer (alle 2026):
  NO *Julenissens verksted* 6.11 · SK *Santova čarovná dielňa* 5.11 · DK *Jagten på julens magi* 12.11 ·
  SE *Jakten på jultomtens verkstad* 13.11 · FI *Joulupukin salainen paja* 13.11 ·
  DE *Auf der Suche nach der Weihnachtswerkstatt* 26.11 ·
  CH *Auf der Suche nach der Weihnachtswerkstatt* 12.11 · CZ *Santova kouzelná dílna* 5.11 ·
  AT *Auf der Suche nach der Weihnachtswerkstatt* 26.11 · PL *Warsztat Świętego Mikołaja* 4.12 ·
  LV *Ziemassvētku vecīša darbnīca* 4.12 · LT *Kalėdų Senelio dirbtuvės* 11.12 · EE *Jõuluvana töökoda* 11.12 ·
  GR *Το Εργαστήρι του Άγιου Βασίλη* 17.12.
- dfi.dk, filminstitutet.se og Bioguiden-PDF-ene blokkerer automatisk henting – be brukeren om
  skjermbilde eller fil når tall mangler.
- Filmikamari sine tall er betalt – bruk ses.fi for Finland.
- Slovakiske UFD-uker starter torsdag.
- Første graf viser seere per uke per land; andre graf viser akkumulerte totaler (sum fra start til og med hver uke).
