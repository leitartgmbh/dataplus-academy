/* ==========================================================================
   DATA+ ACADEMY · live poll (shared by poll/index.html and poll/live/)

   Answers go straight from the browser to the Data+ Server DB API (CORS is open
   there), into ONE table for all sessions:

     table    academy_polls      columns  session,question,answer,timestamp
     id       <session>-<device>-<question>, written with upsert, so a changed
              answer replaces the earlier one (one answer per phone and question)

   Keys (never in this repo):
     attendee   update only on academy_polls. Travels to the phones inside the QR
                link as an opaque token (#t=…); regenerate it after every session.
     presenter  read + delete. Pasted once into poll/live/, kept in localStorage.
     Both are entered in poll/live/ in two separate steps; the attendee key is stored with its
     session number, so a new session asks for the new value.

   The token is AES-GCM encrypted with the constant below. That constant is public
   (it has to be: the phone decrypts the token), so this hides the key from a glance
   at the link or a screenshot of it, not from someone who reads this file. The real
   protection is the short lifetime of the attendee key.
   ========================================================================== */
(function () {
  "use strict";

  var SERVER = "https://mbztkwjxpv.dataplus.leitart.de";
  var TABLE = "academy_polls";
  var TOKEN_KEY = "Q2px4aY7OGhHpaITYnbzApp6JBPSv-jwPZXFSxxXWoc";

  // Question bank: a session's QR link names one entry (?q=<id>), so polls can be reused.
  // An entry is one question, or a series (steps) answered one after the other on the phone.
  // Step types:
  //   location  country list (preselected from the phone's language) + optional city → "AT · Vienna"
  //   rating    buttons min…max (default 1–5), labels = [low end, high end] → "4"
  //   choice    one of options → the option text
  //   text      short open answer (max, default 280 characters) → the text
  //   optional: true  the step can be skipped
  // Stored per step: question = <id> for a single question, <id>.<step id> in a series.
  var QUESTIONS = {
    // standard opening poll of every session (since Office Hours 03): who is here, then where from
    intro: {
      title: "Who's joining today?",
      lead: "Two quick questions, about 20 seconds.",
      steps: [
        { id: "role", type: "choice", title: "Which of these describes you?",
          options: ["Current Data+ customer", "Interested in Data+", "Data+ partner", "Just looking around"] },
        { id: "location", type: "location", title: "Where are you joining from?" }
      ]
    },
    location: {
      title: "Where are you joining from?",
      lead: "Pick your country. Add your city if you like.",
      steps: [{ id: "", type: "location" }]
    },
    feedback: {
      title: "Your feedback",
      lead: "Three quick questions, about 30 seconds.",
      steps: [
        { id: "rating", type: "rating", title: "How useful was today's session?", labels: ["Not useful", "Very useful"] },
        { id: "topic", type: "choice", title: "What should the next session cover?",
          options: ["Planning", "Data+ Flow", "Data+ Table", "Admin & governance", "Something else"] },
        { id: "comment", type: "text", title: "Anything else you want to tell us?", optional: true, max: 280 }
      ]
    }
  };
  // question value stored in the table for one step
  function stepQuestion(qid, step) { return step.id ? qid + "." + step.id : qid; }

  // ISO 3166-1 alpha-2 (plus XK); names come from Intl.DisplayNames in English.
  var COUNTRY_CODES = ("AD AE AF AG AI AL AM AO AR AS AT AU AW AX AZ BA BB BD BE BF BG BH BI BJ BL BM BN BO BQ BR BS BT BW BY BZ " +
    "CA CC CD CF CG CH CI CK CL CM CN CO CR CU CV CW CX CY CZ DE DJ DK DM DO DZ EC EE EG EH ER ES ET FI FJ FK FM FO FR " +
    "GA GB GD GE GF GG GH GI GL GM GN GP GQ GR GT GU GW GY HK HN HR HT HU ID IE IL IM IN IQ IR IS IT JE JM JO JP " +
    "KE KG KH KI KM KN KP KR KW KY KZ LA LB LC LI LK LR LS LT LU LV LY MA MC MD ME MF MG MH MK ML MM MN MO MP MQ MR MS MT MU MV MW MX MY MZ " +
    "NA NC NE NF NG NI NL NO NP NR NU NZ OM PA PE PF PG PH PK PL PM PN PR PS PT PW PY QA RE RO RS RU RW " +
    "SA SB SC SD SE SG SH SI SJ SK SL SM SN SO SR SS ST SV SX SY SZ TC TD TG TH TJ TK TL TM TN TO TR TT TV TW TZ " +
    "UA UG US UY UZ VA VC VE VG VI VN VU WF WS XK YE YT ZA ZM ZW").split(" ");

  var names = null;
  function countryName(code) {
    if (!names) {
      try { names = new Intl.DisplayNames(["en"], { type: "region" }); } catch (e) { names = { of: function (c) { return c; } }; }
    }
    if (code === "XK") return "Kosovo";
    try { return names.of(code) || code; } catch (e) { return code; }
  }
  // Most likely countries first in the attendee's list, in this order; the rest follow alphabetically.
  var TOP_COUNTRIES = ["DE", "CH", "AT", "PL", "TR"];
  function countries() {
    var top = TOP_COUNTRIES.map(function (c) { return { code: c, name: countryName(c), top: true }; });
    var rest = COUNTRY_CODES.filter(function (c) { return TOP_COUNTRIES.indexOf(c) < 0; })
      .map(function (c) { return { code: c, name: countryName(c) }; })
      .sort(function (a, b) { return a.name.localeCompare(b.name, "en"); });
    return top.concat(rest);
  }
  // Region from the browser language (de-AT → AT), to preselect the country.
  function guessCountry() {
    var langs = navigator.languages || [navigator.language || ""];
    for (var i = 0; i < langs.length; i++) {
      var m = /[-_]([A-Za-z]{2})$/.exec(langs[i] || "");
      if (m && COUNTRY_CODES.indexOf(m[1].toUpperCase()) >= 0) return m[1].toUpperCase();
    }
    return "";
  }

  // Answers are stored readable for the Data+ table and for Qlik: "AT · Vienna" or "AT".
  function formatLocation(code, city) {
    city = (city || "").replace(/\s+/g, " ").trim().slice(0, 60);
    return city ? code + " · " + city : code;
  }
  function parseLocation(answer) {
    var m = /^([A-Z]{2})(?: · (.*))?$/.exec(String(answer || "").trim());
    return m ? { code: m[1], city: (m[2] || "").trim() } : null;
  }

  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }

  // "3" or "03" → "03"
  function sessionId(s) {
    var n = parseInt(s, 10);
    return n > 0 && n < 100 ? (n < 10 ? "0" : "") + n : "";
  }

  // ---- token (attendee key inside the QR link) ------------------------------------------------
  function b64urlToBytes(s) {
    s = s.replace(/-/g, "+").replace(/_/g, "/");
    while (s.length % 4) s += "=";
    var bin = atob(s), out = new Uint8Array(bin.length);
    for (var i = 0; i < bin.length; i++) out[i] = bin.charCodeAt(i);
    return out;
  }
  function bytesToB64url(bytes) {
    var bin = "";
    for (var i = 0; i < bytes.length; i++) bin += String.fromCharCode(bytes[i]);
    return btoa(bin).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
  }
  function aesKey() {
    return crypto.subtle.importKey("raw", b64urlToBytes(TOKEN_KEY), "AES-GCM", false, ["encrypt", "decrypt"]);
  }
  // The session is bound in as additional data: a token made for 03 does not open a link for 04.
  function encryptKey(apiKey, session) {
    var iv = crypto.getRandomValues(new Uint8Array(12));
    return aesKey().then(function (k) {
      return crypto.subtle.encrypt({ name: "AES-GCM", iv: iv, additionalData: new TextEncoder().encode("academy-poll:" + session) },
        k, new TextEncoder().encode(apiKey));
    }).then(function (ct) {
      var all = new Uint8Array(12 + ct.byteLength);
      all.set(iv, 0); all.set(new Uint8Array(ct), 12);
      return bytesToB64url(all);
    });
  }
  function decryptKey(token, session) {
    var all = b64urlToBytes(token);
    return aesKey().then(function (k) {
      return crypto.subtle.decrypt({ name: "AES-GCM", iv: all.slice(0, 12), additionalData: new TextEncoder().encode("academy-poll:" + session) },
        k, all.slice(12));
    }).then(function (pt) { return new TextDecoder().decode(pt); });
  }

  // ---- Data+ Server API -------------------------------------------------------------------------
  function api(method, path, key, body) {
    return fetch(SERVER + "/api/db/table/" + encodeURIComponent(TABLE) + path, {
      method: method,
      headers: { "authorization": key, "content-type": "application/json" },
      body: body ? JSON.stringify(body) : undefined
    }).then(function (res) {
      if (!res.ok) {
        var err = new Error("Data+ API " + res.status);
        err.status = res.status;
        throw err;
      }
      var ct = res.headers.get("content-type") || "";
      return ct.indexOf("json") >= 0 ? res.json() : res.text();
    });
  }

  // Random per browser, so one phone has one answer per session and question.
  function deviceId() {
    var k = "academy-poll-device", v = "";
    try { v = localStorage.getItem(k) || ""; } catch (e) {}
    if (!/^[a-z0-9]{8}$/.test(v)) {
      var b = crypto.getRandomValues(new Uint8Array(8));
      v = Array.prototype.map.call(b, function (x) { return "abcdefghijklmnopqrstuvwxyz0123456789"[x % 36]; }).join("");
      try { localStorage.setItem(k, v); } catch (e) {}
    }
    return v;
  }

  // Local time with offset, e.g. 2027-01-20T16:12:41+01:00
  function isoNow() {
    var d = new Date(), off = -d.getTimezoneOffset(), p = function (n) { return (n < 10 ? "0" : "") + n; };
    return d.getFullYear() + "-" + p(d.getMonth() + 1) + "-" + p(d.getDate()) + "T" + p(d.getHours()) + ":" + p(d.getMinutes()) + ":" + p(d.getSeconds()) +
      (off >= 0 ? "+" : "-") + p(Math.floor(Math.abs(off) / 60)) + ":" + p(Math.abs(off) % 60);
  }

  // id only for the presenter's key check; attendees always get <session>-<device>-<question>
  function submit(apiKey, session, question, answer, id) {
    return api("POST", "/upsert", apiKey, {
      id: id || session + "-" + deviceId() + "-" + question,
      session: session, question: question, answer: answer, timestamp: isoNow()
    });
  }

  // question: one value, or a list (all steps of a series)
  function results(apiKey, session, question) {
    return api("POST", "/search", apiKey, {
      filter: { AND: { session: session, question: Array.isArray(question) ? { IN: question } : question } },
      limit: 10000
    }).then(function (r) { return (r && r.data) || []; });
  }

  // Only the given ids: never ["*"], that would empty the table for every session.
  function remove(apiKey, ids) {
    return api("POST", "/delete", apiKey, { ids: ids });
  }

  window.AcademyPoll = {
    SERVER: SERVER, TABLE: TABLE, QUESTIONS: QUESTIONS,
    countries: countries, countryName: countryName, guessCountry: guessCountry,
    formatLocation: formatLocation, parseLocation: parseLocation,
    esc: esc, sessionId: sessionId, stepQuestion: stepQuestion,
    encryptKey: encryptKey, decryptKey: decryptKey,
    submit: submit, results: results, remove: remove, isoNow: isoNow
  };
})();
