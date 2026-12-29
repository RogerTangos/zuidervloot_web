/* Zuidervloot website. Prices and other settings: see instellingen.js. */
(function () {
  "use strict";

  // Dutch sentences with an amount or setting in them, plus calculator text.
  // All other Dutch text is in index.html and is read from there.
  const NL = {
    title: document.title,
    description: document.querySelector('meta[name="description"]').content,
    prijs1: "{jaarTotaal} per jaar",
    prijs2: "Plus <b>{onrKm}</b> per kilometer. Of {vastMaand} per maand en <b>{vastKm}</b> per kilometer.",
    opzeg: 'Opzegtermijn: {opzegTermijn}. <a href="#goed-om-te-weten">Goed om te weten</a>',
    plekOpen: "Er is plek voor een paar nieuwe mensen.",
    plekVol: "Er is nu geen plek voor nieuwe mensen.",
    vasteKosten: "Elke gebruiker betaalt {jaarTotaal} per jaar: {jaarClub} jaarbijdrage aan Zuidervloot en {jaarDeelauto} aan de vereniging deelauto.nl. Daarna kies je je manier van betalen: onregelmatig of vast.",
    onrMaand: "<b>{onrMaand}</b> per maand",
    onrKm: "<b>{onrKm}</b> per kilometer",
    vastMaand: "<b>{vastMaand}</b> per maand",
    vastKm: "<b>{vastKm}</b> per kilometer",
    tip: "Rijd je meer dan ongeveer {omslagKm} kilometer per maand? Dan is vast goedkoper. Je kunt wisselen op 1 april en 1 november.",
    tweede: "Wil er nog iemand op jouw adres rijden? Bij vast is de maandbijdrage van die persoon {tweedeMaand} in plaats van {vastMaand}. Daar komen de {jaarTotaal} per jaar en de gereden kilometers bij.",
    dSchade: "Veroorzaak je schade? Dan betaal je de eerste {schadeEerste}: de eigen bijdrage. Is een ongeluk jouw schuld? Dan kan het bestuur je het hele eigen risico laten betalen. Dat is nu {eigenRisico}. Bij opzet, bewuste roekeloosheid, alcohol, drugs of rijden zonder geldig rijbewijs betaal je alles wat de verzekering niet betaalt of terugvraagt.",
    contactMail: "Mail naar Albert: {email}. Albert woont ook in de buurt. Misschien kom je elkaar op straat weleens tegen.",
    contactLeeg: "Ken je iemand die met deze auto's rijdt? Vraag het dan aan die persoon. We hebben nog geen openbaar mailadres.",
    prijs3: "Stroom is inbegrepen. Prijzen van {prijsDatum}.",
    dStop: "De opzegtermijn is {opzegTermijn}, vanaf de eerste dag van de volgende maand.",
    anderTekst: "Vanaf het ecodorp loop je ongeveer {loopMinuten} minuten naar de dichtstbijzijnde die we vonden ({loopDatum}). Je zoekt eerst op waar hij staat. Ga je op de fiets? Dan moet je daar ook een plek voor je fiets vinden.",
    samen1: "Voor de Zoe is voor een tientje een telefoonhouder gekocht. Heeft de auto iets kleins nodig? Koop het zelf, tot {uitgaveGebruiker}. Met de bon krijg je het geld terug.",
    jaarbedrag: "De jaarbijdrage aan Zuidervloot is {jaarClub}. Je betaalt die in je eerste maand en daarna elke 12 maanden. Je krijgt het geld niet terug, ook niet als je eerder stopt. Aan deelauto.nl betaal je zelf {jaarDeelauto} per kalenderjaar.",
    stukkenMail: "Wil je de hele tekst? Mail naar {email}.",
    a2: "Is de accu onder {laadGrens}%? Dan sluit je de auto aan als je terug bent.",
    a3: "Een eigen bijdrage: de eerste {schadeEerste} van de schade die je veroorzaakt. Soms is het meer, tot het hele eigen risico of alles wat de verzekering niet betaalt.",
    a4: "Ja, als de auto het nodig heeft. Gebruikers mogen tot {uitgaveGebruiker} uitgeven zonder te vragen, leden tot {uitgaveLid}. Upload de bon in Wheelshare.",
    a5: "Je zegt op per de eerste van de volgende maand. De gebruiksovereenkomst eindigt {opzegTermijn} later.",

    // Own car
    naamOud: "Je eigen auto", naamGebruikt: "Gebruikte Kia Picanto uit 2013",
    deAutoOud: "Je eigen auto", deAutoGebruikt: "Een gebruikte Kia Picanto",
    eigenDuurder: "{deAuto} kost ongeveer {verschil} per jaar meer dan Zuidervloot.",
    eigenGoedkoper: "{deAuto} is dan goedkoper. Zuidervloot kost ongeveer {verschil} per jaar meer.",
    eigenGelijk: "{deAuto} en Zuidervloot kosten dan ongeveer evenveel.",
    nulTip: "Reparaties en apk tellen nog niet mee.",
    delen: { afs: "Afschrijving", rep: "Reparaties en apk", samen: "Afschrijving en onderhoud", ver: "Verzekering", bel: "Wegenbelasting", ben: "Benzine" },
    aanname: "Benzine: {benzinePrijs} per liter (gemiddelde van CBS, {benzineDatum}) en {verbruik} liter per 100 kilometer. Parkeren telt niet mee. We rekenen met één gebruiker en met de goedkoopste manier van betalen: vast of onregelmatig.",
    en: "en",
    bronOud: "Verzekering komt uit een voorbeeld van Nibud voor een kleine auto. De wegenbelasting is onze schatting voor een oude Kia Picanto in Gelderland. Afschrijving en reparaties staan op {nul}, omdat die per auto verschillen. Vul je eigen bedragen in.",
    bronGebruikt1: "We rekenen met een Kia Picanto 1.0 op benzine uit 2013, die je vier jaar houdt. De ANWB noemt een richtprijs van {aPrijs} bij {aStand} kilometer op de teller. De ANWB rekent per maand: afschrijving {aAfs}, belasting en verzekering samen {aVast}, onderhoud {aOnd} en benzine {aBen}. Dat is bij ongeveer {aKm} kilometer per jaar.",
    bronGebruikt2: "Rijd je minder of meer? Dan passen we afschrijving en onderhoud aan. We nemen aan dat {aDeel}% daarvan vast is, zoals in een voorbeeld van Nibud. De wegenbelasting in Gelderland hebben we zelf geschat: {aBel} per jaar. De rest van de {aVast} per maand is dan verzekering.",

    // Other shared cars
    voorbeeld: "Gerekend met {km} kilometer per maand, {ritten} {ritWoord} en {uren} uur per rit.",
    rit: "rit", ritten: "ritten",
    deelOpen: "Vergelijk met {deelNaam}Greenwheels en MyWheels",
    maand: "maand", maanden: "maanden",
    planOnr: "onregelmatig", planVast: "vast",
    staafOnr: "Zuidervloot onregelmatig",
    staafVast: "Zuidervloot vast",
    staafDeel: "DEEL, kleine auto, tarief Nijmegen-West",
    staafGw: "Greenwheels Regular, vanaf",
    staafMw: "MyWheels Start, vanaf",
    perJaar: "per jaar",
    wijWinnen: "Bij dit gebruik is Zuidervloot {plan} het goedkoopst. Van de andere aanbieders is {ander} het goedkoopst. Dat kost ongeveer {verschil} per jaar meer.",
    zijWinnen: "Bij dit gebruik is {ander} het goedkoopst. Zuidervloot {plan} kost ongeveer {verschil} per jaar meer.",
    gelijk: "Bij dit gebruik kosten Zuidervloot {plan} en {ander} ongeveer evenveel.",
    korting: "Met korting kan DEEL goedkoper zijn.",
    noot1: "De bedragen zijn voor één gebruiker. Bij Zuidervloot tellen de jaarbijdrage en het bedrag voor deelauto.nl mee: samen {vasteKosten} per jaar.",
    noot2: "De bedragen zijn voor twee gebruikers. Bij Zuidervloot tellen de jaarbijdragen en de bedragen voor deelauto.nl mee: samen {vasteKosten} per jaar.",
    nootDeel: "Bij DEEL delen buren ook samen auto's. We rekenen met de tarieven van Nijmegen-West voor een kleine auto: {deelMaand} per maand per huishouden, {deelUur} per uur en {deelKm} per kilometer. Je betaalt hooguit {deelMaxUren} uur per dag. Tussen 0.00 en 7.00 uur betaal je bij DEEL geen uurprijs. Dat is niet meegerekend, net als korting voor veel uren of kilometers. In Nijmegen-Noord zijn buurtbewoners een eigen groep aan het opzetten. Die groep kan andere tarieven kiezen.",
    nootAnder: "Voor Greenwheels en MyWheels rekenen we met hun laagste uurprijs en kilometerprijs zonder abonnement. Kortingen, zoals de dagkorting van Greenwheels, zijn niet meegerekend. Je echte prijs kan dus hoger of lager zijn. Met een abonnement kan het anders uitkomen.",
    nootLinks: "We hebben deze prijzen opgezocht in {vergelijkDatum}. Kijk voor de prijzen van nu op de site van {links}.",
    of: "of",
    ongeldig: "Vul een getal in van {min} tot {max}.",
    fotoId3: "De Volkswagen ID.3 van opzij",
    fotoZoe: "De Renault Zoe van opzij"
  };

  const EN = {
    title: "Zuidervloot: shared electric cars in Zuiderveld",
    description: "Two shared electric cars in Zuiderveld, Nijmegen-Noord. You pay per kilometre, electricity included.",
    skip: "Skip to content",
    navEigen: "Own car", navVloot: "The cars", navMeedoen: "Joining", navDeelnemers: "For participants",
    h1: "<span>Two shared electric cars,</span> <span>just round the corner.</span>",
    intro: "They are in Zuiderveld in Nijmegen-Noord, by the ecovillage. Do you live somewhere else? You can join too.",
    prijs3: "Electricity is included. Prices as of {prijsDatum}.",
    dichtbijH: "A shared car close to home",
    onsH: "Our cars",
    onsTekst: "They are parked by the ecovillage in Zuiderveld, in the southeast corner of the neighbourhood. If we add a car, it will be in Zuiderveld too.",
    anderH: "Another shared car",
    anderTekst: "From the ecovillage, it is about a {loopMinuten}-minute walk to the nearest one we found ({loopDatum}). First you look up where it is. Going by bike? Then you also have to find a place there to leave it.",
    altKaart: "Small map of Zuiderveld, the neighbourhood between Griftdijk and Keizer Hendrik VI-singel. Our cars are in the southeast of the neighbourhood.",
    altStraat: "Drawing of a street: on the left a shared car at the charging point in front of the houses, on the right another shared car at the end of a long path",
    eigenH: "What does owning a car cost?",
    eigenIntro: "Do you drive little, or does your second car mostly stand still? The costs continue anyway.",
    keuzeH: "Which car?", keuzeOud: "The car I already have", keuzeGebruikt: "Used Kia Picanto from 2013",
    eKm: "Kilometres per month",
    eVerz: "Insurance, € per month",
    eBel: "Road tax, € per month",
    eRep: "Repairs and inspection, € per year",
    eAfs: "Depreciation, € per year",
    naamOud: "Your own car", naamGebruikt: "Used Kia Picanto from 2013",
    deAutoOud: "Your own car", deAutoGebruikt: "A used Kia Picanto",
    eigenDuurder: "{deAuto} costs about {verschil} a year more than Zuidervloot.",
    eigenGoedkoper: "{deAuto} is cheaper in that case. Zuidervloot costs about {verschil} a year more.",
    eigenGelijk: "{deAuto} and Zuidervloot cost about the same in that case.",
    nulTip: "Repairs and inspection are not included yet.",
    delen: { afs: "Depreciation", rep: "Repairs and inspection", samen: "Depreciation and maintenance", ver: "Insurance", bel: "Road tax", ben: "Petrol" },
    zuiderErbij: "Electricity, maintenance, insurance and road tax are included.",
    andereAuto: "Already have a car? Use your own amounts",
    aanname: "Petrol: {benzinePrijs} per litre (average from Statistics Netherlands, {benzineDatum}) and {verbruik} litres per 100 kilometres. Parking is not included. We assume one user and the cheaper way to pay: fixed or irregular.",
    en: "and",
    bronH: "See the amounts per item",
    bronOud: "Insurance comes from a Nibud example for a small car. The road tax is our estimate for an old Kia Picanto in Gelderland. Depreciation and repairs start at {nul} because they differ per car. Enter your own amounts.",
    bronGebruikt1: "We use a 2013 Kia Picanto 1.0, petrol, that you keep for four years. ANWB gives a guide price of {aPrijs} with {aStand} kilometres on the clock. ANWB counts per month: depreciation {aAfs}, tax and insurance together {aVast}, maintenance {aOnd} and petrol {aBen}. That is at about {aKm} kilometres a year.",
    bronGebruikt2: "Do you drive less or more? Then we adjust depreciation and maintenance. We assume {aDeel}% of that is fixed, as in an example by Nibud. The road tax in Gelderland is our own estimate: {aBel} a year. The rest of the {aVast} a month is then insurance.",
    id3Feiten: "Electric. Automatic. 150 kW. 5 doors, 5 seats. About 400 km on a full battery, less in cold weather. With us since April 2026.",
    zoeTekst: "The smaller of the two. Handy for short trips. For long ones, take the ID.3: the Zoe cannot fast-charge.",
    samenH: "A neighbourhood car that we look after together",
    samen1H: "Small things you sort out yourself",
    samen1: "A phone holder was bought for the Zoe for ten euros. Does the car need something small? Buy it yourself, up to {uitgaveGebruiker}. With the receipt, you get your money back.",
    samen2H: "Help is close by",
    samen2: "Is something unclear, or is the car acting up? Ask in the group chat. The people in it are from the neighbourhood.",
    samen3H: "To Hannover on one charge",
    samen3: "One of us regularly drives the ID.3 to Hannover without charging on the way. In cold weather you will not get as far.",
    kostenH: "What does Zuidervloot cost?",
    inclZin: "<b>Included:</b> electricity, insurance, road tax, breakdown cover, inspection, maintenance and a deep clean every quarter.",
    exclZin: "<b>You pay yourself:</b> parking, tolls, fines and repatriation insurance if you go more than 100 kilometres abroad.",
    wijziging: "You get a bill every quarter. If a price changes, you will hear at least a month ahead.",
    deelH: "And other shared cars?",
    voorbeeld: "Based on {km} kilometres a month, {ritten} {ritWoord} and {uren} {uurWoord} per trip.",
    rit: "trip", ritten: "trips",
    deelOpen: "Compare with {deelNaam}Greenwheels and MyWheels",
    dRit2T: "Taking a trip",
    dRit2: "Book in Wheelshare. Bring the car back to the charging point and enter your kilometres. All participants can see the trips. That way everyone can check the bills.",
    dStop: "The notice period is {opzegTermijn}, from the first day of the next month.",
    dMagT: "What is allowed",
    dMag: 'Going on holiday, also abroad. Passengers and pets are welcome, smoking is not allowed. <a href="huisregels.html">Read all house rules (in Dutch)</a>',
    stappen: ["Tell us you want to join and when you usually drive.", "The board asks the members for their views and then decides. We look for safe driving and care for the car. The board can also say no.", "You get an invitation from deelauto.nl and access to Wheelshare.", "You read the house rules and sign the user agreement."],
    jaarbedrag: "The yearly contribution to Zuidervloot is {jaarClub}. You pay it in your first month, then every 12 months. It is not refunded, even if you leave early. You pay deelauto.nl {jaarDeelauto} per calendar year yourself.",
    deelnemersH: "For participants",
    schadeH: "Damage or breakdown?",
    schade: ["Is anyone hurt or in danger? Call 112.", "Take photos and report it in the group chat straight away.", "Decide whether the car can be used again. Say so in the group chat too.", "Have you broken down on the road? Decide with the people in the car what to do and tell the board straight away."],
    stukkenH: "Rules and statutes",
    stukHuisregels: "House rules (in Dutch)", stukStatuten: "Statutes (in Dutch)",
    stukkenNoot: "This is the text of 9 December 2026. Names and a few other parts have been left out.",
    stukkenMail: "Would you like the full text? Email {email}.",
    snelH: "Quick answers",
    v1: "Who goes first?",
    a1: "Whoever books first in Wheelshare.",
    a1Link: "House rules 4.1",
    v2: "When do I have to charge?",
    a2: "Is the battery below {laadGrens}%? Then plug the car in when you get back.",
    a2Link: "House rules 5, returning the car, 2",
    v3: "What do I pay for damage?",
    a3: "Your own contribution: the first {schadeEerste} of the damage you cause. Sometimes it is more, up to the full excess or everything the insurance does not pay.",
    a3Link: "House rules 8, paying for damage",
    v4: "Can I buy something for the car?",
    a4: "Yes, if the car needs it. Users may spend up to {uitgaveGebruiker} without asking, members up to {uitgaveLid}. Upload the receipt in Wheelshare.",
    a4Link: "House rules 7.2",
    v5: "How do I leave as a user?",
    a5: "You give notice from the first of the next month. The user agreement ends {opzegTermijn} later.",
    a5Link: "House rules 11.4",
    prijs1: "{jaarTotaal} a year",
    prijs2: "Plus <b>{onrKm}</b> per kilometre. Or {vastMaand} a month and <b>{vastKm}</b> per kilometre.",
    opzeg: 'Notice period: {opzegTermijn}. <a href="#goed-om-te-weten">Good to know</a>',
    plekOpen: "There is room for a few new people.",
    plekVol: "There is no room for new people right now.",
    knop: "See how to join",
    altHero: "Drawing of a black and a blue electric car driving through a blue field as if it were the sea",
    altId3: "Drawing of the black ID.3, from the side",
    altZoe: "Drawing of the blue Zoe, from the side",
    fotoId3: "The Volkswagen ID.3 from the side",
    fotoZoe: "The Renault Zoe from the side",
    vlootH: "Meet the cars",
    id3Tekst: "We call it “the spaceship”. It seats five and there are no gears to change.",
    zoeFeiten: "Electric. Automatic. 5 doors, 5 seats. With us since October 2026.",
    groei: "If the association grows, we would like more cars. We do not know yet when that will be.",
    vasteKosten: "Every user pays {jaarTotaal} a year: a yearly contribution of {jaarClub} to Zuidervloot and {jaarDeelauto} to the association deelauto.nl. Then you choose how you pay: irregular or fixed.",
    onr: "Irregular",
    vast: "Fixed",
    onrVoor: "For driving now and then.",
    vastVoor: "For driving more often.",
    onrMaand: "<b>{onrMaand}</b> a month",
    onrKm: "<b>{onrKm}</b> per kilometre",
    vastMaand: "<b>{vastMaand}</b> a month",
    vastKm: "<b>{vastKm}</b> per kilometre",
    tip: "Do you drive more than about {omslagKm} kilometres a month? Then fixed is cheaper. You can switch on 1 April and 1 November.",
    tweede: "Does someone else at your address want to drive too? With fixed, that person's monthly contribution is {tweedeMaand} instead of {vastMaand}. The {jaarTotaal} a year and the kilometres driven come on top.",
    inKm: "Kilometres per month",
    inRitten: "Trips per month",
    inUren: "Hours per trip",
    urenHint: "How long do you usually have the car?",
    tweeVraag: "Do two people at your address want to drive?",
    tweeJa: "Yes, we both want to drive",
    tweeHint: "Enter the kilometres and trips for both of you together.",
    maand: "month", maanden: "months",
    planOnr: "irregular", planVast: "fixed",
    staafOnr: "Zuidervloot irregular",
    staafVast: "Zuidervloot fixed",
    staafDeel: "DEEL, small car, Nijmegen-West rate",
    staafGw: "Greenwheels Regular, from",
    staafMw: "MyWheels Start, from",
    perJaar: "per year",
    wijWinnen: "For this use, Zuidervloot {plan} is cheapest. The cheapest other provider is {ander}, at about {verschil} a year more.",
    zijWinnen: "For this use, {ander} is cheapest. Zuidervloot {plan} costs about {verschil} a year more.",
    gelijk: "For this use, Zuidervloot {plan} and {ander} cost about the same.",
    korting: "With a discount, DEEL may be cheaper.",
    noot1: "The amounts are for one user. The Zuidervloot totals include the yearly contribution and the amount for deelauto.nl: {vasteKosten} a year together.",
    noot2: "The amounts are for two users. The Zuidervloot totals include the yearly contributions and the amounts for deelauto.nl: {vasteKosten} a year together.",
    nootDeel: "At DEEL, neighbours share cars together too. We use the Nijmegen-West rates for a small car: {deelMaand} a month per household, {deelUur} per hour and {deelKm} per kilometre. You pay for {deelMaxUren} hours a day at most. DEEL has no hourly charge between midnight and 7 am. That is not included, nor are discounts for many hours or kilometres. Residents of Nijmegen-Noord are setting up their own group. That group may choose different rates.",
    nootAnder: "For Greenwheels and MyWheels we use their lowest hourly and kilometre rates without a subscription. Discounts, such as Greenwheels’ day discount, are not included. Your actual price may be higher or lower. With a subscription, the result may differ.",
    nootLinks: "We looked up these prices in {vergelijkDatum}. For current prices, see the {links} website.",
    of: "or",
    ongeldig: "Enter a number from {min} to {max}.",
    wetenH: "Good to know",
    welH: "This suits you if",
    wel: ["you can plan your trips ahead", "you can also drive on weekdays", "you like sharing a car with people from the neighbourhood"],
    nietH: "This does not suit you if",
    niet: ["you often need a car at the last minute", "you want to be sure of a car every Saturday", "you drive to work every day", "you want a car for your business"],
    dAutoT: "Two cars",
    dAuto: "Whoever books first gets the car. We cannot promise that a car will be free. If we see that there is too often no car free, we will buy another one as soon as there is enough money. Every new participant and every kilometre driven helps with that.",
    dStopT: "Leaving",
    dSchadeT: "Damage",
    dSchade: "If you cause damage, you pay the first {schadeEerste}: your own contribution. If an accident is your fault, the board may ask you for the full excess. That is now {eigenRisico}. In case of intent, deliberate recklessness, alcohol, drugs or driving without a valid licence, you pay everything the insurance does not cover or claims back.",
    dBewijsT: "Licence",
    dBewijs: "You need a driving licence that is valid in the Netherlands.",
    meedoenH: "Joining",
    vol: "There is no room right now. You are welcome to read how it works.",
    contactH: "Ask us",
    contactMail: "Email Albert: {email}. Albert lives in the neighbourhood too, so you may well meet in the street.",
    contactLeeg: "Do you know someone who drives these cars? Ask them. We do not have a public email address yet.",
    voet: "Zuidervloot shares cars in Zuiderveld, Nijmegen. We do not make a profit. This site uses no cookies and does not track you."
  };

  const $ = (id) => document.getElementById(id);
  const metTekst = document.querySelectorAll("[data-t]");
  const metAlt = document.querySelectorAll("[data-alt]");

  // Take over the Dutch text from the page itself.
  metTekst.forEach((el) => { if (!(el.dataset.t in NL)) NL[el.dataset.t] = el.innerHTML; });
  metAlt.forEach((el) => { if (!(el.dataset.alt in NL)) NL[el.dataset.alt] = el.alt || el.getAttribute("aria-label"); });

  // A typing error in instellingen.js: say so instead of showing wrong prices.
  if (typeof INSTELLINGEN === "undefined") {
    $("instelfout").hidden = false;
    return;
  }
  document.querySelectorAll("[data-js]").forEach((el) => { el.hidden = false; });

  const S = INSTELLINGEN;
  const TEKST = { nl: NL, en: EN };
  const vol = S.plek === "vol";
  const email = String(S.email || "").trim();
  const jaarTotaal = S.jaarClub + S.jaarDeelauto;
  const omslagKm = Math.round((S.vastMaand - S.onrMaand) / (S.onrKm - S.vastKm));
  let taal = "nl";

  const getal = (n, min, max) => new Intl.NumberFormat(taal === "nl" ? "nl-NL" : "en-GB", {
    minimumFractionDigits: min || 0, maximumFractionDigits: max === undefined ? (min || 0) : max
  }).format(n);
  const euro = (n) => "€" + getal(n, Number.isInteger(n) ? 0 : 2);
  const heleEuro = (n) => "€" + getal(Math.round(n));

  function vul(zin, extra) {
    const t = TEKST[taal];
    const w = {
      jaarTotaal: euro(jaarTotaal), omslagKm: getal(omslagKm),
      laadGrens: S.laadGrens, deelMaxUren: S.deelMaxUren,
      prijsDatum: S.prijsDatum[taal], vergelijkDatum: S.vergelijkDatum[taal],
      opzegTermijn: S.opzegMaanden + "\u00a0" + (S.opzegMaanden === 1 ? t.maand : t.maanden),
      loopMinuten: S.loopMinuten, loopDatum: S.loopDatum[taal],
      benzinePrijs: "€" + getal(S.benzinePrijs, 3), benzineDatum: S.benzineDatum[taal], verbruik: getal(S.verbruik, 0, 2),
      aKm: getal(S.anwb.kmJaar), aPrijs: euro(S.anwb.richtprijs), aStand: getal(S.anwb.kmStand), aAfs: euro(S.anwb.afschrijving), aOnd: euro(S.anwb.onderhoud), aBen: euro(S.anwb.benzine),
      aVast: euro(S.anwb.belastingVerzekering), aBel: euro(S.anwb.belastingJaar), aDeel: getal(100 * S.anwb.vastDeel),
      nul: euro(0), deelNaam: S.toonDeel ? "DEEL, " : ""
    };
    ["jaarClub", "jaarDeelauto", "onrMaand", "onrKm", "vastMaand", "vastKm", "tweedeMaand",
      "schadeEerste", "eigenRisico", "uitgaveGebruiker", "uitgaveLid", "deelMaand", "deelUur", "deelKm"].forEach((k) => { w[k] = euro(S[k]); });
    Object.assign(w, extra);
    return zin.replace(/\{(\w+)\}/g, (heel, k) => (k in w ? w[k] : heel));
  }

  function maak(tag, klasse, tekst) {
    const el = document.createElement(tag);
    if (klasse) el.className = klasse;
    if (tekst !== undefined) el.textContent = tekst;
    return el;
  }

  // Only touch the text when it changes, so screen readers do not repeat it.
  function zet(el, tekst) { if (el.textContent !== tekst) el.textContent = tekst; }

  /* ---------- Number fields, used by both calculators ---------- */
  const velden = ["km", "ritten", "uren"].map($);
  const eigenVelden = ["ekm", "everz", "ebel", "erep", "eafs"].map($);
  $("everz").value = S.eigen.verzekeringMaand;
  $("ebel").value = S.eigen.belastingMaand;
  $("erep").value = S.eigen.reparatieJaar;
  $("eafs").value = S.eigen.afschrijvingJaar;
  $("keuze-" + (S.eigenStart === "oud" ? "oud" : "gebruikt")).checked = true;

  const laatste = {}; // last valid values
  velden.concat(eigenVelden).forEach((v) => { laatste[v.id] = v.valueAsNumber; });

  // Keeps the last valid value and shows a message when the new one is not valid.
  function lees(v) {
    const n = v.valueAsNumber, min = Number(v.min), max = Number(v.max);
    const goed = Number.isFinite(n) && n >= min && n <= max;
    if (goed) laatste[v.id] = n;
    v.setAttribute("aria-invalid", String(!goed));
    zet($(v.id + "-fout"), goed ? "" : vul(TEKST[taal].ongeldig, { min: getal(min, 0, 1), max: getal(max) }));
  }

  function zetBedrag(el, bedrag) {
    el.replaceChildren(maak("b", "", heleEuro(bedrag)), " ", maak("span", "", TEKST[taal].perJaar));
  }

  /* ---------- Own car ---------- */
  function rekenEigen() {
    const t = TEKST[taal];
    eigenVelden.forEach(lees);
    const gebruikt = $("keuze-gebruikt").checked;
    const jaarKm = 12 * laatste.ekm;
    const benzine = jaarKm * S.verbruik / 100 * S.benzinePrijs;
    const delen = gebruikt ? [
      // Part of depreciation and maintenance is fixed, the rest grows with the distance.
      ["samen", 12 * (S.anwb.afschrijving + S.anwb.onderhoud) * (S.anwb.vastDeel + (1 - S.anwb.vastDeel) * jaarKm / S.anwb.kmJaar)],
      ["ver", 12 * S.anwb.belastingVerzekering - S.anwb.belastingJaar],
      ["bel", S.anwb.belastingJaar],
      ["ben", benzine]
    ] : [
      ["afs", laatste.eafs],
      ["rep", laatste.erep],
      ["ver", 12 * laatste.everz],
      ["bel", 12 * laatste.ebel],
      ["ben", benzine]
    ];
    const eigen = delen.reduce((som, deel) => som + deel[1], 0);
    const k = kosten(laatste.ekm, 1, 1, 1);
    const ons = Math.min(k.onr, k.vast) / 100;
    const verschil = eigen - ons;
    const hoogste = Math.max(eigen, ons);

    $("eigen-velden").hidden = gebruikt;
    document.querySelectorAll("[data-bij]").forEach((el) => { el.hidden = el.dataset.bij !== (gebruikt ? "gebruikt" : "oud"); });
    $("nultip").hidden = gebruikt || laatste.erep > 0;

    zet($("eigen-oordeel"), vul(Math.abs(verschil) < 10 ? t.eigenGelijk : verschil > 0 ? t.eigenDuurder : t.eigenGoedkoper, {
      deAuto: gebruikt ? t.deAutoGebruikt : t.deAutoOud, verschil: heleEuro(10 * Math.round(Math.abs(verschil) / 10))
    }));
    $("eigen-naam").textContent = gebruikt ? t.naamGebruikt : t.naamOud;
    zetBedrag($("eigen-bedrag"), eigen);
    zetBedrag($("ons-bedrag"), ons);
    $("ons-balk").style.setProperty("--deel", ons / hoogste);
    $("eigen-balk").style.setProperty("--deel", eigen / hoogste);
    // The items in the amount, as a sentence: "Verzekering, wegenbelasting en benzine."
    const namen = delen.filter((deel) => deel[1] > 0).map(([id], i) => (i ? t.delen[id].toLowerCase() : t.delen[id]));
    const slot = namen.pop();
    $("eigen-erbij").textContent = (namen.length ? namen.join(", ") + " " + t.en + " " : "") + (slot || "") + (slot ? "." : "");
    $("posten").replaceChildren(...delen.map(([id, bedrag]) => {
      const li = maak("li");
      li.append(maak("span", "", t.delen[id]), maak("b", "", heleEuro(bedrag)));
      return li;
    }));
  }

  /* ---------- Other shared cars ---------- */

  // Order here is the order used when two amounts are equal.
  const AANBOD = [
    { id: "onr", label: "staafOnr", ons: true },
    { id: "vast", label: "staafVast", ons: true },
    { id: "deel", label: "staafDeel", naam: "DEEL" },
    { id: "gw", label: "staafGw", naam: "Greenwheels Regular" },
    { id: "mw", label: "staafMw", naam: "MyWheels Start" }
  ].filter((a) => a.id !== "deel" || S.toonDeel);

  // Yearly cost in cents.
  function kosten(km, ritten, uren, n) {
    const c = (euros) => Math.round(euros * 100);
    return {
      onr: n * c(jaarTotaal) + n * 12 * c(S.onrMaand) + 12 * km * c(S.onrKm),
      vast: n * c(jaarTotaal) + 12 * c(S.vastMaand) + (n - 1) * 12 * c(S.tweedeMaand) + 12 * km * c(S.vastKm),
      deel: 12 * c(S.deelMaand) + 12 * ritten * Math.min(uren, S.deelMaxUren) * c(S.deelUur) + 12 * km * c(S.deelKm),
      gw: 12 * ritten * uren * c(S.gwUur) + 12 * km * c(S.gwKm),
      mw: 12 * ritten * (uren * c(S.mwUur) + c(S.mwStart)) + 12 * km * c(S.mwKm)
    };
  }

  function reken() {
    const t = TEKST[taal];
    velden.forEach(lees);

    const n = $("twee").checked ? 2 : 1;
    $("twee-hint").hidden = n === 1;
    const k = kosten(laatste.km, laatste.ritten, laatste.uren, n);

    const volgorde = AANBOD.slice().sort((a, b) => k[a.id] - k[b.id]); // stable: ties keep AANBOD order
    const ons = volgorde.find((a) => a.ons);
    const ander = volgorde.find((a) => !a.ons);
    const verschil = k[ander.id] - k[ons.id];
    const gelijk = Math.abs(verschil) < 1000;
    const wij = !gelijk && verschil > 0;

    const deelVast = 12 * Math.round(S.deelMaand * 100);
    const korting = wij && S.toonDeel && deelVast + (k.deel - deelVast) * (1 - S.deelMaxKorting) < k[ons.id];

    zet($("oordeel"), vul(gelijk ? t.gelijk : (wij ? t.wijWinnen : t.zijWinnen), {
      plan: ons.id === "onr" ? t.planOnr : t.planVast,
      ander: ander.naam,
      verschil: heleEuro(Math.abs(verschil) / 100)
    }));
    zet($("korting"), korting ? t.korting : "");
    $("voorbeeld").textContent = vul(t.voorbeeld, {
      km: getal(laatste.km, 0, 1), ritten: getal(laatste.ritten, 0, 1), uren: getal(laatste.uren, 0, 1),
      ritWoord: laatste.ritten === 1 ? t.rit : t.ritten, uurWoord: laatste.uren === 1 ? "hour" : "hours" // Dutch always says "uur"
    });

    const hoogste = k[volgorde[volgorde.length - 1].id];
    $("staven").replaceChildren(...volgorde.map((a) => {
      const li = maak("li", a.ons ? "ons" : "");
      li.dataset.id = a.id;
      const naam = maak("p", "staaf-naam", t[a.label]);
      const rij = maak("div", "staaf-rij");
      const balk = maak("span", "staaf-balk");
      balk.style.setProperty("--deel", hoogste ? k[a.id] / hoogste : 0);
      const bedrag = maak("p", "staaf-bedrag");
      zetBedrag(bedrag, k[a.id] / 100);
      rij.append(balk, bedrag);
      li.append(naam, rij);
      return li;
    }));

    noot(t, n);
  }

  let nootVan = "";
  function noot(t, n) {
    if (nootVan === taal + n) return; // keeps keyboard focus on the links while typing
    nootVan = taal + n;
    const alinea = (zin, extra) => maak("p", "", vul(zin, extra));
    const delen = [alinea(n === 2 ? t.noot2 : t.noot1, { vasteKosten: euro(n * jaarTotaal) })];
    if (S.toonDeel) delen.push(alinea(t.nootDeel));
    delen.push(alinea(t.nootAnder));

    const links = [["Greenwheels", S.links.greenwheels], ["MyWheels", S.links.mywheels]];
    if (S.toonDeel) links.unshift(["DEEL", S.links.deel]);
    const p = maak("p");
    const [voor, na] = vul(t.nootLinks).split("{links}");
    p.append(voor);
    links.forEach(([naam, url], i) => {
      if (i) p.append(i === links.length - 1 ? " " + t.of + " " : ", ");
      const a = maak("a", "", naam);
      a.href = url; a.target = "_blank"; a.rel = "noopener noreferrer";
      p.append(a);
    });
    p.append(na);
    $("noot").replaceChildren(...delen, p);
  }

  /* ---------- Language and settings ---------- */
  function zetMail(el, zin) {
    const [voor, na] = zin.split("{email}");
    const a = maak("a", "adres", email);
    a.href = "mailto:" + email;
    el.replaceChildren(voor, a, na);
  }

  function toon() {
    const t = TEKST[taal];
    document.documentElement.lang = taal;
    document.title = t.title;
    document.querySelector('meta[name="description"]').content = t.description;
    document.querySelectorAll("[data-taal]").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.taal === taal)));

    metTekst.forEach((el) => {
      const sleutel = el.dataset.t;
      if (sleutel === "plek") { el.textContent = vol ? t.plekVol : t.plekOpen; return; }
      const waarde = t[sleutel];
      if (Array.isArray(waarde)) el.replaceChildren(...waarde.map((x) => maak("li", "", x)));
      else el.innerHTML = vul(waarde);
    });
    metAlt.forEach((el) => {
      if (el.tagName === "IMG") el.alt = t[el.dataset.alt];
      else el.setAttribute("aria-label", t[el.dataset.alt]); // the drawing at the top
    });

    if (email) {
      zetMail($("contact"), t.contactMail);
      zetMail($("stukken-mail"), t.stukkenMail);
    } else {
      $("contact").textContent = t.contactLeeg;
    }
    rekenEigen();
    reken();
  }

  // Photos replace the drawing.
  [["id3", "fotoId3"], ["zoe", "fotoZoe"]].forEach(([auto, alt]) => {
    const pad = S.foto && S.foto[auto];
    if (!pad) return;
    const fig = document.querySelector('[data-auto="' + auto + '"]');
    const img = fig.querySelector("img");
    img.src = pad; img.width = 1600; img.height = 1067; img.dataset.alt = alt;
    fig.classList.add("foto");
  });

  $("heroknop").hidden = vol;
  $("vol").hidden = !vol;
  // Without a sensible break-even point there is no tip to give.
  document.querySelector('[data-t="tip"]').hidden = !(omslagKm > 0 && Number.isFinite(omslagKm));

  velden.forEach((v) => v.addEventListener("input", reken));
  $("twee").addEventListener("change", reken);
  eigenVelden.forEach((v) => v.addEventListener("input", rekenEigen));
  ["keuze-gebruikt", "keuze-oud"].forEach((id) => $(id).addEventListener("change", rekenEigen));
  document.querySelector(".taal").hidden = false;
  document.querySelectorAll("[data-taal]").forEach((b) => b.addEventListener("click", () => {
    taal = b.dataset.taal;
    toon();
  }));

  if (/[?&]lang=en\b/.test(location.search)) taal = "en";
  toon();

  // Notice for the members, once per visit.
  const voorstel = $("voorstel");
  let gezien = false;
  try { gezien = sessionStorage.getItem("voorstel") === "gezien"; } catch (e) { /* no storage: show it */ }
  if (S.toonVoorstel && !gezien && voorstel.showModal) {
    voorstel.addEventListener("close", () => {
      try { sessionStorage.setItem("voorstel", "gezien"); } catch (e) { /* no storage */ }
    });
    // A click on the dialog itself, not on something in it, is a click beside the box.
    voorstel.addEventListener("click", (e) => { if (e.target === voorstel) voorstel.close(); });
    voorstel.showModal();
  }
})();
