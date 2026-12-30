"use strict";

const supplied = window.BEEF_CONFIG || {};
const PAGE_ID = document.body.dataset.page || "home";
const PAGE_LANG = document.body.dataset.lang === "en" ? "en" : "de";
const BASE_RAW = document.body.dataset.base || ".";
const BASE_PREFIX = BASE_RAW === "." ? "./" : BASE_RAW.replace(/\/+$/, "") + "/";

function assetPath(path) {
  if (typeof path !== "string" || !path.trim()) return "";
  const trimmed = path.trim();
  if (/^(https?:|data:|\/)/i.test(trimmed)) return trimmed;
  return BASE_PREFIX + trimmed.replace(/^\.\//, "");
}

function normalizeUrl(value) {
  if (typeof value !== "string" || !value.trim()) return "";
  const input = value.trim();
  const candidate = /^https?:\/\//i.test(input)
    ? input
    : /^[a-z0-9.-]+\.[a-z]{2,}(?:[/:?#]|$)/i.test(input)
      ? "https://" + input
      : "";
  try {
    const url = new URL(candidate);
    return ["http:", "https:"].includes(url.protocol) ? url.href : "";
  } catch { return ""; }
}

const ROUTES = {
  home:      { de: "",               en: "en/" },
  games:     { de: "spiele/",        en: "en/games/" },
  sport:     { de: "sportwetten/",   en: "en/sports/" },
  bonus:     { de: "bonus/",         en: "en/bonus/" },
  payments:  { de: "einzahlungen/",  en: "en/payments/" },
  facts:     { de: "casino-daten/",  en: "en/casino-facts/" },
  giveaways: { de: "gewinnspiel/",   en: "en/giveaways/" },
  support:   { de: "support/",       en: "en/support/" },
  safety:    { de: "spielerschutz/", en: "en/safer-gambling/" }
};

function pageHref(id, targetLang = PAGE_LANG) {
  const entry = ROUTES[id];
  const rel = entry ? (entry[targetLang] || "") : "";
  const href = BASE_PREFIX + rel;
  if (window.location.protocol === "file:") {
    return href + "index.html";
  }
  return href;
}

const CONFIG = {
  ...supplied,
  casinoUrl: normalizeUrl(supplied.casinoUrl),
  altCasinoUrl: normalizeUrl(supplied.altCasinoUrl),
  spireSheetUrl: normalizeUrl(supplied.spireSheetUrl),
  headerLogo: supplied.headerLogo || "images/Beefcasino.png",
  heroLogo: supplied.heroLogo || "images/Beef.png",
  heroImage: supplied.heroImage || "images/Platzhalter-Logo-1.png",
  sportImage: supplied.sportImage || supplied.sportBanner || "images/sportwetten.webp",
  bonusImage: supplied.bonusImage || supplied.bonusBanner || "images/bonus.webp",
  gameCount: supplied.gameCount || "13.000",
  providerCount: supplied.providerCount || "Mehr als 100+",
  providerCountEn: supplied.providerCountEn || "100+",
  supportHours: supplied.supportHours || "24/7 Live Chat & E-Mail",
  supportHoursEn: supplied.supportHoursEn || "24/7 Live Chat & Email",
  rating: supplied.rating || "9,4 / 10",
  trustScore: supplied.trustScore || 9.4,
  trustBreakdown: supplied.trustBreakdown || [
    { label: "Sicherheit & Lizenz", labelEn: "Safety & License", value: 90 },
    { label: "Spieleauswahl", labelEn: "Game Selection", value: 97 },
    { label: "Bonus & Aktionen", labelEn: "Bonus & Promotions", value: 88 },
    { label: "Zahlungsmethoden", labelEn: "Payment Methods", value: 95 },
    { label: "Kundensupport", labelEn: "Customer Support", value: 96 }
  ],
  geoCountries: supplied.geoCountries || supplied.geos || [],
  languages: supplied.languages || [],
  languagesEn: supplied.languagesEn || [],
  currencies: supplied.currencies || [],
  trustLogos: Array.isArray(supplied.trustLogos) ? supplied.trustLogos : [],
  gameImages: supplied.gameImages || {},
  providerLogos: supplied.providerLogos || {}
};

const PATHS = {
  arrow: '<path d="m14 6-6 6 6 6"/>',
  home: '<rect x="3" y="3" width="7" height="7" rx="2"/><rect x="14" y="3" width="7" height="7" rx="2"/><rect x="3" y="14" width="7" height="7" rx="2"/><rect x="14" y="14" width="7" height="7" rx="2"/>',
  slots: '<rect x="3" y="4" width="18" height="16" rx="3"/><path d="M9 7v10M15 7v10M5 11h2m4 2h2m4-2h2"/>',
  sport: '<circle cx="12" cy="12" r="9"/><path d="m12 7 5 4-2 6H9l-2-6zM12 3v4m9 5-4-1m-2 6 3 3m-9-3-3 3m-3-8 4-1"/>',
  gift: '<rect x="3" y="9" width="18" height="4" rx="1"/><path d="M5 13v8h14v-8M12 9v12M12 9C4 9 5 2 8 3c3 0 4 6 4 6s1-6 4-6c3-1 4 6-4 6"/>',
  facts: '<rect x="4" y="3" width="16" height="18" rx="2"/><path d="M8 8h8m-8 4h8m-8 4h5"/>',
  live: '<circle cx="12" cy="12" r="9"/><path d="m10 8 6 4-6 4z"/>',
  cards: '<rect x="5" y="3" width="15" height="18" rx="2"/><path d="m12 7 4 5-4 5-4-5z"/>',
  dice: '<rect x="3" y="3" width="18" height="18" rx="3"/><circle cx="8" cy="8" r="1"/><circle cx="16" cy="8" r="1"/><circle cx="12" cy="12" r="1"/><circle cx="8" cy="16" r="1"/><circle cx="16" cy="16" r="1"/>',
  crash: '<path d="M3 20h18M5 17l5-4 4 1 6-10m-6 0h6v6"/>',
  trophy: '<path d="M7 3h10v8a5 5 0 0 1-10 0zM7 5H3v4c0 3 4 4 4 4m10-8h4v4c0 3-4 4-4 4M12 16v5m-4 0h8"/>',
  chat: '<path d="M4 4h16v12H9l-5 4zM8 8h8m-8 4h5"/>',
  shield: '<path d="m12 3 8 3v6c0 5-8 9-8 9s-8-4-8-9V6z"/><path d="m8 12 3 3 5-6"/>',
  check: '<path d="m5 12 4 4L19 6"/>',
  tools: '<path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/>',
  chevron: '<path d="m6 9 6 6 6-6"/>',
  instagram: '<rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r=".8"/>',
  x: '<path d="m4 3 16 18M20 3 4 21M4 3h5l11 18h-5z"/>'
};

const icon = name =>
  '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true">' + (PATHS[name] || PATHS.cards) + '</svg>';

const TEXT = {
  header: ["Dein Überblick zu Casino & Sport", "Your casino & sports overview"],
  discover: ["Willkommen im Beef Casino", "Welcome to Beef Casino"],
  heroTitle: ["Dein Spiel.<br>Dein <em>Casino.</em>", "Your game.<br>Your <em>casino.</em>"],
  casinoButton: ["Spielen", "Play"],
  playNow: ["Jetzt spielen", "Play now"],
  warning: ["18+ · Bedingungen beachten. Glücksspiel kann süchtig machen.", "18+ · Terms apply. Gambling can be addictive."],
  heroBadge1: ["Kein Promo-Code nötig", "No promo code needed"],
  heroBadge2: ["Non-Sticky", "Non-Sticky"],
  heroBadge3: ["24/7 Live-Chat", "24/7 Live Chat"],
  stickySub: ["13.000+ Slots · Krypto &lt; 1 Min.", "13,000+ slots · Crypto &lt; 1 min"],
  games: ["Spiele", "Games"],
  providers: ["Spieleanbieter", "Game providers"],
  support: ["Support", "Support"],
  minDeposit: ["Mindesteinzahlung", "Minimum deposit"],
  minDepositValue: ["ab 10 €", "from €10"],
  payoutCrypto: ["Krypto-Auszahlung &lt; 1 Min. (Solana)", "Crypto payout &lt; 1 min (Solana)"],
  categories: ["Slots entdecken", "Explore slots"],
  categoriesEyebrow: ["Kategorien", "Categories"],
  gameHeading: ["Spiele entdecken", "Explore games"],
  allGames: ["Alle Spiele", "All games"],
  allPaymentsLink: ["Alle 17 Zahlungsmethoden", "All 17 payment methods"],
  allProvidersLink: ["Alle 100+ Anbieter", "All 100+ providers"],
  allBonusLink: ["Bonus ansehen", "View bonus"],
  scoreReviews: [
    "Redaktionelle Bewertung · Quelle: <a href=\"https://tribuna.com/en/casino/casino-reviews/beef-casino/reviews/\" target=\"_blank\" rel=\"noopener noreferrer\">Tribuna.com (4,9/5)</a> · 2.420+ Meinungen",
    "Editorial rating · Source: <a href=\"https://tribuna.com/en/casino/casino-reviews/beef-casino/reviews/\" target=\"_blank\" rel=\"noopener noreferrer\">Tribuna.com (4.9/5)</a> · 2,420+ reviews"
  ],
  scoreChecked: ["Zuletzt geprüft: Dezember 2026", "Last checked: December 2026"],
  trustStripTitle: ["Spielersicherheit & Spielerschutz", "Player Safety & Protection"],
  trustStripText: [
    "Betrieb mit Curaçao-Lizenz (CGA), SSL-Verschlüsselung sowie eigenen Einzahlungs-, Verlust- und Zeitlimits direkt im Konto.",
    "Operated under a Curaçao licence (CGA) with SSL encryption and self-set deposit, loss, and session limits in your account."
  ],
  rtpSectionTitle: ["RTP-Werte im Überblick", "RTP Values at a Glance"],
  rtpSectionEyebrow: ["Return to Player", "Return to Player"],
  rtpTableGame: ["Spiel", "Game"],
  rtpTableProvider: ["Anbieter", "Provider"],
  rtpTableRtp: ["RTP", "RTP"],
  rtpTableVolatility: ["Volatilität", "Volatility"],
  rtpNote: [
    "RTP bezeichnet die theoretische Rückzahlung über sehr viele Spielrunden. Einzelne Gewinne sind nicht garantiert.",
    "RTP describes theoretical returns over many rounds. Individual winnings are not guaranteed."
  ],
  bonusDetailTitle: ["Bonussystem im Detail", "Bonus System in Detail"],
  bonusDetailEyebrow: ["Willkommen & Reload", "Welcome & Reload"],
  bonusStep1Tag: ["Willkommensbonus", "Welcome Bonus"],
  bonusStep1Title: ["Bis zu 250 % Bonus + bis zu 600 Freispiele", "Up to 250% Bonus + up to 600 Free Spins"],
  bonusStep1Text: [
    "Neukunden erhalten bis zu 250 % Bonus plus bis zu 600 Freispiele. Der Bonus wird automatisch gutgeschrieben, ganz <strong>ohne Promo-Code</strong>.",
    "New customers receive up to 250% bonus plus up to 600 free spins. The bonus is credited automatically with <strong>no promo code required</strong>."
  ],
  bonusStep1Item1: ["Ab 20 € Mindesteinzahlung", "From €20 minimum deposit"],
  bonusStep1Item2: ["40x Umsatzbedingung", "40x wagering requirement"],
  bonusStep1Item3: ["7 Tage Zeit zur Umsetzung", "7 days to complete wagering"],
  bonusStep2Tag: ["Freispiele", "Free Spins"],
  bonusStep2Title: ["Freispiele bis zu 600 FS", "Free Spins up to 600 FS"],
  bonusStep2Text: [
    "Wähle deinen Einzahlungsbetrag für die gestaffelten Freispiele:",
    "Select your deposit amount to preview the tiered free spins:"
  ],
  fsCalcPrefix: ["Bei 120 € Einzahlung:", "On a €120 deposit:"],
  bonusStep4Tag: ["Bestandskunden", "Existing Customers"],
  bonusStep4Title: ["Reload & VIP", "Reload & VIP"],
  bonusStep4Text: [
    "Wöchentlich 50 % Reload Cash, bis zu 180 Freispiele und ein VIP-Club mit bis zu 20 % Cashback, Geburtstagsgeschenken und bevorzugter Auszahlung.",
    "Weekly 50% reload cash, up to 180 free spins, and a VIP club with up to 20% cashback, birthday gifts, and prioritized payouts."
  ],
  bonusNote: [
    "Umsatzbedingung: 40x. Nur qualifizierende Einsätze zählen.",
    "Wagering requirement: 40x. Only eligible bets count."
  ],
  regTitle: ["Registrierung & Verifizierung", "Registration & Verification"],
  regEyebrow: ["In 4 Schritten", "In 4 steps"],
  regStep1Title: ["1. Website aufrufen", "1. Visit the website"],
  regStep1Text: ["Offizielle Beef Casino Website öffnen und „Registrieren\" wählen. Danach ist der Beef Casino Login jederzeit per E-Mail und Passwort möglich.", "Open the official Beef Casino website and select “Register”. Your Beef Casino login is then ready anytime via email and password."],
  regStep2Title: ["2. Grunddaten", "2. Basic data"],
  regStep2Text: ["E-Mail-Adresse, sicheres Passwort und Benutzernamen festlegen.", "Set your email address, secure password, and username."],
  regStep3Title: ["3. Persönliche Angaben", "3. Personal details"],
  regStep3Text: ["Vollständiger Name, Geburtsdatum und deutsche Adresse angeben.", "Provide your full name, date of birth, and German address."],
  regStep4Title: ["4. Verifizierung", "4. Verification"],
  regStep4Text: ["Bestätigungscode aus der E-Mail eingeben und Ausweisdokument hochladen.", "Enter the confirmation code from your email and upload your ID document."],
  regNoteTitle: ["Hinweis", "Note"],
  regNoteText: ["Nach der Registrierung lassen sich Slots im Demo-Modus testen und der Willkommensbonus direkt nutzen.", "After registering, you can test slots in demo mode and claim the welcome bonus right away."],
  consTitle: ["Nachteile im Überblick", "Drawbacks at a Glance"],
  consEyebrow: ["Ehrliche Einordnung", "Balanced View"],
  consItem1: [
    "<span><strong>Keine Tresorfunktion:</strong> Guthaben lässt sich nicht separat vom Spielkonto weglegen.</span>",
    "<span><strong>No vault feature:</strong> Funds cannot be stored separately from the active balance.</span>"
  ],
  consItem2: [
    "<span><strong>Kein Push Gaming:</strong> Dieser Spieleanbieter fehlt aktuell im Angebot.</span>",
    "<span><strong>No Push Gaming:</strong> This game provider is currently not available.</span>"
  ],
  consItem3: [
    "<span><strong>Sportwetten ab 1 €:</strong> Mindesteinsatz liegt bei 1 € pro Ereignis.</span>",
    "<span><strong>Sports bets from €1:</strong> Minimum stake is €1 per event.</span>"
  ],
  consItem4: [
    "<span><strong>Gelegentliche Bugs:</strong> Einzelne Slots verschwinden manchmal kurz (z. B. bei Updates), sind aber meist schnell oder nach etwa einem Tag wieder da.</span>",
    "<span><strong>Occasional bugs:</strong> Individual slots sometimes disappear briefly (e.g. during updates), but usually return quickly or within about a day.</span>"
  ],
  consFootText: [
    "Trotz der genannten Punkte überzeugt das Gesamtpaket mit 13.000+ Slots und schnellen Krypto-Auszahlungen.",
    "Despite these points, the overall package stands out with 13,000+ slots and fast crypto payouts."
  ],
  consFootCta: ["Selbst überzeugen", "See for yourself"],
  paymentMethodsTitle: ["Zahlungsmethoden", "Payment Methods"],
  paymentsIntro: [
    "Einzahlungen erfolgen in der Regel sofort. Auszahlungen dauern je nach Methode weniger als 1 Minute (Krypto) bis zu 42 Stunden (Banktransfer). <strong>Am schnellsten geht es per Kryptowährung (z. B. Solana) in unter 1 Minute.</strong>",
    "Deposits are usually instant. Withdrawals take from under 1 minute (crypto) up to 42 hours (bank transfer), depending on the method. <strong>Cryptocurrencies such as Solana are fastest at under 1 minute.</strong>"
  ],
  why: ["Warum Beefcasino.me?", "Why Beefcasino.me?"],
  whyText: [
    "Spielauswahl, Sport und Extras übersichtlich an einem Ort. Entdecke das Angebot und gelange mit einem Klick direkt zu Beef Casino.",
    "Games, sports and extras in one place. Explore the offer and access Beef Casino with a click."
  ],
  rakebackTitle: ["Rakeback: ein besonderes Extra", "Rakeback: an additional benefit"],
  rakebackNote: [
    "Nur qualifizierende Einsätze zählen. Berechnung, Ausschlüsse und Verfügbarkeit richten sich nach den Betreiberbedingungen. Rakeback garantiert keine Gewinne.",
    "Only eligible bets count. Calculation, exclusions and availability depend on operator terms. Rakeback does not guarantee winnings."
  ],
  more: ["Mehr erfahren", "Learn more"],
  payments: ["Zahlungsoptionen", "Payment options"],
  providerHeading: ["Verfügbare Spieleanbieter", "Available game providers"],
  liveTitle: ["Live-Casino", "Live casino"],
  liveText: [
    "Roulette, Blackjack, Baccarat und Game-Shows mit echten Dealern rund um die Uhr, inklusive deutschsprachiger und High-Roller-Tische.<br><span class=\"live-badge\"><span class=\"live-dot\" aria-hidden=\"true\"></span>11 Spieler aktiv</span>",
    "Roulette, blackjack, baccarat, and game shows with real dealers 24/7, including localized and high-limit tables.<br><span class=\"live-badge\"><span class=\"live-dot\" aria-hidden=\"true\"></span>11 players active</span>"
  ],
  mobileTitle: ["Auch unterwegs", "On the go"],
  mobileText: [
    "Alle 13.000+ Slots, Live-Tische und Krypto-Einzahlungen laufen direkt im mobilen Browser ohne App-Download.",
    "All 13,000+ slots, live tables, and crypto deposits run directly in your mobile browser with no app download required."
  ],
  shopTitle: ["Bonus-Shop", "Bonus shop"],
  shopText: [
    "Gesammelte Punkte lassen sich jederzeit direkt gegen Freispiele, Bonusguthaben oder Lootboxen eintauschen.",
    "Collected points can be exchanged directly for free spins, bonus funds, or reward boxes at any time."
  ],
  sportLabel: ["Sportwetten", "Sports betting"],
  sportTitle: ["Die besten Quoten für Sportwetten", "The best odds for sports betting"],
  sportText: [
    "Über 25 Sportarten von Fußball, Basketball, Eishockey und Tennis bis hin zu E-Sports, Formel 1, Kampfsport, Darts, American Football, Handball, Golf, Biathlon und virtuellem Sport, inklusive Pre-Match- und Live-Märkten.",
    "Over 25 sports from football, basketball, ice hockey, and tennis to eSports, Formula 1, MMA, darts, American football, handball, golf, biathlon, and virtual sports, with pre-match and live markets."
  ],
  sportButton: ["Zu den besten Quoten", "Get the best odds"],
  sportNote: ["Quoten variieren je nach Spielverlauf; ein Gewinn ist nicht garantiert. 18+.", "Odds vary during play; winnings are not guaranteed. 18+."],
  sportWidgetTitle: ["Sportwetten & Live-Quoten", "Sports Betting & Live Odds"],
  allSports: ["Alle Sportwetten ansehen", "View All Sports Betting"],
  preMatchTitle: ["Pre-Match", "Pre-Match"],
  preMatch: ["Vergleiche Wettmärkte und Bedingungen vor dem Ereignis.", "Compare markets and terms before an event."],
  liveBetTitle: ["Live-Wetten", "Live betting"],
  liveBet: ["Während des Spiels können sich Quoten und verfügbare Märkte schnell ändern.", "Odds and available markets can change quickly during an event."],
  oddsTitle: ["Quoten vergleichen", "Compare odds"],
  odds: ["Große Auswahl von Fußball, Eishockey und Basketball bis zu Nischensportarten wie Snooker, Futsal, Radfahren oder Wasserball. Limits und Abrechnung gelten pro Markt.", "Wide coverage from football, ice hockey, and basketball to niche sports like snooker, futsal, cycling, or water polo. Market limits and settlement rules apply."],
  facts: ["Casino im Profil", "Casino profile"],
  reliability: ["Angaben zur Zuverlässigkeit", "Reliability information"],
  bonus: ["Bonus & Aktionen", "Bonuses & Promotions"],
  bonusTitle: ["Dein Einstieg bei Beef Casino", "Your start at Beef Casino"],
  bonusText: [
    "Sichere dir bis zu 250 % Bonus + bis zu 600 Freispiele, ganz <strong>ohne Promo-Code</strong>. Der Bonus greift ab 20 € Einzahlung (40x Umsatz, 7 Tage Zeit) und wird automatisch gutgeschrieben.",
    "Claim up to 250% bonus + up to 600 free spins with <strong>no promo code required</strong>. Available from a €20 deposit (40x wagering, 7 days) and credited automatically."
  ],
  bonusButton: ["Angebot ansehen", "View offer"],
  vipTitle: ["VIP-Club", "VIP club"],
  vipText: [
    "Mehrere VIP-Stufen mit bis zu 20 % Cashback, persönlichen Geburtstagsboni, eigenem Manager und schnelleren Auszahlungen.",
    "Multiple VIP tiers offering up to 20% cashback, birthday bonuses, a dedicated manager, and prioritized withdrawals."
  ],
  eventsTitle: ["Turniere & Aktionen", "Tournaments & Promotions"],
  eventsText: [
    "Wöchentliche Slot-Turniere mit festen Preispools sowie zeitlich begrenzte Provider-Drops von Top-Studios.",
    "Weekly slot tournaments with fixed prize pools alongside limited-time provider drops from top studios."
  ],
  empty: [
    "Keine passenden Titel in dieser Auswahl. Den vollständigen Katalog findest du direkt im Casino.",
    "No matching titles in this selection. Find the full catalogue at the casino."
  ],
  rtp: [
    "RTP bezeichnet eine theoretische Rückzahlung über sehr viele Spielrunden. Prüfe die konkrete Spielversion; einzelne Gewinne sind nicht garantiert.",
    "RTP describes theoretical returns over many rounds. Check the specific game version; individual winnings are not guaranteed."
  ],
  contact: ["Direkter Kontakt zum Casino", "Contact the Casino Directly"],
  contactText: [
    "Nutze den offiziellen Support auf der Casino-Website für Fragen zu Konto, Spielen und Zahlungen.",
    "Use official support on the casino website for account, game and payment questions."
  ],
  supportButton: ["Zum Casino-Support", "Go to Casino Support"],
  supportChannelsTitle: ["Support-Kanäle", "Support Channels"],
  supportChannel1: ["Live-Chat: sofortige Hilfe bei dringenden Fragen", "Live chat: instant help for urgent questions"],
  supportChannel2: ["E-Mail-Support: detaillierte Bearbeitung komplexer Anfragen", "Email support: detailed handling of complex requests"],
  supportChannel3: ["FAQ-Bereich: schnelle Antworten zu Einzahlungen, Bonus und Konto", "FAQ section: quick answers on deposits, bonuses, and your account"],
  supportChannel4: ["Telegram-Bot: direkte Hilfe unterwegs", "Telegram bot: direct help on the go"],
  siteContactEyebrow: ["Webseiten-Kontakt", "Website Contact"],
  siteContactTitle: ["Support-E-Mail dieser Seite", "Support Email for This Site"],
  siteContactText: [
    "Bei Fragen oder Problemen mit dieser Webseite kannst du dich gerne per E-Mail melden. Bei Anliegen zu deinem Konto, Bonus oder Auszahlungen erreichst du direkt über den Casino-Support oben schneller Hilfe.",
    "For questions or issues with this website, feel free to send an email. For help with your account, bonus, or payouts, contacting the casino support above directly is faster."
  ],
  copyLabel: ["Kopieren", "Copy"],
  safety: ["Verantwortungsvolles Glücksspiel", "Safer Gambling"],
  safetyText: [
    "Glücksspiel kann süchtig machen und zu finanziellen Verlusten führen. Es ist keine Einkommensquelle. Spiele nicht mit Geld, das du für deine Lebenshaltung brauchst.",
    "Gambling can be addictive and lead to financial losses. It is not a source of income. Do not use money needed for living expenses."
  ],
  limits: [
    "Setze Zeit- und Geldlimits, mache Pausen und versuche nicht, Verluste durch weitere Einsätze zurückzugewinnen.",
    "Set time and money limits, take breaks and do not chase losses."
  ],
  helpNote: [
    "Check dein Spiel bietet deutschsprachige Hilfe. GambleAware bietet englischsprachige Informationen und Supportangebote für Großbritannien.",
    "Check dein Spiel offers German-language support. GambleAware provides English-language information and support for Great Britain."
  ],
  regionNote: [
    "Länder- und Zahlungsangaben stammen aus der bereitgestellten Konfiguration und belegen keine lokale Glücksspielerlaubnis. Prüfe die konkrete Domain und die Zulässigkeit in deinem Wohnsitzland.",
    "Country and payment information comes from the supplied configuration and does not establish local gambling authorisation. Check the specific domain and legality in your country."
  ],
  disclosure: [
    "Werbung · Casino-Verlinkungen können Provisionen erzeugen. Diese Seite informiert und leitet weiter; sie betreibt keine Casinospiele. Betreiberangaben und Bedingungen vor der Nutzung prüfen. 18+.",
    "Advertising · Casino links may generate commissions. This website provides information and links; it does not operate casino games. Check operator information and terms before use. 18+."
  ],
  faqTitle: ["Häufig gestellte Fragen", "Frequently Asked Questions"],
  faqEyebrow: ["FAQ", "FAQ"],
  faq2q: ["Wie hoch ist der Willkommensbonus bei Beef Casino?", "How high is the welcome bonus at Beef Casino?"],
  faq2a: [
    "Neukunden erhalten bis zu 250 % Bonus + bis zu 600 Freispiele. Die Freispiele richten sich nach dem Einzahlungsbetrag (10 € → 35 FS, 30 € → 150 FS, 120 € → 600 FS).",
    "New customers receive up to 250% bonus + up to 600 free spins. Free spins scale with the deposit amount (€10 → 35 FS, €30 → 150 FS, €120 → 600 FS)."
  ],
  faq3q: ["Welche Zahlungsmethoden stehen bei Beef Casino zur Verfügung?", "Which payment methods are available at Beef Casino?"],
  faq3a: [
    "Verfügbar sind unter anderem Visa, Mastercard, BLIK, Skrill, Neteller, Paysafecard, Trustly, Apple Pay, Google Pay sowie Krypto-Währungen wie Bitcoin, Solana, XRP und USDT. Auszahlungen dauern je nach Methode weniger als 1 Minute (Krypto) bis zu 42 Stunden (Banktransfer).",
    "Available methods include Visa, Mastercard, BLIK, Skrill, Neteller, Paysafecard, Trustly, Apple Pay, Google Pay, and cryptocurrencies such as Bitcoin, Solana, XRP, and USDT. Withdrawals take from under 1 minute (crypto) up to 42 hours (bank transfer), depending on the method."
  ],
  faq4q: ["Ist Beef Casino lizenziert?", "Is Beef Casino licensed?"],
  faq4a: [
    "Bei Beef Casino liegt eine Curaçao-Lizenz vor (keine deutsche GGL-Lizenz). Prüfe vor der Nutzung die Zulässigkeit in deinem Wohnsitzland.",
    "Beef Casino holds a Curaçao licence (no German GGL licence). Check the legality in your country of residence before use."
  ],
  faq5q: ["Gibt es bei Beef Casino regelmäßige Turniere?", "Are there regular tournaments at Beef Casino?"],
  faq5a: [
    "Ja, Beef Casino veranstaltet wöchentliche Turniere mit Preispools. VIP-Mitglieder erhalten Zugang zu exklusiven High-Stake-Turnieren.",
    "Yes, Beef Casino hosts weekly tournaments with prize pools. VIP members get access to exclusive high-stake tournaments."
  ],
  faq6q: ["Welche Support-Kanäle bietet Beef Casino?", "Which support channels does Beef Casino offer?"],
  faq6a: [
    "Der Support ist rund um die Uhr per Live-Chat und E-Mail erreichbar. Zusätzlich gibt es einen FAQ-Bereich und einen Telegram-Bot.",
    "Support is available 24/7 via live chat and email. There is also an FAQ section and a Telegram bot."
  ],
  faq7q: ["Wie hoch ist die Mindestauszahlung bei Beef Casino?", "What is the minimum payout at Beef Casino?"],
  faq7a: [
    "Die Mindestauszahlung beträgt 10 Euro. Je nach Zahlungsmethode können abweichende Mindestbeträge gelten.",
    "The minimum payout is 10 euros. Depending on the payment method, different minimum amounts may apply."
  ],
  faq8q: ["Wie schnell erfolgt eine Auszahlung bei Beef Casino?", "How fast is a payout at Beef Casino?"],
  faq8a: [
    "Auszahlungen dauern je nach Methode <strong>weniger als 1 Minute (Krypto)</strong> bis zu <strong>42 Stunden (Banktransfer)</strong>. Kryptowährungen wie <strong>Solana</strong>, <strong>XRP</strong>, <strong>Stellar</strong> oder <strong>USDT (TRC20)</strong> werden in der Regel in unter einer Minute bestätigt.",
    "Withdrawals take from <strong>under 1 minute (crypto)</strong> up to <strong>42 hours (bank transfer)</strong>, depending on the method. Cryptocurrencies such as <strong>Solana</strong>, <strong>XRP</strong>, <strong>Stellar</strong>, or <strong>USDT (TRC20)</strong> are usually confirmed in under a minute."
  ],
  giveawaysTitle: ["Gewinnspiel", "Giveaways"],
  giveawaysPrizePill: ["Täglich gratis · 10 € für Beef Casino", "Free daily · €10 for Beef Casino"],
  spireUserLabel: ["Beef Casino Benutzername", "Beef Casino username"],
  spireStageLabel: ["Stufe", "Stage"],
  spireRewardLabel: ["Hauptgewinn", "Top prize"],
  spireStartBtn: ["Gratis starten", "Start for free"],
  spireBoardTitle: ["Spire-Gewinnspiel", "Spire Giveaway"],
  spireTopBanner: ["Ziel Stufe 15: 10 € Beef Casino Guthaben", "Stage 15 Prize: €10 Beef Casino Balance"],
  spireCasinoHint: [
    "Noch kein Beef Casino Konto für deinen Benutzernamen oder Lust auf das Originalspiel?",
    "Need a Beef Casino account for your username or want to play the real thing?"
  ],
  spireCasinoCta: ["Jetzt bei Beef Casino spielen", "Play at Beef Casino now"],
  spireRulesText: [
    "15 Reihen, jeweils 4 Felder (3 Treffer, 1 Niete). Erreichst du Reihe 15 ohne Fehlgriff, gewinnst du 10 € Guthaben für Beef Casino. Ein Versuch pro Tag und Benutzername.",
    "15 rows with 4 tiles each (3 safe, 1 miss). Reach row 15 without hitting a miss to win €10 balance for Beef Casino. One free attempt per day per username."
  ],
  socialProof: [
    "In den letzten 24 Stunden: <strong>__N__ Spieler</strong> haben über diese Seite zu Beef Casino gefunden.",
    "In the last 24 hours: <strong>__N__ players</strong> found Beef Casino via this page."
  ]
};

const GAMES = [
  { id: "le-bandit", name: "Le Bandit", provider: "Hacksaw Gaming", symbol: "slots", rtp: "96,34 %", vol: "Hoch", volEn: "High" },
  { id: "gates-of-olympus", name: "Gates of Olympus", provider: "Pragmatic Play", symbol: "slots", rtp: "96,50 %", vol: "Sehr hoch", volEn: "Very high" },
  { id: "duck-hunters", name: "Duck Hunters", provider: "Nolimit City", symbol: "slots", rtp: "96,05 %", vol: "Hoch", volEn: "High" },
  { id: "big-bass-bonanza", name: "Big Bass Bonanza", provider: "Pragmatic Play", symbol: "slots", rtp: "96,70 %", vol: "Mittel", volEn: "Medium" },
  { id: "book-of-ra-magic", name: "Book of Ra Magic", provider: "Novomatic", symbol: "slots", rtp: "95,10 %", vol: "Mittel", volEn: "Medium" },
  { id: "chicken-road-2", name: "Chicken Road 2", provider: "Instant games", symbol: "crash", rtp: "95,50 %", vol: "Mittel", volEn: "Medium" },
  { id: "roulette", name: "Roulette", provider: "Table games", providerDe: "Tischspiele", symbol: "sport", rtp: "97,30 %", vol: "Niedrig", volEn: "Low" },
  { id: "blackjack", name: "Blackjack", provider: "Table games", providerDe: "Tischspiele", symbol: "cards", rtp: "99,40 %", vol: "Niedrig", volEn: "Low" },
  { id: "divine-fortune", name: "Divine Fortune", provider: "NetEnt", symbol: "slots", rtp: "96,60 %", vol: "Mittel", volEn: "Medium" },
  { id: "sweet-bonanza", name: "Sweet Bonanza", provider: "Pragmatic Play", symbol: "live", rtp: "96,50 %", vol: "Hoch", volEn: "High" }
];

const CATEGORIES = [
  ["slots", "Slots", "Slots"],
  ["live", "Live-Casino", "Live Casino"],
  ["sport", "Roulette", "Roulette"],
  ["cards", "Blackjack", "Blackjack"],
  ["cards", "Baccarat", "Baccarat"],
  ["crash", "Sofortspiele", "Instant Games"],
  ["trophy", "Jackpots", "Jackpots"],
  ["cards", "Poker", "Poker"],
  ["dice", "Craps & Würfel", "Craps & Dice"],
  ["dice", "Keno", "Keno"],
  ["gift", "Rubbellose", "Scratch Cards"],
  ["dice", "Bingo", "Bingo"],
  ["cards", "Video Poker", "Video Poker"],
  ["sport", "Sportwetten", "Sports Betting"],
  ["sport", "eSports", "eSports"]
];

const PROVIDERS = [
  ["Nolimit City", "nolimit-city"],
  ["Novomatic", "novomatic"],
  ["Pragmatic Play", "pragmatic-play"],
  ["NetEnt", "netent"],
  ["Evolution", "evolution"],
  ["Hacksaw Gaming", "hacksaw-gaming"],
  ["Big Time Gaming", "big-time-gaming"],
  ["Yggdrasil", "yggdrasil"],
  ["Relax Gaming", "relax-gaming"],
  ["BGaming", "bgaming"],
  ["3 Oaks Gaming", "3-oaks-gaming"],
  ["AvatarUX", "avatarux"],
  ["Amusnet Interactive", "amusnet"],
  ["Belatra Games", "belatra-games"],
  ["Endorphina", "endorphina"],
  ["Thunderkick", "thunderkick"],
  ["1spin4win", "1spin4win"],
  ["Spinomenal", "spinomenal"],
  ["Pocket Games Soft", "pocket-games-soft"],
  ["Backseat Gaming", "backseat-gaming"],
  ["InOut", "inout"],
  ["TrueLab", "truelab"],
  ["Print Studios", "print-studios"],
  ["VoltEnt", "voltent"],
  ["Betsoft", "betsoft"],
  ["Bullshark Games", "bullshark-games"],
  ["Evoplay", "evoplay"],
  ["Playson", "playson"],
  ["Bulletproof Games", "bulletproof-games"],
  ["Microgaming", "microgaming"],
  ["Play’n GO", "playn-go"],
  ["Red Tiger", "red-tiger"],
  ["Quickspin", "quickspin"],
  ["ELK Studios", "elk-studios"]
];

const SOFASCORE_FALLBACK = {
  bundesliga: {
    de: "https://widgets.sofascore.com/de-DE/embed/tournament/42/season/97464/standings/Bundesliga%2026%2F27?widgetTitle=Bundesliga%2026%2F27&showCompetitionLogo=true",
    en: "https://widgets.sofascore.com/embed/tournament/42/season/97464/standings/Bundesliga%2026%2F27?widgetTitle=Bundesliga%2026%2F27&showCompetitionLogo=true"
  },
  premierLeague: {
    de: "https://widgets.sofascore.com/de-DE/embed/tournament/1/season/96668/standings/Premier%20League%2026%2F27?widgetTitle=Premier%20League%2026%2F27&showCompetitionLogo=true",
    en: "https://widgets.sofascore.com/embed/tournament/1/season/96668/standings/Premier%20League%2026%2F27?widgetTitle=Premier%20League%2026%2F27&showCompetitionLogo=true"
  }
};

const SOFASCORE_LINKS = {
  bundesliga: {
    de: "https://www.sofascore.com/de/football/tournament/germany/bundesliga/35#id:97464",
    en: "https://www.sofascore.com/football/tournament/germany/bundesliga/35#id:97464"
  },
  premierLeague: {
    de: "https://www.sofascore.com/de/football/tournament/england/premier-league/17#id:96668",
    en: "https://www.sofascore.com/football/tournament/england/premier-league/17#id:96668"
  }
};

let lang = PAGE_LANG;
let toolsMenuOpen = false;
let query = "";
let toastTimer;
let trustAnimated = false;
let currentLeague = null;

try {
  localStorage.setItem("beef-lang", lang);
  if (localStorage.getItem("beef-menu") === "closed") {
    document.body.classList.add("collapsed");
  }
} catch {}

const t = key => TEXT[key]?.[lang === "de" ? 0 : 1] || key;

function localizedValue(deValue, enValue) {
  if (lang === "en" && enValue) return enValue;
  return deValue;
}

function activeLeague() {
  if (currentLeague) return currentLeague;
  return lang === "de" ? "bundesliga" : "premierLeague";
}

function notify(message) {
  const box = document.getElementById("toast");
  if (!box) return;
  box.textContent = message;
  box.hidden = false;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => { box.hidden = true; }, 5000);
}

function trackEvent(name, params) {
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({
    event: name,
    ...(params || {})
  });
}

function bindCasinoLinks(root = document) {
  root.querySelectorAll("[data-casino]").forEach(link => {
    link.href = CONFIG.casinoUrl || "#";
    link.target = "_blank";
    link.rel = "sponsored noopener";
    link.onclick = event => {
      if (!CONFIG.casinoUrl) {
        event.preventDefault();
        notify(lang === "de"
          ? "Bitte casinoUrl in config.js eintragen."
          : "Please enter casinoUrl in config.js.");
        return;
      }
      const section = link.closest("section");
      const location = link.dataset.location || (section ? (section.id || section.closest(".view")?.id || "section") : (link.closest("aside") ? "sidebar" : "unknown"));
      trackEvent("affiliate_click", {
        button_location: location,
        link_text: (link.textContent || "").trim().slice(0, 60) || "icon",
        link_url: CONFIG.casinoUrl
      });
    };
  });
}

function navigation() {
  const items = [
    ["home", "home", "Lobby", "Lobby"],
    ["games", "slots", "Spiele", "Games"],
    ["sport", "sport", "Sportwetten", "Sports betting"],
    ["bonus", "gift", "Bonus & Rakeback", "Bonus & rakeback"],
    ["facts", "facts", "Casino-Daten", "Casino facts"],
    ["giveaways", "trophy", "Gewinnspiel", "Giveaways"],
    ["tools-group", "tools", "Weitere Tools", "More tools"],
    ["support", "chat", "Support", "Support"],
    ["safety", "shield", "Spielerschutz", "Safer gambling"]
  ];
  const root = document.getElementById("navigation");
  if (!root) return;
  root.replaceChildren();
  items.forEach(([id, symbol, de, en]) => {
    if (id === "tools-group") {
      const toggleBtn = document.createElement("button");
      toggleBtn.type = "button";
      toggleBtn.className = "nav-item nav-group-toggle";
      toggleBtn.title = lang === "de" ? de : en;
      toggleBtn.setAttribute("aria-expanded", String(toolsMenuOpen));
      toggleBtn.innerHTML = icon(symbol);
      const label = document.createElement("span");
      label.className = "nav-label";
      label.textContent = toggleBtn.title;
      const chevron = document.createElement("span");
      chevron.innerHTML = '<svg class="nav-chevron" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + PATHS.chevron + '</svg>';
      toggleBtn.append(label, chevron.firstChild);

      const submenu = document.createElement("div");
      submenu.className = "nav-submenu";
      submenu.hidden = !toolsMenuOpen;

      toggleBtn.onclick = () => {
        toolsMenuOpen = !toolsMenuOpen;
        toggleBtn.setAttribute("aria-expanded", String(toolsMenuOpen));
        submenu.hidden = !toolsMenuOpen;
      };
      root.append(toggleBtn, submenu);
      return;
    }

    const link = document.createElement("a");
    link.href = pageHref(id, lang);
    link.className = "nav-item" + (PAGE_ID === id ? " active" : "");
    link.title = lang === "de" ? de : en;
    if (PAGE_ID === id) link.setAttribute("aria-current", "page");
    link.innerHTML = icon(symbol);
    const label = document.createElement("span");
    label.className = "nav-label";
    label.textContent = link.title;
    link.append(label);
    link.onclick = () => {
      if (window.matchMedia("(max-width: 800px)").matches) {
        document.getElementById("sidebar")?.classList.remove("open");
      }
    };
    root.append(link);
  });
}

function mountImage(container, paths, symbol, label) {
  if (!container) return;
  container.replaceChildren();
  const fallback = document.createElement("div");
  fallback.className = "placeholder";
  fallback.innerHTML = icon(symbol);
  const text = document.createElement("span");
  text.textContent = label;
  fallback.append(text);
  container.append(fallback);

  const image = document.createElement("img");
  image.alt = label;
  image.decoding = "async";
  image.hidden = true;
  container.append(image);
  const candidates = [...new Set(paths.filter(p => typeof p === "string" && p).map(assetPath))];
  let index = 0;

  image.onload = () => { image.hidden = false; fallback.hidden = true; };
  image.onerror = () => {
    index++;
    if (index < candidates.length) image.src = candidates[index];
    else { image.hidden = true; fallback.hidden = false; }
  };
  if (candidates.length) image.src = candidates[0];
}

function loadLogo() {
  const image = document.getElementById("brand-image");
  const fallback = document.getElementById("brand-text");
  if (image && fallback) {
    image.onload = () => { image.hidden = false; fallback.hidden = true; };
    image.onerror = () => { image.hidden = true; fallback.hidden = false; };
    image.src = assetPath(CONFIG.headerLogo);
  }

  const heroWrap = document.getElementById("hero-logo-link");
  const heroImg = document.getElementById("hero-logo-img");
  if (heroWrap && heroImg && CONFIG.heroLogo) {
    heroImg.onload = () => { heroWrap.hidden = false; };
    heroImg.onerror = () => { heroWrap.hidden = true; };
    heroImg.src = assetPath(CONFIG.heroLogo);
  }
}

function features() {
  ["home-sport", "sport-feature"].forEach(id => {
    const root = document.getElementById(id);
    if (!root) return;
    root.innerHTML =
      '<div class="feature"><div class="feature-copy">' +
      '<div class="eyebrow">' + t("sportLabel") + '</div>' +
      '<h2>' + t("sportTitle") + '</h2><p>' + t("sportText") + '</p>' +
      '<a class="primary" data-casino data-magnetic data-location="' + id + '_cta"><span>' + t("sportButton") +
      '</span><span class="arrow">↗</span></a><p class="fine">' + t("sportNote") +
      '</p></div><a class="image-link" data-casino data-location="' + id + '_image" aria-label="Sportwetten"></a></div>';

    mountImage(root.querySelector(".image-link"),
      [CONFIG.sportImage, "images/SportWetten.webp", "images/sportwetten.webp"],
      "sport", lang === "de" ? "Sportwetten bei Beef Casino" : "Sports betting at Beef Casino");
    bindCasinoLinks(root);
  });

  ["home-bonus", "bonus-feature"].forEach(id => {
    const root = document.getElementById(id);
    if (!root) return;
    root.innerHTML =
      '<div class="feature"><div class="feature-copy">' +
      '<div class="eyebrow">Bonus & Promotions</div>' +
      '<h2>' + t("bonusTitle") + '</h2><p>' + t("bonusText") + '</p>' +
      '<a class="primary" data-casino data-magnetic data-location="' + id + '_cta"><span>' + t("bonusButton") +
      '</span><span class="arrow">↗</span></a><p class="fine">' + t("warning") +
      '</p></div><a class="image-link" data-casino data-location="' + id + '_image" aria-label="Bonus"></a></div>';

    mountImage(root.querySelector(".image-link"), [CONFIG.bonusImage],
      "gift", lang === "de" ? "Bonus & Aktionen bei Beef Casino" : "Beef Casino bonuses");
    bindCasinoLinks(root);
  });
}

function categories() {
  ["home-categories", "game-categories"].forEach(id => {
    const root = document.getElementById(id);
    if (!root) return;
    root.replaceChildren();
    CATEGORIES.forEach(([symbol, de, en]) => {
      const link = document.createElement("a");
      link.className = "category";
      link.setAttribute("data-casino", "");
      link.dataset.location = id === "home-categories" ? "category_home" : "category_games";
      link.innerHTML = icon(symbol);
      const label = document.createElement("span");
      label.textContent = lang === "de" ? de : en;
      link.append(label);
      root.append(link);
    });
    bindCasinoLinks(root);
  });
}

function gameProvider(game) {
  return lang === "de" && game.providerDe ? game.providerDe : game.provider;
}

function gameCard(game) {
  const link = document.createElement("a");
  link.className = "game-card";
  link.setAttribute("data-casino", "");
  link.dataset.location = "game_card";
  link.setAttribute("aria-label",
    (lang === "de" ? "Bei Beef Casino spielen: " : "Play at Beef Casino: ") + game.name);

  const cover = document.createElement("div");
  cover.className = "cover";
  const fallback = document.createElement("div");
  fallback.className = "cover-symbol";
  fallback.innerHTML = icon(game.symbol);
  cover.append(fallback);

  const rtp = document.createElement("span");
  rtp.className = "cover-rtp";
  rtp.textContent = "RTP " + game.rtp;
  cover.append(rtp);

  const path = CONFIG.gameImages[game.id];
  if (path) {
    const image = document.createElement("img");
    image.alt = game.name;
    image.width = 240;
    image.height = 300;
    image.loading = "lazy";
    image.decoding = "async";
    image.onload = () => { fallback.hidden = true; };
    image.onerror = () => { image.hidden = true; };
    cover.append(image);
    image.src = assetPath(path);
  }

  const caption = document.createElement("div");
  caption.className = "cover-caption";
  const title = document.createElement("strong");
  title.textContent = game.name;
  const provider = document.createElement("small");
  provider.textContent = gameProvider(game);
  caption.append(title, provider);
  cover.append(caption);

  const play = document.createElement("div");
  play.className = "play";
  play.innerHTML = "<span>" + t("playNow") + "</span><span>↗</span>";
  link.append(cover, play);
  return link;
}

function games() {
  const home = document.getElementById("home-games");
  const all = document.getElementById("all-games");
  if (home) {
    home.replaceChildren(...GAMES.slice(0, 5).map(gameCard));
    bindCasinoLinks(home);
  }
  if (all) {
    const filtered = GAMES.filter(g =>
      (g.name + " " + g.provider + " " + (g.providerDe || "")).toLowerCase().includes(query.toLowerCase()));
    all.replaceChildren(...filtered.map(gameCard));
    const emptyEl = document.getElementById("empty");
    if (emptyEl) emptyEl.hidden = filtered.length > 0;
    bindCasinoLinks(all);
  }
}

function renderRtpTable() {
  const tbody = document.querySelector("#rtp-table tbody");
  if (!tbody) return;
  tbody.replaceChildren(...GAMES.map(g => {
    const tr = document.createElement("tr");
    tr.innerHTML =
      '<td>' + g.name + '</td>' +
      '<td class="muted">' + gameProvider(g) + '</td>' +
      '<td class="rtp">' + g.rtp + '</td>' +
      '<td class="vol muted">' + localizedValue(g.vol, g.volEn) + '</td>';
    return tr;
  }));
}

function renderTrustWidget() {
  const scoreEl = document.getElementById("trust-score-big");
  const barsEl = document.getElementById("trust-bars");
  const sideEl = document.getElementById("side-score-value");
  const scoreStr = String(CONFIG.trustScore).replace(".", ",");

  if (sideEl) sideEl.innerHTML = scoreStr + '<span>/10</span>';
  if (!barsEl) return;

  barsEl.replaceChildren(...CONFIG.trustBreakdown.map(item => {
    const wrap = document.createElement("div");
    wrap.className = "bar";
    const head = document.createElement("div");
    head.className = "bar-head";
    const label = lang === "en" && item.labelEn ? item.labelEn : item.label;
    head.innerHTML = '<b>' + label + '</b><span>' + item.value + '</span>';
    const track = document.createElement("div");
    track.className = "bar-track";
    const fill = document.createElement("div");
    fill.className = "bar-fill";
    fill.dataset.target = item.value;
    track.append(fill);
    wrap.append(head, track);
    return wrap;
  }));

  if (trustAnimated) {
    barsEl.querySelectorAll(".bar-fill").forEach(el => {
      el.style.width = el.dataset.target + "%";
    });
    if (scoreEl) scoreEl.textContent = scoreStr;
    return;
  }

  trustAnimated = true;

  requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      barsEl.querySelectorAll(".bar-fill").forEach(el => {
        el.style.width = el.dataset.target + "%";
      });
    });
  });

  if (scoreEl) {
    const target = CONFIG.trustScore;
    const duration = 1400;
    const start = performance.now();
    function step(now) {
      const p = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - p, 3);
      scoreEl.textContent = (target * eased).toFixed(1).replace(".", ",");
      if (p < 1) requestAnimationFrame(step);
      else scoreEl.textContent = scoreStr;
    }
    requestAnimationFrame(step);
  }
}

