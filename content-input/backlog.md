# RackCheck.nl kennisbank-contentbacklog

Doel: organische autoriteit rond magazijnstellingen en stellinginspecties, doorgestuurd naar een inspectieaanvraag.

Deze backlog is uitsluitend voor **informatieve kennisbankartikelen** onder `/kennisbank/[slug]`
(datamodel: objecten in `src/lib/kennisbank.ts`).

Sinds 2026-12-11 is dit bestand de enige actieve backlog voor RackCheck.nl (het Drive-bestand
"Blogbacklog - RackCheck en VeiligeMagazijnen.md" is vervallen).

## Automatisering

- Blogmotor (geplande taak, ma/wo/vr ochtend): kiest het eerste geschikte open item in
  prioriteitsvolgorde, schrijft het artikel en opent een pull request met label `seo-auto`.
  In dezelfde PR wordt het item afgevinkt met `Gepubliceerd: YYYY-MM-DD -> live-URL`.
  Tjeerd zet het live door de PR te mergen.
- Weekanalyse (geplande taak, vrijdag): leest Search Console (Windsor.ai), voegt nieuwe items
  toe onder "PRIORITEIT 0 - Uit de wekelijkse analyse" (met databron en meetperiode) en past
  prioriteiten aan.
- Een open item met de vermelding "Overgeslagen" is geen publicatie-item totdat Tjeerd het
  expliciet heractiveert.
- Geen onderwerpen die dezelfde zoekintentie bedienen als VeiligeMagazijnen.nl.

## Regels

- Maak geen artikel dat dezelfde zoekintentie bedient als een bestaand artikel of een
  bestaande pagina (zie "Reeds gedekt / niet in scope").
- Verzin geen toleranties, normteksten, belastingwaarden of wettelijke verplichtingen.
  Controleer belangrijke claims bij primaire bronnen (Arboportaal, Nederlandse
  Arbeidsinspectie, wetten.overheid.nl, NEN).
- Ieder artikel bevat minimaal een passende praktijkfoto (zie `afbeeldingen-manifest.md`).
- Ieder artikel linkt naar minimaal een commerciele pagina (inspectie aanvragen /
  stellinginspectie / prijzen) en naar relevante bestaande kennisbankartikelen.
- Vink een item pas af na een geslaagde live controle en vermeld de live-URL + datum.

## Reeds gedekt / NIET in scope (cannibalisatie voorkomen)

Bestaande kennisbankartikelen (niet opnieuw maken): nen-en-15635, npr-5055,
is-stellingkeuring-verplicht, hoe-vaak-stellingen-keuren, wie-mag-stellingen-inspecteren,
wat-is-een-prses, schadeclassificatie, na-heftruckaanrijding, wat-wordt-gecontroleerd,
belastingbord, kosten-stellinginspectie, aanrijdschade-voorkomen, staander-rechtbuigen-lassen,
nulinspectie, interne-controle-vs-externe-inspectie, checklist-veilige-magazijnstelling,
magazijn-voorbereiden-op-inspectie, informatie-in-inspectierapport, hoe-lang-duurt-stellinginspectie,
liggerborging-ontbreekt, klimmen-in-stelling, doorvalbeveiliging-palletstelling, pallets-plaatsen-in-stelling, stellingkeuring-belgie.

Bestaande pagina's buiten deze routine: `/inspecties/palletstelling`, `/inspecties/legbordstelling`,
`/inspecties/draagarmstelling`, `/regio/[plaats]`, `/stellinginspectie`, `/prijzen`,
`/stelling-aangereden`, `/terugkerende-stellingschade`, en alle commerciele landings- en
locatiepagina's. **Deze routine maakt hier geen content voor.**

---

## PRIORITEIT 0 - Uit de wekelijkse analyse

Weekanalyse 2026-12-11. Databron: Google Search Console via Windsor.ai, 13 november t/m
9 december 2026 (27 dagen; Windsor-proefperiode levert maximaal 30 dagen historie, GSC-data
t/m 9 december beschikbaar). Volgorde is publicatieprioriteit: hoogste verwachte impact op
inspectieaanvragen bovenaan.

Afbakening met VeiligeMagazijnen.nl (vastgesteld 2026-12-11): de generieke zoekintentie
"magazijninspectie / magazijn inspectie" gaat naar VeiligeMagazijnen.nl (homepage daar op
positie 16; hier positie 24-92). RackCheck maakt daar geen nieuw artikel voor.

- [x] Stellingkeuring in België: wat zegt de Codex over het welzijn op het werk?
  - Gepubliceerd: 2026-12-14 -> https://www.rackcheck.nl/kennisbank/stellingkeuring-belgie/ (live na merge)
  - Prioriteit aangepast 2026-12-11: verplaatst vanuit PRIORITEIT 5 naar bovenaan. Reden: Belgische zoektermen met "rekken" leveren samen ruim 550 vertoningen op zonder passende pagina (zie databron); het grootste niet-bediende zoekcluster van RackCheck.
  - Primair zoekwoord: stellingkeuring België
  - Secundaire zoekwoorden: rekkeuring verplicht België, inspectie magazijnrekken Codex, palletrekken keuring, keuring rekken, inspectie rekken, keuring palletrekken, periodieke keuring magazijnrekken, nbn-en 15635
  - Zoekintentie: informatief (BE-doelgroep)
  - Eigen invalshoek: Belgische terminologie (rekken, preventieadviseur) en de Codex als kader; daarmee onderscheidend van de Nederlandse artikelen over Arbobesluit 7.4a.
  - Gewenste CTA: inspectie aanvragen
  - Databron: GSC 27 dagen t/m 2026-12-09, opgeteld over alle rankende pagina's: "keuring rekken" 200 vertoningen (beste positie 22 op /stellinginspectie/, 85 vertoningen op stellingen-keuren-na-verplaatsing positie 59), "inspectie rekken" 166 vertoningen (meestal positie 30-90), "keuring palletrekken" 82, "keuring magazijnrekken" 62, "periodieke keuring magazijnrekken" 53, "nbn-en15635" 41 (positie 35), 0 klikken.
  - Overlapcontrole: geen RackCheck-artikel over België (alleen korte alinea in welke-stellingen-keuren en stellingkeuring-huurder-of-verhuurder); VeiligeMagazijnen heeft geen België-artikel (gecontroleerd in src/app/kennisbank). Let op: VeiligeMagazijnen rankt op positie 3,8 voor "nbn-en15635" met nen-en-15635; dit artikel richt zich op de keuringsplicht in België, niet op de norm zelf.
  - Opmerking: welke-stellingen-keuren en stellingkeuring-huurder-of-verhuurder hebben alleen een korte alinea over België. Bron uitsluitend primair: Codex boek IV (arbeidsmiddelen) via werk.belgie.be / FOD WASO. Let op Belgische terminologie (rekken, preventieadviseur). Geen frequentie of erkenningsplicht noemen die niet in de Codex staat.

- [x] Bestaande pagina verbeteren: https://www.rackcheck.nl/kennisbank/stellingen-keuren-na-verplaatsing/
  - Gepubliceerd: 2026-12-16 -> https://www.rackcheck.nl/kennisbank/stellingen-keuren-na-verplaatsing/ (live na merge; onderhoud van bestaande pagina)
  - Probleem: dit artikel vangt generieke hoofdzoektermen op een slechte positie, terwijl /stellinginspectie/ de passende pagina is. Google weet niet welke pagina voor "stelling keuren" moet ranken.
  - Concrete verbetering: (1) title, H1 en meta strikt op verplaatsing/hermontage houden ("na verplaatsing", "na herinrichting"), generieke formuleringen als "stellingen keuren" zonder context uit title/H1 halen; (2) in de inleiding een duidelijke link naar /stellinginspectie/ met ankertekst "stellingen laten keuren"; (3) FAQ toevoegen voor de vraag "Waar kan ik tweedehands palletstellingen laten keuren en monteren op locatie?" (positie 7,6) met doorverwijzing naar gebruikte-magazijnstellingen-keuren en inspectie aanvragen.
  - Primair zoekwoord: stellingen keuren na verplaatsing
  - Zoekintentie: probleemgedreven
  - Gewenste CTA: inspectie aanvragen
  - Databron: GSC 27 dagen t/m 2026-12-09, deze pagina: "stelling keuren" 119 vertoningen positie 90, "keuring stellingen" 114 positie 86, "keuring rekken" 85 positie 59, "keuring stelling" 74 positie 48, "stellingen keuren" 61 positie 87, "waar kan ik tweedehands palletstellingen laten keuren en monteren op locatie?" 13 positie 7,6; 0 klikken.
  - Overlapcontrole: geen nieuw artikel; onderhoud van bestaande pagina.

