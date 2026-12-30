/* config.js
 *
 * Wird von der vorhandenen index.html automatisch geladen.
 */

"use strict";

window.BEEF_CONFIG = {
  /* ═══════════════════════════════════════════════════════════════
   * CASINO-URLS: BITTE GENAU LESEN
   * ═══════════════════════════════════════════════════════════════
   *
   * casinoUrl    = HAUPT-URL. Wird verwendet für:
   *                Hero-Button, "Spielen", Game-Cards, Payment-Logos,
   *                Provider, Kategorien, Sport-Widget, "Jetzt spielen",
   *                "Zum Casino-Support", also ALLES außer dem Easter Egg.
   *
   * altCasinoUrl = NUR für den Easter Egg (5× Klick auf die
   *                Überschrift "Registrierung & Verifizierung").
   *                Wird NIEMALS von anderen Buttons verwendet.
   */

  casinoUrl: "https://beefway6tower.com/ce2521953",

  altCasinoUrl: "https://beefcasino197.com/de",

  /* Sport-Widget (Sofascore)
   *
   * Bei Deutsch ist Bundesliga der Default,
   * bei Englisch Premier League.
   * Der User kann im Widget-Header umschalten.
   */
  sportWidgets: {
    bundesliga: {
      de: "https://widgets.sofascore.com/de-DE/embed/tournament/42/season/97464/standings/Bundesliga%2026%2F27?widgetTitle=Bundesliga%2026%2F27&showCompetitionLogo=true",
      en: "https://widgets.sofascore.com/embed/tournament/42/season/97464/standings/Bundesliga%2026%2F27?widgetTitle=Bundesliga%2026%2F27&showCompetitionLogo=true"
    },
    premierLeague: {
      de: "https://widgets.sofascore.com/de-DE/embed/tournament/1/season/96668/standings/Premier%20League%2026%2F27?widgetTitle=Premier%20League%2026%2F27&showCompetitionLogo=true",
      en: "https://widgets.sofascore.com/embed/tournament/1/season/96668/standings/Premier%20League%2026%2F27?widgetTitle=Premier%20League%2026%2F27&showCompetitionLogo=true"
    }
  },

  /* Bilder */
  headerLogo: "images/Beefcasino.png",
  heroLogo: "images/Beef.png",
  heroImage: "images/Platzhalter-Logo-1.png",
  sportImage: "images/sportwetten.webp",
  bonusImage: "images/bonus.webp",

  /* Anzeigewerte */
  gameCount: "13.000",
  providerCount: "Mehr als 100+",
  providerCountEn: "100+",
  supportHours: "24/7 Live Chat & E-Mail",
  supportHoursEn: "24/7 Live Chat & Email",
  rating: "9,4 / 10",

  /* Trust-Score */
  trustScore: 9.4,
  trustBreakdown: [
    { label: "Sicherheit & Lizenz", labelEn: "Safety & License", value: 90 },
    { label: "Spieleauswahl", labelEn: "Game Selection", value: 97 },
    { label: "Bonus & Aktionen", labelEn: "Bonus & Promotions", value: 88 },
    { label: "Zahlungsmethoden", labelEn: "Payment Methods", value: 95 },
    { label: "Kundensupport", labelEn: "Customer Support", value: 96 }
  ],

  operator: "",
  licence: "",
  geoCountries: ["DE", "AT", "CH", "CA", "LT", "LV", "EE", "PL"],
  languages: ["Deutsch", "Englisch", "Russisch", "Französisch", "Polnisch"],
  languagesEn: ["German", "English", "Russian", "French", "Polish"],
  currencies: ["EUR", "USD", "BTC", "USDT", "ETH", "CAD"],

  xUrl: "https://x.com/beefcasino_me",
  instagramUrl: "https://www.instagram.com/beefcasino.my.to/",

  trustLogos: [
    { name: "CGA", image: "images/trust/cga.png" },
    { name: "Mr. Gamble", image: "images/trust/mr-gamble.png" },
    { name: "AskGamblers", image: "images/trust/askgamblers.png" }
  ],

  payments: [
    { name: "BLIK", image: "images/payments/blik.png" },
    { name: "Open Banking", image: "images/payments/open-banking.png" },
    { name: "Visa", image: "images/payments/visa.png" },
    { name: "Mastercard", image: "images/payments/mastercard.png" },
    { name: "Apple Pay", image: "images/payments/apple-pay.png" },
    { name: "Google Pay", image: "images/payments/google-pay.png" },
    { name: "Paysafecard", image: "images/payments/paysafecard.png" },
    { name: "Skrill", image: "images/payments/skrill.png" },
    { name: "Neteller", image: "images/payments/neteller.png" },
    { name: "Rapid Transfer", image: "images/payments/rapid-transfer.png" },
    { name: "Flexepin", image: "images/payments/flexepin.png" },
    { name: "MiFinity", image: "images/payments/mifinity.png" },
    { name: "Jeton Wallet", image: "images/payments/jeton-wallet.png" },
    { name: "Trustly", image: "images/payments/trustly.png" },
    { name: "eps", image: "images/payments/eps.png" },
    { name: "Crypto", image: "images/payments/crypto.png" },
    { name: "Binance Pay", image: "images/payments/binance-pay.png" }
  ],

  paymentLogos: {},
  paymentFallbackLogo: "",
  providerFallbackLogo: "",

  providerLogos: {
    "Nolimit City": "images/providers/nolimit-city.png",
    "Novomatic": "images/providers/novomatic.png",
    "Pragmatic Play": "images/providers/pragmatic-play.png",
    "NetEnt": "images/providers/netent.png",
    "Evolution": "images/providers/evolution.png",
    "Hacksaw Gaming": "images/providers/hacksaw-gaming.png",
    "Microgaming": "images/providers/microgaming.png",
    "Play’n GO": "images/providers/playn-go.png",
    "Red Tiger": "images/providers/red-tiger.png",
    "Big Time Gaming": "images/providers/big-time-gaming.png",
    "Yggdrasil": "images/providers/yggdrasil.png",
    "Relax Gaming": "images/providers/relax-gaming.png",
    "Quickspin": "images/providers/quickspin.png",
    "ELK Studios": "images/providers/elk-studios.png",
    "Thunderkick": "images/providers/thunderkick.png",
    "BGaming": "images/providers/bgaming.png",
    "Betsoft": "images/providers/betsoft.png",
    "Amusnet Interactive": "images/providers/amusnet.png",
    "3 Oaks Gaming": "images/providers/3-oaks-gaming.png",
    "AvatarUX": "images/providers/avatarux.png"
  },

  gameImages: {
    "le-bandit": "images/L-E-B-A-N-D-I-T.png",
    "gates-of-olympus": "images/G-A-T-E-S-O-F-O-L-Y-M-P-U-S.png",
    "duck-hunters": "images/duck-hunters.webp",
    "big-bass-bonanza": "images/big-bass-bonanza.webp",
    "book-of-ra-magic": "images/book-of-ra-magic.webp",
    "chicken-road-2": "images/chicken-road-2.png",
    "roulette": "images/R-O-U-L-E-T-T-E.png",
    "blackjack": "images/B-L-A-C-K-J-A-C-K.png",
    "divine-fortune": "images/divine-fortune.webp",
    "sweet-bonanza": "images/sweet-bonanza.png"
  },

  rakebackText: {
    de: "Rakeback kann einen Anteil qualifizierender Einsätze zurückgeben. Ob und wie das Angebot verfügbar ist, bestimmen die aktuellen Betreiberbedingungen.",
    en: "Rakeback may return a share of eligible bets. Availability and calculation depend on the current operator terms."
  },

  reliabilityText: {
    de: "Alle Angaben basieren auf redaktioneller Prüfung der Betreiber- und Lizenzinformationen (Curaçao). Maßgeblich bleiben stets die aktuellen Bedingungen sowie die gesetzliche Zulässigkeit im eigenen Wohnsitzland.",
    en: "All details are based on an editorial review of operator and licence information (Curaçao). Current operator terms and local gambling regulations in your country of residence always apply."
  },

  /* Optional: Google Apps Script Web-App-URL für die Live-Gewinnspiel-Tabelle */
  spireSheetUrl: "https://script.google.com/macros/s/AKfycbxn4wTYBchMoFcAP5VlzCmFLOe3doAb60AG29V1Pw7ExKeLqq5iVBt_QlZr_VQbNOdi/exec",

  debugExtras: false
};