function renderSocialProof() {
  const el = document.getElementById("social-proof-line");
  if (!el) return;

  const today = new Date();
  const seed = today.getFullYear() * 10000 + (today.getMonth() + 1) * 100 + today.getDate();
  const pseudoRandom = (seed * 9301 + 49297) % 233280;
  const value = 11 + (pseudoRandom % 11);

  el.innerHTML = t("socialProof").replace("__N__", String(value));
}

function renderFooterUpdated() {
  const el = document.getElementById("footer-updated");
  if (!el) return;

  const now = new Date();
  const iso = now.toISOString().slice(0, 10);
  const locale = lang === "de" ? "de-DE" : "en-US";
  const monthYear = new Intl.DateTimeFormat(locale, {
    year: "numeric",
    month: "long"
  }).format(now);

  const label = lang === "de" ? "Letzte Aktualisierung: " : "Last updated: ";
  el.innerHTML = label + '<time datetime="' + iso + '">' + monthYear + '</time>';
}

function logoChip(name, path, fallbackPath = "", casinoLink = true) {
  const chip = document.createElement(casinoLink ? "a" : "div");
  chip.className = "logo-chip";
  if (casinoLink) chip.setAttribute("data-casino", "");

  const label = document.createElement("span");
  label.textContent = name;
  chip.append(label);

  const candidates = [...new Set([path, fallbackPath].filter(v => typeof v === "string" && v.trim()).map(assetPath))];
  if (candidates.length) {
    const image = document.createElement("img");
    image.alt = name;
    image.width = 80;
    image.height = 26;
    image.loading = "eager";
    image.decoding = "async";
    image.hidden = true;
    let index = 0;

    image.onload = () => {
      image.hidden = false; label.hidden = true;
      chip.classList.add("loaded");
    };
    image.onerror = () => {
      index++;
      if (index < candidates.length) image.src = candidates[index];
      else { image.hidden = true; label.hidden = false; chip.classList.remove("loaded"); }
    };
    chip.append(image);
    image.src = candidates[0];
  }
  return chip;
}