- [x] Bestaande pagina verbeteren: https://www.rackcheck.nl/kennisbank/hoe-vaak-stellingen-keuren/ en https://www.rackcheck.nl/kennisbank/is-stellingkeuring-verplicht/
  - Gepubliceerd: 2026-12-18 -> https://www.rackcheck.nl/kennisbank/is-stellingkeuring-verplicht/ en https://www.rackcheck.nl/kennisbank/hoe-vaak-stellingen-keuren/ (live na merge; onderhoud van bestaande pagina's)
  - Probleem: beide pagina's ranken voor dezelfde vraag "keuring stellingen verplicht" en hinderen elkaar (positie 36-68).
  - Concrete verbetering: is-stellingkeuring-verplicht wordt de pagina voor "keuring stellingen verplicht" / "stellingen keuren verplicht": letterlijke formulering in title, H1 of eerste H2 en een kernantwoord in de eerste alinea. hoe-vaak-stellingen-keuren focust op frequentie ("hoe vaak", "jaarlijks", "periodieke keuring") en linkt voor de verplichting met ankertekst "is stellingkeuring verplicht" door. Geen nieuwe juridische claims; bestaande bronnen (Arbobesluit 7.4a) aanhouden.
  - Primair zoekwoord: keuring stellingen verplicht
  - Zoekintentie: informatief / compliance
  - Gewenste CTA: inspectie aanvragen
  - Databron: GSC 27 dagen t/m 2026-12-09: "keuring stellingen verplicht" 55 vertoningen positie 68 (hoe-vaak) en 53 vertoningen positie 67 (is-verplicht); "stellingen keuren verplicht" 27 vertoningen positie 36 (hoe-vaak) en 27 positie 50 (is-verplicht); "periodieke keuring magazijnrekken" 6 vertoningen positie 18 (hoe-vaak); 0 klikken.
  - Overlapcontrole: VeiligeMagazijnen heeft ook is-stellingkeuring-verplicht (positie 81 voor deze zoekterm, 56 vertoningen); RackCheck staat hoger en houdt deze intentie. Geen nieuw artikel.

Weekanalyse 2026-12-18. Databron: Google Search Console via Windsor.ai, 19 november t/m 16 december
2026 (28 dagen). Vijf items toegevoegd, allemaal onderhoud van bestaande pagina's via een pull request:
de data laat nu geen nieuw onderwerp zien dat RackCheck nog niet heeft. Volgorde is prioriteit.

- [x] Bestaande pagina verbeteren: https://www.rackcheck.nl/stellinginspectie/
  - Gepubliceerd: 2026-12-21 -> https://www.rackcheck.nl/stellinginspectie/ (live na merge; onderhoud van bestaande pagina. Afwijking van de backlognotitie: RackCheck biedt volgens /werkwijze/ en de FAQ op de homepage wel een herstelvoorstel aan in een apart traject na de inspectie; de pagina zegt daarom dat de beoordeling losstaat van herstelverkoop, niet dat RackCheck geen herstel verkoopt)
  - Probleem: de belangrijkste aanvraagpagina staat voor koopgerichte zoekopdrachten net buiten of onderaan pagina 1, zonder klikken op die termen.
  - Concrete verbetering: (1) een H2 "Magazijnstellingen of rekken laten inspecteren" met in de eerste zin de woorden die zoekers gebruiken (stellingen, rekken, magazijnstelling inspectie); (2) een korte alinea voor Belgische bezoekers met link naar /kennisbank/stellingkeuring-belgie/ en /regio/antwerpen/; (3) een FAQ "Beoordeelt RackCheck ook of een stelling gerepareerd kan worden?" met link naar /kennisbank/magazijnstelling-afgekeurd/. Duidelijk houden dat RackCheck zelf geen herstel verkoopt.
  - Primair zoekwoord: stellingen inspectie
  - Secundaire zoekwoorden: magazijnstelling inspectie, inspectie palletstellingen, keuring rekken, repareren magazijnstelling, herstellen magazijnstelling
  - Zoekintentie: commercieel; een inspectie regelen
  - Eigen invalshoek: onafhankelijke beoordeling zonder verkoopbelang
  - Gewenste CTA: inspectie aanvragen
  - Databron: GSC 28 dagen t/m 2026-12-16, deze pagina: "stellingen inspectie" 18 vertoningen positie 9,4; "magazijnstelling inspectie" 12 positie 13,8; "keuring rekken" 46 positie 26; "inspectie palletstellingen" 26 positie 62; "herstellen magazijnstelling" 5 positie 13,4; "repareren magazijnstelling" 4 positie 12,8.
  - Overlapcontrole: geen nieuw artikel. VeiligeMagazijnen VM-029 richt zich op "magazijn keuren" en "magazijnstellingen keuren"; deze pagina houdt "inspectie" en "rekken".

- [x] Bestaande pagina verbeteren: https://www.rackcheck.nl/kennisbank/magazijnstelling-afgekeurd/
  - Gepubliceerd: 2026-12-23 -> https://www.rackcheck.nl/kennisbank/magazijnstelling-afgekeurd/ (live na merge; onderhoud van bestaande pagina)
  - Probleem: zoekopdrachten over reparatie van stellingen landen op positie 14-65 zonder klik; de pagina behandelt herstel, maar niet met de woorden die zoekers gebruiken.
  - Concrete verbetering: H2 toevoegen of herschrijven met de formulering "Magazijnstelling repareren of herstellen: wat mag?" (herstel met originele onderdelen volgens fabrikant, beoordeling door deskundige, herkeuring), plus FAQ "Wie mag een magazijnstelling repareren?". Geen nieuwe toleranties. Interne link naar staander-rechtbuigen-lassen.
  - Primair zoekwoord: reparatie magazijnstelling
  - Secundaire zoekwoorden: repareren magazijnstelling, herstellen magazijnstelling, reparatie stelling, schaderapport magazijn
  - Zoekintentie: probleemgedreven
  - Gewenste CTA: inspectie aanvragen
  - Databron: GSC 27 dagen t/m 2026-12-09, deze pagina: "herstellen magazijnstelling" 3 vertoningen positie 14, "repareren magazijnstelling" 4 positie 31, "reparatie magazijnstelling" 4 positie 50, "keuring stellingen verplicht" 14 positie 32, "magazijnkeuring" 15 positie 29, "schaderapport magazijn" 3 positie 19; /stellinginspectie/ rankt voor dezelfde reparatievragen op positie 12-25.
  - Overlapcontrole: het overgeslagen item "Mag een beschadigde magazijnstelling worden gerepareerd?" blijft overgeslagen; dit is onderhoud van de bestaande pagina, geen heractivering.
  - Update 2026-12-18: de pagina had 91 vertoningen in de week van 10 t/m 16 december (week ervoor 28), gemiddelde positie 14,5. GSC 28 dagen t/m 2026-12-16: "magazijnkeuring" 28 vertoningen positie 15,6; "keuring stellingen verplicht" 14 positie 15,1; "repareren magazijnstelling" 5 positie 27. Urgentie van dit item neemt dus toe.

- [x] Bestaande pagina verbeteren: https://www.rackcheck.nl/kennisbank/wie-mag-stellingen-inspecteren/
  - Gepubliceerd: 2026-12-25 -> https://www.rackcheck.nl/kennisbank/wie-mag-stellingen-inspecteren/ (live na merge; onderhoud van bestaande pagina)
  - Probleem: de pagina stijgt (103 vertoningen in de week van 10 t/m 16 december tegen 46 in de week ervoor, gemiddelde positie van 45 naar 24), maar krijgt geen klikken.
  - Concrete verbetering: (1) een H2 "Wat doet een magazijninspecteur?" met een kort, direct antwoord; (2) in de meta description het antwoord zelf noemen (een deskundige, door u als werkgever gekozen) in plaats van alleen de vraag; (3) halverwege de tekst een link naar /stellinginspectie/ met ankertekst "stellingen laten keuren". Geen diploma- of certificaateis toevoegen: de wet noemt die niet.
  - Primair zoekwoord: magazijn inspecteur
  - Secundaire zoekwoorden: magazijnkeuring, periodieke magazijn inspectie, wie mag stellingen keuren
  - Zoekintentie: oriënterend; een geschikte inspecteur kiezen
  - Eigen invalshoek: kiezen op deskundigheid en onafhankelijkheid
  - Gewenste CTA: inspectie aanvragen
  - Databron: GSC 28 dagen t/m 2026-12-16, deze pagina: "magazijn inspecteur" 12 vertoningen positie 17; "magazijnkeuring" 14 positie 11; "periodieke magazijn inspectie" 12 positie 12; "stelling keuren" 23 positie 24; "stellingen keuren" 12 positie 19; 0 klikken op deze termen.
  - Overlapcontrole: geen nieuw artikel. VeiligeMagazijnen wie-mag-stellingen-keuren krijgt de invalshoek "keurmeester" en "cursus" (VM-036).

