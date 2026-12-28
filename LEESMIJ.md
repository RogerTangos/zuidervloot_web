# Zuidervloot website

A plain website: no database, no build step. Open it by double-clicking `index.html`.

## Change a price or a rule
1. Open `instellingen.js` in a plain text editor (Notepad, TextEdit in plain text mode).
2. Change the number to the right of the colon. Write cents with a point: `0.43`.
3. Change the date that goes with it: `prijsDatum` for Zuidervloot, `benzineDatum` for petrol, `loopDatum` for the walking distance, `vergelijkDatum` for other providers.
4. Save, and reload the page. The text, the table and both calculators all follow.

If the page says that the prices could not be loaded, there is a typing error in this file. Usually a comma or a quotation mark is missing.

## Check every three months
- **Walking distance:** `loopMinuten` is the walk from the ecovillage to the nearest other shared car. Look on the maps of other providers.
- **Petrol price:** `benzinePrijs` is the average price of Euro 95 that CBS publishes.
- **Prices of other providers:** open the DEEL, Greenwheels and MyWheels websites and compare. Cannot confirm a DEEL price? Set `toonDeel: false`. This removes DEEL from the page.

## The calculator for owning a car
- `eigenStart` chooses which car is shown first: `"gebruikt"` (used Picanto) or `"oud"` (the visitor's own car).
- `eigen` holds the amounts for the old car before a visitor types anything. Visitors can change them on the page.
- `anwb` holds the ANWB example for a used Kia Picanto from 2013, plus the road tax for Gelderland. Change these numbers together. The explanation on the page (car, "vier jaar") is in `site.js`.
- `verbruik` is the petrol use in litres per 100 kilometres.

## Other settings
- `email: "name@example.nl"` shows the address. `email: ""` shows a text without an address. The pages `huisregels.html` and `statuten.html` have the address in their own text.
- `plek: "vol"` tells visitors that there is no room. `plek: "open"` turns that off.
- `uitgaveGebruiker` and `uitgaveLid` are the amounts that users and members may spend on the car without asking.

## House rules and statutes
`huisregels.html` and `statuten.html` are separate pages, in Dutch only. When these documents change, update both the pages and the settings above. The section "Voor deelnemers" links to chapters in the house rules by number.

## Words
The house rules (huishoudelijk reglement) and statutes decide the words. Use these on the website, and change them only when the documents change.

| In the documents | English on this site | Not |
| --- | --- | --- |
| vast | fixed | regelmatig, regular |
| onregelmatig | irregular | incidenteel |
| manier van betalen | way to pay | abonnement |
| jaarbijdrage | yearly contribution | vaste kosten |
| maandbijdrage | monthly contribution | abonnementskosten |
| eigen bijdrage (damage, first part) | own contribution | eigen risico (that is the insurance excess) |
| gebruiker | user | klant |
| lid | member | maat |
| deelnemer (a member or a user) | participant | |
| rijder (who drives) | driver | bestuurder |
| bestuur, bestuurslid | board, board member | |
| ledenlening | member loan | inleg, borg |
| vereniging | association | club |
| gebruiksovereenkomst | user agreement | contract |
| huishoudelijk reglement | house rules | huisregels |

## Add photos
1. Take one photo of each car from the side, landscape, at least 1600 pixels wide. Leave space around the car: the page trims the top and bottom. Keep number plates and people out of the picture, and remove the location data.
2. Put the files in the folder `assets`.
3. Fill in the path: `foto: { id3: "assets/foto-id3.jpg", zoe: "" }`. The drawing and the word "tekening" disappear for that car.

## Change text
Dutch text is in `index.html`. English text, and every sentence with an amount in it, is in `site.js`. Change both languages. The drawing at the top is inside `index.html`; the same drawings are in `assets`.

## Before the real launch
- Set `toonVoorstel: false` in `instellingen.js`. This turns off the notice for the members.
- Remove the line `<meta name="robots" ...>` from `index.html`. Until then, the site asks search engines not to list it. Leave the line in `huisregels.html` and `statuten.html`.
- Does the site get a new address? Then replace `https://rogertangos.github.io/zuidervloot_web/` in `index.html`, `huisregels.html` and `statuten.html`. The preview in WhatsApp and other apps uses that address. The picture is `assets/deelkaart.jpg`.

## Put it online
Upload the whole folder to any host for static files. Keep the folders as they are. After a change, visitors may need to reload the page once.

## Fonts
Anybody and Atkinson Hyperlegible, both under the SIL Open Font License. The licences are in `fonts`.