function renderTrustLogos() {
  const root = document.getElementById("trust-logos");
  if (!root) return;
  const entries = CONFIG.trustLogos.filter(item => item && typeof item.name === "string" && item.name.trim());
  root.replaceChildren(...entries.map(item => {
    const chip = logoChip(item.name, item.image || item.logo || "", supplied.trustFallbackLogo || "", true);
    chip.dataset.location = "trust_logo";
    return chip;
  }));
  bindCasinoLinks(root);
  const strip = root.closest(".trust-strip");
  if (strip) strip.hidden = entries.length === 0;
}

function paymentItems() {
  const key = name => String(name || "").trim().toLowerCase();
  const aliases = name => ({ rapid: "rapid transfer", crypto: "krypto" })[key(name)] || key(name);
  const source = supplied.paymentLogos || {};
  const logos = new Map();

  if (Array.isArray(source)) {
    source.forEach(item => {
      if (Array.isArray(item) && item[0] && item[1]) logos.set(aliases(item[0]), item[1]);
      else if (item && item.name) logos.set(aliases(item.name), item.image || item.logo || "");
    });
  } else if (source && typeof source === "object") {
    Object.entries(source).forEach(([name, path]) => logos.set(aliases(name), path));
  }

  return (Array.isArray(supplied.payments) ? supplied.payments : [])
    .map(item => {
      const name = typeof item === "string" ? item : item?.name;
      const image = typeof item === "object" && item ? item.image || item.logo || "" : "";
      return { name, image: image || logos.get(aliases(name)) || "" };
    })
    .filter(item => typeof item.name === "string" && item.name.trim());
}

