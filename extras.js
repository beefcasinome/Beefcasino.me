/* extras.js
 *
 * Passend zur zuletzt ausgegebenen index.html.
 *
 * Prüft:
 * - Konfiguration und Format der Casino-Zieladresse
 * - Hauptbilder
 * - Payment-Logos
 * - Trust-Logos, einschließlich index.html-Standardpfaden
 * - Anbieterlogos und Spielbilder
 * - Vorhandene Anzeigeelemente
 *
 * Verändert keine Inhalte, Navigation oder Gestaltung.
 * Erzeugt keine Bilddateien und umgeht keine iframe-Sperren.
 *
 * Manuelle Prüfung in der Browser-Konsole:
 * await BEEF_EXTRAS.check()
 *
 * Automatische Prüfung über config.js:
 * debugExtras: true
 */

(function () {
  "use strict";

  if (window.BEEF_EXTRAS) return;

  const DEFAULT_TRUST_LOGOS = [
    {
      name: "CGA",
      image: "images/trust/cga.png"
    },
    {
      name: "Mr. Gamble",
      image: "images/trust/mr-gamble.png"
    },
    {
      name: "AskGamblers",
      image: "images/trust/askgamblers.png"
    }
  ];

  let runningCheck = null;

  function getConfig() {
    const value = window.BEEF_CONFIG;
    return value && typeof value === "object" ? value : {};
  }

  /*
   * CONFIG wird von der zuletzt ausgegebenen index.html als
   * globale lexikalische Variable definiert, nicht als
   * window.CONFIG.
   *
   * Falls diese Variable fehlt, werden ausschließlich die
   * Angaben aus window.BEEF_CONFIG verwendet.
   */
  function getEffectiveConfig() {
    try {
      if (
        typeof CONFIG !== "undefined" &&
        CONFIG &&
        typeof CONFIG === "object"
      ) {
        return CONFIG;
      }
    } catch {
      // Hauptskript fehlt oder wurde nicht vollständig ausgeführt.
    }

    return getConfig();
  }

  function normalizeTarget(value) {
    if (typeof value !== "string" || !value.trim()) return "";

    const input = value.trim();

    const candidate = /^https?:\/\//i.test(input)
      ? input
      : /^[a-z0-9.-]+\.[a-z]{2,}(?:[/:?#]|$)/i.test(input)
        ? "https://" + input
        : "";

    if (!candidate) return "";

    try {
      const url = new URL(candidate);
      return ["http:", "https:"].includes(url.protocol)
        ? url.href
        : "";
    } catch {
      return "";
    }
  }

  function paymentKey(value) {
    const normalized = String(value || "").trim().toLowerCase();

    return {
      rapid: "rapid transfer",
      crypto: "krypto"
    }[normalized] || normalized;
  }

  function getPaymentLogoMap(config) {
    const source = config.paymentLogos;
    const map = new Map();

    if (Array.isArray(source)) {
      source.forEach(function (item) {
        if (Array.isArray(item) && item[0] && item[1]) {
          map.set(paymentKey(item[0]), item[1]);
        } else if (item && typeof item === "object" && item.name) {
          map.set(
            paymentKey(item.name),
            item.image || item.logo || ""
          );
        }
      });
    } else if (source && typeof source === "object") {
      Object.entries(source).forEach(function (entry) {
        map.set(paymentKey(entry[0]), entry[1]);
      });
    }

    return map;
  }

  function collectImages() {
    const config = getConfig();
    const effective = getEffectiveConfig();
    const entries = [];
    const seen = new Set();

    function add(label, path) {
      if (typeof path !== "string" || !path.trim()) return;

      const trimmed = path.trim();
      const key = label + "\n" + trimmed;

      if (seen.has(key)) return;
      seen.add(key);

      entries.push({
        label: label,
        path: trimmed
      });
    }

    add("Kopfbereich-Logo", effective.headerLogo);
    add("Hauptbild", effective.heroImage);
    add(
      "Sportwettenbild",
      effective.sportImage || effective.sportBanner
    );
    add(
      "Bonusbild",
      effective.bonusImage || effective.bonusBanner
    );

    add("Payment-Ersatzlogo", config.paymentFallbackLogo);
    add("Trust-Ersatzlogo", config.trustFallbackLogo);
    add("Anbieter-Ersatzlogo", config.providerFallbackLogo);

    const paymentLogos = getPaymentLogoMap(config);

    if (Array.isArray(config.payments)) {
      config.payments.forEach(function (item) {
        const name = typeof item === "string"
          ? item
          : item && item.name;

        if (typeof name !== "string" || !name.trim()) return;

        const directImage = item && typeof item === "object"
          ? item.image || item.logo || ""
          : "";

        add(
          "Payment: " + name,
          directImage || paymentLogos.get(paymentKey(name))
        );
      });
    }

    const trustLogos = Array.isArray(effective.trustLogos)
      ? effective.trustLogos
      : DEFAULT_TRUST_LOGOS;

    trustLogos.forEach(function (item) {
      if (!item || typeof item.name !== "string") return;

      add(
        "Trust: " + item.name,
        item.image || item.logo || ""
      );
    });

    ["providerLogos", "gameImages"].forEach(function (key) {
      const map = effective[key];

      if (!map || typeof map !== "object" || Array.isArray(map)) {
        return;
      }

      Object.entries(map).forEach(function (entry) {
        add(
          (key === "providerLogos" ? "Anbieter: " : "Spiel: ") +
            entry[0],
          entry[1]
        );
      });
    });

    /*
     * Erfasst zusätzlich Bilder, die index.html bereits
     * erzeugt hat, z. B. Anbieter-Standardpfade.
     */
    document.querySelectorAll("img[src]").forEach(function (image) {
      const path = image.getAttribute("src");
      if (!path) return;

      const alreadyCollected = entries.some(function (entry) {
        try {
          return new URL(entry.path, document.baseURI).href ===
            new URL(path, document.baseURI).href;
        } catch {
          return entry.path === path;
        }
      });

      if (!alreadyCollected) {
        add(
          "Seitenbild: " + (image.alt || image.id || "ohne Namen"),
          path
        );
      }
    });

    return entries;
  }

  function testImagePath(path, timeoutMs) {
    return new Promise(function (resolve) {
      const image = new Image();
      let finished = false;
      let timer;

      function finish(ok, status) {
        if (finished) return;
        finished = true;

        clearTimeout(timer);
        image.onload = null;
        image.onerror = null;

        resolve({
          ok: ok,
          status: status
        });
      }

      timer = setTimeout(function () {
        finish(
          false,
          "Zeitüberschreitung; Ergebnis nicht eindeutig"
        );
      }, timeoutMs);

      image.onload = function () {
        const valid = image.naturalWidth > 0 &&
          image.naturalHeight > 0;

        finish(
          valid,
          valid
            ? "Bild erfolgreich geladen"
            : "Keine nutzbaren Bildabmessungen"
        );
      };

      image.onerror = function () {
        finish(
          false,
          "Nicht ladbar: Datei, Pfad, Format oder Zugriff prüfen"
        );
      };

      try {
        image.src = path;
      } catch {
        finish(false, "Ungültiger Bildpfad");
      }
    });
  }

  function inspectPage() {
    const expected = [
      ["Trust-Bereich", ".trust-strip"],
      ["Trust-Logo-Liste", "#trust-logos"],
      ["Payments auf der Startseite", "#home-payments"],
      ["Payments im Casino-Profil", "#all-payments"],
      ["Anbieter auf der Startseite", "#home-providers"],
      ["Anbieter im Casino-Profil", "#all-providers"]
    ];

    return expected.map(function (item) {
      const node = document.querySelector(item[1]);

      return {
        Bereich: item[0],
        Element: item[1],
        Vorhanden: Boolean(node),
        Eintraege: node ? node.children.length : 0
      };
    });
  }

  async function performCheck(options) {
    const settings = options || {};
    const config = getConfig();

    const timeoutMs = Number.isFinite(settings.timeoutMs) &&
      settings.timeoutMs > 0
      ? settings.timeoutMs
      : 10000;

    const concurrency = Number.isInteger(settings.concurrency) &&
      settings.concurrency > 0
      ? Math.min(settings.concurrency, 8)
      : 4;

    const hasConfig = Boolean(
      window.BEEF_CONFIG &&
      typeof window.BEEF_CONFIG === "object"
    );

    const target = normalizeTarget(config.casinoUrl);

    console.groupCollapsed("[Beef] Konfigurationsprüfung");

    try {
      if (!hasConfig) {
        console.warn(
          "[Beef] window.BEEF_CONFIG fehlt. " +
          "Lade config.js vor dem Hauptskript und prüfe " +
          "Dateipfad sowie JavaScript-Syntax."
        );
      }

      if (!target) {
        console.warn(
          "[Beef] casinoUrl fehlt oder ist ungültig."
        );
      } else {
        console.info("[Beef] Konfiguriertes Linkziel:", target);
        console.info(
          "[Beef] Nur das URL-Format wurde geprüft, " +
          "nicht Erreichbarkeit, Lizenz oder Sicherheit."
        );
      }

      const pageElements = inspectPage();
      console.table(pageElements);

      const missingElements = pageElements.filter(function (item) {
        return !item.Vorhanden;
      });

      if (missingElements.length) {
        console.warn(
          "[Beef] Anzeigeelemente fehlen. " +
          "Verwende die zuletzt ausgegebene index.html."
        );
      }

      const trustRoot = document.getElementById("trust-logos");
      const trustStrip = document.querySelector(".trust-strip");

      if (trustRoot && trustRoot.children.length === 0) {
        if (trustStrip && trustStrip.hidden) {
          console.info(
            "[Beef] Der Trust-Bereich ist ausgeblendet. " +
            "Bei trustLogos: [] ist das beabsichtigt."
          );
        } else {
          console.warn(
            "[Beef] Die Trust-Liste ist leer. " +
            "Prüfe trustLogos und die Ausführung des Hauptskripts."
          );
        }
      }

      if (!Array.isArray(config.trustLogos)) {
        console.info(
          "[Beef] Kein trustLogos-Array in config.js: " +
          "Die Standardpfade der index.html werden geprüft."
        );
      }

      const entries = collectImages();
      const results = new Array(entries.length);
      const imageChecks = new Map();
      let nextIndex = 0;

      function checkOnce(path) {
        let key = path;

        try {
          key = new URL(path, document.baseURI).href;
        } catch {
          // Ungültige Pfade werden beim Ladeversuch gemeldet.
        }

        if (!imageChecks.has(key)) {
          imageChecks.set(key, testImagePath(path, timeoutMs));
        }

        return imageChecks.get(key);
      }

      async function worker() {
        while (nextIndex < entries.length) {
          const index = nextIndex++;
          const entry = entries[index];
          const result = await checkOnce(entry.path);

          results[index] = {
            Bereich: entry.label,
            Pfad: entry.path,
            OK: result.ok,
            Status: result.status
          };
        }
      }

      await Promise.all(
        Array.from(
          { length: Math.min(concurrency, entries.length) },
          function () {
            return worker();
          }
        )
      );

      if (results.length) {
        console.table(results);
      } else {
        console.info("[Beef] Keine Bildpfade gefunden.");
      }

      const failed = results.filter(function (item) {
        return !item.OK;
      });

      if (failed.length) {
        console.warn(
          "[Beef] " + failed.length +
          " Bildprüfung(en) nicht erfolgreich. " +
          "Prüfe Groß-/Kleinschreibung, Ordner und Dateiendungen. " +
          "Trust und trust können unterschiedliche Ordner sein."
        );
      } else if (results.length) {
        console.info(
          "[Beef] Alle erfassten Bildpfade wurden erfolgreich geladen."
        );
      }

      console.info(
        "[Beef] Fehlende Logos werden von index.html " +
        "durch Namen beziehungsweise vorhandene Ersatzbilder ersetzt."
      );

      console.info(
        "[Beef] extras.js erzeugt keine Logos. " +
        "Das Umbenennen von .png in .svg konvertiert keine Datei."
      );

      console.info(
        "[Beef] Das Fußball-Widget wird vom externen Anbieter geladen. " +
        "Eine Einbettungssperre kann extras.js nicht umgehen. " +
        "Nutze bei Bedarf den Direktlink unter dem Widget."
      );

      console.info(
        "[Beef] Geladene Trust-Logos sind kein Nachweis " +
        "einer Lizenz, Partnerschaft oder Zertifizierung."
      );

      return {
        configLoaded: hasConfig,
        targetUrl: target,
        targetFormatValid: Boolean(target),
        pageElements: pageElements,
        missingElements: missingElements,
        images: results,
        unsuccessfulImageChecks: failed.length
      };
    } finally {
      console.groupEnd();
    }
  }

  function check(options) {
    /*
     * Gleichzeitige Aufrufe verwenden dieselbe laufende Prüfung.
     */
    if (runningCheck) return runningCheck;

    runningCheck = performCheck(options).finally(function () {
      runningCheck = null;
    });

    return runningCheck;
  }

  window.BEEF_EXTRAS = Object.freeze({
    check: check
  });

  function start() {
    if (getConfig().debugExtras === true) {
      check().catch(function (error) {
        console.warn(
          "[Beef] Konfigurationsprüfung fehlgeschlagen:",
          error
        );
      });
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", start, {
      once: true
    });
  } else {
    start();
  }
})();
