# Thuis Gerust – klikbare demo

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
