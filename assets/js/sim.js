/* ============================================================
   液冷方案仿真器 —— 参数化方案框架生成（中英双语）
   文案通过 t() 取，切换语言时整体重渲染。
   所有系数均为工程经验值，输出为估算框架，不构成正式设计。
   ============================================================ */
(function () {
  "use strict";

  var t = function (k, v) { return window.LC ? window.LC.t(k, v) : k; };

  /* ---------------- 常量 ---------------- */
  var CDU_CAPS = [300, 500, 800, 1200, 1600, 2000, 2500];
  var DN_LIST = [25, 32, 40, 50, 65, 80, 100, 125, 150, 200, 250, 300];
  var RACK_AREA = 1.58;
  var V_MAIN = 1.8;
  var NODE_OVERHEAD = 2.5;
  var MEM_STICK = 64;
  var NVME_DRIVE = 3.84;

  /* 单卡 TDP 为功耗上限；flops 为 BF16 稠密估算值。
     消费级/工作站卡的官方数字多用 FP4/FP8 稀疏口径，此处统一折算，误差约 ±20%。 */
  var GPU = {
    rtx3090:  { name: "RTX 3090", tdp: 0.35,  mem: 24,  flops: 71,   form: "PCIe", liquid: "optional" },
    rtx4090:  { name: "RTX 4090", tdp: 0.45,  mem: 24,  flops: 165,  form: "PCIe", liquid: "optional" },
    rtx5080:  { name: "RTX 5080", tdp: 0.36,  mem: 16,  flops: 225,  form: "PCIe", liquid: "optional" },
    rtx5090:  { name: "RTX 5090", tdp: 0.575, mem: 32,  flops: 419,  form: "PCIe", liquid: "optional" },
    a100:     { name: "A100 80GB", tdp: 0.40, mem: 80,  flops: 312,  form: "SXM",  liquid: "suggest" },
    l40s:     { name: "L40S 48GB", tdp: 0.35, mem: 48,  flops: 362,  form: "PCIe", liquid: "optional2" },
    pro6000:  { name: "RTX PRO 6000 96GB", tdp: 0.60, mem: 96, flops: 500, form: "PCIe (Server Ed.)", liquid: "suggest" },
    h100:     { name: "H100 80GB", tdp: 0.70, mem: 80,  flops: 990,  form: "SXM",  liquid: "suggest" },
    h200:     { name: "H200 141GB", tdp: 0.70, mem: 141, flops: 990, form: "SXM",  liquid: "suggest" },
    b200:     { name: "B200 192GB", tdp: 1.00, mem: 192, flops: 2250, form: "SXM", liquid: "must" },
    b300:     { name: "B300 288GB", tdp: 1.10, mem: 288, flops: 2500, form: "SXM", liquid: "must" },
    domestic: { name: "Domestic accelerator", tdp: 0.40, mem: 64, flops: 200, form: "PCIe/SXM", liquid: "optional2" }
  };
  var GPU_ORDER = ["rtx3090", "rtx4090", "rtx5080", "rtx5090", "a100", "l40s",
                   "pro6000", "h100", "h200", "b200", "b300", "domestic"];

  /* 零件示例单价（元） */
  var PRICE = {
    gpu: { rtx3090: 7000, rtx4090: 18000, rtx5080: 9000, rtx5090: 20000,
           a100: 90000, l40s: 55000, pro6000: 70000, h100: 250000,
           h200: 300000, b200: 400000, b300: 480000, domestic: 60000 },
    board: 30000, memStick: 2000, nvme: 3000, psu: 8000, chassis: 6000, nic: 15000
  };

  var FLUID = {
    dtc:    { f: 0.861, zh: "去离子水 / 乙二醇", en: "DI water / glycol" },
    hybrid: { f: 0.861, zh: "去离子水 / 乙二醇", en: "DI water / glycol" },
    imm:    { f: 2.500, zh: "单相绝缘冷却液",     en: "Single-phase dielectric" }
  };

  var ROUTE = {
    dtc:    { share: 0.90, capex: [2800, 4200] },
    imm:    { share: 1.00, capex: [4500, 6500] },
    hybrid: { share: 0.75, capex: [2200, 3200] },
    air:    { share: 0.00, capex: [0, 0] }
  };

  var CLIMATE = {
    temperate: { basePue: 1.45 },
    hot_humid: { basePue: 1.55 },
    cold:      { basePue: 1.35 }
  };

  var DEFAULTS = {
    climate: "hot_humid", build: "new", form: "room", urgency: "normal",
    racks: 16, rack_kw: 80, redundancy: "N+1", route: "auto",
    supply_t: 40, delta_t: 6, primary: "drycooler",
    power_price: 0.7, hours: 8000, pue_target: 1.25,
    svc: "yes", gpu: "b200", gpus_per_node: 8, mem_gb: 1024,
    nvme_tb: 8, nic: "400g_ib", chassis: "4U", site: "factory",
    p_gpu: PRICE.gpu.b200, p_board: PRICE.board, p_mem: PRICE.memStick,
    p_nvme: PRICE.nvme, p_psu: PRICE.psu, p_chassis: PRICE.chassis, p_nic: PRICE.nic
  };

  var PRESETS = {
    small: { racks: 8,  rack_kw: 40,  build: "new",      form: "room", route: "auto",
             gpu: "rtx4090", gpus_per_node: 4, mem_gb: 512,  nvme_tb: 4, p_gpu: PRICE.gpu.rtx4090 },
    mid:   { racks: 16, rack_kw: 80,  build: "new",      form: "room", route: "auto",
             gpu: "b200",    gpus_per_node: 8, mem_gb: 1024, nvme_tb: 8, p_gpu: PRICE.gpu.b200 },
    large: { racks: 48, rack_kw: 130, build: "new",      form: "room", route: "auto",
             gpu: "b300",    gpus_per_node: 8, mem_gb: 2048, nvme_tb: 16, p_gpu: PRICE.gpu.b300 },
    retro: { racks: 24, rack_kw: 45,  build: "retrofit", form: "room", route: "auto",
             gpu: "h200",    gpus_per_node: 8, mem_gb: 1024, nvme_tb: 8, p_gpu: PRICE.gpu.h200 },
    pod:   { racks: 12, rack_kw: 100, build: "new",      form: "pod",  route: "auto",
             urgency: "extreme", gpu: "b200", gpus_per_node: 8, mem_gb: 1024, nvme_tb: 8,
             p_gpu: PRICE.gpu.b200 }
  };

  /* ---------------- 工具 ---------------- */
  function num(v, d) { var n = parseFloat(v); return isFinite(n) ? n : d; }
  function fmt(n, d) {
    if (!isFinite(n)) return "—";
    var s = (d === undefined) ? String(Math.round(n)) : n.toFixed(d);
    var p = s.split(".");
    p[0] = p[0].replace(/\B(?=(\d{3})+(?!\d))/g, ",");
    return p.join(".");
  }
  function round1(n) { return Math.round(n * 10) / 10; }
  /* 万元 → 本地化金额字符串 */
  function money(wan, d) {
    var en = (window.LC ? window.LC.getLang() : "zh") === "en";
    if (!en) return fmt(wan, d === undefined ? 1 : d) + " 万元";
    var k = wan * 10;                       // 1 万元 = 10k CNY
    if (k >= 1000) return "CNY " + fmt(k / 1000, 2) + "M";
    return "CNY " + fmt(k, k < 10 ? 2 : 0) + "k";
  }
  /* 单位算力成本：万元/PF → 英文 k CNY/PF */
  function perPf(wan) {
    var en = (window.LC ? window.LC.getLang() : "zh") === "en";
    return en ? fmt(wan * 10, 1) + "k" : fmt(wan, 1);
  }

  function pickCdu(load) {
    if (load <= 0) return null;
    for (var i = 0; i < CDU_CAPS.length; i++) {
      var n = Math.ceil(load / CDU_CAPS[i]);
      if (n <= 4) return { cap: CDU_CAPS[i], nReq: n };
    }
    var last = CDU_CAPS[CDU_CAPS.length - 1];
    return { cap: last, nReq: Math.ceil(load / last) };
  }
  function pickDN(d) {
    for (var i = 0; i < DN_LIST.length; i++) if (DN_LIST[i] >= d) return DN_LIST[i];
    return DN_LIST[DN_LIST.length - 1];
  }

  /* ---------------- 计算 ---------------- */
  function compute(p) {
    var g = GPU[p.gpu] || GPU.b200;
    var nodeKW = round1(p.gpus_per_node * g.tdp + NODE_OVERHEAD);
    var chassisU = parseInt(String(p.chassis).replace("U", ""), 10) || 4;
    var byPower = Math.floor(p.rack_kw / nodeKW);
    var byU = Math.floor(42 / chassisU);
    var nodesPerRack = Math.max(1, Math.min(byPower, byU));
    var limitBy = (byU < byPower) ? "chassis" : "power";
    var nodes = nodesPerRack * p.racks;
    var itRated = p.racks * p.rack_kw;
    var itActual = nodes * nodeKW;
    var gpuCards = nodes * p.gpus_per_node;

    var flopsCard = g.flops;
    var totalFlops = gpuCards * flopsCard;
    var memPerNode = p.gpus_per_node * g.mem;
    var sticksPerNode = Math.ceil(p.mem_gb / MEM_STICK);
    var nvmePerNode = Math.max(1, Math.ceil(p.nvme_tb / NVME_DRIVE));
    var nodeCost = p.p_gpu * p.gpus_per_node + p.p_board + p.p_mem * sticksPerNode +
                   p.p_nvme * nvmePerNode + p.p_psu + p.p_chassis + p.p_nic;
    var costTotal = nodeCost * nodes;
    var flopsPerKW = nodeKW > 0 ? (p.gpus_per_node * flopsCard) / nodeKW : 0;
    var costPerPflops = totalFlops > 0 ? (costTotal / (totalFlops / 1000)) / 10000 : 0;

    /* 路线 */
    var route = p.route, autoKey = null, autoVars = null;
    if (route === "auto") {
      if (p.rack_kw < 25) { route = "air"; autoKey = "sim.r.auto.air"; }
      else if (p.build === "retrofit" && p.rack_kw <= 80) { route = "hybrid"; autoKey = "sim.r.auto.hybrid"; }
      else if (p.rack_kw > 130) { route = "imm"; autoKey = "sim.r.auto.imm"; }
      else { route = "dtc"; autoKey = "sim.r.auto.dtc"; }
      autoVars = { kw: p.rack_kw };
    }
    var r = ROUTE[route];
    var liquid = itActual * r.share;
    var air = itActual - liquid;

    var cdu = pickCdu(liquid);
    var nTotal = 0, spare = 0;
    if (cdu) {
      nTotal = (p.redundancy === "N+1") ? cdu.nReq + 1 : cdu.nReq * 2;
      spare = nTotal - cdu.nReq;
    }

    var fluid = FLUID[route] || FLUID.dtc;
    var flow = liquid > 0 ? (liquid * fluid.f) / p.delta_t : 0;
    var dCalc = flow > 0 ? Math.sqrt((4 * (flow / 3600)) / (Math.PI * V_MAIN)) * 1000 : 0;
    var dn = flow > 0 ? pickDN(dCalc) : 0;
    var mains = 1;
    if (dCalc > DN_LIST[DN_LIST.length - 1]) {
      mains = Math.ceil(dCalc / DN_LIST[DN_LIST.length - 1]);
      dn = DN_LIST[DN_LIST.length - 1];
    }
    var vActual = (flow > 0 && dn > 0)
      ? (flow / mains / 3600) / (Math.PI * Math.pow(dn / 1000, 2) / 4) : 0;

    var memSticks = nodes * sticksPerNode;
    var nvmeUnits = nodes * nvmePerNode;
    var qd = nodes * 2;
    var manifolds = p.racks;
    var coldPlates = gpuCards;

    var outdoorNeed = liquid * 1.12;
    var outdoorUnits = liquid > 0 ? Math.ceil(outdoorNeed / 1000) : 0;

    var pue = p.pue_target;
    var totalKW = itActual * pue;
    var upsKW = itActual / 0.95;
    var area = p.racks * RACK_AREA;
    var areaTotal = area * 2.2;
    var pods = (p.form === "pod" && itActual > 0) ? Math.ceil(itActual / 2000) : 0;

    var basePue = CLIMATE[p.climate].basePue;
    var annualMWh = (itActual * p.hours * pue) / 1000;
    var annualBaseMWh = (itActual * p.hours * basePue) / 1000;
    var saveMWh = annualBaseMWh - annualMWh;
    var saveWan = (saveMWh * 1000 * p.power_price) / 10000;

    var capexLo = (itActual * r.capex[0]) / 10000;
    var capexHi = (itActual * r.capex[1]) / 10000;
    var costPerPflopsLiquid = totalFlops > 0
      ? ((costTotal + capexHi * 10000) / (totalFlops / 1000)) / 10000 : 0;

    var factory = (p.site === "factory");
    var laborDay = factory ? 0.5 : 1.2;
    var assemblyDays = nodes * laborDay;
    var capPerWeek = factory ? 120 : 60;
    var assemblyWeeks = Math.max(2, Math.ceil(nodes / capPerWeek));
    var svcRate = factory ? [800, 1500] : [1500, 2600];
    var svcLo = (nodes * svcRate[0]) / 10000;
    var svcHi = (nodes * svcRate[1]) / 10000;

    var base = (p.form === "pod") ? 10 : (p.build === "retrofit" ? 10 : 18);
    var weeks = base + Math.ceil(p.racks / 20) * 2;
    if (p.urgency === "fast") weeks = Math.round(weeks * 0.8);
    if (p.urgency === "extreme") weeks = Math.round(weeks * 0.6);
    if (p.svc === "yes") weeks = Math.max(weeks, assemblyWeeks + 8);

    /* 提示：以 key + 变量保存，渲染时再翻译 */
    var warns = [];
    if (route === "air") warns.push({ k: "sim.w.air" });
    if (p.delta_t < 4) warns.push({ k: "sim.w.dtSmall", v: { d: p.delta_t } });
    if (p.delta_t > 12) warns.push({ k: "sim.w.dtBig", v: { d: p.delta_t } });
    if (p.primary === "drycooler" && p.supply_t < 30) warns.push({ k: "sim.w.dry", v: { t: p.supply_t } });
    if (vActual > 2.6) warns.push({ k: "sim.w.vel", v: { v: round1(vActual) } });
    if (p.pue_target < 1.1) warns.push({ k: "sim.w.pue", v: { p: p.pue_target } });
    if (p.urgency === "extreme" && p.build === "new") warns.push({ k: "sim.w.urgent" });
    if (p.rack_kw > 250) warns.push({ k: "sim.w.imm", v: { kw: p.rack_kw } });
    if (nodesPerRack * nodeKW < p.rack_kw * 0.75) {
      if (limitBy === "chassis") {
        warns.push({ k: "sim.w.chassis", v: { u: chassisU, byU: byU, kw: fmt(nodesPerRack * nodeKW),
          pct: Math.round(nodesPerRack * nodeKW / p.rack_kw * 100) } });
      } else {
        warns.push({ k: "sim.w.power", v: { nodeKW: nodeKW, npr: nodesPerRack,
          kw: fmt(nodesPerRack * nodeKW) } });
      }
    }
    if (p.svc === "yes" && p.gpu === "generic") warns.push({ k: "sim.w.generic" });
    if (p.svc === "yes" && p.site === "onsite" && p.urgency !== "normal") warns.push({ k: "sim.w.onsite" });

    return {
      p: p, g: g, fluid: fluid, route: route, autoKey: autoKey, autoVars: autoVars,
      nodeKW: nodeKW, nodesPerRack: nodesPerRack, limitBy: limitBy, byU: byU, chassisU: chassisU,
      nodes: nodes, itRated: itRated, itActual: itActual, gpuCards: gpuCards,
      share: r.share, liquid: liquid, air: air, cdu: cdu, nTotal: nTotal, spare: spare,
      flow: flow, dn: dn, mains: mains, vActual: vActual,
      qd: qd, manifolds: manifolds, coldPlates: coldPlates,
      memSticks: memSticks, nvmeUnits: nvmeUnits, sticksPerNode: sticksPerNode, nvmePerNode: nvmePerNode,
      flopsCard: flopsCard, totalFlops: totalFlops, memPerNode: memPerNode,
      nodeCost: nodeCost, costTotal: costTotal, flopsPerKW: flopsPerKW,
      costPerPflops: costPerPflops, costPerPflopsLiquid: costPerPflopsLiquid,
      outdoorNeed: outdoorNeed, outdoorUnits: outdoorUnits,
      pue: pue, totalKW: totalKW, upsKW: upsKW, area: area, areaTotal: areaTotal, pods: pods,
      annualMWh: annualMWh, saveMWh: saveMWh, saveWan: saveWan,
      capexLo: capexLo, capexHi: capexHi,
      assemblyDays: assemblyDays, assemblyWeeks: assemblyWeeks, svcLo: svcLo, svcHi: svcHi,
      weeks: weeks, warns: warns
    };
  }

  /* ---------------- 渲染 ---------------- */
  var $ = function (id) { return document.getElementById(id); };

  function kpi(k, v, unit) {
    return '<div class="kpi"><div class="k">' + k + '</div><div class="v">' + v +
           (unit ? "<small>" + unit + "</small>" : "") + "</div></div>";
  }

  function renderCompare(p) {
    var chassisU = parseInt(String(p.chassis).replace("U", ""), 10) || 4;
    var byU = Math.floor(42 / chassisU);
    var sticksPerNode = Math.ceil(p.mem_gb / MEM_STICK);
    var nvmePerNode = Math.max(1, Math.ceil(p.nvme_tb / NVME_DRIVE));
    var rows = [];

    GPU_ORDER.forEach(function (id) {
      var g = GPU[id];
      var nk = round1(p.gpus_per_node * g.tdp + NODE_OVERHEAD);
      var byPower = Math.floor(p.rack_kw / nk);
      var npr = Math.max(1, Math.min(byPower, byU));
      var nodes = npr * p.racks;
      var itK = nodes * nk;
      var cards = nodes * p.gpus_per_node;
      var pf = (cards * g.flops) / 1000;
      var gp = (id === p.gpu && p.p_gpu > 0) ? p.p_gpu : (PRICE.gpu[id] || 0);
      var nc = gp * p.gpus_per_node + p.p_board + p.p_mem * sticksPerNode +
               p.p_nvme * nvmePerNode + p.p_psu + p.p_chassis + p.p_nic;
      var totalCost = (nc * nodes) / 10000;
      var perPf = pf > 0 ? totalCost / pf : 0;
      var fkw = nk > 0 ? (p.gpus_per_node * g.flops) / nk : 0;
      rows.push({ id: id, name: g.name, nk: nk, npr: npr, cards: cards, itK: itK,
        pf: pf, cost: totalCost, perPf: perPf, fkw: fkw,
        liquid: "sim.liquid." + g.liquid, isCur: (id === p.gpu) });
    });

    var best = rows.filter(function (r) { return r.perPf > 0; })
                   .sort(function (a, b) { return a.perPf - b.perPf; })[0];
    var bestId = best ? best.id : null;

    var tb = '<table class="grid-t"><thead><tr>' +
      "<th>" + t("sim.cmp.platform") + "</th><th>" + t("sim.cmp.nodeKW") + "</th>" +
      "<th>" + t("sim.cmp.perRack") + "</th><th>" + t("sim.cmp.cards") + "</th>" +
      "<th>" + t("sim.cmp.flops") + "</th><th>" + t("sim.cmp.cost") + "</th>" +
      "<th>" + t("sim.cmp.perPf") + "</th><th>" + t("sim.cmp.density") + "</th>" +
      "<th>" + t("sim.cmp.liquid") + "</th></tr></thead><tbody>";

    rows.forEach(function (r) {
      var style = r.isCur ? ' style="background:#EAF7FB;font-weight:700"' : "";
      tb += "<tr" + style + ">" +
        "<td>" + r.name + (r.isCur ? t("sim.cmp.current") : "") +
          (r.id === bestId ? '<span class="star">★</span>' : "") + "</td>" +
        '<td class="num">' + t("sim.cmp.unit.kw", { n: r.nk }) + "</td>" +
        '<td class="num">' + t("sim.cmp.unit.rack", { n: r.npr }) + "</td>" +
        '<td class="num">' + fmt(r.cards) + "</td>" +
        '<td class="num">' + t("sim.cmp.unit.pf", { n: fmt(r.pf, 1) }) + "</td>" +
        '<td class="num">' + money(r.cost, 0) + "</td>" +
        '<td class="num">' + perPf(r.perPf) + "</td>" +
        '<td class="num">' + t("sim.cmp.unit.tfkw", { n: round1(r.fkw) }) + "</td>" +
        "<td>" + t(r.liquid) + "</td></tr>";
    });
    tb += "</tbody></table>";

    var note = t("sim.cmp.note");
    if (best) note += " " + t("sim.cmp.best", { name: best.name, v: perPf(best.perPf) });

    $("compare").innerHTML = tb +
      '<p class="why" style="font-size:12.5px;color:var(--muted);margin:10px 0 0">' + note + "</p>";
  }

  function render(res) {
    var p = res.p;
    var routeName = t("sim.route." + res.route);

    $("kpis").innerHTML =
      kpi(t("sim.kpi.itLoad"), fmt(res.itActual / 1000, 2), "MW") +
      kpi(t("sim.kpi.gpuCards"), fmt(res.gpuCards), t("sim.unit.card")) +
      kpi(t("sim.kpi.liquid"), fmt(res.liquid / 1000, 2), "MW") +
      kpi(t("sim.kpi.route"), routeName, "") +
      kpi(t("sim.kpi.weeks"), res.weeks, t("sim.unit.week"));

    var primaryTxt = t("idx.primary." + (p.primary === "coolingtower" ? "tower" : p.primary === "chiller" ? "chiller" : "dry"));
    var rec = '<div class="rec"><span class="rec-badge">' + routeName + "</span><div>";
    rec += "<p><strong>" + t("sim.rec.side") + "</strong>" + primaryTxt +
           "　<strong>" + t("sim.rec.redun") + "</strong>" + p.redundancy +
           "　<strong>" + t("sim.rec.temp") + "</strong>" + p.supply_t + " / " +
           (p.supply_t + p.delta_t) + " °C（ΔT " + p.delta_t + " K）</p>";
    if (res.autoKey) rec += '<p class="why">' + t("sim.rec.basis") + t(res.autoKey, res.autoVars) + "</p>";
    rec += '<p class="why">' + t("sim.rec.share", {
      share: Math.round(res.share * 100), air: fmt(res.air),
      nodeKW: res.nodeKW, npr: res.nodesPerRack, nodes: fmt(res.nodes)
    }) + (p.form === "pod" ? t("sim.rec.pod", { pods: res.pods }) : t("sim.rec.room")) + "</p>";
    rec += "</div></div>";
    $("rec").innerHTML = rec;

    var rows1 = [
      [t("sim.p.rated"), fmt(res.itRated) + " kW / " + fmt(res.itActual) + " kW"],
      [t("sim.p.nodeKW", { gpu: res.g.name, n: p.gpus_per_node }), res.nodeKW + " kW"],
      [t("sim.p.nodes", { npr: res.nodesPerRack, limit: t("sim.limit." + res.limitBy) }),
        t("sim.p.nodesVal", { nodes: fmt(res.nodes), cards: fmt(res.gpuCards) })],
      [t("sim.p.liquidAir"), fmt(res.liquid) + " kW / " + fmt(res.air) + " kW"],
      [t("sim.p.fluid"), window.LC.getLang() === "en" ? res.fluid.en : res.fluid.zh],
      [t("sim.p.flow"), fmt(res.flow, 1) + " m³/h"],
      [t("sim.p.dn"), res.dn ? t("sim.p.dnVal", {
        dn: res.dn, mains: res.mains > 1 ? t("sim.p.mains", { n: res.mains }) : "",
        v: round1(res.vActual) }) : "—"],
      [t("sim.p.qd"), fmt(res.qd)],
      [t("sim.p.plates"), fmt(res.coldPlates)],
      [t("sim.p.manifolds"), fmt(res.manifolds)],
      [t("sim.p.flops"), fmt(res.totalFlops / 1000, 1) + " PFLOPS"],
      [t("sim.p.density"), round1(res.flopsPerKW) + " TFLOPS / kW"],
      [t("sim.p.power", { pue: res.pue }), fmt(res.totalKW) + " kW"],
      [t("sim.p.ups"), fmt(res.upsKW) + " kW"],
      [t("sim.p.area"), fmt(res.area) + " m² / " + fmt(res.areaTotal) + " m²"],
      [t("sim.p.energy"), fmt(res.annualMWh) + " MWh / " + fmt(res.saveMWh) + " MWh"],
      [t("sim.p.money", { price: p.power_price }), money(res.saveWan)],
      [t("sim.p.capex"), money(res.capexLo, 0) + " – " + money(res.capexHi, 0)]
    ];
    var t1 = '<table class="grid-t"><tbody>';
    rows1.forEach(function (r) { t1 += "<tr><td>" + r[0] + '</td><td class="num">' + r[1] + "</td></tr>"; });
    $("params").innerHTML = t1 + "</tbody></table>";

    /* 服务器组装定制 */
    if (p.svc !== "yes") {
      $("server").innerHTML = '<div class="ok-box" style="background:#FFF8E8;border-color:#F5DFAE;color:#7A5A15">' +
        t("sim.srv.off", { nodeKW: res.nodeKW, nodes: fmt(res.nodes),
          plates: fmt(res.coldPlates), qd: fmt(res.qd), mf: fmt(res.manifolds) }) +
        "<br>" + t("sim.srv.off2") + "</div>";
    } else {
      var srows = [
        [t("sim.srv.config"), t("sim.srv.configVal", { gpu: res.g.name, n: p.gpus_per_node,
          form: res.g.form, tdp: Math.round(res.g.tdp * 1000) })],
        [t("sim.srv.nodeKW"), t("sim.srv.nodeKWVal", { kw: res.nodeKW,
          gpu: round1(p.gpus_per_node * res.g.tdp), ov: NODE_OVERHEAD })],
        [t("sim.srv.memflops"), t("sim.srv.memflopsVal", { vram: res.memPerNode,
          flops: fmt(p.gpus_per_node * res.flopsCard) })],
        [t("sim.srv.mem"), t("sim.srv.memVal", { gb: p.mem_gb, sticks: res.sticksPerNode })],
        [t("sim.srv.nvme"), t("sim.srv.nvmeVal", { tb: p.nvme_tb, n: res.nvmePerNode })],
        [t("sim.srv.nic"), t("sim.srv." + (p.nic === "800g_ib" ? "nic800" : p.nic === "400g_ib" ? "nic400" : "nic100"))],
        [t("sim.srv.chassis"), t("sim.srv.chassisVal", { u: p.chassis })],
        [t("sim.srv.nodeCost"), t("sim.srv.nodeCostVal", { cost: money(res.nodeCost / 10000), n: p.gpus_per_node })],
        [t("sim.srv.totalCost"), t("sim.srv.totalCostVal", { cost: money(res.costTotal / 10000, 0), nodes: fmt(res.nodes) })],
        [t("sim.srv.delivery"), p.site === "factory" ? t("sim.srv.factory") : t("sim.srv.onsite")],
        [t("sim.srv.labor"), t("sim.srv.laborVal", { days: fmt(res.assemblyDays, 1), weeks: res.assemblyWeeks })],
        [t("sim.srv.fee"), t("sim.srv.feeVal", { lo: money(res.svcLo), hi: money(res.svcHi) })]
      ];
      var t2 = '<table class="grid-t"><tbody>';
      srows.forEach(function (r) { t2 += "<tr><td>" + r[0] + '</td><td class="num">' + r[1] + "</td></tr>"; });
      t2 += "</tbody></table>";

      var qty = [
        [t("sim.bom.server"), fmt(res.nodes)],
        ["GPU", fmt(res.gpuCards)],
        ["RAM 64 GB", fmt(res.memSticks)],
        ["NVMe 3.84 TB", fmt(res.nvmeUnits)],
        [t("sim.srv.nic"), fmt(res.nodes)],
        [t("sim.bom.plate"), fmt(res.coldPlates)],
        ["UQD", fmt(res.qd)]
      ];
      var t3 = '<table class="grid-t"><thead><tr><th>' + t("sim.bom.title") +
        "</th><th>" + t("sim.bom.qty") + "</th></tr></thead><tbody>";
      qty.forEach(function (r) { t3 += "<tr><td>" + r[0] + '</td><td class="num">' + r[1] + "</td></tr>"; });
      t3 += "</tbody></table>";

      $("server").innerHTML =
        '<div class="two-col">' +
          '<div><h4 style="margin:0 0 10px;font-size:13px;color:var(--muted)">' + t("sim.srv.summary") + "</h4>" + t2 + "</div>" +
          '<div><h4 style="margin:0 0 10px;font-size:13px;color:var(--muted)">' + t("sim.srv.qty") + "</h4>" + t3 +
            '<p class="why" style="font-size:12.5px;color:#7A5A15;margin:10px 0 0">' + t("sim.srv.priceNote") + "</p></div>" +
        "</div>" +
        '<div style="margin-top:16px"><h4 style="margin:0 0 8px;font-size:13px;color:var(--muted)">' +
        t("sim.srv.tests") + "</h4><ul class=\"sup-list\">" +
        "<li>" + t("sim.srv.test1") + "</li><li>" + t("sim.srv.test2") + "</li>" +
        "<li>" + t("sim.srv.test3") + "</li><li>" + t("sim.srv.test4") + "</li></ul></div>";
    }

    /* 设备清单 */
    var items = [];
    if (res.cdu) items.push([t("sim.bom.cdu"), res.cdu.cap + " kW",
      res.nTotal + (window.LC.getLang() === "en" ? "" : " 台"),
      t("sim.bom.cduNote", { redun: p.redundancy, spare: res.spare })]);
    if (res.liquid > 0) {
      if (p.svc === "yes") items.push([t("sim.bom.server"), res.g.name + " × " + p.gpus_per_node,
        fmt(res.nodes) + (window.LC.getLang() === "en" ? "" : " 台"),
        p.site === "factory" ? t("sim.bom.serverNote") : t("sim.bom.serverNote2")]);
      items.push([t("sim.bom.plate"), t("sim.bom.plateSpec", { gpu: res.g.name }),
        fmt(res.coldPlates) + (window.LC.getLang() === "en" ? "" : " 片"), t("sim.bom.plateNote")]);
      items.push([t("sim.bom.manifold"), t("sim.bom.manifoldSpec"),
        fmt(res.manifolds) + (window.LC.getLang() === "en" ? "" : " 套"), t("sim.bom.manifoldNote")]);
      items.push(["UQD", "ISO 16028",
        fmt(res.qd) + (window.LC.getLang() === "en" ? "" : " 只"), t("sim.bom.uqdNote")]);
      items.push([t("sim.bom.pipe"),
        "DN" + res.dn + (res.mains > 1 ? t("sim.p.mains", { n: res.mains }) : "") + (window.LC.getLang() === "en" ? "" : " 主管"),
        window.LC.getLang() === "en" ? "1 set" : "1 套", t("sim.bom.pipeNote")]);
      items.push([p.primary === "chiller" ? t("sim.bom.chiller") : p.primary === "coolingtower" ? t("sim.bom.tower") : t("sim.bom.dry"),
        t("sim.bom.drySpec", { kw: fmt(res.outdoorNeed) }),
        res.outdoorUnits + (window.LC.getLang() === "en" ? "" : " 套"), t("sim.bom.dryNote")]);
      items.push([t("sim.bom.leak"), t("sim.bom.leakSpec"),
        window.LC.getLang() === "en" ? "1 set" : "1 套", t("sim.bom.leakNote")]);
    }
    if (res.pods > 0) items.push([t("sim.bom.pod"), t("sim.bom.podSpec"),
      res.pods + (window.LC.getLang() === "en" ? "" : " 个"), t("sim.bom.podNote")]);
    items.push([t("sim.bom.rack"), p.rack_kw + " kW" + (window.LC.getLang() === "en" ? "" : "/柜"),
      p.racks + (window.LC.getLang() === "en" ? "" : " 台"),
      p.form === "pod" ? t("sim.bom.rackNote") : t("sim.bom.rackNote2")]);

    var tb = '<table class="grid-t"><thead><tr><th>' + t("sim.bom.title") + "</th><th>" +
      t("sim.bom.spec") + "</th><th>" + t("sim.bom.qty") + "</th><th>" + t("sim.bom.note") +
      "</th></tr></thead><tbody>";
    items.forEach(function (r) {
      tb += "<tr><td>" + r[0] + "</td><td>" + r[1] + '</td><td class="num">' + r[2] + "</td><td>" + r[3] + "</td></tr>";
    });
    $("bom").innerHTML = tb + "</tbody></table>";

    /* 分期 */
    var w1 = Math.max(2, Math.round(res.weeks * 0.15));
    var w2 = Math.max(3, Math.round(res.weeks * 0.35));
    var w3 = Math.max(2, Math.round(res.weeks * 0.25));
    var dnTxt = res.dn ? "DN" + res.dn + (res.mains > 1 ? t("sim.p.mains", { n: res.mains }) : "") : "—";
    var phases = [
      ["1–" + w1, t("sim.ph.1")],
      [(w1 + 1) + "–" + (w1 + w2), t("sim.ph.2", { dn: dnTxt })],
      [(w1 + w2 + 1) + "–" + (w1 + w2 + w3), t("sim.ph.3", {
        assemble: p.svc === "yes" ? t("sim.ph.3a", { weeks: res.assemblyWeeks }) : "",
        pod: p.form === "pod" ? t("sim.ph.3b") : "" })],
      [(w1 + w2 + w3 + 1) + "–" + res.weeks, t("sim.ph.4")]
    ];
    var ph = '<div class="phase">';
    var pre = window.LC.getLang() === "en" ? "Week " : "第 ";
    var suf = window.LC.getLang() === "en" ? "" : " 周";
    phases.forEach(function (x) {
      ph += '<div class="ph"><b>' + pre + x[0] + suf + "</b><span>" + x[1] + "</span></div>";
    });
    $("phase").innerHTML = ph + "</div>";

    /* 提示 */
    if (res.warns.length) {
      var wl = '<ul class="warn-list">';
      res.warns.forEach(function (w) { wl += "<li>" + t(w.k, w.v) + "</li>"; });
      $("warns").innerHTML = wl + "</ul>";
      $("warns-card").style.display = "";
    } else {
      $("warns-card").style.display = "none";
    }

    /* 需补充资料 */
    var nl = '<ul class="sup-list">';
    for (var i = 1; i <= 7; i++) nl += "<li>" + t("sim.need." + i) + "</li>";
    $("needs").innerHTML = nl + "</ul>";

    renderCompare(p);
  }

  /* ---------------- 读写 UI ---------------- */
  function readUI() {
    return {
      climate: $("climate").value,
      build: document.querySelector('[data-seg="build"] .on').dataset.v,
      form: document.querySelector('[data-seg="form"] .on').dataset.v,
      urgency: $("urgency").value,
      racks: Math.max(1, Math.round(num($("racks").value, DEFAULTS.racks))),
      rack_kw: Math.max(1, num($("rack_kw").value, DEFAULTS.rack_kw)),
      redundancy: document.querySelector('[data-seg="redundancy"] .on').dataset.v,
      route: $("route").value,
      supply_t: num($("supply_t").value, DEFAULTS.supply_t),
      delta_t: Math.max(1, num($("delta_t").value, DEFAULTS.delta_t)),
      primary: $("primary").value,
      power_price: num($("power_price").value, DEFAULTS.power_price),
      hours: Math.max(1, num($("hours").value, DEFAULTS.hours)),
      pue_target: Math.max(1.01, num($("pue_target").value, DEFAULTS.pue_target)),
      svc: document.querySelector('[data-seg="svc"] .on').dataset.v,
      gpu: $("gpu").value,
      gpus_per_node: num($("gpus_per_node").value, DEFAULTS.gpus_per_node),
      mem_gb: Math.max(64, num($("mem_gb").value, DEFAULTS.mem_gb)),
      nvme_tb: Math.max(1, num($("nvme_tb").value, DEFAULTS.nvme_tb)),
      nic: $("nic").value,
      chassis: $("chassis").value,
      site: document.querySelector('[data-seg="site"] .on').dataset.v,
      p_gpu: num($("p_gpu").value, 0),
      p_board: num($("p_board").value, 0),
      p_mem: num($("p_mem").value, 0),
      p_nvme: num($("p_nvme").value, 0),
      p_psu: num($("p_psu").value, 0),
      p_chassis: num($("p_chassis").value, 0),
      p_nic: num($("p_nic").value, 0)
    };
  }

  function setSeg(name, v) {
    document.querySelectorAll('[data-seg="' + name + '"] button').forEach(function (b) {
      b.classList.toggle("on", b.dataset.v === v);
    });
  }

  function writeUI(p) {
    ["climate", "urgency", "racks", "rack_kw", "route", "supply_t", "delta_t", "primary",
     "power_price", "hours", "pue_target", "gpu", "gpus_per_node", "mem_gb", "nvme_tb",
     "nic", "chassis", "p_gpu", "p_board", "p_mem", "p_nvme", "p_psu", "p_chassis",
     "p_nic"].forEach(function (k) { if ($(k)) $(k).value = p[k]; });
    ["build", "form", "redundancy", "svc", "site"].forEach(function (s) { setSeg(s, p[s]); });
    document.querySelectorAll(".svc-only").forEach(function (el) {
      el.style.display = (p.svc === "yes") ? "" : "none";
    });
  }

  var timer = null, lastGpu = null;
  function refresh() {
    clearTimeout(timer);
    timer = setTimeout(function () {
      try {
        var gv = $("gpu") ? $("gpu").value : null;
        if (lastGpu !== null && gv && gv !== lastGpu && $("p_gpu")) {
          $("p_gpu").value = PRICE.gpu[gv] || 0;
        }
        lastGpu = gv;
        var p = readUI();
        document.querySelectorAll(".svc-only").forEach(function (el) {
          el.style.display = (p.svc === "yes") ? "" : "none";
        });
        render(compute(p));
      } catch (e) { console.error(e); }
    }, 120);
  }

  function bootstrap() {
    writeUI(DEFAULTS);
    lastGpu = DEFAULTS.gpu;
    render(compute(DEFAULTS));
  }

  document.addEventListener("DOMContentLoaded", function () {
    bootstrap();

    document.querySelectorAll(".sim-panel input, .sim-panel select").forEach(function (el) {
      el.addEventListener("input", refresh);
      el.addEventListener("change", refresh);
    });
    document.querySelectorAll('[data-seg] button').forEach(function (b) {
      b.addEventListener("click", function () {
        setSeg(b.parentElement.dataset.seg, b.dataset.v);
        refresh();
      });
    });
    document.querySelectorAll("[data-preset]").forEach(function (b) {
      b.addEventListener("click", function () {
        var pr = PRESETS[b.dataset.preset];
        var p = Object.assign({}, DEFAULTS, pr);
        writeUI(p);
        lastGpu = p.gpu;
        render(compute(p));
        document.getElementById("result-area").scrollIntoView({ behavior: "smooth", block: "start" });
      });
    });
    $("btn-reset").addEventListener("click", function () {
      writeUI(DEFAULTS);
      lastGpu = DEFAULTS.gpu;
      render(compute(DEFAULTS));
    });
    $("btn-print").addEventListener("click", function () { window.print(); });

    $("btn-copy").addEventListener("click", function () {
      var p = readUI(), res = compute(p);
      var en = window.LC.getLang() === "en";
      var L = en
        ? ["Liquid cooling + server build framework (estimate)", "",
           "Input: " + p.racks + " racks × " + p.rack_kw + " kW; " + (p.build === "retrofit" ? "retrofit" : "new build") +
             "; " + (p.form === "pod" ? "prefab pod" : "in-room"),
           "Route: " + t("sim.route." + res.route) + " (liquid share " + Math.round(res.share * 100) + "%)",
           "Nodes: " + res.nodesPerRack + "/rack × " + p.racks + " = " + res.nodes + "; " + res.nodeKW +
             " kW/node; " + res.gpuCards + " GPUs",
           "Configured IT load: " + fmt(res.itActual) + " kW (rack rating " + fmt(res.itRated) + " kW)",
           res.cdu ? ("CDU: " + res.cdu.cap + " kW × " + res.nTotal + " (" + p.redundancy + ")") : "CDU: n/a",
           "Flow " + fmt(res.flow, 1) + " m3/h; main DN" + res.dn + (res.mains > 1 ? " × " + res.mains : "") +
             "; cold plates " + res.coldPlates + "; QDs " + res.qd,
           p.svc === "yes" ? ("Server build: " + res.g.name + " × " + p.gpus_per_node + ", " + res.assemblyWeeks +
             " weeks, fee " + money(res.svcLo) + "–" + money(res.svcHi)) : "Servers: customer supplied",
           "Hardware cost " + money(res.costTotal / 10000, 0) + "; liquid capex " +
             money(res.capexLo, 0) + "–" + money(res.capexHi, 0) + "; lead time " + res.weeks + " weeks",
           "", "Estimate only — not a formal design."]
        : ["液冷 + 整机方案框架（估算）", "",
           "输入：机柜 " + p.racks + " 台 × " + p.rack_kw + " kW；" + (p.build === "retrofit" ? "存量改造" : "新建") +
             "；" + (p.form === "pod" ? "预制舱" : "机房部署"),
           "推荐路线：" + t("sim.route." + res.route) + "（液冷承担 " + Math.round(res.share * 100) + "%）",
           "节点：每柜 " + res.nodesPerRack + " 个 × " + p.racks + " 柜 = " + res.nodes + " 个；单节点 " +
             res.nodeKW + " kW；GPU 共 " + res.gpuCards + " 卡",
           "实际配置 IT 负载：" + fmt(res.itActual) + " kW（机柜额定 " + fmt(res.itRated) + " kW）",
           res.cdu ? ("CDU：" + res.cdu.cap + " kW × " + res.nTotal + " 台（" + p.redundancy + "）") : "CDU：不适用",
           "流量 " + fmt(res.flow, 1) + " m³/h；主管 DN" + res.dn + (res.mains > 1 ? " × " + res.mains + " 路" : "") +
             "；冷板 " + res.coldPlates + " 片；快接头 " + res.qd + " 只",
           p.svc === "yes" ? ("整机组装：" + res.g.name + " × " + p.gpus_per_node + "，交期 " + res.assemblyWeeks +
             " 周，服务费 " + fmt(res.svcLo, 1) + "–" + fmt(res.svcHi, 1) + " 万元") : "整机：客户自备",
           "硬件成本 " + fmt(res.costTotal / 10000, 1) + " 万元；液冷造价 " + fmt(res.capexLo) + "–" +
             fmt(res.capexHi) + " 万元；总工期约 " + res.weeks + " 周",
           "", "以上为参数化估算框架，不构成正式设计。"];
      var txt = L.join("\n");
      if (navigator.clipboard) navigator.clipboard.writeText(txt);
      var b = $("btn-copy"), old = b.textContent;
      b.textContent = t("idx.btn.copied");
      setTimeout(function () {
        b.textContent = old;
        window.LC.applyI18n();
      }, 1600);
    });
  });

  /* 切换语言时重渲染动态结果 */
  document.addEventListener("lc:lang", function () {
    try {
      var p = readUI();
      render(compute(p));
    } catch (e) { /* 首屏尚未就绪 */ }
  });
})();
