/*
  INSTELLINGEN VAN DE WEBSITE / WEBSITE SETTINGS

  NL: Dit is het enige bestand met prijzen en andere instellingen.
      Verander alleen wat rechts van de dubbele punt staat.
      - Gebruik een punt voor centen: 0.43 (niet 0,43).
      - Laat de aanhalingstekens "..." en de komma aan het eind staan.
      - Verander je een prijs? Pas dan ook de datum aan.
  EN: This is the only file with prices and other settings.
      Only change what is to the right of the colon.
      - Use a point for cents: 0.43 (not 0,43).
      - Keep the quotation marks "..." and the comma at the end.
      - Changing a price? Then change the date too.
*/

const INSTELLINGEN = {

  // Melding voor de leden bij het openen van de site. false: geen melding.
  // Notice for the members when the site opens. false: no notice.
  toonVoorstel: true,

  // ---------- ZUIDERVLOOT ----------

  // Datum van deze prijzen / Date of these prices
  prijsDatum: { nl: "december 2026", en: "December 2026" },

  // Per jaar, in euro's / Per year, in euros
  jaarClub: 150,       // jaarbijdrage / yearly contribution
  jaarDeelauto: 20,    // aan deelauto.nl / to deelauto.nl

  // Manier van betalen: onregelmatig / Way to pay: irregular
  onrMaand: 0,         // per maand / per month
  onrKm: 0.43,         // per kilometer / per kilometre

  // Manier van betalen: vast / Way to pay: fixed
  vastMaand: 33,       // per maand / per month
  vastKm: 0.20,        // per kilometer / per kilometre
  tweedeMaand: 11,     // tweede persoon op hetzelfde adres, per maand
                       // second person at the same address, per month

  // Schade, in euro's / Damage, in euros
  schadeEerste: 100,   // eerste deel van de schade / first part of the damage
  eigenRisico: 300,    // hele eigen risico / full excess

  // Regels / Rules
  opzegMaanden: 6,     // opzegtermijn in maanden / notice period in months
  laadGrens: 70,       // onder dit percentage aansluiten / plug in below this %

  // Is er plek voor nieuwe mensen? Kies "open" of "vol".
  // Is there room for new people? Choose "open" or "vol" (full).
  plek: "open",

  // Uitgeven zonder te vragen, in euro's / Spend without asking, in euros
  uitgaveGebruiker: 20, // gebruiker / user
  uitgaveLid: 50,       // lid / member

  // Openbaar mailadres. Leeg ("") betekent: er staat geen adres op de site.
  // Public email address. Empty ("") means: the site shows no address.
  email: "albert@zuidervloot.eu",

  // Foto's, bijvoorbeeld "assets/foto-id3.jpg". Leeg: de tekening blijft staan.
  // Photos, for example "assets/foto-id3.jpg". Empty: the drawing stays.
  foto: { id3: "", zoe: "" },


  // ---------- AFSTAND / DISTANCE ----------

  // Minuten lopen van het ecodorp naar de dichtstbijzijnde andere deelauto
  // Minutes' walk from the ecovillage to the nearest other shared car
  loopMinuten: 15,
  loopDatum: { nl: "december 2026", en: "December 2026" },


  // ---------- EIGEN AUTO / OWN CAR ----------

  // Welke auto staat er als eerste? Kies "gebruikt" of "oud".
  // Which car is shown first? Choose "gebruikt" (used Picanto) or "oud" (the visitor's own car).
  eigenStart: "gebruikt",

  benzinePrijs: 2.088, // Euro 95 per liter, gemiddelde van CBS / per litre, CBS average
  benzineDatum: { nl: "21 december 2026", en: "21 December 2026" },
  verbruik: 5.7,       // liter per 100 km, Picanto in de praktijk (ANWB) / litres per 100 km

  // Oude auto: bedragen die er staan voordat iemand iets invult
  // Old car: amounts shown before anyone types. The explanation on the page
  // says that repairs and depreciation start at 0, so keep those two at 0.
  eigen: {
    verzekeringMaand: 56,
    belastingMaand: 25,
    reparatieJaar: 0,
    afschrijvingJaar: 0
  },

  // Gebruikte Kia Picanto 1.0 CVVT uit 2013, voorbeeld van de ANWB (december 2026), per maand
  // Used Kia Picanto 1.0 CVVT from 2013, ANWB example (December 2026), per month
  anwb: {
    richtprijs: 4800, kmStand: 130000, // alleen voor de uitleg / only for the explanation
    afschrijving: 60,
    belastingVerzekering: 100, // samen, zo geeft de ANWB het / together, as ANWB gives it
    onderhoud: 49,
    benzine: 116,      // alleen voor de uitleg / only for the explanation
    kmJaar: 10000,     // afgeleid: EUR 332 per maand, EUR 0,398 per km / derived
    belastingJaar: 296, // wegenbelasting, 920 kg, Gelderland, 2026, eigen schatting / road tax, own estimate
    vastDeel: 0.59     // deel van afschrijving en onderhoud dat niet van de
                       // kilometers afhangt, volgens Nibud / share of depreciation
                       // and maintenance that does not depend on distance (Nibud)
  },


  // ---------- ANDERE DEELAUTO'S / OTHER SHARED CARS ----------

  // Wanneer zijn deze prijzen opgezocht? / When were these prices looked up?
  vergelijkDatum: { nl: "december 2026", en: "December 2026" },

  // DEEL, kleine auto, tarief Nijmegen-West / small car, Nijmegen-West rate
  toonDeel: true,      // false: niets over DEEL op de site / hides everything about DEEL
  deelMaand: 25,       // per maand per huishouden / per month per household
  deelUur: 2.80,       // per uur / per hour
  deelKm: 0.28,        // per kilometer / per kilometre
  deelMaxUren: 10,     // hoogste aantal betaalde uren per dag / most paid hours per day
  deelMaxKorting: 0.50, // hoogste korting, 0.50 is 50% / highest discount, 0.50 is 50%

  // Greenwheels Regular, laagste prijs / lowest price
  gwUur: 3.85,         // per uur / per hour
  gwKm: 0.35,          // per kilometer / per kilometre

  // MyWheels Start, laagste prijs / lowest price
  mwUur: 4.29,         // per uur / per hour
  mwKm: 0.44,          // per kilometer / per kilometre
  mwStart: 1.50,       // per rit / per trip

  // Websites
  links: {
    deel: "https://wijzijndeel.nl/",
    greenwheels: "https://www.greenwheels.com/",
    mywheels: "https://mywheels.nl/"
  }

};