- [x] Bestaande pagina verbeteren: https://www.rackcheck.nl/inspecties/bordes-entresolvloer/
  - Gepubliceerd: 2026-12-28 -> https://www.rackcheck.nl/inspecties/bordes-entresolvloer/ (live na merge; onderhoud van bestaande pagina)
  - Probleem: zichtbaar op pagina 1, maar geen klikken. Titel en meta gebruiken "laten keuren", zoekers gebruiken "inspectie". De gemiddelde positie zakte van 4 (3 t/m 9 december) naar 17 (10 t/m 16 december).
  - Concrete verbetering: (1) title met "Bordes inspectie" vooraan; (2) FAQ met de letterlijke vraag "Wat houdt een periodieke inspectie van een entresolvloer in?", beantwoord met de bestaande inspectiepunten; (3) FAQ "Hoe vaak moet een entresolvloer worden gekeurd?", alleen met een antwoord dat uit Arbobesluit 7.4a volgt en zonder vaste termijn als wettelijke eis.
  - Primair zoekwoord: bordes inspectie
  - Secundaire zoekwoorden: inspectie bordes, periodieke inspectie entresolvloer
  - Zoekintentie: commercieel; een inspectie van een tussenvloer regelen
  - Eigen invalshoek: constructie en personenveiligheid in een inspectieronde
  - Gewenste CTA: inspectie aanvragen
  - Databron: GSC 28 dagen t/m 2026-12-16, deze pagina: "bordes inspecties" 37 vertoningen positie 2; "inspectie bordes" 23 positie 5,1; "wat houdt een periodieke inspectie van een logistieke entresolvloer precies in?" 20 positie 7,1; "wie zijn de beste specialisten voor het keuren en onderhouden van bestaande stalen entresolvloeren?" 7 positie 1; 0 klikken.
  - Overlapcontrole: het overgeslagen item "Entresolvloer en bordes" blijft overgeslagen. VeiligeMagazijnen entresolvloer-keuren beantwoordt of keuren moet; deze pagina verkoopt de inspectie.
  - Update 2026-12-25: blijft bovenaan; nog steeds de grootste quick win van de site. GSC 28 dagen t/m 2026-12-23, deze pagina: "bordes inspecties" 38 vertoningen positie 1,6; "wat houdt een periodieke inspectie van een logistieke entresolvloer precies in?" 28 positie 6,5; "inspectie bordes" 26 positie 4,7; 109 vertoningen in totaal, gemiddelde positie 8,9, 0 klikken.

Weekanalyse 2026-12-25. Databron: Google Search Console via Windsor.ai, 26 november t/m 23 december
2026 (28 dagen; GSC-data t/m 23 december beschikbaar). Vier items toegevoegd, allemaal onderhoud van
bestaande pagina's: de data toont ook deze week geen nieuw onderwerp zonder passende RackCheck-pagina
dat niet bij VeiligeMagazijnen hoort. De nieuwe items staan tussen de open items van 2026-12-18 op
volgorde van verwachte impact op aanvragen. Signaal: 21 van de 43 kennisbankartikelen hebben in de
query-data van deze 28 dagen geen vertoning, waaronder stellingkeuring-belgie (live sinds 2026-12-14).

Weekanalyse 2027-01-01. Databron: Google Search Console via Windsor.ai, 4 t/m 30 december 2026
(27 dagen; GSC-data t/m 30 december beschikbaar, de weekvergelijking is 24 t/m 30 december tegen
17 t/m 23 december). Vier items toegevoegd, allemaal onderhoud van bestaande pagina's: de data toont
ook deze week geen nieuw onderwerp zonder passende RackCheck-pagina dat niet bij VeiligeMagazijnen
hoort. De nieuwe items staan tussen de open items op volgorde van verwachte impact op aanvragen;
jaarlijkse-stellinginspectie is boven inrijstelling gezet. Signaal: stellingkeuring-belgie heeft nog
steeds geen vertoning in de query-data (live sinds 2026-12-14); controleer de indexstatus in Search Console.

- [x] Bestaande pagina verbeteren: https://www.rackcheck.nl/inspecties/draagarmstelling/
  - Gepubliceerd: 2026-12-30 -> https://www.rackcheck.nl/inspecties/draagarmstelling/ (live na merge; onderhoud van bestaande pagina)
  - Probleem: de dienstpagina staat op pagina 1 voor "inspectie draagarmstellingen", maar krijgt geen klik. De title begint met "Draagarmstelling inspecteren"; zoekers gebruiken "inspectie draagarmstellingen".
  - Concrete verbetering: (1) title met "Inspectie draagarmstellingen" vooraan, zonder de onafhankelijkheid uit de title te halen; (2) een meta description die zegt wat de inspectie oplevert (rapport met bevindingen per stelling) in plaats van alleen wat er wordt gecontroleerd; (3) een korte H2 "Inspectie van draagarmstellingen aanvragen" met de gegevens die een aanvraag nodig heeft (aantal stellingen, enkel- of dubbelzijdig, type langgoed) en een link naar /inspectie-aanvragen/. Geen belastingwaarden of armlengtes noemen.
  - Primair zoekwoord: inspectie draagarmstellingen
  - Secundaire zoekwoorden: inspectie stalen draagconstructies, draagarmstelling keuren
  - Zoekintentie: commercieel; een inspectie van een langgoedstelling regelen
  - Eigen invalshoek: kantelrisico en armbelasting bij langgoed, beoordeeld door een onafhankelijke inspecteur
  - Gewenste CTA: inspectie aanvragen
  - Databron: GSC 28 dagen t/m 2026-12-23, deze pagina: "inspectie draagarmstellingen" 17 vertoningen positie 6,6; "inspectie stalen draagconstructies" 2 positie 14; 0 klikken. Dezelfde zoekterm geeft 8 vertoningen op positie 22 op /stellinginspectie/.
  - Overlapcontrole: geen nieuw artikel. VeiligeMagazijnen draagarmstelling-inspecteren staat voor dezelfde zoekterm op positie 2 (8 vertoningen) als informatief artikel; deze pagina blijft de dienst. Niet de informatieve invalshoek van dat artikel overnemen.

- [x] Bestaande pagina verbeteren: https://www.rackcheck.nl/regio/antwerpen/
  - Gepubliceerd: 2027-01-01 -> https://www.rackcheck.nl/regio/antwerpen/ (live na merge; onderhoud van bestaande pagina, inclusief dezelfde H2-aanpak op https://www.rackcheck.nl/regio/gent/)
  - Probleem: de regiopagina staat rond pagina 1 voor Antwerpse zoekopdrachten, zonder klikken. Een deel daarvan zoekt stellingen om te kopen; titel en inleiding moeten dus direct duidelijk maken dat het om keuring gaat.
  - Concrete verbetering: (1) een H2 "Magazijnstellingen laten keuren in de haven van Antwerpen, Turnhout en omgeving"; (2) een link naar /kennisbank/stellingkeuring-belgie/; (3) een FAQ "Komt RackCheck ook in Turnhout?" (Turnhout staat al in de lijst met omliggende plaatsen). Geen reistijden, klanten of lokale vestiging verzinnen.
  - Primair zoekwoord: magazijnstellingen keuren Antwerpen
  - Secundaire zoekwoorden: magazijnstellingen haven antwerpen, stellingen keuren turnhout, magazijn keuren
  - Zoekintentie: lokaal en deels commercieel
  - Eigen invalshoek: havenlogistiek en de Belgische regels
  - Gewenste CTA: inspectie aanvragen
  - Databron: GSC 28 dagen t/m 2026-12-16, deze pagina: "magazijnstellingen haven antwerpen" 46 vertoningen positie 9,8; "magazijnstellingen antwerpen" 35 positie 8,1; "stellingen keuren turnhout" 14 positie 16,4; "magazijn keuren" 11 positie 17,5; "keuren magazijnstellingen" 8 positie 18,6; 0 klikken.
  - Overlapcontrole: geen nieuw artikel; stellingkeuring-belgie behandelt de regels, deze pagina de dienst in de regio. VeiligeMagazijnen heeft geen regiopagina Antwerpen in de GSC-data.
  - Update 2026-12-25: GSC 28 dagen t/m 2026-12-23, deze pagina: "magazijnstellingen haven antwerpen" 43 vertoningen positie 9,9; "magazijnstellingen antwerpen" 26 positie 8,1; "stellingen keuren turnhout" 16 positie 14,9; "keuring stellingen" 15 positie 9,8; 263 vertoningen in totaal, 0 klikken. /regio/gent/ laat hetzelfde patroon zien ("magazijnstellingen gent" 19 vertoningen positie 9,3, 0 klikken): neem bij uitvoering dezelfde aanpak voor de H2 op /regio/gent/ mee als dat binnen dezelfde regiodata (src/lib/regios.ts) past.

