/* config.js
 *
 * Wird von der vorhandenen index.html automatisch geladen.
 * Bildpfade sind relativ zur index.html.
 * Dateinamen und Groß-/Kleinschreibung müssen exakt stimmen.
 */

"use strict";

window.BEEF_CONFIG = {
  /*
   * Ziel für sämtliche data-casino-Links,
   * einschließlich Sportwetten und Sicherheitsindex.
   *
   * Die bestehende index.html ergänzt bei "beef.casino"
   * automatisch das HTTPS-Protokoll.
   */
  casinoUrl: "https://beefway6tower.com/ce2521953",

  /*
   * Bilder
   *
   * Die Halbierung des Kopfbereich-Logos übernimmt bereits
   * das CSS der zuletzt ausgegebenen index.html.
   */
  headerLogo: "images/Beefcasino.png",
  heroImage: "images/Platzhalter-Logo-1.png",
  sportImage: "images/Sportwetten.webp",
  bonusImage: "images/bonus.webp",

  /*
   * Deine bestehenden Anzeigewerte.
   */
  gameCount: "13.000",
  providerCount: " Mehr als 100+",
  supportHours: "24/7 Live Chat & E-Mail",
  rating: "8,6 / 10",

  /*
   * Deine Angaben.
   *
   * Anführungszeichen sind erforderlich, damit JavaScript
   * die Einträge als Texte statt als Variablen behandelt.
   *
   * Länderangaben belegen keine lokale Glücksspielerlaubnis.
   */
  operator: "",
  licence: "",
  geoCountries: [
    "de",
    "at",
    "ch",
    "ca",
    "lt",
    "lv",
    "ee",
    "pl"
  ],
  languages: [
    "Deutsch",
    "Englisch"
  ],
  currencies: [
    "EUR",
    "USD",
    "BTC",
    "USDT",
    "ETH",
    "CAD"
  ],

  /*
   * Deine Social-Media-Adressen.
   */
  xUrl: "https://x.com/beefcasino_me",
  instagramUrl: "https://www.instagram.com/beefcasino.my.to/",

  /*
   * Alle 17 Zahlungsoptionen aus deinem Payment-Screenshot.
   * Reihenfolge wie in der Vorlage.
   *
   * Einheitliche Dateinamen:
   * - Kleinschreibung
   * - Bindestriche statt Leerzeichen
   * - SVG als vorgesehenes Logoformat
   *
   * Die tatsächlichen Bilddateien müssen vorhanden sein.
   * PNG und WebP funktionieren ebenfalls, wenn du die
   * entsprechende Dateiendung im jeweiligen Pfad anpasst.
   */
    /*
   * Trust-Logos aus deiner Screenshot-Vorlage.
   * Dateipfade an deine tatsächlich vorhandenen Dateien anpassen.
   */
  trustLogos: [
    { name: "CGA", image: "images/Trust/cga.png" },
    { name: "Mr. Gamble", image: "images/Trust/mr-gamble.png" },
    { name: "AskGamblers", image: "images/Trust/askgamblers.png" }
  ],

  
  
  
  
  payments: [
    {
      name: "BLIK",
      image: "images/payments/blik.png"
    },
    {
      name: "Open Banking",
      image: "images/payments/open-banking.svg"
    },
    {
      name: "Visa",
      image: "images/payments/visa.svg"
    },
    {
      name: "Mastercard",
      image: "images/payments/mastercard.svg"
    },
    {
      name: "Apple Pay",
      image: "images/payments/apple-pay.svg"
    },
    {
      name: "Google Pay",
      image: "images/payments/google-pay.svg"
    },
    {
      name: "Paysafecard",
      image: "images/payments/paysafecard.svg"
    },
    {
      name: "Skrill",
      image: "images/payments/skrill.svg"
    },
    {
      name: "Neteller",
      image: "images/payments/neteller.svg"
    },
    {
      name: "Rapid Transfer",
      image: "images/payments/rapid-transfer.svg"
    },
    {
      name: "Flexepin",
      image: "images/payments/flexepin.svg"
    },
    {
      name: "MiFinity",
      image: "images/payments/mifinity.svg"
    },
    {
      name: "Jeton Wallet",
      image: "images/payments/jeton-wallet.svg"
    },
    {
      name: "Trustly",
      image: "images/payments/trustly.svg"
    },
    {
      name: "eps",
      image: "images/payments/eps.svg"
    },
    {
      name: "Crypto",
      image: "images/payments/crypto.svg"
    },
    {
      name: "Binance Pay",
      image: "images/payments/binance-pay.svg"
    }
  ],

  /*
   * Zusätzliche Zuordnung bleibt wie bei dir leer.
   * Alle Zahlungslogos sind bereits direkt in payments
   * hinterlegt. Eine doppelte Zuordnung ist nicht nötig.
   */
  paymentLogos: {},

  /*
   * Optionale Ersatzlogos.
   *
   * Leer bedeutet: Bei einem fehlenden Logo erscheint
   * stattdessen der Name der Zahlungsoption/des Anbieters.
   */
  paymentFallbackLogo: "",
  providerFallbackLogo: "",

  /*
   * Deine Anbieterlogos unverändert.
   */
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

  /*
   * Deine Spielbilder unverändert.
   */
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

  /*
   * Deine Texte unverändert.
   */
  rakebackText: {
    de: "Rakeback kann einen Anteil qualifizierender Einsätze zurückgeben. Ob und wie das Angebot verfügbar ist, bestimmen die aktuellen Betreiberbedingungen.",
    en: "Rakeback may return a share of eligible bets. Availability and calculation depend on the current operator terms."
  },

  reliabilityText: {
    de: "Prüfe Betreiber, Lizenzangaben und die Zulässigkeit der konkreten Website in deinem Wohnsitzland. Ein Logo oder ein angegebener Sicherheitsindex ist allein kein Nachweis einer Glücksspielerlaubnis.",
    en: "Check the operator, licence information and legality of the specific website in your country. A logo or stated safety index alone does not establish gambling authorisation."
  },

  /*
   * Optionale Konfigurationsprüfung durch extras.js.
   *
   * Aufruf in der Browser-Konsole:
   * await BEEF_EXTRAS.check()
   */
  debugExtras: false
};