function logos() {
  const payments = paymentItems();
  ["home-payments", "all-payments"].forEach(id => {
    const root = document.getElementById(id);
    if (!root) return;
    root.replaceChildren(...payments.map(item => {
      const chip = logoChip(item.name, item.image, supplied.paymentFallbackLogo, true);
      chip.dataset.location = id === "home-payments" ? "payment_logo_home" : "payment_logo_" + PAGE_ID;
      return chip;
    }));
    if (!payments.length) {
      root.textContent = lang === "de"
        ? "Keine Zahlungsoptionen angegeben."
        : "No payment options specified.";
    }
    bindCasinoLinks(root);
  });

  [["home-providers", PROVIDERS.slice(0, 12)], ["all-providers", PROVIDERS]]
    .forEach(([id, items]) => {
      const root = document.getElementById(id);
      if (!root) return;
      root.replaceChildren(...items.map(([name, file]) => {
        const chip = logoChip(name,
          CONFIG.providerLogos[name] || "images/providers/" + file + ".png",
          supplied.providerFallbackLogo, true);
        chip.dataset.location = id === "home-providers" ? "provider_logo_home" : "provider_logo_" + PAGE_ID;
        return chip;
      }));
      bindCasinoLinks(root);
    });
}

function listText(value) {
  if (Array.isArray(value) && value.length) return value.join(" · ");
  if (typeof value === "string" && value.trim()) return value;
  return lang === "de" ? "Nicht angegeben" : "Not specified";
}