- [ ] Bestaande pagina verbeteren: https://www.rackcheck.nl/kennisbank/magazijnstelling-afgekeurd/ en https://www.rackcheck.nl/stellinginspectie/
  - Toegevoegd 2027-01-01 (weekanalyse).
  - Probleem: zoekers naar "magazijnkeuring" komen uit op het artikel over een afgekeurde stelling (positie 18, de laatste week positie 10), terwijl zij een keuring willen regelen. /stellinginspectie/ verschijnt voor deze zoekterm niet in de query-data. De bezoeker landt dus op een pagina zonder directe route naar een aanvraag.
  - Concrete verbetering: (1) in magazijnstelling-afgekeurd, direct na de inleiding, een kort blok "Nog geen keuring gehad? Zo regelt u een magazijnkeuring" met links naar /stellinginspectie/ (ankertekst "magazijnkeuring") en /inspectie-aanvragen/; title en H1 van het artikel niet wijzigen, want de herstelintentie presteert; (2) op /stellinginspectie/ het woord "magazijnkeuring" opnemen in de meta description en in de eerste zin onder de H2 "Magazijnstellingen of rekken laten inspecteren"; (3) geen nieuwe claims over keuringsplicht, alleen de bestaande formulering rond Arbobesluit 7.4a gebruiken.
  - Primair zoekwoord: magazijnkeuring
  - Secundaire zoekwoorden: keuring rekken, magazijnstelling inspectie
  - Zoekintentie: commercieel; een keuring van het magazijn regelen
  - Eigen invalshoek: onafhankelijke beoordeling van de stellingen, los van herstel of verkoop
  - Gewenste CTA: inspectie aanvragen
  - Databron: GSC 27 dagen, 4 t/m 30 december 2026: "magazijnkeuring" 105 vertoningen in totaal, waarvan 58 op magazijnstelling-afgekeurd (positie 17,9; 24 t/m 30 december 11 vertoningen op positie 9,9) en 18 op wie-mag-stellingen-inspecteren (positie 12,6); "keuring rekken" 18 vertoningen op positie 5,9 op magazijnstelling-afgekeurd; "magazijnstelling inspectie" 17 vertoningen op positie 13 op /stellinginspectie/; 0 klikken.
  - Overlapcontrole: geen nieuw artikel. VeiligeMagazijnen staat voor "magazijnkeuring" gemiddeld op positie 66 (75 vertoningen, zelfde periode); VM-029 daar richt zich op "magazijn keuren" en "magazijn keuring" (twee woorden), die buiten dit item blijven. Het overgeslagen item "Mag een beschadigde magazijnstelling worden gerepareerd?" blijft overgeslagen.

- [ ] Bestaande pagina verbeteren: https://www.rackcheck.nl/tweedehands-hovuma-stellingen/
  - Probleem: de pagina staat voor Hovuma-zoektermen op pagina 2 zonder klik. Een deel van de zoekers wil een gebruikte Hovuma-stelling kopen; de pagina moet direct duidelijk maken dat RackCheck die stelling vóór gebruik beoordeelt. /inspectie-hovuma-stellingen/ rankt voor dezelfde term "hovuma stelling" op positie 29: twee eigen pagina's voor één zoekterm.
  - Concrete verbetering: (1) een H2 "Gebruikte Hovuma-palletstelling gekocht? Laat hem keuren vóór gebruik" met in de eerste zin de woorden "Hovuma palletstelling gebruikt"; (2) een FAQ "Kunt u Hovuma-liggers combineren met andere onderdelen?", alleen beantwoord met het uitgangspunt dat de fabrikantopgave bepaalt wat mag en dat de inspecteur dat beoordeelt, zonder compatibiliteitsclaims; (3) bovenaan een korte verwijzing naar /inspectie-hovuma-stellingen/ voor de periodieke inspectie van een stelling die al in gebruik is, zodat elke pagina een eigen intentie houdt (tweedehands vs. periodiek). Geen prijzen, voorraad of verkoopadvies.
  - Primair zoekwoord: hovuma palletstelling gebruikt
  - Secundaire zoekwoorden: hovuma stelling, hovuma stellingen, palletstelling hovuma, hovuma liggers
  - Zoekintentie: deels commercieel (kopen), met doorstroom naar keuring vóór ingebruikname
  - Eigen invalshoek: onafhankelijke beoordeling van een tweedehands merkstelling, los van de verkoper
  - Gewenste CTA: inspectie aanvragen
  - Databron: GSC 28 dagen t/m 2026-12-23, deze pagina: "hovuma palletstelling gebruikt" 71 vertoningen positie 23,2; "hovuma stelling" 60 positie 17,9; "hovuma stellingen" 58 positie 18,2; "palletstelling hovuma" 45 positie 43,5; "hovuma liggers" 16 positie 25,8; 251 vertoningen in totaal, 0 klikken. /inspectie-hovuma-stellingen/: "hovuma stelling" 5 vertoningen positie 29,4, "hovuma stellingen" 4 positie 25,5.
  - Update 2027-01-01: GSC 27 dagen t/m 2026-12-30, deze pagina: "hovuma palletstelling gebruikt" 64 vertoningen positie 22,5; "hovuma stelling" 61 positie 18; "hovuma stellingen" 57 positie 19,2; 240 vertoningen in totaal, 0 klikken.
  - Overlapcontrole: geen nieuw artikel. Kennisbank gebruikte-magazijnstellingen-keuren behandelt tweedehands stellingen in het algemeen; deze pagina blijft merkspecifiek. VeiligeMagazijnen heeft geen Hovuma-content (gecontroleerd in src).

- [ ] Bestaande pagina verbeteren: https://www.rackcheck.nl/kennisbank/hoe-vaak-stellingen-keuren/
  - Toegevoegd 2027-01-01 (weekanalyse).
  - Probleem: de letterlijke vraag "moeten palletstellingen jaarlijks worden gekeurd" landt verdeeld over drie artikelen (positie 17 tot 30), en de Belgische term "periodieke keuring magazijnrekken" staat op deze pagina op positie 41 (de laatste week 11). Geen van de pagina's gebruikt de formulering van de zoekers.
  - Concrete verbetering: (1) een FAQ met de letterlijke vraag "Moeten palletstellingen jaarlijks worden gekeurd?", beantwoord met de formulering en bron die het artikel nu al gebruikt (Arbobesluit 7.4a en de bestaande toelichting), zonder nieuwe termijn als wettelijke eis; (2) in de H2 over het keuringsritme of de eerste alinea eronder de term "periodieke keuring van magazijnrekken" met een link naar /kennisbank/stellingkeuring-belgie/ voor Belgische lezers; (3) in is-stellingkeuring-verplicht bij de bestaande FAQ "Moet de keuring per se jaarlijks?" doorlinken naar deze pagina met ankertekst "moeten palletstellingen jaarlijks worden gekeurd", zodat één pagina de frequentievraag houdt.
  - Primair zoekwoord: moeten palletstellingen jaarlijks worden gekeurd
  - Secundaire zoekwoorden: periodieke keuring magazijnrekken, stellingen jaarlijks keuren
  - Zoekintentie: informatief / compliance, vlak voor een aanvraag
  - Eigen invalshoek: het keuringsritme bepalen op basis van gebruik, niet alleen de kalender
  - Gewenste CTA: inspectie aanvragen
  - Databron: GSC 27 dagen, 4 t/m 30 december 2026: "moeten palletstellingen jaarlijks worden gekeurd" 17 vertoningen (hoe-vaak-stellingen-keuren 6 op positie 16,8; is-stellingkeuring-verplicht 5 op positie 19,4; welke-stellingen-keuren 3 op positie 29,7); "periodieke keuring magazijnrekken" 80 vertoningen in totaal, waarvan 20 op deze pagina op positie 41,2 (24 t/m 30 december 6 vertoningen op positie 11,3); 0 klikken.
  - Overlapcontrole: geen nieuw artikel; afbakening van 2026-12-18 (is-stellingkeuring-verplicht houdt de verplichting, hoe-vaak-stellingen-keuren de frequentie) blijft staan. VeiligeMagazijnen hoe-vaak-stellingen-keuren staat gemiddeld op positie 90 (413 vertoningen, zelfde periode).

- [ ] Bestaande pagina verbeteren: https://www.rackcheck.nl/jaarlijkse-stellinginspectie/
  - Probleem: de pagina staat op pagina 2 voor "jaarlijkse inspectie", maar title en H1 stellen een vraag ("Is uw jaarlijkse stellinginspectie nog geldig?") zonder de dienst te noemen.
  - Concrete verbetering: (1) een H2 "Jaarlijkse inspectie van magazijnstellingen inplannen" met wat de lezer moet regelen (datum vorige inspectie, rapport, wijzigingen sinds die inspectie) en een link naar /inspectie-aanvragen/; (2) de meta description laten beginnen met "Jaarlijkse inspectie van uw stellingen"; (3) voor de vraag of jaarlijks verplicht is doorlinken naar /kennisbank/hoe-vaak-stellingen-keuren/ met die ankertekst, zonder hier een eigen termijn als wettelijke eis te noemen. De H1 alleen wijzigen als de pijnpuntopzet (src/lib/pijnpunten.ts) dat toelaat.
  - Primair zoekwoord: jaarlijkse inspectie stellingen
  - Secundaire zoekwoorden: jaarlijkse inspectie, interne controle inspectie
  - Zoekintentie: commercieel; de periodieke inspectie opnieuw inplannen
  - Eigen invalshoek: herinnering en planning voor bestaande stellinggebruikers
  - Gewenste CTA: inspectie aanvragen
  - Databron: GSC 28 dagen t/m 2026-12-23, deze pagina: "jaarlijkse inspectie" 29 vertoningen positie 20,4; "interne controle inspectie" 4 positie 9,2; "periodieke magazijninspectie" 19 positie 92; 68 vertoningen in totaal, 0 klikken.
  - Overlapcontrole: geen nieuw artikel. hoe-vaak-stellingen-keuren houdt de frequentievraag; stellingkeuring-verlopen houdt de situatie na een verlopen keuring. "Periodieke magazijninspectie" blijft bij VeiligeMagazijnen (afbakening 2026-12-11).
  - Prioriteit aangepast 2027-01-01: boven inrijstelling gezet. Reden: commerciële zoekterm op pagina 2 (GSC 27 dagen t/m 2026-12-30: "jaarlijkse inspectie" 29 vertoningen positie 19,9; 24 t/m 30 december positie 18,3), terwijl inrijstelling op positie 46 staat en deels koopintentie heeft.

