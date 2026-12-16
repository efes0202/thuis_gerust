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