function localizedConfigText(value, fallback) {
  if (typeof value === "string" && value.trim()) return value;
  if (value && typeof value === "object") {
    const text = value[lang] || value.de;
    if (typeof text === "string" && text.trim()) return text;
  }
  return fallback;
}

function facts() {
  const factsRoot = document.getElementById("facts");
  if (factsRoot) {
    const de = lang === "de";
    const data = [
      [de ? "Spiele" : "Games", CONFIG.gameCount],
      [de ? "Spieleanbieter" : "Game providers", localizedValue(CONFIG.providerCount, CONFIG.providerCountEn)],
      ["Support", localizedValue(CONFIG.supportHours, CONFIG.supportHoursEn)],
      [de ? "Länder" : "Countries", listText(CONFIG.geoCountries)],
      [de ? "Sprachen" : "Languages", listText(localizedValue(CONFIG.languages, CONFIG.languagesEn))],
      [de ? "Währungen" : "Currencies", listText(CONFIG.currencies)]
    ];
    if (supplied.operator) data.push([de ? "Betreiber" : "Operator", supplied.operator]);
    if (supplied.licence || supplied.license) {
      data.push([de ? "Lizenzangabe" : "Licence information", supplied.licence || supplied.license]);
    }

    factsRoot.replaceChildren(...data.map(([name, value]) => {
      const item = document.createElement("div");
      item.className = "fact";
      const label = document.createElement("small");
      label.textContent = name;
      const strong = document.createElement("strong");
      strong.textContent = value;
      item.append(label, strong);
      return item;
    }));
  }

  const relEl = document.getElementById("reliability-text");
  if (relEl) {
    const de = lang === "de";
    relEl.textContent = localizedConfigText(supplied.reliabilityText, de
      ? "Alle Angaben basieren auf redaktioneller Prüfung der Betreiber- und Lizenzinformationen (Curaçao). Maßgeblich bleiben stets die aktuellen Bedingungen sowie die gesetzliche Zulässigkeit im eigenen Wohnsitzland."
      : "All details are based on an editorial review of operator and licence information (Curaçao). Current operator terms and local gambling regulations in your country of residence always apply.");
  }
}

