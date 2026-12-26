// =====================================================================
// JNV dashboard – DATA
// Dette er den eneste fila du trenger å endre for å oppdatere tallene.
// Uker er ISO-uker (mandag–søndag). "seere" = kinobesøk i den uka.
// La "seere" stå som tom liste [] hvis landet ikke har tall ennå.
// =====================================================================

window.JNV_DATA = {
  film: "Julenissens verksted",
  oppdatert: "2026-12-26",

  // Uker som vises i grafen (rekkefølge = x-aksen)
  uker: [
    { id: "2026-U45", navn: "Uke 45", periode: "2.–8. nov" },
    { id: "2026-U46", navn: "Uke 46", periode: "9.–15. nov" },
    { id: "2026-U47", navn: "Uke 47", periode: "16.–22. nov" },
    { id: "2026-U48", navn: "Uke 48", periode: "23.–29. nov" },
    { id: "2026-U49", navn: "Uke 49", periode: "30. nov–6. des" },
    { id: "2026-U50", navn: "Uke 50", periode: "7.–13. des" },
    { id: "2026-U51", navn: "Uke 51", periode: "14.–20. des" }
  ],

  // Fast rekkefølge = fast farge per land. Ikke endre rekkefølgen.
  land: [
    {
      kode: "NO", navn: "Norge",
      tittel: "Julenissens verksted",
      premiere: "2026-11-06",
      distributor: "Nordisk Film Distribusjon",
      seere: { "2026-U45": 59719, "2026-U46": 40941, "2026-U47": 38520, "2026-U48": 28342, "2026-U49": 35702, "2026-U50": 32804, "2026-U51": 31067 },
      merknad: "Kilde: Filmweb Kinotoppen (helg). Filmweb gir «Totalt» akkumulert per søndag; ukas tall = differanse mot forrige søndag. Totalt per søndag: 8.11 59 719 (inkl. førpremierer), 15.11 100 660, 22.11 139 180, 29.11 167 522, 6.12 203 224, 13.12 236 028, 20.12 267 095. Helgetall: 56 503, 34 485, 30 073, 21 490, 26 989, 23 985, 21 402. Uke 51 = differanse (267 095 − 236 028) = 31 067. Rettet 26.12: Filmweb viser nå 267 095 per 20.12 (tidligere 266 912), så uke 51 er 31 067 (før 30 884). Rettet 23.12: Filmweb viste 266 912 per 20.12 (tidligere 266 884). Rettet 22.12: Filmweb har justert totalene til 203 224 (6.12), 236 028 (13.12) og 266 884 (20.12), så uke 49 er 35 702, uke 50 er 32 804 og uke 51 er 30 856. Tidligere rettinger (tall i dem er nå overskrevet): 19.12: Filmweb viser nå 235 869 per 13.12 (tidligere 235 769), så uke 50 er 32 859 (før 32 759). Rettet 18.12: Filmweb viser nå 235 769 per 13.12 (tidligere 235 771), så uke 50 er 32 759 (før 32 761). Rettet 17.12: Filmweb har justert totalen per 6.12 til 203 010 (tidligere 202 835), så uke 49 er 35 488 (før 35 313) og uke 50 er 32 761 (før 32 936). Uke 45–48 er regnet om fra kino.no-tall til Filmweb-tall 7.12 (små avvik, f.eks. 167 365 hos kino.no mot 167 522 hos Filmweb per 29.11).",
      kilde: "https://www.filmweb.no/kinotoppen",
      trailer: { url: "https://www.nfkino.no/film/julenissens-verksted", tekst: "Trailer hos Nordisk Film Kino" },
      anmeldelser: [
        { kilde: "NRK", url: "https://www.nrk.no/artikkel/julenissens-verksted-sjarmerande-eventyrspenning-1531569" },
        { kilde: "Moviezine", url: "https://www.moviezine.no/anmeldelser/anmeldelse-julenissens-verksted-en-ny-norsk-juleslager" },
        { kilde: "Filmkikk", url: "https://filmkikk.no/anmeldelse.php?id=8915" },
        { kilde: "Barnevakten", url: "https://www.barnevakten.no/film/julenissens-verksted/" },
        { kilde: "Dagsavisen", url: "https://www.dagsavisen.no/kultur/julenissens-verksted-solid-og-trygg-julemoro-pa-kino/10622136" },
        { kilde: "byAgder", url: "https://byagder.no/julenissens-verksted-skrev-norsk-kinohistorie-over-42-000-sa-filmen-pa-en-dag/" },
        { kilde: "byDrammen", url: "https://bydrammen.no/julenissens-verksted-skrev-norsk-kinohistorie-over-42-000-sa-filmen-pa-en-dag/" },
        { kilde: "Tara", url: "https://tara.no/kultur/jeg-startet-med-dette-prosjektet-da-jeg-forsto-at-fa-tor-a-synge-for-barna-sine" },
        { kilde: "IMDb", url: "https://www.imdb.com/title/tt41475646/" },
        { kilde: "Moviezine (Kinotoppen)", url: "https://www.moviezine.no/nyheter/pensjonssuksessen-ma-se-seg-slatt-norsk-julefilm-overtar-kinotronen" },
        { kilde: "Rushprint", url: "https://rushprint.no/2026/11/tre-norske-filmer-overst-pa-kinotoppen-2/" },
        { kilde: "SMP (NTB)", url: "https://www.smp.no/kultur/n/wdEoxL/julenissens-verksted-satte-rekord-paa-kinodagen" },
        { kilde: "Filmweb", url: "https://www.filmweb.no/filmnytt/sissel-kyrkjebo-qvisten-ny-julefilm" },
        { kilde: "Nettavisen (NTB)", url: "https://www.nettavisen.no/kjendis/sissel-kyrkjebo-i-ny-julefilm-bygget-pa-egner-historie/s/5-95-3102794" },
        { kilde: "Dagens.no", url: "https://www.dagens.no/underholdning/tidenes-kinobrak-norsk-julefilm-knuste-alle-rekorder-pa-den-store-kinodagen" },
        { kilde: "Film & Kino", url: "https://kino.no/rekordbesok-pa-den-store-kinodagen-norsk-familiefilm-skrev-kinohistorie/" }
      ]
    },
    {
      kode: "SK", navn: "Slovakia",
      tittel: "Santova čarovná dielňa",
      premiere: "2026-11-05",
      distributor: "Forum Film Slovakia",
      seere: { "2026-U45": 5205, "2026-U46": 2875, "2026-U47": 2823, "2026-U48": 1843, "2026-U49": 6346, "2026-U50": 1781, "2026-U51": 2106 },
      merknad: "Tall fra UFD-listene (PDF) 12.11, 19.11 og 26.11. UFD-uker går torsdag–onsdag: uke 45 her = 5.–11.11, uke 46 = 12.–18.11, uke 47 = 19.–25.11, uke 48 = 26.11.–2.12 (kolonnen «Min. týždeň divákov»). Uke 48: 1 843 (helgen 26.–29.11: 1 087, nr. 9, 25 kinoer). Totalt 16 672 per 6.12. Uke 46 og 47 er rettet 1.12 (tidligere 2 587 og 2 568, som var helgetall/differanser). Rettet 15.12 fra UFD-lista 10.12 (PDF): uke 49 = hele UFD-uka 3.–9.12 (6 346, tidligere bare helgen 3 926). Totalt 20 522 per 13.12. Rettet 21.12 fra UFD-lista 17.12 (PDF): uke 50 = hele UFD-uka 10.–16.12 (1 781, tidligere bare helgen 1 430). Uke 51 er bare helgen 17.–20.12 (2 106, nr. 9, 37 kinoer). Totalt 22 979 per 20.12.",
      kilde: "https://www.ufd.sk/aktualny-top-20/",
      trailer: { url: "https://www.forumfilm.sk/santova-carovna-dielna", tekst: "Trailer hos Forum Film" },
      anmeldelser: [
        { kilde: "ČSFD", url: "https://www.csfd.sk/film/1789666-santova-carovna-dielna/prehlad/" },
        { kilde: "Feminity (Zoznam)", url: "https://feminity.zoznam.sk/cl/2005520/9540767/Najkrajsi-vianocny-darcek-do-papiera-nezabalite--Presvedci-vas-o-tom-nova-rozpravka" },
        { kilde: "Mediaklik", url: "https://www.mediaklik.sk/filmy/clanok/2065115-slovaci-sa-dockaju-novej-vianocnej-rozpravky-do-kin-dorazi-uz-o-par-dni-jej-pribeh-ukryva-velke-tajomstvo" },
        { kilde: "Kinofilmy.sk", url: "https://www.kinofilmy.sk/filmy/santova-carovna-dielna/" }
      ]
    },
    {
      kode: "FI", navn: "Finland",
      tittel: "Joulupukin salainen paja",
      premiere: "2026-11-13",
      distributor: "Nordisk Film Finland",
      seere: { "2026-U46": 3506, "2026-U47": 3815, "2026-U48": 3061, "2026-U49": 3119, "2026-U50": 2873, "2026-U51": 2193 },
      merknad: "Uke 46: åpningshelgen 13.–15. nov (5. plass, 72 kinoer). Uke 47 = differanse i akkumulert (7 321 − 3 506); helgen 20.–22. nov: 2 796 (5. plass, 67 kinoer). Uke 48 = differanse (10 382 − 7 321) = 3 061; helgen 27.–29.11: 2 290 (8. plass, 72 kinoer), 10 382 totalt per 29.11 (bekreftet av SES Top 20 30.11). Uke 49 = differanse (13 501 − 10 382) = 3 119; helgen 4.–6.12: 2 196 (7. plass, 68 kinoer), 13 501 totalt per 6.12 (SES Top 20 7.12). Uke 50 = differanse (16 374 − 13 501) = 2 873; 16 374 totalt per 13.12, opplyst av brukeren 15.12. Uke 51 = differanse (18 567 − 16 374) = 2 193; helgen 18.–20.12: 1 704 (9. plass, 61 kinoer), 18 567 totalt per 20.12 (SES Top 20 21.12).",
      kilde: "https://www.ses.fi/ajankohtaista/top-20-lapin-sota-palasi-itsenaisyyspaivan-naytoksilla-listakarkeen/",
      trailer: { url: "https://www.youtube.com/watch?v=X5Gf3rpxKhE", tekst: "YouTube (finsk)" },
      anmeldelser: [
        { kilde: "Filminurkka (YouTube)", url: "https://www.youtube.com/watch?v=jnvtEh05Ah4" },
        { kilde: "Yle Svenska", url: "https://yle.fi/a/7-10108863" },
        { kilde: "Muropaketti", url: "https://muropaketti.com/elokuvat/elokuvauutiset/veri-lentaa-eika-rauhasta-ole-tietoakaan-syksyn-uusissa-jouluelokuvissa-joulupukki-on-vampyyri-ja-tappaa-pahiksia/" }
      ]
    },
    {
      kode: "SE", navn: "Sverige",
      tittel: "Jakten på jultomtens verkstad",
      premiere: "2026-11-13",
      distributor: "Nordisk Film",
      seere: { "2026-U46": 5355, "2026-U47": 7007, "2026-U48": 3180, "2026-U49": 2866, "2026-U50": 2402 },
      merknad: "Tall fra Nordisk Film, opplyst i e-post. 12 362 besøkende totalt per 22.11 og 15 542 totalt per 29.11. Uke 47: 7 007 i helgen 20.–22.11. Uke 48: 2 972 i helgen 27.–29.11, mens differansen i kumulativt tall per 29.11 mot 22.11 gir 3 180 for hele uka. Uke 49 = differanse (18 408 − 15 542) = 2 866; 18 408 totalt per 6.12, opplyst av brukeren 8.12. Uke 46 er estimert som 12 362 − 7 007 = 5 355. Nr. 7 på Biotoppen uke 46. Uke 50 = differanse (20 810 − 18 408) = 2 402; 20 810 totalt per 13.12, opplyst av brukeren 15.12.",
      kilde: "https://www.bioguiden.se/",
      trailer: { url: "https://youtu.be/mxnVMOpO09M", tekst: "YouTube (svensk)" },
      anmeldelser: [
        { kilde: "MovieZine", url: "https://www.moviezine.se/nyheter/ny-julfilm-charmar-kritikerna-ett-maste-for-barnfamiljer" },
        { kilde: "Metro Mode", url: "https://metromode.se/film-och-tv/ny-norsk-julfilm-tar-barnfamiljerna-till-jultomtens-hemliga-verkstad/" },
        { kilde: "Feber", url: "https://feber.se/film/flicka-letar-efter-tomten-i-jakten-pa-jultomtens-verkstad/498172/" }
      ]
    },
    {
      kode: "DK", navn: "Danmark",
      tittel: "Jagten på julens magi",
      premiere: "2026-11-12",
      distributor: "Nordisk Film Distribution",
      seere: { "2026-U46": 6385, "2026-U47": 5000, "2026-U48": 4867, "2026-U49": 6211, "2026-U50": 6447 },
      merknad: "11 385 besøkende totalt per 22.11 og 16 252 solgte billetter totalt per 29.11, opplyst av brukeren. Fordelingen per uke er estimert: 6 385 i premiereuka 12.–15.11 og 5 000 i uke 47 (16.–22.11). Uke 48 = differanse (16 252 − 11 385) = 4 867. Uke 49 = differanse (22 463 − 16 252) = 6 211; 22 463 totalt per 6.12, opplyst av brukeren 8.12. Tallene er ikke bekreftet av DFI. Uke 50 = differanse (28 910 − 22 463) = 6 447; 28 910 totalt per 13.12, opplyst av brukeren 15.12.",
      kilde: "https://www.nfbio.dk/film/jagten-paa-julens-magi",
      trailer: { url: "https://www.youtube.com/watch?v=7Fhro1JmQjA", tekst: "YouTube" },
      anmeldelser: [
        { kilde: "Filmmagasinet Ekko", url: "https://www.ekkofilm.dk/anmeldelser/jagten-pa-julens-magi/" },
        { kilde: "Kino.dk", url: "https://kino.dk/nyheder/i-ny-julefilm-minder-danske-stjerner-os-om-at-vi-ikke-behover-klare-alting-alene" },
        { kilde: "Stemmerne", url: "https://stemmerne.dk/anbefaling-jagten-paa-julens-magi-en-fremragende-julefortaelling-for-hele-familien/" },
        { kilde: "CPH Culture", url: "https://cphculture.dk/jagten-paa-julens-magi/" },
        { kilde: "Apropos Magazine", url: "https://www.aproposmagazine.com/articles/anmeldelse-jagten-pa-julens-magi" },
        { kilde: "Filmsiden", url: "https://filmsiden.dk/trailers/trailer-til-jagten-paa-julens-magi/" }
      ]
    },
    {
      kode: "DE", navn: "Tyskland",
      tittel: "Auf der Suche nach der Weihnachtswerkstatt",
      premiere: "2026-11-26",
      distributor: "Capelight Pictures",
      seere: { "2026-U48": 21407, "2026-U49": 28238, "2026-U50": 42223, "2026-U51": 42235 },
      merknad: "Tall fra insidekino.de (Top 20 Deutschland, helgen 26.–29.11): 19 527 besøk torsdag–søndag (nr. 10, 433 kinoer), 21 407 totalt per 29.11. Uke 48 = totalen, som også tar med 1 880 besøk før torsdag (trolig førpremierer). Uke 49 = differanse (49 645 − 21 407) = 28 238; 49 645 totalt per 6.12 («Besucher bis Sonntag», insidekino.de Top 20 uke 49, rettet 9.12; tidligere 49 366 opplyst av brukeren). Helgen 3.–6.12: 23 953 (nr. 10, 490 kinoer). Ikke bekreftet av FFA ennå. Uke 50 = differanse (91 868 − 49 645) = 42 223; 91 868 totalt per 13.12, opplyst av brukeren 15.12. Uke 50 bekreftet 21.12 av endelig insidekino-liste (helgen 10.–13.12: 34 143, nr. 10, 555 kinoer; 91 868 bis Sonntag). Uke 51 = differanse (134 103 − 91 868) = 42 235; 134 103 «Besucher bis Sonntag» per 20.12 (insidekino.de endelig liste uke 51; helgen 17.–20.12: 33 738, nr. 8, 577 kinoer).",
      kilde: "https://www.kino.de/film/julenissens-verksted--01KT65VK1F2M24J25WASA8M5WP",
      trailer: { url: "https://www.kino.de/film/julenissens-verksted--01KT65VK1F2M24J25WASA8M5WP", tekst: "Trailer hos kino.de" },
      anmeldelser: [
        { kilde: "Filmdienst", url: "https://www.filmdienst.de/film/details/626886/auf-der-suche-nach-der-weihnachtswerkstatt#filmkritik" },
        { kilde: "nord24", url: "https://www.nord24.de/kultur/auf-der-suche-nach-der-weihnachtswerkstatt-elfenalarm-nachts-432733.html" },
        { kilde: "Jugend Filmjury", url: "https://www.jugend-filmjury.com/film/auf_der_suche_nach_der_weihnachtswerkstatt" },
        { kilde: "Stern", url: "https://www.stern.de/kultur/film/niedlicher-weihnachtsfilm--kinderkino---auf-der-suche-nach-der-weihnachtswerkstatt--38604136.html" },
        { kilde: "Tagesspiegel", url: "https://www.tagesspiegel.de/gesellschaft/dpa-niedlicher-weihnachtsfilm-kinderkino-auf-der-suche-nach-der-weihnachtswerkstatt-16322245.html" },
        { kilde: "Aachener Zeitung", url: "https://www.aachener-zeitung.de/medien/weihnachtszauber-fuer-die-kleinsten/165036718.html" },
        { kilde: "Radio Essen", url: "https://www.radioessen.de/dpa/kinderkino-auf-der-suche-nach-der-weihnachtswerkstatt-2815832" },
        { kilde: "TV Spielfilm", url: "https://www.tvspielfilm.de/kino/filmarchiv/film/auf-der-suche-nach-der-weihnachtswerkstatt,13408405,ApplicationMovie.html" },
        { kilde: "Kino-Zeit", url: "https://www.kino-zeit.de/film-kritiken-trailer/auf-der-suche-nach-der-weihnachtswerkstatt-2026" },
        { kilde: "Moviebreak", url: "https://www.moviebreak.de/film/julenissens-verksted" },
        { kilde: "Cinechronik", url: "https://cinechronik.de/2026/11/19/auf-der-suche-nach-der-weihnachtswerkstatt/" },
        { kilde: "Kinderfilmwelt", url: "https://www.kinderfilmwelt.de/filmpool/film/auf-der-suche-nach-der-weihnachtswerkstatt" },
        { kilde: "Kinderkinobüro", url: "https://www.kinderkinobuero.de/filme/auf-der-suche-nach-der-weihnachtswerkstatt/" },
        { kilde: "The Spot Media & Film", url: "https://the-spot-mediafilm.com/news/kinochartnews/weihnachtswerkstatt-rockt-norwegen" },
        { kilde: "kinder.de (konkurranse)", url: "https://www.kinder.de/gewinnspiele-1/gewinnspiel-auf-der-suche-nach-der-weihnachtswerkstatt/" },
        { kilde: "Daddyhero (konkurranse)", url: "https://www.daddyhero.de/auf-der-suche-nach-der-weihnachtswerkstatt-kinostart-gewinnspiel/" },
        { kilde: "Instagram", url: "https://www.instagram.com/p/DgGGfSHlk7G/" },
        { kilde: "Instagram (2)", url: "https://www.instagram.com/p/DgIqpPJDe2V/" },
        { kilde: "familie.de (anmeldelse)", url: "https://www.familie.de/familienleben/auf-der-suche-nach-der-weihnachtswerkstatt-endlich-ein-weihnachtsfilm-mit-fsk-0-und-einem-persoenlichen-aufreger--01M8R751W44QNBX5TP2BRYKQHQ" },
        { kilde: "Vision Kino", url: "https://www.visionkino.de/filmtipps/auf-der-suche-nach-der-weihnachtswerkstatt/" },
        { kilde: "Filmstarts", url: "https://www.filmstarts.de/nachrichten/1000229603.html" },
        { kilde: "Film-Rezensionen.de", url: "https://www.film-rezensionen.de/2026/11/auf-der-suche-nach-der-weihnachtswerkstatt" },
        { kilde: "Comicschau", url: "https://www.comicschau.de/news/auf-der-suche-nach-der-weihnachtswerkstatt-filmkritik-review-719850/" }
      ]
    },
    {
      kode: "PL", navn: "Polen",
      tittel: "Warsztat Świętego Mikołaja",
      premiere: "2026-12-04",
      distributor: "Vivarto",
      seere: { "2026-U48": 1588, "2026-U49": 8172, "2026-U50": 13262, "2026-U51": 9081 },
      merknad: "Tall fra KinoMetrics (anslag, ikke offisielt billettsalg). Uke 51 = summen av dagstallene 14.–20.12 (684 + 1 261 + 883 + 982 + 773 + 1 762 + 2 736 = 9 081). Totalt 32 103 per 20.12 etter dette (KinoMetrics viser 32 129 den 21.12, inkl. 21 fra 21.12 som ikke er endelig; resten er små justeringer). Uke 50 = summen av dagstallene 7.–13.12 (3 584 + 3 672 + 1 678 + 1 720 + 1 414 + 763 + 431 = 13 262). Totalt 23 022 per 13.12 (KinoMetrics viser 23 047 den 14.12, inkl. 25 fra 14.12 som ikke er endelig). Uke 49 = summen av dagstallene 1.–6.12: 519 + 896 + 1 536 + 3 336 (fre 4.12, premiere) + 655 + 1 230 = 8 172. Premierehelgen 4.–6.12: 5 221. Uke 48 = forhåndsvisninger fra 16.11 til og med 30.11 (1 588), lagt i én uke fordi KinoMetrics ikke viser dagstall så langt tilbake. 30.11 hører egentlig til uke 49. Regnet ut 10.12: totalt 18 694 per 9.12 (inkl. 9.12) − 1 678 (9.12) − 3 672 (8.12) − 3 584 (7.12) = 9 760 per 6.12, minus 8 172 = 1 588. Totalen per 6.12 stemmer dermed med KinoMetrics.",
      kilde: "https://kinometrics.pl/en/film/warsztat-swietego-mikolaja",
      trailer: { url: "https://www.youtube.com/watch?v=gjqPWUFwjKw", tekst: "YouTube (polsk)" },
      anmeldelser: [
        { kilde: "Popkulturowcy (anmeldelse)", url: "https://popkulturowcy.pl/2026/12/07/warsztat-swietego-mikolaja-recenzja-filmu-urocza-bajka-dla-najmlodszych/" },
        { kilde: "ZEF (filmpedagogikk)", url: "https://zef.org.pl/warsztat-swietego-mikolaja-0" },
        { kilde: "dlalejdis.pl", url: "https://dlalejdis.pl/artykuly/warsztat-swietego-mikolaja-to-idealny-prezent-na-mikolajkowy-weekend" },
        { kilde: "Naszemiasto.pl", url: "https://wroclaw.naszemiasto.pl/czy-swiety-mikolaj-istnieje-pewna-dzielna-poszukiwaczka-przygod-postanawia-to-udowodnic-w-nowej-pelnej-humoru-animacji-dla-calej-rodziny/ar/c13p2-29580759" },
        { kilde: "Filmowy Portal", url: "https://filmowyportal.pl/santas-workshop/" },
        { kilde: "Prezent Marzeń (blogg)", url: "https://prezentmarzen.com/blog/warsztat-swietego-mikolaja-wielka-wyprawa-w-poszukiwaniu-swiatecznej-tajemnicy/" }
      ]
    },
    {
      kode: "CH", navn: "Sveits",
      tittel: "Auf der Suche nach der Weihnachtswerkstatt",
      premiere: "2026-11-12",
      distributor: "Praesens-Film",
      seere: { "2026-U46": 1144, "2026-U47": 1227, "2026-U48": 475, "2026-U49": 1259, "2026-U50": 1099 },
      merknad: "Tall fra ProCinema (oppført som «Santa's Workshop»), ukelista for KeyCities. ProCinema-uker går torsdag–onsdag: uke 46 her = 12.–18.11, uke 47 = 19.–25.11, uke 48 = 26.11.–2.12. Uke 47: 1 227 (nr. 26, 21 lerreter). Uke 48: 475 (nr. 41, 24 lerreter), 2 846 akkumulert i KeyCities. Uke 46 = differanse (2 371 − 1 227). Filmsiden hos ProCinema viser 3 526 besøk totalt for hele Sveits per 4.12; Uke 46–48 gjelder bare KeyCities. Uke 49 = 4 105 totalt for hele Sveits per 6.12 (opplyst av brukeren 8.12) minus 2 846 (KeyCities t.o.m. uke 48) = 1 259; tallet tar derfor også med besøk utenfor KeyCities fra tidligere uker, slik at totalen stemmer med hele landet. ProCinema 11.12: KeyCities uke 49 (3.–9.12) 637 (nr. 28, 18 lerreter), 3 483 akkumulert i KeyCities; filmsiden viser 4 312 for hele Sveits (trolig per 9.12). Ikke lagt inn som egen uke, siden ProCinema-uka går torsdag–onsdag og krysser ISO-uke 49 og 50. Uke 50 = differanse (5 204 − 4 105) = 1 099; 5 204 totalt for hele Sveits per 13.12, opplyst av brukeren 15.12. ProCinema 17.12: KeyCities uke 50 (10.–16.12) 809 (nr. 29, 26 lerreter), 4 292 akkumulert i KeyCities; filmsiden viser 5 335 for hele Sveits (trolig per 16.12).",
      kilde: "https://procinema.ch/de/statistics/top50weekly/",
      trailer: { url: "https://www.youtube.com/watch?v=cbEs5yxAta4", tekst: "YouTube (tysk, KinoCheck)" },
      anmeldelser: [
        { kilde: "Praesens-Film (distributør)", url: "https://praesens.com/praesens-pro-presse/katalog/santas-workshop/" }
      ]
    },
    {
      kode: "CZ", navn: "Tsjekkia",
      tittel: "Santova kouzelná dílna",
      premiere: "2026-11-05",
      distributor: "Forum Film Czech",
      seere: { "2026-U45": 4634, "2026-U46": 6052, "2026-U47": 2706, "2026-U48": 2041, "2026-U49": 2742, "2026-U50": 5345, "2026-U51": 6604 },
      merknad: "Tall fra UFD TOP 20 ČR (XLS per uke). Tsjekkiske uker går torsdag–onsdag: uke 45 her = 5.–11.11, uke 46 = 12.–18.11, uke 47 = 19.–25.11, uke 48 = 26.11.–2.12 («Min. týden diváci»). Åpningshelgen 5.–8.11: 4 088 (nr. 11, 90 kinoer). Uke 48: 2 041 (helgen 26.–29.11: 1 128, nr. 17, 41 kinoer). Totalt 16 873 per 6.12. Rettet 15.12 fra XLS uke 50: uke 49 = hele uka 3.–9.12 (2 742, tidligere bare helgen 1 440). Totalt 20 244 per 13.12 (ukesummen her er 20 215; differansen på 29 er trolig førpremierer). Rettet 21.12 fra XLS uke 51: uke 50 = hele uka 10.–16.12 (5 345, tidligere bare helgen 2 040). Uke 51 er bare helgen 17.–20.12 (6 604, nr. 8, 81 kinoer). Totalt 30 153 per 20.12 (ukesummen her er 30 124; differansen på 29 er trolig førpremierer).",
      kilde: "https://ufd.cz/top-20-cr-prosinec-december-2026",
      trailer: { url: "https://www.youtube.com/watch?v=5UTKlmEG4Q4", tekst: "YouTube (tsjekkisk, Forum Film)" },
      anmeldelser: [
        { kilde: "Totalfilm.cz", url: "https://www.totalfilm.cz/2026/11/santova-kouzelna-dilna-zve-na-vanocni-vypravu-za-tajemstvim-ztracene-rukavice/" },
        { kilde: "eDěčínsko", url: "https://edecinsko.cz/zpravy/co-se-chysta/91355-santova-kouzelna-dilna-filmove-vanocni-kouzlo-ma-ceskou-premieru-uz-zitra" },
        { kilde: "Kultura21.cz", url: "https://kultura21.cz/film/83254-santa-otevira-svou-kouzelnou-dilnu-do-kin-miri-vanocni-podivana-pro-celou-rodinu/" },
        { kilde: "vCentruPrahy.cz", url: "https://vcentruprahy.cz/santova-kouzelna-dilna-mari-rodinna-vyprava-do-kin/" },
        { kilde: "FDB.cz", url: "https://www.fdb.cz/magazin/6196-ztraceny-dopis-a-tajemna-rukavice-santova-kouzelna-dilna-zve-na-vanocni-dobrodruzstvi" }
      ]
    },
    {
      kode: "AT", navn: "Østerrike",
      tittel: "Auf der Suche nach der Weihnachtswerkstatt",
      premiere: "2026-11-26",
      distributor: "Polyfilm",
      seere: { "2026-U49": 9131, "2026-U50": 9686 },
      merknad: "9 131 besøk totalt per 6.12, opplyst av brukeren 8.12. Fordeling per uke er ikke kjent, så hele totalen er lagt i uke 49. Premiere 26.11 og distributør Polyfilm er bekreftet av Polyfilm sin filmside. Uke 50 = differanse (18 817 − 9 131) = 9 686; 18 817 totalt per 13.12, opplyst av brukeren 15.12.",
      kilde: "https://www.insidekino.de/",
      trailer: { url: "https://www.polyfilm.at/film/auf-der-suche-nach-der-weihnachtswerkstatt/", tekst: "Filmside hos Polyfilm" },
      anmeldelser: [
        { kilde: "Falter (kinoprogram)", url: "https://www.falter.at/kino/1096895/auf-der-suche-nach-der-weihnachtswerkstatt" }
      ]
    },
    {
      kode: "LV", navn: "Latvia",
      tittel: "Ziemassvētku vecīša darbnīca",
      premiere: "2026-12-04",
      distributor: "Ukjent",
      seere: { "2026-U50": 3620 },
      merknad: "I kino fra 4.12 ifølge Biļešu Serviss (visninger på KINO LORA i Sigulda 4.–6.12). Distributørnyhet hos GPI Cinema og Forum Cinemas oppgir kinostart 27.11, så filmen kan ha gått fra da. 3 620 besøk totalt per 13.12, opplyst av brukeren 15.12. Fordeling per uke er ikke kjent, så hele totalen er lagt i uke 50.",
      kilde: "https://www.bilesuserviss.lv/series/JZ747M32S6/ziemassvetku-vecisa-darbnica",
      anmeldelser: [
        { kilde: "GPI Cinema (distributør)", url: "https://lv.gpicinema.com/ziemassvetku-vecisa-darbnica-kinoteatros/" }
      ]
    },
    {
      kode: "LT", navn: "Litauen",
      tittel: "Kalėdų Senelio dirbtuvės",
      premiere: "2026-12-11",
      distributor: "UAB «Garsų pasaulio įrašai»",
      seere: { "2026-U50": 5246 },
      merknad: "Premiere 11.12 (Apollo Kinas). Dubbet til litauisk. Distributør ifølge Lietuvos kino centras sitt filmregister. Uke 50 = premierehelgen 11.–13.12: 5 246 besøk totalt per 13.12, opplyst av brukeren 15.12.",
      kilde: "https://www.lkc.lt/filmu-registro-irasas/kaledu-senelio-dirbtuves-4889",
      trailer: { url: "https://www.youtube.com/watch?v=VvTqpu7Zx4s", tekst: "YouTube (litauisk)" },
      anmeldelser: []
    },
    {
      kode: "EE", navn: "Estland",
      tittel: "Jõuluvana töökoda",
      premiere: "2026-12-11",
      distributor: "Sola Media (ifølge Apollo Kino)",
      seere: { "2026-U50": 3212 },
      merknad: "Premiere 11.12 ifølge Apollo Kino, Cinamon og GPI Cinema. Dubbet til estisk. Noen visninger hos Apollo i Tallinn allerede 5.12 (trolig spesialvisninger). Uke 50 = premierehelgen 11.–13.12: 3 212 besøk totalt per 13.12, opplyst av brukeren 15.12.",
      kilde: "https://www.apollokino.ee/movies",
      trailer: { url: "https://www.youtube.com/shorts/-MJuREYpQCk", tekst: "YouTube Shorts (estisk)" },
      anmeldelser: []
    },
    {
      kode: "GR", navn: "Hellas",
      tittel: "Το Εργαστήρι του Άγιου Βασίλη",
      premiere: "2026-12-17",
      distributor: "Ukjent",
      seere: {},
      merknad: "Premiere 17.12 (dubbet versjon, Victoria Cinema). Oppført hos Odeon Hellas, Cine Orfeas (fra 24.12), Rex i Agios Nikolaos på Kreta (26.–30.12, ticketBOX.gr) og Cine Center Kalamata. Opplyst av brukeren 8.12.",
      kilde: "https://www.ticketbox.gr/",
      trailer: { url: "https://www.youtube.com/watch?v=y8_nRAL7S54", tekst: "YouTube (gresk dubbet)" },
      anmeldelser: [
        { kilde: "Flix.gr", url: "https://flix.gr/cinema/santas-workshop-review.html" },
        { kilde: "Ladylike.gr (annonsørinnhold)", url: "https://www.ladylike.gr/publi/to-ergastiri-tou-agiou-vasili-apo-tis-17-dekemvriou-stous-kinimatografous/" }
      ]
    }
  ]
};
