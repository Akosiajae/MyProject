(function () {
  "use strict";

  /* Products mirror the COBOL backend: the same 18 items, prices (pesos) and starting stock. */
  var CATS = [
    ["processors", "Processors", "Desktop CPUs for everyday use, gaming and productivity."],
    ["motherboards", "Motherboards", "Boards for current AMD AM4 and AM5 builds."],
    ["graphics", "Graphics cards", "Dedicated GPUs for gaming, creative work and rendering."],
    ["memory", "Memory", "Matched RAM kits for desktop systems."],
    ["storage", "Storage", "Fast NVMe and dependable SATA solid-state drives."],
    ["power", "Power supplies", "Reliable power for a range of PC builds."],
    ["cooling", "Cooling", "Keep your processor running at a comfortable temperature."],
    ["cases", "Cases and fans", "Build-ready cases and airflow upgrades."],
    ["displays", "Displays", "High-resolution screens for work and play."]
  ];
  var P = [
    { id: 1, c: "processors", f: "chip", n: "AMD Ryzen 5 5600", p: 6990, s: 20,
      u: "6-core, 12-thread desktop processor for gaming and everyday productivity.",
      d: "AM4 socket · 3.5 GHz base · 4.4 GHz boost · 65 W TDP",
      w: "Requires an AM4 motherboard. Discrete graphics card required." },
    { id: 2, c: "processors", f: "chip", n: "AMD Ryzen 7 7800X3D", p: 21990, s: 12,
      u: "8-core, 16-thread gaming processor with 3D V-Cache technology.",
      d: "AM5 socket · 4.2 GHz base · 5.0 GHz boost · 120 W TDP",
      w: "Requires an AM5 motherboard and a separate graphics card." },
    { id: 3, c: "processors", f: "chip", n: "Intel Core i5-14400F", p: 10990, s: 15,
      u: "10-core desktop processor for responsive gaming and multitasking.",
      d: "LGA1700 socket · up to 4.7 GHz · 65 W base power",
      w: "Requires an LGA1700 motherboard. F-series CPUs need a discrete graphics card." },
    { id: 4, c: "motherboards", f: "board", n: "B550M Micro-ATX Motherboard", p: 5490, s: 14,
      u: "Compact AM4 motherboard with PCIe 4.0 support and M.2 storage.",
      d: "AMD B550 chipset · AM4 socket · DDR4 · Micro-ATX",
      w: "Check CPU support and BIOS version before purchase." },
    { id: 5, c: "motherboards", f: "board", n: "B650 ATX Motherboard", p: 9990, s: 10,
      u: "AM5 motherboard with DDR5 memory and high-speed storage support.",
      d: "AMD B650 chipset · AM5 socket · DDR5 · ATX",
      w: "Supports AM5 processors only; memory is not included." },
    { id: 6, c: "graphics", f: "gpu", n: "GeForce RTX 4060 8GB", p: 19990, s: 10,
      u: "Efficient graphics card for 1080p gaming and GPU-accelerated apps.",
      d: "8 GB GDDR6 · PCIe 4.0 · 1 × 8-pin power connector",
      w: "Check case clearance and power-supply requirements for the exact model." },
    { id: 7, c: "graphics", f: "gpu", n: "Radeon RX 7800 XT 16GB", p: 29990, s: 6,
      u: "High-performance graphics card for detailed 1440p gaming.",
      d: "16 GB GDDR6 · PCIe 4.0 · 2 × 8-pin power connectors",
      w: "Check case clearance and power-supply requirements for the exact model." },
    { id: 8, c: "memory", f: "ram", n: "16GB DDR4 Kit (2 × 8GB)", p: 2490, s: 25,
      u: "Matched dual-channel memory kit for DDR4 desktop motherboards.",
      d: "16 GB total · DDR4 · 2 × 8 GB · 3200 MT/s",
      w: "Confirm your motherboard supports DDR4; DDR4 and DDR5 are not interchangeable." },
    { id: 9, c: "memory", f: "ram", n: "32GB DDR5 Kit (2 × 16GB)", p: 4990, s: 18,
      u: "Matched dual-channel memory kit for DDR5 desktop motherboards.",
      d: "32 GB total · DDR5 · 2 × 16 GB · 6000 MT/s",
      w: "Confirm your motherboard supports DDR5; DDR4 and DDR5 are not interchangeable." },
    { id: 10, c: "storage", f: "drive", n: "1TB NVMe SSD", p: 3790, s: 22,
      u: "Fast solid-state storage for your operating system, games and files.",
      d: "1 TB · M.2 2280 · PCIe 4.0 ×4 · NVMe",
      w: "Check that your motherboard has a compatible M.2 slot." },
    { id: 11, c: "storage", f: "drive", n: "1TB SATA SSD", p: 3190, s: 16,
      u: "2.5-inch solid-state drive for quick upgrades and extra storage.",
      d: "1 TB · 2.5-inch form factor · SATA III",
      w: "Requires a SATA data cable and an available SATA power connector." },
    { id: 12, c: "power", f: "power", n: "650W 80+ Bronze Power Supply", p: 3990, s: 12,
      u: "650-watt power supply for mainstream gaming and desktop builds.",
      d: "650 W · 80 PLUS Bronze efficiency · ATX",
      w: "Check the connector and wattage requirements of your graphics card." },
    { id: 13, c: "power", f: "power", n: "850W 80+ Gold Power Supply", p: 6990, s: 8,
      u: "High-capacity power supply for performance-focused PC builds.",
      d: "850 W · 80 PLUS Gold efficiency · ATX",
      w: "Check your case size and graphics-card power connectors." },
    { id: 14, c: "cooling", f: "cooling", n: "Tower Air CPU Cooler", p: 1890, s: 15,
      u: "Tower-style air cooler for quieter processor temperatures.",
      d: "120 mm fan · PWM · Includes thermal paste",
      w: "Verify socket compatibility and cooler height against your case." },
    { id: 15, c: "cooling", f: "cooling", n: "240mm AIO Liquid Cooler", p: 4990, s: 7,
      u: "All-in-one liquid CPU cooler with a dual-fan radiator.",
      d: "240 mm radiator · 2 × 120 mm fans · PWM",
      w: "Verify CPU socket support and radiator clearance in your case." },
    { id: 16, c: "cases", f: "case", n: "Airflow ATX Mid-Tower Case", p: 3490, s: 10,
      u: "Mid-tower chassis with mesh airflow and room for a full-size build.",
      d: "ATX / Micro-ATX / Mini-ITX · Mesh front · 2 fans included",
      w: "Check graphics-card length, cooler height and radiator clearance." },
    { id: 17, c: "displays", f: "display", n: "27-inch 1440p IPS Monitor", p: 14990, s: 5,
      u: "Sharp 27-inch display for immersive gaming and productive work.",
      d: "2560 × 1440 · IPS · 165 Hz · Adaptive sync",
      w: "Use a compatible DisplayPort or HDMI connection for the refresh rate you want." },
    { id: 18, c: "cases", f: "fan", n: "120mm Case Fan 3-Pack", p: 890, s: 24,
      u: "Three case fans to improve airflow through your desktop build.",
      d: "3 × 120 mm · 4-pin PWM · Black",
      w: "Check available fan mounts and motherboard fan headers." }
  ];

  var IMAGE_SOURCES = [
    { url: "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/ba/%D0%92%D1%8B%D0%B1%D0%B8%D1%80%D0%B0%D0%B5%D0%BC_%D0%BB%D1%83%D1%87%D1%88%D0%B8%D0%B9_Ryzen_%D0%A2%D0%B5%D1%81%D1%82_%D0%BF%D1%80%D0%BE%D1%86%D0%B5%D1%81%D1%81%D0%BE%D1%80%D0%BE%D0%B2_%D0%BD%D0%B0_AM4_%D0%B8_AM5-00.03.27.200_%28%D0%9C%D0%BE%D0%B9_%D0%9A%D0%BE%D0%BC%D0%BF%D1%8C%D1%8E%D1%82%D0%B5%D1%80%29.png/500px-%D0%92%D1%8B%D0%B1%D0%B8%D1%80%D0%B0%D0%B5%D0%BC_%D0%BB%D1%83%D1%87%D1%88%D0%B8%D0%B9_Ryzen_%D0%A2%D0%B5%D1%81%D1%82_%D0%BF%D1%80%D0%BE%D1%86%D0%B5%D1%81%D1%81%D0%BE%D1%80%D0%BE%D0%B2_%D0%BD%D0%B0_AM4_%D0%B8_AM5-00.03.27.200_%28%D0%9C%D0%BE%D0%B9_%D0%9A%D0%BE%D0%BC%D0%BF%D1%8C%D1%8E%D1%82%D0%B5%D1%80%29.png", source: "https://commons.wikimedia.org/w/index.php?curid=151021509", creator: "Мой Компьютер", license: "CC BY 3.0", licenseUrl: "https://creativecommons.org/licenses/by/3.0/" },
    { url: "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/bc/Ryzen_7_7800_X3D%2C_unlocked.jpg/500px-Ryzen_7_7800_X3D%2C_unlocked.jpg", source: "https://commons.wikimedia.org/w/index.php?curid=153956208", creator: "Thomas Vogt", license: "CC BY 2.0", licenseUrl: "https://creativecommons.org/licenses/by/2.0/" },
    { url: "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d1/Intel_CPU_Core_i7_12700K_Alder_Lake_top.jpg/500px-Intel_CPU_Core_i7_12700K_Alder_Lake_top.jpg", source: "https://commons.wikimedia.org/w/index.php?curid=123067190", creator: "Eric Gaba", license: "CC BY-SA 4.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/" },
    { url: "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3b/Gigabyte_B550_UD_AC-Y1_-_Front.png/500px-Gigabyte_B550_UD_AC-Y1_-_Front.png", source: "https://commons.wikimedia.org/w/index.php?curid=186656871", creator: "Nicolasfoster", license: "CC0 1.0", licenseUrl: "https://creativecommons.org/publicdomain/zero/1.0/deed.en/" },
    { url: "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6e/Dell_PowerEdge_500SC_ATX_motherboard_front.jpg/500px-Dell_PowerEdge_500SC_ATX_motherboard_front.jpg", source: "https://commons.wikimedia.org/w/index.php?curid=125127755", creator: "RichardG867", license: "CC BY-SA 4.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/" },
    { url: "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c3/Video_%C3%BCber_die_GeForce_RTX_4060_%28%E6%9E%81%E5%AE%A2%E6%B9%BEGeekerwan%29_25.png/500px-Video_%C3%BCber_die_GeForce_RTX_4060_%28%E6%9E%81%E5%AE%A2%E6%B9%BEGeekerwan%29_25.png", source: "https://commons.wikimedia.org/w/index.php?curid=147538911", creator: "极客湾Geekerwan", license: "CC BY 3.0", licenseUrl: "https://creativecommons.org/licenses/by/3.0/" },
    { url: "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9b/Gigabyte_GV-R80X256V_20060706.jpg/500px-Gigabyte_GV-R80X256V_20060706.jpg", source: "https://commons.wikimedia.org/w/index.php?curid=48887009", creator: "Swaaye", license: "CC BY-SA 3.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/" },
    { url: "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/85/16_GiB-DDR4-RAM-Riegel_RAM019FIX_Small_Crop_90_PCNT.png/500px-16_GiB-DDR4-RAM-Riegel_RAM019FIX_Small_Crop_90_PCNT.png", source: "https://commons.wikimedia.org/w/index.php?curid=107866675", creator: "PantheraLeo1359531", license: "CC BY 4.0", licenseUrl: "https://creativecommons.org/licenses/by/4.0/" },
    { url: "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c7/Micron_MTC40F204681RC48BA1R_20240407_076.jpg/500px-Micron_MTC40F204681RC48BA1R_20240407_076.jpg", source: "https://commons.wikimedia.org/w/index.php?curid=147172515", creator: "PantheraLeo1359531", license: "CC BY 4.0", licenseUrl: "https://creativecommons.org/licenses/by/4.0/" },
    { url: "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/46/SAMSUNG_M.2_NVMe_SSD_990_PRO_4TB.jpg/500px-SAMSUNG_M.2_NVMe_SSD_990_PRO_4TB.jpg", source: "https://commons.wikimedia.org/w/index.php?curid=156884985", creator: "Dinkun Chen", license: "CC BY-SA 4.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/" },
    { url: "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6f/Super_Talent_2.5in_SATA_SSD_SAM64GM25S.jpg/500px-Super_Talent_2.5in_SATA_SSD_SAM64GM25S.jpg", source: "https://commons.wikimedia.org/w/index.php?curid=30202520", creator: "Qurren", license: "CC BY-SA 3.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/" },
    { url: "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/af/ATX_Computer_power_supply_unit.jpg/500px-ATX_Computer_power_supply_unit.jpg", source: "https://commons.wikimedia.org/w/index.php?curid=106899544", creator: "Dmitry Makeev", license: "CC BY-SA 4.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/" },
    { url: "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/83/PC-PSU-PS2-1HE.JPG/500px-PC-PSU-PS2-1HE.JPG", source: "https://commons.wikimedia.org/w/index.php?curid=20317292", creator: "Hans Haase", license: "CC BY-SA 3.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/" },
    { url: "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c9/Alpenf%C3%B6hn_Nordwand_%E2%80%93_CPU_tower_cooler-front_oblique_PNr%C2%B00303.jpg/500px-Alpenf%C3%B6hn_Nordwand_%E2%80%93_CPU_tower_cooler-front_oblique_PNr%C2%B00303.jpg", source: "https://commons.wikimedia.org/w/index.php?curid=19623970", creator: "D-Kuru", license: "CC BY-SA 3.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/" },
    { url: "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/79/H115i_liquid_cooler.jpg/500px-H115i_liquid_cooler.jpg", source: "https://commons.wikimedia.org/w/index.php?curid=73413936", creator: "BrandonXLF", license: "CC BY-SA 4.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/" },
    { url: "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2a/ATX_computer_case_-_left_-_2018-05-18.jpg/500px-ATX_computer_case_-_left_-_2018-05-18.jpg", source: "https://commons.wikimedia.org/w/index.php?curid=72230760", creator: "Bretwa", license: "CC BY-SA 4.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/" },
    { url: "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/08/Gaming-Monitor_ausgestellt_20190202_185511_Kopie.jpg/500px-Gaming-Monitor_ausgestellt_20190202_185511_Kopie.jpg", source: "https://commons.wikimedia.org/w/index.php?curid=166438975", creator: "PantheraLeo1359531", license: "CC BY 4.0", licenseUrl: "https://creativecommons.org/licenses/by/4.0/" },
    { url: "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/36/Computer_fan_comparison_%28Sharkoon_250mm_vs_Titan_30mm%29_%28cropped%29.jpg/500px-Computer_fan_comparison_%28Sharkoon_250mm_vs_Titan_30mm%29_%28cropped%29.jpg", source: "https://commons.wikimedia.org/w/index.php?curid=81981221", creator: "MrBurns", license: "CC BY-SA 3.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/" }
  ];

  var KEY = "pc-parts-shop-v1";
  var st = { stock: {}, sold: 0, basket: {}, cat: "all", q: "" };
  var $ = function (id) { return document.getElementById(id); };
  var byId = {};
  P.forEach(function (p) { byId[p.id] = p; });

  function money(v) {
    return "\u20B1" + v.toLocaleString("en-PH", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  }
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

  function renderCats() {
    var html = '<button type="button" data-cat="all" aria-pressed="' + (st.cat === "all") + '">All<span>' + P.length + "</span></button>";
    CATS.forEach(function (c) {
      var n = P.filter(function (p) { return p.c === c[0]; }).length;
      html += '<button type="button" data-cat="' + c[0] + '" aria-pressed="' + (st.cat === c[0]) + '">' + c[1] + "<span>" + n + "</span></button>";
    });
    $("cats").innerHTML = html;
  }

  function itemHtml(p) {
    var left = st.stock[p.id];
    var inB = st.basket[p.id] || 0;
    var image = IMAGE_SOURCES[p.id - 1];
    var stock = left === 0 ? '<span class="stock out">Out of stock</span>'
      : '<span class="stock' + (left <= 5 ? " low" : "") + '">' + left + " in stock</span>";
    return '<article class="item">' +
      '<figure class="product-photo"><img src="' + image.url + '" alt="Sample product image for ' + p.n + '" loading="lazy">' +
      "<figcaption>Sample image</figcaption></figure>" +
      "<div><h4>" + p.n + '</h4><p class="use">' + p.u + "</p>" +
      '<p class="specs"><b>Specifications</b> ' + p.d + "</p>" +
      '<p class="note">' + p.w + "</p></div>" +
      '<div class="buy"><span class="price">' + money(p.p) + '</span><span class="unit">per item</span>' + stock +
      '<button type="button" class="btn" data-add="' + p.id + '"' + (left === 0 ? " disabled" : "") + ">" +
      (left === 0 ? "Out of stock" : inB ? "Add another (" + inB + ")" : "Add to basket") + "</button></div></article>";
  }

  function renderImageCredits() {
    $("image-credits").innerHTML = P.map(function (p) {
      var image = IMAGE_SOURCES[p.id - 1];
      return "<li><strong>" + p.n + "</strong> — <a href=\"" + image.source +
        "\" target=\"_blank\" rel=\"noopener noreferrer\">photo by " + image.creator +
        "</a>, <a href=\"" + image.licenseUrl +
        "\" target=\"_blank\" rel=\"noopener noreferrer\">" + image.license + "</a>.</li>";
    }).join("");
  }

  function renderList() {
    var q = st.q.trim().toLowerCase();
    var html = "", shown = 0;
    CATS.forEach(function (c) {
      if (st.cat !== "all" && st.cat !== c[0]) return;
      var items = P.filter(function (p) {
        return p.c === c[0] && (!q || (p.n + " " + p.u + " " + p.d + " " + p.w).toLowerCase().indexOf(q) > -1);
      });
      if (!items.length) return;
      shown += items.length;
      html += '<div class="group"><h3>' + c[1] + "</h3><p>" + c[2] + "</p>" + items.map(itemHtml).join("") + "</div>";
    });
    if (!shown) html = '<p class="none" id="none"></p>';
    $("list").innerHTML = html;
    if (!shown) $("none").textContent = q ? "No computer parts match \u201C" + st.q.trim() + "\u201D. Try another part name or specification." : "Nothing in this category.";
    var cur = CATS.filter(function (c) { return c[0] === st.cat; })[0];
    $("shelf-title").textContent = cur ? cur[1] : "All computer parts";
  }

  function renderBasket() {
    var ids = Object.keys(st.basket), n = 0, total = 0, html = "";
    ids.forEach(function (id) {
      var p = byId[id], q = st.basket[id];
      n += q; total += q * p.p;
      html += '<div class="line"><div class="line-top"><span>' + p.n + "</span><span>" + money(q * p.p) + "</span></div>" +
        '<div class="line-sub"><span>' + money(p.p) + " each</span><span>" +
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
      rows += '<div class="r-row"><span>' + p.n + " \u00D7 " + q + "<small>" + money(p.p) +
        " each \u00B7 " + st.stock[id] + " left in stock</small></span><span>" + money(q * p.p) + "</span></div>";
    });
    st.basket = {};
    save();
    $("r-body").innerHTML = rows + '<div class="r-total"><span>Total</span><span>' + money(total) + "</span></div>";
    renderAll();
    var d = $("receipt");
    if (d.showModal) d.showModal(); else say("Order accepted. Total " + money(total));
  }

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
  renderImageCredits();
})();