- [ ] Bestaande pagina verbeteren: https://www.rackcheck.nl/inspecties/palletstelling/
  - Toegevoegd 2027-01-01 (weekanalyse).
  - Probleem: de dienstpagina voor het meest gebruikte stellingtype staat voor de eigen zoektermen op positie 45 tot 95. Title en H1 gebruiken "Palletstelling inspecteren"; zoekers gebruiken "inspectie palletstellingen" en, in België, "keuring palletrekken".
  - Concrete verbetering: (1) in src/lib/stellingtypen.ts metaTitle en h1 met "Inspectie palletstellingen" vooraan, met behoud van "onafhankelijk"; (2) een korte alinea of H2 "Keuring van palletrekken in België" met link naar /kennisbank/stellingkeuring-belgie/; (3) een H2 "Inspectie van palletstellingen aanvragen" met de gegevens die een aanvraag nodig heeft en een link naar /inspectie-aanvragen/, zoals bij draagarmstelling (2026-12-30); (4) op /stellinginspectie/ de link naar deze pagina de ankertekst "inspectie palletstellingen" geven. Geen belastingwaarden of toleranties toevoegen.
  - Primair zoekwoord: inspectie palletstellingen
  - Secundaire zoekwoorden: keuring palletrekken, pallet racking inspection, palletstelling keuren
  - Zoekintentie: commercieel; een inspectie van palletstellingen regelen
  - Eigen invalshoek: aanrijdschade aan staanders en het risico op progressieve instorting, onafhankelijk beoordeeld
  - Gewenste CTA: inspectie aanvragen
  - Databron: GSC 27 dagen, 4 t/m 30 december 2026: deze pagina 85 vertoningen, 1 klik, gemiddelde positie 64,5; "keuring palletrekken" 37 vertoningen positie 45,3; "inspectie palletstellingen" 25 positie 95,3 (124 vertoningen in totaal over alle pagina's, beste positie 56,7 op /stellinginspectie/); "pallet racking inspection" 16 positie 62,4.
  - Overlapcontrole: geen nieuw artikel. VeiligeMagazijnen staat voor "inspectie palletstellingen" gemiddeld op positie 80 (82 vertoningen) en heeft geen dienstpagina per stellingtype. De Engelse pagina's blijven onder het item voor /en/.

- [ ] Bestaande pagina verbeteren: https://www.rackcheck.nl/inspecties/inrijstelling/
  - Probleem: veel vertoningen maar een lage positie. De zoekterm is algemeen, terwijl de pagina alleen over keuren lijkt te gaan. Laagste prioriteit van deze ronde, omdat een deel van de zoekers wil kopen.
  - Concrete verbetering: (1) de bestaande alinea Gebruikssituatie laten beginnen met een definitie van een inrijstelling in een of twee zinnen; (2) de FAQ over drive-in en drive-through hoger plaatsen; (3) een link naar /kennisbank/aanrijdschade-voorkomen/. Geen koopadvies.
  - Primair zoekwoord: inrijstelling
  - Secundaire zoekwoorden: inrijstellingen, drive-in stelling
  - Zoekintentie: informatief, met doorstroom naar inspectie
  - Eigen invalshoek: waar schade in de rijgang ontstaat en onopgemerkt blijft
  - Gewenste CTA: inspectie aanvragen
  - Databron: GSC 28 dagen t/m 2026-12-16, deze pagina: "inrijstelling" 212 vertoningen positie 42; "inrijstellingen" 113 positie 62; 0 klikken.
  - Overlapcontrole: het overgeslagen item "Inrijstellingen (drive-in) inspecteren" blijft overgeslagen. Geen eigen pagina over dit type op VeiligeMagazijnen.
  - Update 2026-12-25: GSC 28 dagen t/m 2026-12-23, deze pagina: "inrijstelling" 157 vertoningen positie 43,6; "inrijstellingen" 76 positie 65,6; 254 vertoningen in totaal, 0 klikken.
  - Prioriteit aangepast 2027-01-01: onder jaarlijkse-stellinginspectie en inspecties/palletstelling gezet. Reden: positie 46 en deels koopintentie. GSC 27 dagen t/m 2026-12-30, deze pagina: "inrijstelling" 108 vertoningen positie 46,1; "inrijstellingen" 51 positie 66,5; 0 klikken.

- [ ] Bestaande pagina verbeteren: https://www.rackcheck.nl/kennisbank/draagkrachtberekening-stelling-aanpassen/
  - Toegevoegd 2027-01-01 (weekanalyse).
  - Probleem: de pagina staat op pagina 3 voor "draagvermogen palletstelling", maar beantwoordt die vraag alleen indirect (via aanpassingen).
  - Concrete verbetering: (1) een H2 "Wat is het draagvermogen van een palletstelling?" met een kort antwoord: het draagvermogen volgt uit de fabrikantopgave per ligger en per sectie en staat op het belastingbord; (2) een link naar /kennisbank/belastingbord/ met ankertekst "draagvermogen aflezen op het belastingbord"; (3) geen kilo's, tabellen of rekenvoorbeelden zonder fabrikantbron.
  - Primair zoekwoord: draagvermogen palletstelling
  - Secundaire zoekwoorden: draagkracht palletstelling, draagvermogen ligger
  - Zoekintentie: informatief
  - Eigen invalshoek: waarom een aanpassing het draagvermogen verandert en wie dat bepaalt
  - Gewenste CTA: inspectie aanvragen
  - Databron: GSC 27 dagen, 4 t/m 30 december 2026: "draagvermogen palletstelling" 12 vertoningen positie 22,5 op deze pagina; 0 klikken. Laagste prioriteit van de nieuwe items: klein volume en ver van een aanvraag.
  - Overlapcontrole: geen nieuw artikel. VeiligeMagazijnen draagvermogen-legbordstelling gaat over legbordstellingen; deze pagina blijft over palletstellingen en aanpassingen.

- [ ] Bestaande pagina verbeteren: https://www.rackcheck.nl/en/
  - Probleem: Engelstalige zoekers gebruiken "shelving inspection", de Engelse pagina's gebruiken alleen "racking inspection". De homepage staat op positie 30, de aanvraagpagina op positie 77 tot 90. Laagste prioriteit van deze ronde.
  - Concrete verbetering: (1) in src/i18n/dictionaries/en.ts op de homepage een tussenkop of eerste alinea met "racking and shelving inspection"; (2) op /en/request-inspection/ in de inleiding de termen "shelving inspection" en "warehouse racking inspection" opnemen; (3) geen nieuwe pagina's of vertaalde kennisbankartikelen.
  - Primair zoekwoord: shelving inspection
  - Secundaire zoekwoorden: racking inspection, rack check, inspection of shelving, pallet racking inspection
  - Zoekintentie: commercieel (Engelstalige bedrijven in Nederland en België)
  - Eigen invalshoek: onafhankelijke inspectie volgens EN 15635, in het Engels
  - Gewenste CTA: request inspection
  - Databron: GSC 28 dagen t/m 2026-12-23: /en/ "shelving inspection" 37 vertoningen positie 29,6, "rack check" 10 positie 13, "racking inspection" 6 positie 18,2; /en/request-inspection/ "shelving inspection" 14 positie 87, "inspection of shelving" 8 positie 77; "pallet racking inspection" 10 vertoningen positie 63 op de Nederlandse pagina /inspecties/palletstelling/; 0 klikken op deze termen.
  - Overlapcontrole: VeiligeMagazijnen heeft geen Engelstalige pagina's.

## PRIORITEIT 1 - Schade, urgentie en veiligheid

- [x] Wat gebeurt er als een magazijnstelling wordt afgekeurd?
  - Gepubliceerd: 2026-09-15 -> https://www.rackcheck.nl/kennisbank/magazijnstelling-afgekeurd/
  - Primair zoekwoord: magazijnstelling afgekeurd
  - Secundaire zoekwoorden: stelling afgekeurd wat nu, rode kaart stellinginspectie
  - Zoekintentie: probleemgedreven / urgent
  - Gewenste CTA: inspectie aanvragen
  - Opmerking: raakt schadeclassificatie; leg de focus op het vervolgtraject (ontlasten, herstel, herkeuring), niet op de kleurcodes zelf.

- [x] Verbogen ligger in een magazijnstelling: wanneer is deze onveilig?
  - Gepubliceerd: 2026-09-16 -> https://www.rackcheck.nl/kennisbank/verbogen-ligger/
  - Primair zoekwoord: verbogen ligger magazijnstelling
  - Secundaire zoekwoorden: doorgebogen ligger, ligger vervangen stelling
  - Zoekintentie: probleemgedreven
  - Gewenste CTA: inspectie aanvragen
  - Opmerking: onderscheid doorbuiging door belasting vs. aanrijdschade; geen verzonnen mm-grenzen.

- [ ] Doorbuiging van een ligger: hoeveel is toegestaan?
  - Overgeslagen 2026-09-30: zoekintentie al gedekt door verbogen-ligger (elastisch vs. blijvend, wie bepaalt de toegestane doorbuiging); concrete tolerantie alleen in betaalde norm/fabrikantopgave.
  - Primair zoekwoord: doorbuiging ligger stelling toegestaan
  - Secundaire zoekwoorden: maximale doorbuiging ligger, ligger doorhangt
  - Zoekintentie: informatief / probleemgedreven
  - Gewenste CTA: inspectie aanvragen
  - Opmerking: verwijs naar fabrikantopgave en beoordeling door deskundige; noem geen concrete tolerantie zonder bron.

- [ ] Beschadigde staander: vervangen of repareren?
  - Overgeslagen 2026-09-30: afweging vervangen vs. herstellen al gedekt door staander-rechtbuigen-lassen en magazijnstelling-afgekeurd.
  - Primair zoekwoord: beschadigde staander stelling vervangen
  - Secundaire zoekwoorden: stellingstaander repareren, staander vervangen kosten
  - Zoekintentie: probleemgedreven / commercieel ondersteunend
  - Gewenste CTA: inspectie aanvragen
  - Opmerking: raakt staander-rechtbuigen-lassen; focus hier op de afweging vervangen vs. herstellen en wie dat mag beoordelen.

- [x] Beschadigde schoor in een palletstelling: wat moet u doen?
  - Gepubliceerd: 2026-09-18 -> https://www.rackcheck.nl/kennisbank/beschadigde-schoor/
  - Primair zoekwoord: beschadigde schoor palletstelling
  - Secundaire zoekwoorden: diagonaal stelling kapot, schoor vervangen stelling
  - Zoekintentie: probleemgedreven
  - Gewenste CTA: inspectie aanvragen

- [x] Scheve magazijnstelling: wanneer is scheefstand te groot?
  - Gepubliceerd: 2026-09-19 -> https://www.rackcheck.nl/kennisbank/scheve-magazijnstelling/
  - Primair zoekwoord: scheve magazijnstelling
  - Secundaire zoekwoorden: stelling staat scheef, scheefstand stelling toegestaan
  - Zoekintentie: probleemgedreven
  - Gewenste CTA: inspectie aanvragen
  - Opmerking: onderscheid onbelaste/belaste scheefstand; verwijs naar beoordeling, geen verzonnen grens.

- [x] Losse of ontbrekende vloerankers bij magazijnstellingen: hoe gevaarlijk is dat?
  - Gepubliceerd: 2026-09-20 -> https://www.rackcheck.nl/kennisbank/losse-vloerankers-magazijnstelling/
  - Primair zoekwoord: losse vloerankers magazijnstelling
  - Secundaire zoekwoorden: verankering stelling los, stelling niet verankerd
  - Zoekintentie: probleemgedreven
  - Gewenste CTA: inspectie aanvragen

- [ ] Wanneer moet een beschadigde stelling direct worden ontlast?
  - Overgeslagen 2026-09-30: ontlasten bij rood al gedekt door magazijnstelling-afgekeurd, schadeclassificatie en na-heftruckaanrijding.
  - Primair zoekwoord: beschadigde stelling ontlasten
  - Secundaire zoekwoorden: stelling leeghalen schade, stelling afzetten
  - Zoekintentie: urgent / probleemgedreven
  - Gewenste CTA: inspectie aanvragen

- [ ] Mag een beschadigde magazijnstelling worden gerepareerd?
  - Overgeslagen 2026-09-30: herstel met originele onderdelen al gedekt door magazijnstelling-afgekeurd en staander-rechtbuigen-lassen.
  - Primair zoekwoord: beschadigde stelling repareren mag dat
  - Secundaire zoekwoorden: stelling herstellen regels, reparatie stelling toegestaan
  - Zoekintentie: informatief / probleemgedreven
  - Gewenste CTA: inspectie aanvragen
  - Opmerking: benoem fabrikantinstructies en originele onderdelen; raakt staander-rechtbuigen-lassen, houd het breder.

- [x] Roest en corrosie op magazijnstellingen: wanneer wordt het een risico?
  - Gepubliceerd: 2026-09-23 -> https://www.rackcheck.nl/kennisbank/roest-corrosie-magazijnstelling/
  - Primair zoekwoord: roest magazijnstelling
  - Secundaire zoekwoorden: corrosie stelling, verzinkte stelling roest
  - Zoekintentie: informatief / probleemgedreven
  - Gewenste CTA: inspectie aanvragen

## PRIORITEIT 2 - Compliance, verantwoordelijkheid en aansprakelijkheid

- [ ] Mag een medewerker zelf stellingschade beoordelen?
  - Overgeslagen 2026-09-30: grens signaleren vs. beoordelen al gedekt door interne-controle-vs-externe-inspectie.
  - Primair zoekwoord: stellingschade zelf beoordelen
  - Secundaire zoekwoorden: interne controle stelling medewerker, wie beoordeelt schade
  - Zoekintentie: informatief
  - Gewenste CTA: vrijblijvend advies aanvragen
  - Opmerking: raakt interne-controle-vs-externe-inspectie; focus op de grens tussen signaleren en beoordelen.

- [x] Hoe lang moet u een stellingkeuringsrapport bewaren?
  - Gepubliceerd: 2026-09-24 -> https://www.rackcheck.nl/kennisbank/stellingkeuringsrapport-bewaren/
  - Primair zoekwoord: stellingkeuringsrapport bewaren
  - Secundaire zoekwoorden: bewaartermijn keuringsrapport, inspectierapport bewaren
  - Zoekintentie: informatief
  - Gewenste CTA: contact opnemen

- [x] Wat controleert de Nederlandse Arbeidsinspectie in een magazijn?
  - Gepubliceerd: 2026-09-25 -> https://www.rackcheck.nl/kennisbank/arbeidsinspectie-magazijn/
  - Primair zoekwoord: arbeidsinspectie magazijn stellingen
  - Secundaire zoekwoorden: inspectie SZW magazijn, controle stellingen arbeidsinspectie
  - Zoekintentie: informatief
  - Gewenste CTA: inspectie aanvragen
  - Opmerking: baseer op Arbeidsinspectie/Arboportaal; geen verzonnen boetebedragen.

- [x] Wie is aansprakelijk bij een ingestorte magazijnstelling?
  - Gepubliceerd: 2026-09-27 -> https://www.rackcheck.nl/kennisbank/aansprakelijkheid-ingestorte-stelling/
  - Primair zoekwoord: aansprakelijkheid ingestorte stelling
  - Secundaire zoekwoorden: stelling ingestort aansprakelijk, ongeval magazijnstelling
  - Zoekintentie: informatief
  - Gewenste CTA: inspectie aanvragen
  - Opmerking: algemene toelichting werkgeversverantwoordelijkheid; geen juridisch advies pretenderen.

- [ ] Stellingkeuring en verzekering: welke documenten moet u kunnen aantonen?
  - Primair zoekwoord: stellingkeuring verzekering
  - Overgeslagen 2026-09-28: geen primaire bron voor eisen van verzekeraars (verschilt per polis); documentenkant nu gedekt door documenten-magazijnstellingen.
  - Secundaire zoekwoorden: keuringsbewijs stelling verzekeraar, aantonen onderhoud stelling
  - Zoekintentie: informatief / commercieel ondersteunend
  - Gewenste CTA: inspectie aanvragen

- [x] Welke documenten horen bij veilig gebruik van magazijnstellingen?
  - Gepubliceerd: 2026-09-28 -> https://www.rackcheck.nl/kennisbank/documenten-magazijnstellingen/
  - Primair zoekwoord: documenten magazijnstellingen veiligheid
  - Secundaire zoekwoorden: belastingbord tekening stelling, dossier stellingen
  - Zoekintentie: informatief
  - Gewenste CTA: contact opnemen
  - Opmerking: raakt belastingbord; houd dit breder (dossier/aantoonbaarheid).

- [x] Magazijnstellingen aanpassen: wanneer is een nieuwe draagkrachtberekening nodig?
  - Gepubliceerd: 2026-09-30 -> https://www.rackcheck.nl/kennisbank/draagkrachtberekening-stelling-aanpassen/
  - Primair zoekwoord: draagkrachtberekening magazijnstelling
  - Secundaire zoekwoorden: stelling ombouwen draagvermogen, liggerniveau wijzigen
  - Zoekintentie: informatief / probleemgedreven
  - Gewenste CTA: inspectie aanvragen

- [ ] Liggerhoogte veranderen: moet het belastingbord worden aangepast?
  - Overgeslagen 2026-10-02: zoekintentie al gedekt door draagkrachtberekening-stelling-aanpassen (liggers verhangen, bord aanpassen) en de FAQ in belastingbord.
  - Primair zoekwoord: liggerhoogte veranderen belastingbord
  - Secundaire zoekwoorden: stelling verstellen belasting, veldlast aanpassen
  - Zoekintentie: informatief
  - Gewenste CTA: inspectie aanvragen
  - Opmerking: raakt belastingbord; focus op het gevolg van verstellen voor de toegestane belasting.

## PRIORITEIT 3 - Stellingtypen en praktische inspectievragen

- [ ] Inrijstellingen (drive-in) inspecteren: waar wordt op gelet?
  - Overgeslagen 2026-10-02: zelfde zoekwoord en intentie als bestaande pagina /inspecties/inrijstelling (inspectiepunten, schade, risico staan daar al).
  - Primair zoekwoord: inrijstelling inspecteren
  - Secundaire zoekwoorden: drive-in stelling keuren, inrijstelling aanrijdschade
  - Zoekintentie: informatief / commercieel ondersteunend
  - Gewenste CTA: inspectie aanvragen
  - Opmerking: benadruk verhoogd aanrijdrisico bij inrijden.

- [ ] Draagarmstellingen inspecteren: aandachtspunten bij langgoed
  - Overgeslagen 2026-10-02: zelfde zoekwoord en intentie als bestaande pagina /inspecties/draagarmstelling (armen, verankering, kantelmoment staan daar al).
  - Primair zoekwoord: draagarmstelling inspecteren
  - Secundaire zoekwoorden: draagarmstelling keuren, cantilever stelling veiligheid
  - Zoekintentie: informatief / commercieel ondersteunend
  - Gewenste CTA: inspectie aanvragen
  - Opmerking: onderscheiden van commerciele pagina /inspecties/draagarmstelling; puur inhoudelijk (armen, verankering, uitkraging).

- [x] Doorrolstellingen inspecteren: rollenbanen en veiligheid
  - Gepubliceerd: 2026-10-02 -> https://www.rackcheck.nl/kennisbank/doorrolstelling-inspecteren/
  - Primair zoekwoord: doorrolstelling inspecteren
  - Secundaire zoekwoorden: doorrolstelling keuren, live storage inspectie
  - Zoekintentie: informatief
  - Gewenste CTA: inspectie aanvragen

- [ ] Entresolvloer en bordes: wat komt er bij inspectie kijken?
  - Overgeslagen 2026-10-06: zelfde zoekwoord en intentie als bestaande pagina /inspecties/bordes-entresolvloer.
  - Primair zoekwoord: entresolvloer inspecteren
  - Secundaire zoekwoorden: bordes keuren, verdiepingsvloer magazijn veiligheid
  - Zoekintentie: informatief / commercieel ondersteunend
  - Gewenste CTA: inspectie aanvragen
  - Opmerking: hekwerk, leuningen, vloerbelasting, valbeveiliging; geen verzonnen normwaarden.

- [x] Stellingen keuren na verplaatsing of herinrichting
  - Gepubliceerd: 2026-10-06 -> https://www.rackcheck.nl/kennisbank/stellingen-keuren-na-verplaatsing/
  - Primair zoekwoord: stellingen keuren na verplaatsing
  - Secundaire zoekwoorden: stelling verplaatst opnieuw keuren, magazijn herinrichten stelling
  - Zoekintentie: probleemgedreven / commercieel ondersteunend
  - Gewenste CTA: inspectie aanvragen
  - Opmerking: raakt nulinspectie; focus op verplaatsing/hermontage.

- [x] Gebruikte magazijnstellingen gekocht: wanneer laten keuren?
  - Gepubliceerd: 2026-10-07 -> https://www.rackcheck.nl/kennisbank/gebruikte-magazijnstellingen-keuren/
  - Primair zoekwoord: gebruikte magazijnstellingen keuren
  - Secundaire zoekwoorden: tweedehands stelling veilig, overgenomen stelling keuren
  - Zoekintentie: probleemgedreven / commercieel ondersteunend
  - Gewenste CTA: inspectie aanvragen

- [x] Jaarlijkse stellingkeuring verlopen: wat nu?
  - Gepubliceerd: 2026-10-08 -> https://www.rackcheck.nl/kennisbank/stellingkeuring-verlopen/
  - Primair zoekwoord: stellingkeuring verlopen
  - Secundaire zoekwoorden: keuring te laat stelling, herkeuring stelling
  - Zoekintentie: probleemgedreven / urgent
  - Gewenste CTA: inspectie aanvragen

## PRIORITEIT 4 - Terminologie, scope en offerte

- [x] Wat is het verschil tussen een stellinginspectie en een stellingkeuring?
  - Gepubliceerd: 2026-10-13 -> https://www.rackcheck.nl/kennisbank/verschil-stellinginspectie-stellingkeuring/
  - Primair zoekwoord: verschil stellinginspectie en stellingkeuring
  - Secundaire zoekwoorden: keuring of inspectie stelling, terminologie stelling
  - Zoekintentie: informatief
  - Gewenste CTA: uitleg over stellinginspecties
  - Opmerking: begripsverheldering; link naar nen-en-15635 en is-stellingkeuring-verplicht.

- [x] Nulkeuring versus periodieke keuring: wat is het verschil?
  - Gepubliceerd: 2026-10-15 -> https://www.rackcheck.nl/kennisbank/nulinspectie/ (opgenomen via onderhoud van nulinspectie; apart artikel zou cannibaliseren)
  - Primair zoekwoord: nulkeuring versus periodieke keuring
  - Secundaire zoekwoorden: eerste keuring stelling, periodieke inspectie stelling
  - Zoekintentie: informatief
  - Gewenste CTA: inspectie aanvragen
  - Opmerking: raakt nulinspectie; hier de vergelijking centraal.

- [x] Welke soorten magazijnstellingen moeten worden gekeurd?
  - Gepubliceerd: 2026-10-20 -> https://www.rackcheck.nl/kennisbank/welke-stellingen-keuren/
  - Primair zoekwoord: welke stellingen moeten gekeurd worden
  - Secundaire zoekwoorden: soorten magazijnstellingen keuren, stellingtypen inspectie
  - Zoekintentie: informatief
  - Gewenste CTA: inspectie aanvragen

- [ ] Moeten kleine of lichte magazijnstellingen ook worden gekeurd?
  - Overgeslagen 2026-10-21: kernvraag al beantwoord in welke-stellingen-keuren (H2 "En kleine of lichte stellingen?") en /inspecties/legbordstelling.
  - Primair zoekwoord: kleine stellingen keuren verplicht
  - Secundaire zoekwoorden: lichte stelling inspectie, legbordstelling keuren verplicht
  - Zoekintentie: informatief
  - Gewenste CTA: vrijblijvend advies aanvragen

- [ ] Moeten stellingen zonder heftruckverkeer ook worden gekeurd?
  - Overgeslagen 2026-10-21: kernantwoord (ook handmatig beladen stellingen vallen onder 7.4a) al gedekt door welke-stellingen-keuren en /inspecties/legbordstelling.
  - Primair zoekwoord: stellingen zonder heftruck keuren
  - Secundaire zoekwoorden: handmatig laden stelling inspectie, magazijn zonder heftruck
  - Zoekintentie: informatief
  - Gewenste CTA: vrijblijvend advies aanvragen

- [x] Wie betaalt de stellingkeuring: huurder of verhuurder?
  - Gepubliceerd: 2026-10-21 -> https://www.rackcheck.nl/kennisbank/stellingkeuring-huurder-of-verhuurder/
  - Primair zoekwoord: stellingkeuring huurder of verhuurder
  - Secundaire zoekwoorden: stellingen huurpand keuren, verantwoordelijkheid huurder stelling
  - Zoekintentie: informatief
  - Gewenste CTA: contact opnemen

- [x] Hoeveel stellingsecties heeft mijn magazijn en hoe tel ik ze?
  - Gepubliceerd: 2026-11-08 -> https://www.rackcheck.nl/kennisbank/stellingsecties-tellen/
  - Primair zoekwoord: stellingsecties tellen
  - Secundaire zoekwoorden: aantal secties stelling offerte, hoeveel velden stelling
  - Zoekintentie: commercieel ondersteunend
  - Gewenste CTA: inspectie aanvragen
  - Opmerking: helpt bezoeker een offerte voor te bereiden; link naar prijzen.

- [x] Hoe lang duurt een stellinginspectie en moet het magazijn stil?
  - Gepubliceerd: 2026-11-10 -> https://www.rackcheck.nl/kennisbank/hoe-lang-duurt-stellinginspectie/
  - Primair zoekwoord: hoe lang duurt stellinginspectie
  - Secundaire zoekwoorden: magazijn stilleggen inspectie, doorlooptijd stellingkeuring
  - Zoekintentie: informatief / commercieel ondersteunend
  - Gewenste CTA: inspectie aanvragen

- [ ] Welke informatie heeft de inspecteur vooraf van u nodig?
  - Overgeslagen 2026-11-19: aan te leveren gegevens (type, rijen/secties, hoogte, niveaus, locaties, tekening, merk, vorig rapport, bekende schade) staan al in stellingsecties-tellen (H2 "Wat u aanlevert bij een aanvraag"); klaarleggen van tekeningen/belastinggegevens/rapport en contactpersoon in magazijn-voorbereiden-op-inspectie en hoe-lang-duurt-stellinginspectie; dossier in documenten-magazijnstellingen.
  - Primair zoekwoord: informatie voor stellinginspectie
  - Secundaire zoekwoorden: voorbereiden stellingkeuring gegevens, inspecteur aanleveren
  - Zoekintentie: informatief
  - Gewenste CTA: inspectie aanvragen
  - Opmerking: raakt magazijn-voorbereiden-op-inspectie; focus op aan te leveren gegevens/tekeningen.

## PRIORITEIT 5 - Aanvulling 2026-11-24 (gebruik, organisatie en randvoorwaarden)

Toegevoegd na uitputting van de eerdere backlog. Per item staat welke bestaande content al
raakvlak heeft; houd het artikel binnen de genoemde focus. Bronnen zijn een startpunt en moeten
tijdens de run actueel worden gecontroleerd; niets uit deze notities is al geverifieerd.

- [x] Ontbrekende of losse liggerborgingen: hoe gevaarlijk is dat?
  - Gepubliceerd: 2026-11-26 -> https://www.rackcheck.nl/kennisbank/liggerborging-ontbreekt/
  - Primair zoekwoord: liggerborging ontbreekt
  - Secundaire zoekwoorden: borgpen ligger stelling, ligger springt uit staander, veiligheidspen palletstelling
  - Zoekintentie: informatief (schade/urgentie)
  - Gewenste CTA: inspectie aanvragen
  - Opmerking: vergelijkbaar format als losse-vloerankers-magazijnstelling. Raakvlak: wat-wordt-gecontroleerd en checklist noemen borging alleen als controlepunt; hier focus op functie, oorzaken (aanrijding van onderaf, herinrichting) en wat te doen. Bron: fabrikantinstructie, NEN-EN 15635 (alleen benoemen, niet citeren), Arbobesluit 7.4a. Geen classificatie verzinnen.

- [x] Klimmen in een magazijnstelling: mag dat?
  - Gepubliceerd: 2026-12-03 -> https://www.rackcheck.nl/kennisbank/klimmen-in-stelling/
  - Primair zoekwoord: klimmen in stelling
  - Secundaire zoekwoorden: stelling beklimmen verboden, op liggers staan magazijn, werken op hoogte stelling
  - Zoekintentie: informatief (veiligheid/gedrag)
  - Gewenste CTA: vrijblijvend advies aanvragen
  - Opmerking: geen bestaand artikel. Bronnen: Arbobesluit hoofdstuk 3 (valgevaar, art. 3.16) en hoofdstuk 7 (gebruik arbeidsmiddelen volgens bestemming), Arboportaal "Werken op hoogte". Alternatieven benoemen (orderpicker, rolsteiger, trap) zonder merkadvies.

- [x] Doorvalbeveiliging in palletstellingen: wanneer is die nodig?
  - Gepubliceerd: 2026-12-08 -> https://www.rackcheck.nl/kennisbank/doorvalbeveiliging-palletstelling/
  - Primair zoekwoord: doorvalbeveiliging palletstelling
  - Secundaire zoekwoorden: doorvalnet stelling, rugleuning palletstelling, vallende lading magazijn
  - Zoekintentie: informatief / oplossingsgericht
  - Gewenste CTA: vrijblijvend advies aanvragen
  - Opmerking: geen bestaande treffers op "doorval" in src. Bronnen: Arbobesluit (vallende voorwerpen, art. 3.16 en hoofdstuk 7), RI&E, fabrikantinstructie. Niet stellen dat het altijd verplicht is; het hangt af van de risicobeoordeling. Benoemen wat de inspecteur hierbij beoordeelt.

- [x] Pallets in een stelling plaatsen: welke fouten ziet u het vaakst?
  - Gepubliceerd: 2026-12-10 -> https://www.rackcheck.nl/kennisbank/pallets-plaatsen-in-stelling/
  - Primair zoekwoord: pallets correct plaatsen stelling
  - Secundaire zoekwoorden: palletoverstek ligger, beschadigde pallet stelling, pallet dwars op ligger
  - Zoekintentie: informatief (dagelijks gebruik)
  - Gewenste CTA: inspectie aanvragen
  - Opmerking: raakvlak doorrolstelling-inspecteren (alleen doorrol) en belastingbord (gewicht). Hier focus op plaatsing in conventionele palletstellingen: oriëntatie, overstek, beschadigde pallets, ladingen tegen schoren/staanders. Overstekmaten en toleranties NIET noemen tenzij uit een openbare primaire bron; anders verwijzen naar fabrikant/belastinggegevens.

- [ ] Verrijdbare (mobiele) stellingen keuren: waar let u op?
  - Primair zoekwoord: verrijdbare stelling keuren
  - Secundaire zoekwoorden: mobiele stelling inspectie, rijdende archiefstelling keuring, verrijdbare palletstelling
  - Zoekintentie: informatief
  - Gewenste CTA: inspectie aanvragen
  - Opmerking: alleen een tabelrij in welke-stellingen-keuren; geen /inspecties-pagina voor dit type. Onderscheid staalconstructie (stellinginspectie) vs onderwagens/aandrijving/beveiligingen (onderhoud volgens fabrikant). Machinerichtlijn/Machineverordening alleen noemen als de bron dat bevestigt.

- (Verplaatst 2026-12-11) "Stellingkeuring in België: wat zegt de Codex over het welzijn op het werk?" staat nu bovenaan onder PRIORITEIT 0, met data uit de weekanalyse. Niet hier opnieuw oppakken.

- [ ] Medewerkers instrueren over veilig stellinggebruik: wat moet erin?
  - Primair zoekwoord: instructie stellinggebruik medewerkers
  - Secundaire zoekwoorden: toolbox magazijnstelling, voorlichting stellingen Arbowet, heftruckchauffeur instructie stelling
  - Zoekintentie: informatief
  - Gewenste CTA: vrijblijvend advies aanvragen
  - Opmerking: documenten-magazijnstellingen heeft een korte H3 over voorlichting. Pak dit alleen op als stellingschade-melden de instructiekant niet al afdekt; anders overslaan met reden. Bron: Arbowet art. 8, Arbobesluit art. 7.5 (voorlichting/onderricht arbeidsmiddelen; nummer verifiëren).

- [ ] Stellingen in koel- en vriescellen: extra aandachtspunten bij inspectie
  - Primair zoekwoord: stelling vriescel inspectie
  - Secundaire zoekwoorden: palletstelling koelcel, stellingen lage temperatuur, ijsvorming stelling
  - Zoekintentie: informatief
  - Gewenste CTA: inspectie aanvragen
  - Opmerking: roest-corrosie-magazijnstelling noemt koelcellen alleen bij condens. Alleen publiceren als er een betrouwbare primaire of fabrikantbron is voor de aandachtspunten; anders overslaan met reden. Geen materiaal- of temperatuurgrenzen verzinnen.

- [ ] Stellingschade melden: hoe richt u een meldprocedure in?
  - Primair zoekwoord: stellingschade melden
  - Secundaire zoekwoorden: meldprocedure aanrijdschade, schade stelling melden medewerkers, schaderegistratie magazijn
  - Zoekintentie: informatief / organisatorisch
  - Gewenste CTA: vrijblijvend advies aanvragen
  - Opmerking: raakvlak na-heftruckaanrijding (acute stappen), aanrijdschade-voorkomen ("melden zonder schuldvraag") en wat-is-een-prses. Hier focus op het proces: wie meldt, hoe, registratie, opvolging door PRSES. Bron: Arbowet art. 8 (voorlichting), NEN-EN 15635 rol PRSES (benoemen, niet citeren). Geen statistieken verzinnen.
  - Prioriteit aangepast 2026-12-18: naar onderen verplaatst. Reden: VeiligeMagazijnen heeft al stellingschade-melden en stellingschade-melden-medewerkers met dezelfde zoekintentie (samen 2 vertoningen in 28 dagen t/m 2026-12-16). Alleen oppakken met een duidelijk andere intentie, anders overslaan met reden.

- [ ] Magazijnstellingen in de RI&E: wat neemt u op?
  - Primair zoekwoord: RI&E magazijnstellingen
  - Secundaire zoekwoorden: risico-inventarisatie stellingen, plan van aanpak magazijn, RI&E palletstelling
  - Zoekintentie: informatief (compliance)
  - Gewenste CTA: vrijblijvend advies aanvragen
  - Opmerking: arbeidsinspectie-magazijn noemt de RI&E alleen als controlepunt; hoe-vaak-stellingen-keuren noemt vastleggen in RI&E. Hier focus op concrete risico's en maatregelen voor stellingen in RI&E en plan van aanpak. Bron: Arbowet art. 5, Arboportaal RI&E, RI&E-instrumenten (alleen noemen als ze bestaan).
  - Prioriteit aangepast 2026-12-18: naar onderen verplaatst. Reden: VeiligeMagazijnen publiceerde op 2026-12-16 rie-magazijn met dezelfde zoekintentie, en er zijn voor RackCheck geen vertoningen op RI&E-termen in de GSC-data (28 dagen t/m 2026-12-16). Alleen oppakken met een duidelijk andere intentie, anders overslaan met reden.