function rakebackText() {
  return localizedConfigText(supplied.rakebackText, lang === "de"
    ? "Rakeback kann einen Anteil qualifizierender Einsätze zurückgeben. Verfügbarkeit und Berechnung richten sich nach den Betreiberbedingungen."
    : "Rakeback may return a share of eligible bets. Availability and calculation depend on operator terms.");
}

function renderSafetyTools() {
  const root = document.getElementById("safety-tools");
  if (!root) return;
  const items = lang === "de" ? [
    { symbol: "shield", title: "Selbstsperre", text: "Eine längerfristige Sperre kann den Zugang zum Glücksspiel einschränken. Prüfe die Beantragung im Konto, per Live-Chat oder E-Mail. Dauer und Anbindung an nationale Sperrsysteme hängen vom Anbieter und Land ab.", tags: ["Kontoeinstellungen", "Live-Chat / E-Mail", "Nationale Sperrsysteme"] },
    { symbol: "facts", title: "Limits & Kontrolle", text: "Lege Grenzen für Einzahlungen, Ausgaben, Verluste oder Spielzeit fest. Welche Limits verfügbar sind, erfährst du beim Anbieter.", tags: ["Einzahlungen", "Ausgaben & Verluste", "Zeitlimits"] },
    { symbol: "chat", title: "Spielverhalten im Blick", text: "Kontoübersichten, Zeiterfassung, Erinnerungen und Selbsttests können helfen, das eigene Spielverhalten besser einzuschätzen und Risiken zu erkennen.", tags: ["Aktivitätsübersicht", "Erinnerungen", "Selbsttest"] },
    { symbol: "shield", title: "Spielpausen & Sperren", text: "Nutze verfügbare Auszeiten oder kurzfristige Kontosperren. Manche Anbieter ermöglichen auch eine schnelle Sperre oder die Blockierung einzelner Angebote.", tags: ["Auszeiten", "Schnellsperre", "Einzelne Angebote sperren"] }
  ] : [
    { symbol: "shield", title: "Self-exclusion", text: "Long-term exclusion can restrict access to gambling. Check account settings, live chat or email. Duration and links to national schemes depend on the operator and country.", tags: ["Account settings", "Live chat / email", "National schemes"] },
    { symbol: "facts", title: "Limits & control", text: "Set limits for deposits, spending, losses or playing time. Check which controls the operator provides.", tags: ["Deposits", "Spending & losses", "Time limits"] },
    { symbol: "chat", title: "Understand your play", text: "Account summaries, time tracking, reminders and self-assessments can help you understand your gambling and recognise risks.", tags: ["Activity summaries", "Reminders", "Self-assessment"] },
    { symbol: "shield", title: "Breaks & blocking", text: "Use available time-outs or temporary account blocks. Some operators also offer quick blocking or restrictions on individual gambling products.", tags: ["Time-outs", "Quick blocking", "Product restrictions"] }
  ];

  root.replaceChildren(...items.map(item => {
    const card = document.createElement("article");
    card.className = "safety-card";
    const symbol = document.createElement("div");
    symbol.className = "safety-symbol";
    symbol.innerHTML = icon(item.symbol);
    const heading = document.createElement("h3");
    heading.textContent = item.title;
    const text = document.createElement("p");
    text.textContent = item.text;
    const tags = document.createElement("div");
    tags.className = "safety-tags";
    item.tags.forEach(label => {
      const tag = document.createElement("span");
      tag.textContent = label;
      tags.append(tag);
    });
    card.append(symbol, heading, text, tags);
    return card;
  }));
}

function setupRegEasterEgg() {
  const heading = document.getElementById("reg-heading");
  if (!heading) return;

  const clickTarget = heading.closest(".section-head") || heading;
  let count = 0;
  let resetTimer = null;
  const MAX = 5;
  const WINDOW_MS = 3500;

  clickTarget.style.cursor = "pointer";
  clickTarget.style.userSelect = "none";

  clickTarget.addEventListener("click", () => {
    count++;
    clearTimeout(resetTimer);
    resetTimer = setTimeout(() => { count = 0; }, WINDOW_MS);

    if (count < MAX) return;

    count = 0;
    clearTimeout(resetTimer);

    if (!CONFIG.altCasinoUrl) {
      notify(lang === "de"
        ? "Easter Egg ausgelöst, aber altCasinoUrl in config.js ist nicht gesetzt."
        : "Easter egg triggered, but altCasinoUrl is not set in config.js.");
      return;
    }

    trackEvent("easter_egg_redirect", { target: "alt_casino" });
    window.location.href = CONFIG.altCasinoUrl;
  });
}

function setupSupportEmailCopy() {
  const btn = document.getElementById("copy-support-email");
  const hint = document.getElementById("copy-email-hint");
  if (!btn) return;
  const email = "CasinoLivestreamArchiv@gmail.com";
  let timer = null;

  function showCopied() {
    btn.classList.add("copied");
    if (hint) hint.textContent = lang === "de" ? "Kopiert!" : "Copied!";
    notify(lang === "de" ? "E-Mail kopiert: " + email : "Email copied: " + email);
    clearTimeout(timer);
    timer = setTimeout(() => {
      btn.classList.remove("copied");
      if (hint) hint.textContent = t("copyLabel");
    }, 2200);
  }

  function fallbackCopy() {
    const area = document.createElement("textarea");
    area.value = email;
    area.setAttribute("readonly", "");
    area.style.position = "fixed";
    area.style.opacity = "0";
    document.body.appendChild(area);
    area.select();
    try { document.execCommand("copy"); } catch {}
    document.body.removeChild(area);
    showCopied();
  }

  btn.addEventListener("click", () => {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(email).then(showCopied).catch(fallbackCopy);
    } else {
      fallbackCopy();
    }
  });
}

function renderSportEmbed() {
  const iframe = document.getElementById("sofa-standings-embed-1-96668");
  if (!iframe) return;

  const widgets = (CONFIG.sportWidgets && Object.keys(CONFIG.sportWidgets).length)
    ? CONFIG.sportWidgets
    : SOFASCORE_FALLBACK;
  const leagueKey = activeLeague();
  const league = widgets[leagueKey];
  const src = league ? (league[lang] || league.de) : "";
  if (src && iframe.getAttribute("src") !== src) {
    iframe.setAttribute("src", src);
  }

  document.querySelectorAll(".league-toggle [data-league]").forEach(btn => {
    btn.classList.toggle("active", btn.dataset.league === leagueKey);
  });

  const attr = document.getElementById("sport-attribution");
  if (attr) {
    const links = SOFASCORE_LINKS[leagueKey] || SOFASCORE_LINKS.premierLeague;
    const href = links[lang] || links.de;
    const label = lang === "de" ? "Spielstände bereitgestellt von" : "Standings provided by";
    attr.innerHTML = label + ' <a target="_blank" rel="noopener" href="' + href + '">Sofascore</a>';
  }
}

function render() {
  document.documentElement.lang = lang;
  const langSelect = document.getElementById("language");
  if (langSelect) langSelect.value = lang;

  document.querySelectorAll("[data-t]").forEach(node => {
    node.innerHTML = t(node.dataset.t);
  });

  const setText = (id, value) => {
    const el = document.getElementById(id);
    if (el) el.textContent = value;
  };

  setText("stat-games", CONFIG.gameCount);
  setText("stat-providers", localizedValue(CONFIG.providerCount, CONFIG.providerCountEn));
  setText("stat-support", localizedValue(CONFIG.supportHours, CONFIG.supportHoursEn));
  setText("support-hours", localizedValue(CONFIG.supportHours, CONFIG.supportHoursEn));

  const heroDesc = document.getElementById("hero-description");
  if (heroDesc && PAGE_ID === "home") {
    heroDesc.textContent = lang === "de"
      ? "Ein vielseitiges Casino mit " + CONFIG.gameCount + "+ Slots, Live-Tischen und Sportwetten. Über 100 Spieleanbieter, 17 Zahlungsmethoden, schnelle Einzahlungen und Auszahlungen, Rakeback und Bonussystem. Alles in einem Überblick."
      : "A varied casino with " + CONFIG.gameCount + "+ slots, live tables, and sports betting. Over 100 game providers, 17 payment methods, fast deposits and withdrawals, rakeback and bonus system. All in one overview.";
  }

  document.querySelectorAll(".rakeback-copy").forEach(node => {
    node.textContent = rakebackText();
  });

  const benefitsEl = document.getElementById("benefits");
  if (benefitsEl) {
    const benefits = lang === "de" ? [
      CONFIG.gameCount + " Spiele und vielfältige Spielarten",
      localizedValue(CONFIG.providerCount, CONFIG.providerCountEn) + " Anbieter im Spielangebot",
      "Live-Tische und " + localizedValue(CONFIG.supportHours, CONFIG.supportHoursEn) + " Support",
      "VIP, Bonusaktionen und Rakeback entdecken"
    ] : [
      CONFIG.gameCount + " games and varied game types",
      localizedValue(CONFIG.providerCount, CONFIG.providerCountEn) + " providers in the selection",
      "Live tables and " + localizedValue(CONFIG.supportHours, CONFIG.supportHoursEn) + " support",
      "Explore VIP benefits, promotions and rakeback"
    ];

    benefitsEl.replaceChildren(...benefits.map(text => {
      const item = document.createElement("li");
      item.innerHTML = icon("check");
      const label = document.createElement("span");
      label.textContent = text;
      item.append(label);
      return item;
    }));
  }

  const search = document.getElementById("search");
  if (search) {
    search.placeholder = lang === "de"
      ? "Spiel oder Anbieter suchen …"
      : "Search game or provider …";
    search.setAttribute("aria-label", search.placeholder);
  }

  const spireUser = document.getElementById("spire-username");
  if (spireUser) {
    spireUser.placeholder = lang === "de"
      ? "Benutzername eingeben …"
      : "Enter username …";
  }

  navigation();
  categories();
  games();
  features();
  logos();
  renderTrustLogos();
  renderTrustWidget();
  renderSocialProof();
  renderRtpTable();
  renderSportEmbed();
  facts();
  renderSafetyTools();
  renderFooterUpdated();
  if (typeof renderSpireGame === "function") renderSpireGame();

  bindCasinoLinks();
  toggleState();
}

