(function () {
  "use strict";

  /* Products mirror the COBOL backend: same 18 items, prices (pesos) and starting stock (s). */
  var CATS = [
    ["pain", "Pain and fever", "For headache, body pain, cramps and fever."],
    ["cold", "Cold and flu", "For stuffy nose, sneezing, body aches and fever from colds."],
    ["allergy", "Allergy", "For itching, hives, watery eyes and allergic rhinitis."],
    ["cough", "Cough and phlegm", "Syrups for dry cough and cough with phlegm."],
    ["stomach", "Stomach", "For loose bowel movement."]
  ];
  var P = [
    { id: 1, c: "pain", f: "tab", n: "Biogesic 500 mg", p: 9, s: 50,
      u: "Paracetamol for fever, headache, toothache and mild body pain.",
      d: "1 tablet every 4 to 6 hours as needed, up to 8 tablets a day. Adults and children 12 and over.",
      img: "https://assetsprod.unilab.com.ph/uploads/Common/ProductShot/BIOGESIC/biogesic_100_tablets__156168_-_100s.webp" },
    { id: 5, c: "pain", f: "cap", n: "Alaxan", p: 10, s: 30,
      u: "Ibuprofen and paracetamol for muscle pain, joint pain, backache and menstrual cramps.",
      d: "1 capsule every 6 hours, up to 4 capsules a day. Take with food. Adults only.",
      w: "Not for people with stomach ulcers.",
      img: "https://assetsprod.unilab.com.ph/uploads/Common/ProductShot/Alaxan/alaxan__xtra_20_caplets_181210_-_20s_03.webp" },
    { id: 6, c: "pain", f: "tab", n: "Ponstan", p: 15, s: 20,
      u: "Mefenamic acid for headache, toothache, menstrual cramps and other mild to moderate pain.",
      d: "1 tablet (500 mg) up to 3 times a day after meals, for no more than 7 days. Adults only.",
      w: "Take with food.",
      img: "images/medicines/ponstan.svg" },
    { id: 7, c: "pain", f: "tab", n: "Gardan", p: 35, s: 20,
      u: "Pain reliever for headache, toothache, menstrual cramps and muscle pain.",
      d: "1 tablet every 8 hours after meals, up to 3 tablets a day, for no more than 7 days. Adults only.",
      w: "Take with food.",
      img: "images/medicines/gardan.svg" },
    { id: 12, c: "pain", f: "tab", n: "Saridon", p: 12, s: 25,
      u: "Paracetamol, propyphenazone and caffeine for headache and migraine-type pain.",
      d: "1 tablet up to 3 times a day. Adults and children 12 and over.",
      w: "Contains caffeine.",
      img: "images/medicines/saridon.svg" },
    { id: 17, c: "pain", f: "syr", n: "Paracetamol syrup 60 ml", p: 100, s: 15,
      u: "For fever and mild pain in children.",
      d: "Every 4 to 6 hours, up to 4 doses a day. Ages 2 to 5: 5 ml. Ages 6 to 12: 10 ml. Under 2 years: ask a doctor.",
      img: "images/medicines/paracetamol-syrup.svg" },
    { id: 2, c: "cold", f: "tab", n: "Bioflu", p: 10, s: 40,
      u: "For fever, body aches, stuffy nose and runny nose from colds and flu.",
      d: "1 tablet every 6 hours, up to 4 tablets a day. Adults and children 12 and over.",
      w: "May cause drowsiness.",
      img: "https://assetsprod.unilab.com.ph/uploads/Common/ProductShot/BIOFLU/bioflu_tablet_10_tablets_152676_-_10s.webp" },
    { id: 3, c: "cold", f: "tab", n: "Neozep", p: 9, s: 35,
      u: "For headache, sneezing, runny nose and stuffy nose from the common cold.",
      d: "1 tablet every 6 hours, up to 4 tablets a day. Adults and children 12 and over.",
      w: "May cause drowsiness.",
      img: "https://assetsprod.unilab.com.ph/uploads/Common/ProductShot/PDP_NEOZEP_Z%2B_FR_500S_072026_Ma._Carmen_Paz_Abrah.webp" },
    { id: 4, c: "cold", f: "tab", n: "Decolgen", p: 9, s: 35,
      u: "For nasal congestion, headache, body ache and fever from colds.",
      d: "1 tablet every 6 hours, up to 4 tablets a day. Adults and children 12 and over.",
      w: "May cause drowsiness.",
      img: "https://assetsprod.unilab.com.ph/uploads/Common/ProductShot/PDP_DECOLGEN_FORTE_100s_072026_Ma._Carmen_Paz_Abrah.webp" },
    { id: 11, c: "cold", f: "tab", n: "Symdex", p: 5, s: 30,
      u: "For common cold symptoms such as sneezing, runny nose and nasal congestion.",
      d: "1 tablet every 6 hours, up to 4 tablets a day. Adults and children 12 and over.",
      w: "May cause drowsiness.",
      img: "images/medicines/symdex.svg" },
    { id: 9, c: "allergy", f: "tab", n: "Cetirizine 10 mg", p: 6, s: 40,
      u: "Antihistamine for allergic rhinitis, itchy or watery eyes, hives and skin allergy.",
      d: "1 tablet once a day, preferably at night. Adults and children 12 and over.",
      w: "May cause drowsiness.",
      img: "images/medicines/cetirizine-10mg.svg" },
    { id: 10, c: "allergy", f: "tab", n: "Loratadine 10 mg", p: 8, s: 40,
      u: "Antihistamine for sneezing, runny nose, itchy eyes and hives. Less likely to cause drowsiness.",
      d: "1 tablet once a day. Adults and children 12 and over.",
      img: "images/medicines/loratadine-10mg.svg" },
    { id: 18, c: "allergy", f: "syr", n: "Cetirizine syrup 60 ml", p: 120, s: 15,
      u: "Allergy relief for children: runny nose, sneezing, itchy eyes and hives.",
      d: "Once a day. Ages 2 to 5: 2.5 ml. Ages 6 to 11: 5 ml. Under 2 years: ask a doctor.",
      w: "May cause drowsiness.",
      img: "images/medicines/cetirizine-syrup.svg" },
    { id: 13, c: "cough", f: "syr", n: "Ascof syrup 120 ml", p: 160, s: 15,
      u: "Lagundi-based syrup for cough and mild asthma symptoms.",
      d: "3 times a day. Adults: 10 ml. Ages 6 to 12: 5 ml. Ages 2 to 5: 2.5 ml. Check the strength on the bottle.",
      img: "images/medicines/ascof.svg" },
    { id: 14, c: "cough", f: "syr", n: "Solmux syrup 60 ml", p: 140, s: 15,
      u: "Carbocisteine that thins and loosens phlegm in cough with phlegm.",
      d: "3 times a day. Ages 2 to 5: 5 ml. Ages 6 to 12: 10 ml. Check the strength on the bottle.",
      img: "images/medicines/solmux.svg" },
    { id: 15, c: "cough", f: "syr", n: "Lagundi syrup 120 ml", p: 150, s: 15,
      u: "Herbal syrup for cough, colds and mild asthma symptoms.",
      d: "3 times a day. Adults: 10 ml. Ages 6 to 12: 5 ml. Ages 2 to 5: 2.5 ml.",
      img: "images/medicines/lagundi-syrup.svg" },
    { id: 16, c: "cough", f: "syr", n: "Ambroxol syrup 60 ml", p: 90, s: 15,
      u: "Loosens thick phlegm so it is easier to cough up.",
      d: "Adults: 10 ml 3 times a day. Ages 6 to 12: 5 ml 2 to 3 times a day. Ages 2 to 5: 2.5 ml 3 times a day.",
      img: "images/medicines/ambroxol-syrup.svg" },
    { id: 8, c: "stomach", f: "cap", n: "Diatabs", p: 9, s: 30,
      u: "Loperamide for sudden loose bowel movement (diarrhea) in adults.",
      d: "2 capsules at first, then 1 after each loose stool, up to 8 capsules a day. Not for children under 12.",
      w: "Drink plenty of fluids. See a doctor right away if there is fever or blood in the stool.",
      img: "https://assetsprod.unilab.com.ph/uploads/Common/ProductShot/Diatabs_4s_Supermarket_Pack_Maria_Samantha_Padua.webp" }
  ];

  var ICONS = {
    tab: '<circle cx="24" cy="24" r="15" fill="#fff" stroke="currentColor" stroke-width="2.5"/><path d="M10 24h28" stroke="currentColor" stroke-width="2.5"/>',
    cap: '<g transform="rotate(-35 24 24)"><rect x="5" y="15" width="38" height="18" rx="9" fill="#fff" stroke="currentColor" stroke-width="2.5"/><path d="M24 15h-10a9 9 0 0 0 0 18h10z" fill="currentColor"/></g>',
    syr: '<rect x="14" y="19" width="20" height="23" rx="3" fill="#fff" stroke="currentColor" stroke-width="2.5"/><rect x="18" y="8" width="12" height="8" rx="2" fill="currentColor"/><path d="M20 14h8v5h-8z" fill="currentColor"/><path d="M14 29h20" stroke="currentColor" stroke-width="2.5"/>'
  };

  var KEY = "pill-good-pharmacy-v1";
  var st = { stock: {}, sold: 0, basket: {}, cat: "all", q: "" };
  var $ = function (id) { return document.getElementById(id); };
  var byId = {};
  P.forEach(function (p) { byId[p.id] = p; });

  function money(v) {
    return "\u20B1" + v.toLocaleString("en-PH", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  }
  function unit(p) { return p.f === "syr" ? "per bottle" : "per piece"; }
  function save() {
    try { localStorage.setItem(KEY, JSON.stringify({ stock: st.stock, sold: st.sold })); } catch (e) {}
  }
  function load() {
    try {
      var s = JSON.parse(localStorage.getItem(KEY));
      if (s && s.stock) { st.stock = s.stock; st.sold = Number(s.sold) || 0; }
    } catch (e) {}
    P.forEach(function (p) {
      if (typeof st.stock[p.id] !== "number" || st.stock[p.id] < 0) st.stock[p.id] = p.s;
    });
  }

  var timer;
  function say(msg) {
    var t = $("status");
    t.textContent = msg;
    t.classList.add("on");
    clearTimeout(timer);
    timer = setTimeout(function () { t.classList.remove("on"); }, 2600);
  }

  /* ---------- category bar ---------- */
  function renderCats() {
    var html = '<button type="button" data-cat="all" aria-pressed="' + (st.cat === "all") + '">All<span>' + P.length + "</span></button>";
    CATS.forEach(function (c) {
      var n = P.filter(function (p) { return p.c === c[0]; }).length;
      html += '<button type="button" data-cat="' + c[0] + '" aria-pressed="' + (st.cat === c[0]) + '">' + c[1] + "<span>" + n + "</span></button>";
    });
    $("cats").innerHTML = html;
  }

  /* ---------- product list ---------- */
  function itemHtml(p) {
    var left = st.stock[p.id];
    var inB = st.basket[p.id] || 0;
    var stock = left === 0 ? '<span class="stock out">Sold out</span>'
      : '<span class="stock' + (left <= 5 ? " low" : "") + '">' + left + " in stock</span>";
    var note = (p.w ? p.w + " " : "") + "If symptoms persist, consult your doctor.";
    return '<article class="item">' +
      '<div class="ico' + (p.img ? " has-image" : "") + '">' +
      (p.img ? '<img src="' + p.img + '" alt="' + p.n + ' package" loading="lazy">' : "") +
      '<svg viewBox="0 0 48 48" aria-hidden="true">' + ICONS[p.f] + "</svg></div>" +
      "<div><h4>" + p.n + '</h4><p class="use">' + p.u + "</p>" +
      '<p class="dose"><b>Recommended dose</b> ' + p.d + "</p>" +
      '<p class="note">' + note + "</p></div>" +
      '<div class="buy"><span class="price">' + money(p.p) + '</span><span class="unit">' + unit(p) + "</span>" + stock +
      '<button type="button" class="btn" data-add="' + p.id + '"' + (left === 0 ? " disabled" : "") + ">" +
      (left === 0 ? "Sold out" : inB ? "Add another (" + inB + ")" : "Add to basket") + "</button></div></article>";
  }

  function renderList() {
    var q = st.q.trim().toLowerCase();
    var html = "", shown = 0;
    CATS.forEach(function (c) {
      if (st.cat !== "all" && st.cat !== c[0]) return;
      var items = P.filter(function (p) {
        return p.c === c[0] && (!q || (p.n + " " + p.u).toLowerCase().indexOf(q) > -1);
      });
      if (!items.length) return;
      shown += items.length;
      html += '<div class="group"><h3>' + c[1] + "</h3><p>" + c[2] + "</p>" + items.map(itemHtml).join("") + "</div>";
    });
    if (!shown) html = '<p class="none" id="none"></p>';
    $("list").innerHTML = html;
    Array.prototype.forEach.call($("list").querySelectorAll(".ico img"), function (img) {
      img.addEventListener("error", function () {
        img.parentNode.classList.remove("has-image");
        img.remove();
      }, { once: true });
    });
    if (!shown) $("none").textContent = q ? "No medicine matches \u201C" + st.q.trim() + "\u201D. Try a brand name or a symptom such as cough." : "Nothing in this category.";
    var cur = CATS.filter(function (c) { return c[0] === st.cat; })[0];
    $("shelf-title").textContent = cur ? cur[1] : "All medicines";
  }

  /* ---------- basket ---------- */
  function renderBasket() {
    var ids = Object.keys(st.basket), n = 0, total = 0, html = "";
    ids.forEach(function (id) {
      var p = byId[id], q = st.basket[id];
      n += q; total += q * p.p;
      html += '<div class="line"><div class="line-top"><span>' + p.n + "</span><span>" + money(q * p.p) + "</span></div>" +
        '<div class="line-sub"><span>' + money(p.p) + " " + unit(p) + "</span><span>" +
        '<span class="step"><button type="button" data-dec="' + id + '" aria-label="Fewer ' + p.n + '">\u2212</button><span>' + q +
        '</span><button type="button" data-inc="' + id + '" aria-label="More ' + p.n + '">+</button></span>' +
        '<button type="button" class="rm" data-rm="' + id + '">Remove</button></span></div></div>';
    });
    $("lines").innerHTML = html || '<p class="empty">Your basket is empty.</p>';
    $("count").textContent = n;
    $("total").textContent = money(total);
    $("order").disabled = !n;
    $("bar-n").textContent = "Basket (" + n + ")";
    $("bar-t").textContent = money(total);
  }

  function renderAll() {
    $("sold").textContent = st.sold;
    renderCats(); renderList(); renderBasket();
  }

  function addOne(id) {
    var p = byId[id], have = st.basket[id] || 0;
    if (have + 1 > st.stock[id]) { say("Only " + st.stock[id] + " of " + p.n + " in stock."); return; }
    st.basket[id] = have + 1;
    renderList(); renderBasket();
  }

  function placeOrder() {
    var ids = Object.keys(st.basket);
    if (!ids.length) return;
    for (var i = 0; i < ids.length; i++) {
      if (st.basket[ids[i]] > st.stock[ids[i]]) {
        st.basket[ids[i]] = st.stock[ids[i]];
        if (!st.basket[ids[i]]) delete st.basket[ids[i]];
        renderAll();
        say("Stock changed. Your basket was updated. Check it and try again.");
        return;
      }
    }
    var rows = "", total = 0;
    ids.forEach(function (id) {
      var p = byId[id], q = st.basket[id];
      st.stock[id] -= q; st.sold += q; total += q * p.p;
      rows += '<div class="r-row"><span>' + p.n + " \u00D7 " + q + "<small>" + money(p.p) + " " + unit(p) +
        " \u00B7 " + st.stock[id] + " left in stock</small></span><span>" + money(q * p.p) + "</span></div>";
    });
    st.basket = {};
    save();
    $("r-body").innerHTML = rows + '<div class="r-total"><span>Total</span><span>' + money(total) + "</span></div>";
    renderAll();
    var d = $("receipt");
    if (d.showModal) d.showModal(); else say("Order accepted. Total " + money(total));
  }

  /* ---------- events ---------- */
  document.addEventListener("click", function (e) {
    var t = e.target.closest("button");
    if (!t) return;
    if (t.dataset.add) addOne(t.dataset.add);
    else if (t.dataset.inc) addOne(t.dataset.inc);
    else if (t.dataset.dec) {
      var id = t.dataset.dec;
      st.basket[id] = (st.basket[id] || 0) - 1;
      if (st.basket[id] <= 0) delete st.basket[id];
      renderList(); renderBasket();
    } else if (t.dataset.rm) { delete st.basket[t.dataset.rm]; renderList(); renderBasket(); }
    else if (t.dataset.cat) { st.cat = t.dataset.cat; renderCats(); renderList(); }
  });
  $("order").addEventListener("click", placeOrder);
  $("q").addEventListener("input", function (e) { st.q = e.target.value; renderList(); });
  $("reset").addEventListener("click", function () {
    P.forEach(function (p) { st.stock[p.id] = p.s; });
    st.sold = 0; st.basket = {};
    save(); renderAll();
    say("Stock reset to the starting amounts.");
  });

  load();
  renderAll();
})();
