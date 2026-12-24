/* config.js
 *
 * Wird von der vorhandenen index.html automatisch geladen.
 */

"use strict";

window.BEEF_CONFIG = {
  /* ═══════════════════════════════════════════════════════════════
   * CASINO-URLS – BITTE GENAU LESEN
   * ═══════════════════════════════════════════════════════════════
   *
   * casinoUrl    = HAUPT-URL. Wird verwendet für:
   *                Hero-Button, "Spielen", Game-Cards, Payment-Logos,
   *                Provider, Kategorien, Sport-Widget, "Jetzt spielen",
   *                "Zum Casino-Support" – ALSO ALLES außer dem Easter Egg.
   *
   * altCasinoUrl = NUR für den Easter Egg (10× Klick auf die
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
  heroImage: "images/Platzhalter-Logo-1.png",
  sportImage: "images/Sportwetten.webp",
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
  languages: ["Deutsch", "Englisch"],
  currencies: ["EUR", "USD", "BTC", "USDT", "ETH", "CAD"],

  xUrl: "https://x.com/beefcasino_me",
  instagramUrl: "https://www.instagram.com/beefcasino.my.to/",

  trustLogos: [
    { name: "CGA", image: "images/Trust/cga.png" },
    { name: "Mr. Gamble", image: "images/Trust/mr-gamble.png" },
    { name: "AskGamblers", image: "images/Trust/askgamblers.png" }
  ],

  payments: [
    { name: "BLIK", image: "images/payments/blik.png" },
    { name: "Open Banking", image: "images/payments/open-banking.svg" },
    { name: "Visa", image: "images/payments/visa.svg" },
    { name: "Mastercard", image: "images/payments/mastercard.svg" },
    { name: "Apple Pay", image: "images/payments/apple-pay.svg" },
    { name: "Google Pay", image: "images/payments/google-pay.svg" },
    { name: "Paysafecard", image: "images/payments/paysafecard.svg" },
    { name: "Skrill", image: "images/payments/skrill.svg" },
    { name: "Neteller", image: "images/payments/neteller.svg" },
    { name: "Rapid Transfer", image: "images/payments/rapid-transfer.svg" },
    { name: "Flexepin", image: "images/payments/flexepin.svg" },
    { name: "MiFinity", image: "images/payments/mifinity.svg" },
    { name: "Jeton Wallet", image: "images/payments/jeton-wallet.svg" },
    { name: "Trustly", image: "images/payments/trustly.svg" },
    { name: "eps", image: "images/payments/eps.svg" },
    { name: "Crypto", image: "images/payments/crypto.svg" },
    { name: "Binance Pay", image: "images/payments/binance-pay.svg" }
  ],

  paymentLogos: {},
  paymentFallbackLogo: "",
  providerFallbackLogo: "",

  providerLogos: {
    "Nolimit City": "images/providers/nolimit-city.svg",
    "Novomatic": "images/providers/novomatic.svg",
    "Pragmatic Play": "images/providers/pragmatic-play.svg",
    "NetEnt": "images/providers/netent.svg",
    "Evolution": "images/providers/evolution.svg",
    "Hacksaw Gaming": "images/providers/hacksaw-gaming.svg",
    "Microgaming": "images/providers/microgaming.svg",
    "Play’n GO": "images/providers/playn-go.svg",
    "Red Tiger": "images/providers/red-tiger.svg",
    "Big Time Gaming": "images/providers/big-time-gaming.svg",
    "Yggdrasil": "images/providers/yggdrasil.svg",
    "Relax Gaming": "images/providers/relax-gaming.svg",
    "Push Gaming": "images/providers/push-gaming.svg",
    "Quickspin": "images/providers/quickspin.svg",
    "ELK Studios": "images/providers/elk-studios.svg",
    "Thunderkick": "images/providers/thunderkick.svg",
    "BGaming": "images/providers/bgaming.svg",
    "Betsoft": "images/providers/betsoft.svg",
    "Amusnet": "images/providers/amusnet.svg",
    "3 Oaks Gaming": "images/providers/3-oaks-gaming.svg",
    "AvatarUX": "images/providers/avatarux.svg"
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
    "baccarat": "images/B-A-C-C-A-R-A-T.png",
    "sweet-bonanza": "images/sweet-bonanza.png"
  },

  rakebackText: {
    de: "Rakeback kann einen Anteil qualifizierender Einsätze zurückgeben. Ob und wie das Angebot verfügbar ist, bestimmen die aktuellen Betreiberbedingungen.",
    en: "Rakeback may return a share of eligible bets. Availability and calculation depend on the current operator terms."
  },

  reliabilityText: {
    de: "Prüfe Betreiber, Lizenzangaben und die Zulässigkeit der konkreten Website in deinem Wohnsitzland. Ein Logo oder ein angegebener Sicherheitsindex ist allein kein Nachweis einer Glücksspielerlaubnis.",
    en: "Check the operator, licence information and legality of the specific website in your country. A logo or stated safety index alone does not establish gambling authorisation."
  },

  debugExtras: false
};