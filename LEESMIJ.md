# Soundpanel EBS

Een webapp met grote knoppen die de WhatsApp-spraakberichten afspelen. Werkt op iPhone (Safari), Android en de computer, ook offline zodra hij één keer geopend is.

## Op je iPhone zetten

De app moet via een https-adres online staan, anders kan Safari hem niet als app bewaren.

1. Ga op de Mac naar https://app.netlify.com/drop (gratis account).
2. Sleep de hele map `soundpanel` op de pagina. Je krijgt een adres zoals `https://iets-willekeurigs.netlify.app`.
3. Open dat adres op je iPhone in Safari, tik op Deel en kies **Zet op beginscherm**.

Iedereen die het adres heeft kan de geluiden afspelen, dus deel het alleen met wie het mag horen.

## Knoppen aanpassen

- In de app: tik op **Wijzig**, tik op een knop en pas naam of emoji aan. Dit wordt alleen op dat toestel bewaard.
- Voor iedereen: pas de lijst `SOUNDS` bovenin `index.html` aan.

## Geluid toevoegen

1. Zet het bestand om naar `.m4a` (AAC) en zet het in `audio/`.
2. Voeg een regel toe aan `SOUNDS` in `index.html` en aan `FILES` in `sw.js`.
3. Verhoog `VERSION` in `sw.js` (bijv. `ebs-v2`), zodat telefoons de nieuwe versie ophalen.
