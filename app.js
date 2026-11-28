"use strict";
(function () {
  // Change account names here and in index.html.
  var SERVICES = [
    { id: "ugc",
      en: { line: "Scroll-stopping videos that show your product in action.", name: "UGC ads and videos", items: ["Product videos for ads and reels", "Ad scripts and storyboards", "Captions and subtitles"] },
      ur: { line: "ایسی ویڈیوز جو آپ کی پروڈکٹ کو نمایاں کریں۔", name: "یو جی سی اشتہارات اور ویڈیوز", items: ["اشتہارات اور ریلز کے لیے پروڈکٹ ویڈیوز", "اشتہار کے اسکرپٹ اور اسٹوری بورڈ", "کیپشن اور سب ٹائٹلز"] } },
    { id: "ai",
      en: { line: "Let smart workflows handle the repeated work.", name: "AI automation and agents", items: ["Automating repeated business tasks", "Chat assistants and AI agents", "Social media scheduling workflows"] },
      ur: { line: "بار بار کے کام سمارٹ سسٹم کے حوالے کریں۔", name: "اے آئی آٹومیشن اور ایجنٹس", items: ["کاروبار کے بار بار والے کاموں کی آٹومیشن", "چیٹ اسسٹنٹ اور اے آئی ایجنٹ", "سوشل میڈیا شیڈولنگ"] } },
    { id: "web",
      en: { line: "A polished home for your business on every screen.", name: "Websites and apps", items: ["Business websites", "Landing pages for offers", "Mobile-friendly web apps"] },
      ur: { line: "ہر اسکرین پر آپ کے کاروبار کی خوبصورت پہچان۔", name: "ویب سائٹس اور ایپس", items: ["کاروباری ویب سائٹس", "آفرز کے لیے لینڈنگ پیج", "موبائل پر چلنے والی ویب ایپس"] } },
    { id: "write",
      en: { line: "Words and visuals that sound and look like you.", name: "Writing and design", items: ["Books, blogs and articles", "Scripts and motivational speeches", "Social media post designs"] },
      ur: { line: "ایسے الفاظ اور ڈیزائن جو آپ کی پہچان بنیں۔", name: "تحریر اور ڈیزائن", items: ["کتابیں، بلاگز اور مضامین", "اسکرپٹ اور حوصلہ افزا تقاریر", "سوشل میڈیا پوسٹ ڈیزائن"] } }
  ];
  var OTHER = { id: "other", en: { name: "Something else" }, ur: { name: "کچھ اور" } };
  var WHEN = [
    { id: "week", en: "This week", ur: "اسی ہفتے" },
    { id: "month", en: "This month", ur: "اسی مہینے" },
    { id: "flex", en: "I'm flexible", ur: "کوئی جلدی نہیں" }
  ];
  var UR = {
    skip: "مواد پر جائیں", h1a: "آپ کا کاروبار۔", h1b: "آپ کا برانڈ۔", h1c: "اے آئی کی طاقت کے ساتھ۔",
    lead: "آپ کے کاروبار کے لیے اشتہارات، ویڈیوز، آٹومیشن، ویب سائٹس اور تحریر۔ ایک منٹ سے بھی کم میں بتائیں کہ آپ کو کیا چاہیے۔",
    start: "اپنی درخواست بنائیں", view: "خدمات دیکھیں", ideaT: "کوئی خیال ذہن میں ہے؟", ideaD: "ہمیں بتائیں، مل کر اسے شکل دیتے ہیں۔", make: "آپ کیا بنوانا چاہتے ہیں؟", how: "طریقہ کار",
    s1t: "اپنا پیغام بنائیں", s1d: "سروس چنیں اور اپنا خیال بتائیں۔", s2t: "انسٹاگرام پر بھیجیں", s2d: "پیغام کاپی کریں، ہماری چیٹ میں پیسٹ کریں اور بھیج دیں۔",
    s3t: "تفصیلات طے کریں", s3d: "کام شروع ہونے سے پہلے ہم آپ کے ساتھ کام، قیمت اور وقت طے کرتے ہیں۔",
    svcTitle: "خدمات", svcLead: "اپنی ضرورت کی سروس چنیں۔ آپ کوئی خاص کام بھی بتا سکتے ہیں۔", ask: "یہ سروس مانگیں",
    reqTitle: "آپ کی درخواست", reqLead: "یہ فارم بھریں، پیغام خود بن جائے گا۔", qService: "کون سی سروس؟", qBusiness: "آپ کا کاروبار (اختیاری)",
    qNeed: "آپ کو کیا چاہیے؟", qWhen: "کب تک چاہیے؟", qName: "آپ کا نام (اختیاری)", preview: "آپ کا پیغام",
    copy: "پیغام کاپی کریں", openDm: "انسٹاگرام چیٹ کھولیں", privacyShort: "یہ ایپ آپ کی لکھی ہوئی معلومات نہ محفوظ کرتی ہے نہ بھیجتی ہے۔ پیغام آپ خود انسٹاگرام پر بھیجتے ہیں۔",
    conTitle: "رابطہ", conLead: "انسٹاگرام پر پیغام بھیجیں یا ہمارا کام دیکھیں۔", igMsg: "انسٹاگرام پر پیغام بھیجیں", igFollow: "انسٹاگرام پروفائل", yt: "یوٹیوب: اساتذہ کے لیے اے آئی",
    install: "یہ ایپ انسٹال کریں", share: "یہ ایپ شیئر کریں", ios: "آئی فون پر انسٹال کرنے کے لیے یہ صفحہ سفاری میں کھولیں، شیئر دبائیں، پھر Add to Home Screen چنیں۔",
    faq: "عام سوالات", f1q: "قیمت کتنی ہے؟", f1a: "قیمت کام پر منحصر ہے۔ اپنی درخواست بھیجیں، کام شروع ہونے سے پہلے چیٹ میں قیمت طے ہوگی۔",
    f2q: "کیا آپ اے آئی استعمال کرتے ہیں؟", f2a: "جی ہاں۔ ڈی اے اسٹوڈیو کام بنانے کے لیے اے آئی ٹولز استعمال کرتا ہے۔ شائع کرنے سے پہلے حتمی کام کی درستگی ضرور چیک کریں۔",
    f3q: "کیا میری معلومات محفوظ ہیں؟", f3a: "اس ایپ میں نہ سائن اپ ہے، نہ اشتہار، نہ ٹریکنگ، اور یہ آپ کی درخواست محفوظ یا ارسال نہیں کرتی۔ صرف زبان اور رنگ کا انتخاب آپ کے فون میں رہتا ہے۔ پیغام میں کبھی پاس ورڈ یا بینک کی معلومات نہ بھیجیں۔",
    f4q: "کیا انسٹاگرام ضروری ہے؟", f4a: "جی ہاں۔ درخواستیں انسٹاگرام پیغام کے ذریعے بھیجی جاتی ہیں۔",
    tHome: "ہوم", tServices: "خدمات", tRequest: "درخواست", tConnect: "رابطہ"
  };
  var TEXT = {
    en: { ask: "Request this", hello: "Hello Da Studio! I'm sending this from your app.", service: "Service", business: "Business", need: "What I need", when: "Timing", name: "Name",
      copied: "Copied. Now open the chat, paste your message and tap Send.", failed: "Couldn't copy automatically. Press and hold the message to select it, then copy.",
      noService: "Choose a service first.", noNeed: "Write what you need first.", ph: "Example: 3 short videos for my clothing brand's new collection", linkCopied: "App link copied." },
    ur: { ask: UR.ask, hello: "السلام علیکم ڈی اے اسٹوڈیو! میں آپ کی ایپ سے رابطہ کر رہا/رہی ہوں۔", service: "سروس", business: "کاروبار", need: "مجھے چاہیے", when: "وقت", name: "نام",
      copied: "کاپی ہو گیا۔ اب چیٹ کھولیں، پیغام پیسٹ کریں اور بھیج دیں۔", failed: "خود بخود کاپی نہیں ہو سکا۔ پیغام کو دبا کر منتخب کریں اور کاپی کریں۔",
      noService: "پہلے کوئی سروس چنیں۔", noNeed: "پہلے لکھیں کہ آپ کو کیا چاہیے۔", ph: "مثال: میرے کپڑوں کے برانڈ کی نئی کلیکشن کے لیے 3 مختصر ویڈیوز", linkCopied: "ایپ کا لنک کاپی ہو گیا۔" }
  };

  var $ = function (s) { return document.querySelector(s); };
  var root = document.documentElement;
  var store = {
    get: function (k) { try { return localStorage.getItem(k); } catch (e) { return null; } },
    set: function (k, v) { try { localStorage.setItem(k, v); } catch (e) { /* storage blocked */ } }
  };
  var lang = store.get("ds-lang") === "ur" ? "ur" : "en";
  var state = { service: "", when: "" };
  var statusKey = "";
  var EN = {};
  document.querySelectorAll("[data-t]").forEach(function (el) { EN[el.dataset.t] = el.textContent; });

  function el(tag, cls, text) { var n = document.createElement(tag); if (cls) n.className = cls; if (text) n.textContent = text; return n; }
  function art(id) { var i = el("img"); i.src = "img/" + id + ".webp"; i.alt = ""; i.width = 1100; i.height = 825; i.loading = "lazy"; return i; }
  function pick(id) {
    state.service = id; var r = document.getElementById("service-" + id); if (r) r.checked = true;
    $("#fService").removeAttribute("aria-invalid"); setStatus(""); preview();
  }

  function chips(box, group, options, selected) {
    box.textContent = "";
    options.forEach(function (o) {
      var label = el("label"), input = el("input");
      input.type = "radio"; input.name = group; input.value = o.id; input.id = group + "-" + o.id; input.checked = o.id === selected;
      input.addEventListener("change", function () { state[group] = o.id; setStatus(""); $("#fService").removeAttribute("aria-invalid"); preview(); });
      var face = el("span"); if (o.img) face.appendChild(art(o.img)); face.appendChild(el("b", "", o.label));
      label.className = o.img ? "with-art" : ""; label.append(input, face); box.appendChild(label);
    });
  }

  function render() {
    root.lang = lang; root.dir = lang === "ur" ? "rtl" : "ltr";
    document.querySelectorAll("[data-t]").forEach(function (n) {
      var k = n.dataset.t; n.textContent = lang === "ur" && UR[k] ? UR[k] : EN[k];
    });
    $("#lang").textContent = lang === "ur" ? "English" : "اردو";
    $("#lang").lang = lang === "ur" ? "en" : "ur";
    $("#need").placeholder = TEXT[lang].ph;

    var tiles = $("#tiles"), list = $("#serviceList"); tiles.textContent = ""; list.textContent = "";
    SERVICES.forEach(function (s) {
      var a = el("a", "work"), cap = el("div"); a.href = "#request";
      cap.append(el("h3", "", s[lang].name), el("p", "", s[lang].line)); a.append(art(s.id), cap);
      a.addEventListener("click", function () { pick(s.id); }); tiles.appendChild(a);
      var card = el("article", "service"), body = el("div", "body"), ul = el("ul"), btn = el("a", "btn primary", TEXT[lang].ask);
      s[lang].items.forEach(function (i) { ul.appendChild(el("li", "", i)); });
      btn.href = "#request"; btn.addEventListener("click", function () { pick(s.id); });
      body.append(el("h2", "", s[lang].name), el("p", "", s[lang].line), ul, btn); card.append(art(s.id), body); list.appendChild(card);
    });
    chips($("#serviceChips"), "service", SERVICES.concat(OTHER).map(function (s) { return { id: s.id, label: s[lang].name, img: s.id === "other" ? "" : s.id }; }), state.service);
    chips($("#whenChips"), "when", WHEN.map(function (w) { return { id: w.id, label: w[lang] }; }), state.when);
    preview(); setStatus(statusKey);
  }

  function message() {
    var t = TEXT[lang], lines = [t.hello, ""];
    var svc = SERVICES.concat(OTHER).filter(function (s) { return s.id === state.service; })[0];
    var when = WHEN.filter(function (w) { return w.id === state.when; })[0];
    function add(k, v) { if (v) lines.push(t[k] + ": " + v); }
    add("service", svc && svc[lang].name);
    add("business", $("#business").value.trim());
    add("need", $("#need").value.trim());
    add("when", when && when[lang]);
    add("name", $("#name").value.trim());
    return lines.join("\n").trim();
  }
  function preview() { $("#message").textContent = message(); $("#count").textContent = $("#need").value.length + " / 600"; }
  function setStatus(k) { statusKey = k; $("#status").textContent = k ? TEXT[lang][k] : ""; }

  function legacyCopy(text) {
    var box = el("textarea"); box.value = text; box.setAttribute("readonly", ""); box.style.position = "fixed"; box.style.opacity = "0";
    document.body.appendChild(box); box.select(); box.setSelectionRange(0, text.length);
    var ok = false; try { ok = document.execCommand("copy"); } catch (e) { ok = false; }
    box.remove(); return ok;
  }
  function copyText(text, done) {
    var fallback = function () { done(legacyCopy(text)); };
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(text).then(function () { done(true); }, fallback);
    else fallback();
  }

  $("#copy").addEventListener("click", function () {
    $("#need").removeAttribute("aria-invalid"); $("#fService").removeAttribute("aria-invalid");
    if (!state.service) { setStatus("noService"); var first = $("#serviceChips input"); $("#fService").setAttribute("aria-invalid", "true"); first.focus(); return; }
    if (!$("#need").value.trim()) { setStatus("noNeed"); $("#need").setAttribute("aria-invalid", "true"); $("#need").focus(); return; }
    copyText(message(), function (ok) { setStatus(ok ? "copied" : "failed"); });
  });
  ["business", "need", "name"].forEach(function (id) {
    $("#" + id).addEventListener("input", function () { setStatus(""); this.removeAttribute("aria-invalid"); preview(); });
  });
  $("#form").addEventListener("submit", function (e) { e.preventDefault(); });
  $("#lang").addEventListener("click", function () { lang = lang === "ur" ? "en" : "ur"; store.set("ds-lang", lang); render(); });

  if (store.get("ds-theme") === "light") root.dataset.mode = "light";
  $("#theme").addEventListener("click", function () {
    var next = root.dataset.mode === "light" ? "dark" : "light";
    root.dataset.mode = next; store.set("ds-theme", next);
  });

  var VIEWS = ["home", "services", "request", "connect"];
  function route(move) {
    var v = location.hash.slice(1); if (VIEWS.indexOf(v) < 0) v = "home";
    VIEWS.forEach(function (n) { $("#view-" + n).hidden = n !== v; });
    document.querySelectorAll("[data-tab]").forEach(function (a) {
      if (a.dataset.tab === v) a.setAttribute("aria-current", "page"); else a.removeAttribute("aria-current");
    });
    if (move) { window.scrollTo(0, 0); $("#main").focus({ preventScroll: true }); }
  }
  window.addEventListener("hashchange", function () { route(true); });
  $("[data-skip]").addEventListener("click", function (e) { e.preventDefault(); $("#main").focus(); });

  // Install and share features exist only in the self-hosted build.
  if (document.querySelector('meta[name="ds-hosted"]')) {
    if ("serviceWorker" in navigator) navigator.serviceWorker.register("sw.js").catch(function () {});
    var prompt = null;
    window.addEventListener("beforeinstallprompt", function (e) { e.preventDefault(); prompt = e; $("#install").hidden = false; });
    $("#install").addEventListener("click", function () { if (prompt) { prompt.prompt(); prompt = null; $("#install").hidden = true; } });
    $("#share").hidden = false;
    $("#share").addEventListener("click", function () {
      var url = location.origin + location.pathname;
      if (navigator.share) navigator.share({ title: "Da Studio", url: url }).catch(function () {});
      else copyText(url, function (ok) { if (ok) $("#share").textContent = TEXT[lang].linkCopied; });
    });
    if (/iphone|ipad|ipod/i.test(navigator.userAgent) && !navigator.standalone) $("#iosHint").hidden = false;
  }

  render(); route(false);
})();