const toggle = document.getElementById("toggle");
if (toggle) toggle.innerHTML = icon("arrow");

function toggleState() {
  if (!toggle) return;
  const expanded = !document.body.classList.contains("collapsed");
  toggle.setAttribute("aria-expanded", String(expanded));
  toggle.setAttribute("aria-label", lang === "de"
    ? expanded ? "Menü einklappen" : "Menü ausklappen"
    : expanded ? "Collapse menu" : "Expand menu");
}

if (toggle) {
  toggle.onclick = () => {
    document.body.classList.toggle("collapsed");
    toggleState();
    try {
      localStorage.setItem("beef-menu",
        document.body.classList.contains("collapsed") ? "closed" : "open");
    } catch {}
  };
}

const mobileMenuBtn = document.getElementById("mobile-menu-btn");
if (mobileMenuBtn) {
  mobileMenuBtn.onclick = () => {
    document.getElementById("sidebar")?.classList.toggle("open");
  };
}

document.querySelectorAll(".league-toggle [data-league]").forEach(btn => {
  btn.addEventListener("click", () => {
    currentLeague = btn.dataset.league;
    renderSportEmbed();
  });
});

function socialLink(id, url, symbol) {
  const link = document.getElementById(id);
  if (!link) return;
  link.innerHTML = icon(symbol);
  const valid = normalizeUrl(url);
  link.href = valid || "#";
  link.onclick = event => {
    if (!valid) {
      event.preventDefault();
      notify(lang === "de"
        ? "Social-Link fehlt in config.js."
        : "Social link missing in config.js.");
    }
  };
}

socialLink("social-x", supplied.xUrl, "x");
socialLink("social-instagram", supplied.instagramUrl, "instagram");

const searchEl = document.getElementById("search");
if (searchEl) {
  searchEl.oninput = event => {
    query = event.target.value;
    games();
  };
}

const langSelectEl = document.getElementById("language");
if (langSelectEl) {
  langSelectEl.onchange = event => {
    const nextLang = event.target.value === "en" ? "en" : "de";
    try { localStorage.setItem("beef-lang", nextLang); } catch {}
    if (nextLang !== PAGE_LANG) {
      window.location.href = pageHref(PAGE_ID, nextLang);
    }
  };
}

/* ---------- Magnetic buttons (nur Desktop) ---------- */
const hasHover = window.matchMedia("(hover: hover)").matches;

if (hasHover) {
  let magneticBtn = null;

  document.addEventListener("mousemove", e => {
    const btn = e.target.closest("[data-magnetic]");

    if (magneticBtn && magneticBtn !== btn) {
      magneticBtn.style.transform = "";
      magneticBtn = null;
    }

    if (btn) {
      const r = btn.getBoundingClientRect();
      const x = e.clientX - r.left - r.width / 2;
      const y = e.clientY - r.top - r.height / 2;
      const dx = Math.max(-8, Math.min(8, x * 0.15));
      const dy = Math.max(-8, Math.min(8, y * 0.15));
      btn.style.transform = "translate(" + dx + "px," + dy + "px)";
      magneticBtn = btn;
    }
  });

  document.addEventListener("mouseleave", () => {
    if (magneticBtn) {
      magneticBtn.style.transform = "";
      magneticBtn = null;
    }
  });
}

function setupFreeSpinsCalc() {
  const wrap = document.getElementById("fs-calc");
  if (!wrap) return;
  const outDeposit = document.getElementById("fs-calc-deposit");
  const outResult = document.getElementById("fs-calc-result");
  const fill = document.getElementById("fs-calc-fill");
  const buttons = [...wrap.querySelectorAll(".fs-calc-btn")];

  function select(btn) {
    buttons.forEach(b => b.classList.toggle("active", b === btn));
    const fs = Number(btn.dataset.fs) || 0;
    const dep = btn.dataset.deposit || "10 €";
    if (outDeposit) {
      outDeposit.textContent = lang === "de"
        ? "Bei " + dep + " Einzahlung:"
        : "On a €" + dep.replace(" €", "") + " deposit:";
    }
    if (outResult) outResult.textContent = fs + " FS";
    if (fill) fill.style.width = Math.max(12, Math.round((fs / 600) * 100)) + "%";
  }

  buttons.forEach(btn => btn.addEventListener("click", () => select(btn)));
}

function updateStickyMobileCta() {
  const bar = document.getElementById("mobile-sticky-cta");
  if (!bar) return;
  const hideOnView = PAGE_ID === "support" || PAGE_ID === "safety";
  const show = !hideOnView && window.scrollY > 380 && window.matchMedia("(max-width: 800px)").matches;
  bar.classList.toggle("visible", show);
}

function setupStickyMobileCta() {
  const bar = document.getElementById("mobile-sticky-cta");
  if (!bar) return;
  window.addEventListener("scroll", updateStickyMobileCta, { passive: true });
  window.addEventListener("resize", updateStickyMobileCta, { passive: true });
  updateStickyMobileCta();
}

function setupButtonPress() {
  document.addEventListener("pointerdown", e => {
    const el = e.target.closest(".primary, .secondary, .fs-calc-btn, .league-toggle button, .support-mail-link");
    if (!el) return;
    el.classList.remove("is-pressed");
    void el.offsetWidth;
    el.classList.add("is-pressed");
  });
  document.addEventListener("animationend", e => {
    if (e.animationName === "buttonPress") {
      e.target.classList.remove("is-pressed");
    }
  });
}

/* ---------- SPIRE GIVEAWAY GAME (15 Reihen, 4 Spalten, 1× täglich + Live-Tabelle) ---------- */
const SPIRE_ROWS = 15;
const SPIRE_COLS = 4;
const SPIRE_STORAGE_KEY = "beef-spire-daily-v1";
const SPIRE_NAME_KEY = "beef-spire-saved-username";

const TIMEZONE_COUNTRY = {
  "Europe/Berlin": "Deutschland",
  "Europe/Busingen": "Deutschland",
  "Europe/Vienna": "Österreich",
  "Europe/Zurich": "Schweiz",
  "Europe/Warsaw": "Polen",
  "Europe/London": "Großbritannien",
  "Europe/Paris": "Frankreich",
  "Europe/Vilnius": "Litauen",
  "Europe/Riga": "Lettland",
  "Europe/Tallinn": "Estland",
  "Europe/Amsterdam": "Niederlande",
  "Europe/Brussels": "Belgien",
  "Europe/Luxembourg": "Luxemburg",
  "Europe/Madrid": "Spanien",
  "Europe/Rome": "Italien",
  "Europe/Prague": "Tschechien",
  "America/Toronto": "Kanada",
  "America/Vancouver": "Kanada",
  "America/New_York": "USA",
  "America/Chicago": "USA",
  "America/Los_Angeles": "USA"
};

function detectCountryLabel() {
  let tz = "";
  try { tz = Intl.DateTimeFormat().resolvedOptions().timeZone || ""; } catch {}
  const browserLang = (navigator.language || "").trim();
  const mapped = TIMEZONE_COUNTRY[tz];
  if (mapped) return mapped + (tz ? " (" + tz + ")" : "");
  return tz || browserLang || "Unbekannt";
}

function reportSpireToSheet(run, statusLabel, useBeacon = false) {
  if (!run || !CONFIG.spireSheetUrl) return;
  const now = new Date();
  const payload = JSON.stringify({
    runId: run.runId,
    date: now.toISOString().slice(0, 10),
    time: now.toTimeString().slice(0, 8),
    timestamp: now.toISOString(),
    username: run.username,
    stage: run.step,
    stageLabel: run.step + " / " + SPIRE_ROWS,
    status: statusLabel,
    language: lang,
    browserLanguage: navigator.language || "",
    timezone: (() => { try { return Intl.DateTimeFormat().resolvedOptions().timeZone || ""; } catch { return ""; } })(),
    country: detectCountryLabel(),
    page: window.location.pathname
  });

  try {
    if (useBeacon && navigator.sendBeacon) {
      const blob = new Blob([payload], { type: "text/plain;charset=utf-8" });
      navigator.sendBeacon(CONFIG.spireSheetUrl, blob);
      return;
    }
    fetch(CONFIG.spireSheetUrl, {
      method: "POST",
      mode: "no-cors",
      keepalive: true,
      headers: { "Content-Type": "text/plain;charset=utf-8" },
      body: payload
    }).catch(() => {});
  } catch {}
}

function loadSavedSpireUsername() {
  try {
    return (localStorage.getItem(SPIRE_NAME_KEY) || "").trim();
  } catch {
    return "";
  }
}

function saveSpireUsername(name) {
  try {
    if (name) localStorage.setItem(SPIRE_NAME_KEY, name);
  } catch {}
}

function spireTodayKey() {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, "0");
  const d = String(now.getDate()).padStart(2, "0");
  return y + "-" + m + "-" + d;
}

function spireRandomCol() {
  if (window.crypto && window.crypto.getRandomValues) {
    const arr = new Uint32Array(1);
    window.crypto.getRandomValues(arr);
    return arr[0] % SPIRE_COLS;
  }
  return Math.floor(Math.random() * SPIRE_COLS);
}

function loadSpireStore() {
  try {
    const raw = localStorage.getItem(SPIRE_STORAGE_KEY);
    const parsed = raw ? JSON.parse(raw) : null;
    if (parsed && parsed.date === spireTodayKey() && parsed.users && typeof parsed.users === "object") {
      return parsed;
    }
  } catch {}
  return { date: spireTodayKey(), users: {}, devicePlayed: false, lastUser: "" };
}

function saveSpireStore(store) {
  try {
    localStorage.setItem(SPIRE_STORAGE_KEY, JSON.stringify(store));
  } catch {}
}

function spireBombForRow(state, rowIndex) {
  if (state.bombs && Number.isInteger(state.bombs[rowIndex])) {
    return state.bombs[rowIndex];
  }
  return spireRandomCol();
}

let spireRuntime = null;

function createFreshSpireRun(username) {
  const bombs = {};
  for (let r = 0; r < SPIRE_ROWS; r++) bombs[r] = spireRandomCol();
  return {
    runId: Date.now().toString(36) + Math.random().toString(36).slice(2, 7),
    date: spireTodayKey(),
    username: username,
    step: 0,
    status: "playing",
    picks: [],
    bombs: bombs
  };
}

