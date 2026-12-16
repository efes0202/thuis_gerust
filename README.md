# Thuis Gerust – klikbare demo (v2, branch design-v2)

Demo van een supersimpele dienst voor ouderen die thuis wonen: "Zeg wat je nodig hebt, wij regelen het."
Drie weergaven via de demobalk bovenaan: **Oudere**, **Familie**, **Team**.

- Gewone HTML/CSS/JS, geen build, geen backend, geen API-sleutels. Alle paden zijn relatief, dus het werkt ook op GitHub Pages in een submap.
- De toestand (vragen, samenkomsten, noodmeldingen, berichten) staat in `localStorage`. **Reset demo** zet alles terug.
- Openen: dubbelklik op `index.html`, of start een lokale server: `python3 -m http.server 8000` en ga naar http://localhost:8000/.

## Wat is gesimuleerd
- De "AI" die een vraag begrijpt, is een set eenvoudige trefwoordregels (soort hulp + dag).
- Inspreken gebruikt de Web Speech API van de browser (`nl-BE`). Die werkt vooral in Chrome/Edge en vraagt microfoontoestemming. Lukt het niet, dan kan je typen of een voorbeeld aantikken.
- De noodknop (2 seconden ingedrukt houden, of tikken + bevestigen, daarna 10 seconden aftellen) verwittigt niemand echt. Na het aftellen: grote knop **Bel 112** (een echte `tel:112`-link, die op een gsm de bel-app opent), **Verbind met alarmcentrale** (voorbeeld van een erkende partner, gesimuleerd) en een gesimuleerde melding naar de familie (Jan) en een vaste contactpersoon. Noodmeldingen verschijnen alleen in de Familie-weergave, niet op het teambord.
- De app is **geen erkend personenalarm**.
- Alle namen, helpers, wijken en cijfers zijn fictieve voorbeeldgegevens.

## Versie 2 (branch design-v2)
- **Oudere:** telefoon-eerst met 4 grote tegels (Vraag hulp, Mijn week, Samenkomsten, Berichten van familie), elk een eigen scherm met **Terug**. De noodknop is een vaste balk onderaan die altijd zichtbaar is. De oudere-weergave opent altijd op het startscherm. Op desktop staat ze in een telefoon-mock-up.
- **Familie:** dashboard met statuskaart van Maria, noodmeldingen, tijdlijn van deze week, vragen van mama, maandverslag en berichten.
- **Team:** planningsbord in SaaS-stijl met donkere zijbalk (navigatie, categorieen, helpers met aantallen), zoekbalk en filters (categorie, wijk, helper), statistieken, kanban met slepen-en-neerzetten (knoppen blijven als alternatief) en een paneel **Vandaag** met de route per helper.
- v1 staat ongewijzigd op main, zodat je beide kunt vergelijken.

## Nieuw in deze versie: uitgaven, offertes en doorverwijzingen (demo)
- **Familie › Uitgaven:** uitgaven deze maand tegenover een maandbudget (standaard € 150, aanpasbaar), met balk en waarschuwing. Overzicht per dienst met datum, partner en prijs; poetshulp staat als "betaald via dienstencheques" (geen bedrag via ons). Facturen met gesimuleerde download en wie factureert: "Thuis Gerust" of de zelfstandige partner (via Thuis Gerust als tussenpersoon). Eén maandelijkse betaling via "Mollie (demo)", automatisch verdeeld over de partners. Goedkeuringsgrens (standaard € 40, aanpasbaar): duurdere diensten wachten op goedkeuring van de familie. Openstaande goedkeuringen staan bovenaan.
- **Offertes:** vaste prijzen (kapper, IT-hulp, vervoer, boodschappen/maaltijden) gaan gewoon naar de planning. Grotere werken (handgreep, traplift, tuinwerk, lek/herstelling) krijgen "Offerte gevraagd". De familie vergelijkt 2–3 fictieve offertes (werk, materiaal, btw, geldigheid) en kiest er één met één tik (tijdstip wordt bewaard). Daarna volgt 14 dagen bedenktijd (demoknop "Sla bedenktijd over (demo)"), dan inplannen, optioneel een voorschot via Mollie (demo). Na het werk controleert de app of de factuur overeenkomt met de offerte en waarschuwt als ze hoger is. Een knop "Simuleer hogere factuur (demo)" toont die waarschuwing. De oudere kan zelf nooit goedkeuren.
- **Dringende herstelling** (bv. lekkende leiding): de familie kan "Nu starten" kiezen in plaats van de bedenktijd af te wachten, met een uitdrukkelijke bevestiging. Die keuze wordt met tijdstip bewaard en op de kaart getoond. Label: "demo, juridisch na te kijken".
- **Doorverwijzing** (bv. thuiszorg of grote verbouwing): de vraag gaat naar een externe organisatie, zonder commissie en zonder planning. Ze krijgt het label "doorverwezen" in de Familie-weergave en op het teambord.
- **Teambord:** twee extra kolommen tussen Nieuw en Ingepland: "Offerte gevraagd" en "Wacht op goedkeuring familie". Een kaart kan pas naar Ingepland als de familie heeft goedgekeurd en de bedenktijd voorbij is (of "Nu starten" is gekozen); anders verschijnt een duidelijke melding. Nieuwe pagina **Uitbetalingen** (zijbalk › Beheer) met per partner het bedrag, de ingehouden commissie en de status, gemarkeerd als demo.
- Alles is gesimuleerd: er wordt nooit echt iets aangerekend, betaald of uitbetaald.