function renderSpireGame() {
  const grid = document.getElementById("spire-grid");
  const statusEl = document.getElementById("spire-status");
  const stageEl = document.getElementById("spire-stage-value");
  const userInput = document.getElementById("spire-username");
  const startBtn = document.getElementById("spire-start-btn");
  const todayLabel = document.getElementById("spire-today-label");
  if (!grid || !statusEl || !stageEl || !userInput || !startBtn) return;

  const today = spireTodayKey();
  if (todayLabel) todayLabel.textContent = today.split("-").reverse().join(".");

  const store = loadSpireStore();
  if (!spireRuntime && store.lastUser && store.users[store.lastUser.toLowerCase()]) {
    spireRuntime = store.users[store.lastUser.toLowerCase()];
  }
  const rememberedName = (spireRuntime && spireRuntime.username) || loadSavedSpireUsername();
  if (!userInput.value && rememberedName) {
    userInput.value = rememberedName;
  }

  const active = spireRuntime;
  const isPlaying = Boolean(active && active.status === "playing");
  const isWon = Boolean(active && active.status === "won");
  const isLost = Boolean(active && active.status === "lost");
  const currentStep = active ? active.step : 0;

  stageEl.textContent = currentStep + " / " + SPIRE_ROWS;
  userInput.disabled = isPlaying || isWon || isLost;
  startBtn.disabled = isPlaying || isWon || isLost || store.devicePlayed;

  if (store.devicePlayed && active) {
    startBtn.querySelector("span").textContent = lang === "de" ? "Heute bereits gespielt" : "Already played today";
  } else if (isPlaying) {
    startBtn.querySelector("span").textContent = lang === "de" ? "Runde läuft …" : "Round active …";
  } else {
    startBtn.querySelector("span").textContent = t("spireStartBtn");
  }

  statusEl.className = "spire-status" + (isWon ? " win" : isLost ? " lose" : "");
  if (!active) {
    statusEl.textContent = lang === "de"
      ? "Gib deinen Casino-Benutzernamen ein und starte deine kostenlose Tagesrunde."
      : "Enter your casino username and start your free daily round.";
  } else if (isPlaying) {
    statusEl.textContent = lang === "de"
      ? "Reihe " + (currentStep + 1) + " von " + SPIRE_ROWS + ": Wähle eines der 4 Felder."
      : "Row " + (currentStep + 1) + " of " + SPIRE_ROWS + ": Pick one of the 4 tiles.";
  } else if (isWon) {
    statusEl.textContent = lang === "de"
      ? "Glückwunsch, " + active.username + "! Du hast alle 15 Reihen geschafft und 10 € Guthaben gewonnen."
      : "Congratulations, " + active.username + "! You cleared all 15 rows and won €10 balance.";
  } else {
    statusEl.textContent = lang === "de"
      ? "Niete getroffen in Reihe " + (currentStep + 1) + " (" + active.username + "). Morgen wartet ein neuer Gratisversuch."
      : "Missed on row " + (currentStep + 1) + " (" + active.username + "). Come back tomorrow for a new free try.";
  }

  const winBox = document.getElementById("spire-win-box");
  if (winBox) {
    if (isWon) {
      const supportEmail = "CasinoLivestreamArchiv@gmail.com";
      winBox.hidden = false;
      winBox.innerHTML = lang === "de"
        ? '<div class="spire-win-head">' + icon("trophy") + '<span>Glückwunsch! 10 € gewonnen</span></div>' +
          '<p>Bitte melde dich zur Auszahlung per E-Mail mit folgenden Angaben:</p>' +
          '<ul>' +
            '<li>Deinen <strong>Beef Casino Nutzernamen</strong> (' + active.username + ')</li>' +
            '<li>Deine persönliche <strong>Solana-Einzahlungsadresse</strong> (unter Cryptocurrency → Solana)</li>' +
          '</ul>' +
          '<button type="button" class="spire-win-mail" id="spire-copy-win-mail">' + supportEmail + '</button>'
        : '<div class="spire-win-head">' + icon("trophy") + '<span>Congratulations! You won €10</span></div>' +
          '<p>Please send an email to claim your payout with the following details:</p>' +
          '<ul>' +
            '<li>Your <strong>Beef Casino username</strong> (' + active.username + ')</li>' +
            '<li>Your personal <strong>Solana deposit address</strong> (under Cryptocurrency → Solana)</li>' +
          '</ul>' +
          '<button type="button" class="spire-win-mail" id="spire-copy-win-mail">' + supportEmail + '</button>';

      const copyWinBtn = document.getElementById("spire-copy-win-mail");
      if (copyWinBtn) {
        copyWinBtn.addEventListener("click", () => {
          if (navigator.clipboard && navigator.clipboard.writeText) {
            navigator.clipboard.writeText(supportEmail).then(() => {
              notify(lang === "de" ? "E-Mail kopiert: " + supportEmail : "Email copied: " + supportEmail);
            }).catch(() => {});
          } else {
            notify(supportEmail);
          }
        });
      }
    } else {
      winBox.hidden = true;
      winBox.replaceChildren();
    }
  }

  const arrowsSvg = '<span class="spire-arrows" aria-hidden="true">' +
    '<svg viewBox="0 0 24 24"><path d="M12 19V5m-6 6 6-6 6 6"/></svg>' +
    '<svg viewBox="0 0 24 24"><path d="M12 19V5m-6 6 6-6 6 6"/></svg>' +
    '<svg viewBox="0 0 24 24"><path d="M12 19V5m-6 6 6-6 6 6"/></svg>' +
    '</span>';
  const bombSvg = '<svg class="spire-bomb-icon" viewBox="0 0 24 24" aria-hidden="true">' +
    '<path d="M12 2c1.4 2.2 4 3.4 4 6.5a4 4 0 0 1-8 0c0-1.6.7-3 1.8-4.2C10.2 5.4 11 5.9 12 2z" fill="rgba(251,146,60,.45)" stroke="#fb923c"/>' +
    '<circle cx="12" cy="14" r="5" fill="#181e28" stroke="currentColor"/>' +
    '<path d="M10.2 13.5h.01M13.8 13.5h.01M10.5 16.5h3"/>' +
    '</svg>';

  grid.replaceChildren();
  for (let row = SPIRE_ROWS - 1; row >= 0; row--) {
    const rowEl = document.createElement("div");
    const isCurrentRow = isPlaying && row === currentStep;
    const isFinishedRow = active && (row < currentStep || (isLost && row === currentStep));
    rowEl.className = "spire-row" +
      (isCurrentRow ? " is-active" : "") +
      (isFinishedRow ? " is-done" : "") +
      (row === SPIRE_ROWS - 1 ? " is-top" : "");

    const stepEl = document.createElement("div");
    stepEl.className = "spire-step";
    stepEl.textContent = "#" + (row + 1);
    rowEl.append(stepEl);

    const bombCol = active && isFinishedRow ? spireBombForRow(active, row) : -1;
    const pickedCol = active && Number.isInteger(active.picks[row]) ? active.picks[row] : -1;

    for (let col = 0; col < SPIRE_COLS; col++) {
      const tile = document.createElement("button");
      tile.type = "button";
      tile.className = "spire-tile";
      tile.disabled = !isCurrentRow;
      tile.setAttribute("aria-label", (lang === "de" ? "Reihe " : "Row ") + (row + 1) + ", " + (lang === "de" ? "Feld " : "Tile ") + (col + 1));

      if (isFinishedRow) {
        if (col === bombCol) {
          tile.classList.add("is-bomb");
          if (pickedCol === col) tile.classList.add("is-picked");
          tile.innerHTML = bombSvg;
        } else {
          tile.classList.add("is-safe");
          if (pickedCol === col) tile.classList.add("is-picked");
          tile.innerHTML = arrowsSvg;
        }
      }

      if (isCurrentRow) {
        tile.addEventListener("click", () => handleSpirePick(row, col));
      }
      rowEl.append(tile);
    }
    grid.append(rowEl);
  }
}

function handleSpirePick(row, col) {
  if (!spireRuntime || spireRuntime.status !== "playing" || spireRuntime.step !== row) return;

  const bombCol = spireBombForRow(spireRuntime, row);
  spireRuntime.picks[row] = col;

  if (col === bombCol) {
    spireRuntime.status = "lost";
  } else if (row + 1 >= SPIRE_ROWS) {
    spireRuntime.step = SPIRE_ROWS;
    spireRuntime.status = "won";
  } else {
    spireRuntime.step = row + 1;
  }

  const store = loadSpireStore();
  store.date = spireTodayKey();
  store.devicePlayed = true;
  store.lastUser = spireRuntime.username;
  store.users[spireRuntime.username.toLowerCase()] = {
    runId: spireRuntime.runId,
    date: spireRuntime.date,
    username: spireRuntime.username,
    step: spireRuntime.step,
    status: spireRuntime.status,
    picks: spireRuntime.picks,
    bombs: spireRuntime.bombs
  };
  saveSpireStore(store);

  if (spireRuntime.status === "won") {
    trackEvent("spire_giveaway_win", { username: spireRuntime.username, stage: spireRuntime.step, language: lang });
    reportSpireToSheet(spireRuntime, "Gewonnen (10 €)");
  } else if (spireRuntime.status === "lost") {
    trackEvent("spire_giveaway_loss", { username: spireRuntime.username, step: row + 1, stage: spireRuntime.step, language: lang });
    reportSpireToSheet(spireRuntime, "Verloren (Reihe " + (row + 1) + ")");
  } else {
    trackEvent("spire_giveaway_step", { username: spireRuntime.username, stage: spireRuntime.step, language: lang });
    reportSpireToSheet(spireRuntime, "Aktiv (Stufe " + spireRuntime.step + ")");
  }

  renderSpireGame();
}

function setupSpireGame() {
  const startBtn = document.getElementById("spire-start-btn");
  const userInput = document.getElementById("spire-username");
  if (!startBtn || !userInput) return;

  startBtn.addEventListener("click", () => {
    const rawName = (userInput.value || "").trim();
    if (rawName.length < 2) {
      notify(lang === "de"
        ? "Bitte zuerst einen Casino-Benutzernamen (mind. 2 Zeichen) eingeben."
        : "Please enter a casino username first (at least 2 characters).");
      userInput.focus();
      return;
    }

    const store = loadSpireStore();
    const key = rawName.toLowerCase();
    if (store.devicePlayed || store.users[key]) {
      if (store.users[key]) spireRuntime = store.users[key];
      notify(lang === "de"
        ? "Du hast heute bereits teilgenommen. Morgen gibt es einen neuen Versuch."
        : "You already played today. Try again tomorrow.");
      renderSpireGame();
      return;
    }

    spireRuntime = createFreshSpireRun(rawName);
    saveSpireUsername(rawName);
    store.date = spireTodayKey();
    store.devicePlayed = true;
    store.lastUser = rawName;
    store.users[key] = {
      runId: spireRuntime.runId,
      date: spireRuntime.date,
      username: spireRuntime.username,
      step: 0,
      status: "playing",
      picks: [],
      bombs: spireRuntime.bombs
    };
    saveSpireStore(store);
    trackEvent("spire_giveaway_start", { username: rawName, language: lang });
    reportSpireToSheet(spireRuntime, "Gestartet");
    renderSpireGame();
  });

  window.addEventListener("pagehide", () => {
    if (spireRuntime && spireRuntime.status === "playing") {
      reportSpireToSheet(spireRuntime, "Unvollständig / Seite verlassen", true);
    }
  });

  renderSpireGame();
}

function patchFileProtocolLinks() {
  if (window.location.protocol !== "file:") return;
  document.querySelectorAll('a[href$="/"]').forEach(link => {
    const raw = link.getAttribute("href");
    if (!raw || /^(https?:|mailto:|tel:|#)/i.test(raw)) return;
    link.setAttribute("href", raw + "index.html");
  });
}

loadLogo();
render();
patchFileProtocolLinks();
setupRegEasterEgg();
setupSupportEmailCopy();
setupFreeSpinsCalc();
setupStickyMobileCta();
setupButtonPress();
setupSpireGame();

if (!window.BEEF_CONFIG) {
  notify(lang === "de"
    ? "config.js wurde nicht geladen. Dateipfad und JavaScript-Syntax prüfen."
    : "config.js was not loaded. Check the file path and JavaScript syntax.");
}
