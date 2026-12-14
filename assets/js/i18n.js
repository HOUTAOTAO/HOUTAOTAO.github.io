/* ============================================================
   多语言引擎（当前启用：简体中文 / English）
   - 页面静态文案：HTML 上标 data-i18n="键"
   - 下拉选项：data-i18n="键"
   - 占位符：data-i18n-ph="键"
   - 仿真器动态文案：sim.js 里调用 t("键", {变量})
   加语言：往 DICT 里加一个语言块即可，其余不用改。
   ============================================================ */
(function () {
  "use strict";

  var DICT = {
    /* ================= 简体中文 ================= */
    zh: {
      "lang.name": "中文",
      "top.left": "液冷方案仿真器 · 参数化方案框架生成",
      "top.right": "输出为工程估算，非正式设计",
      "nav.sim": "仿真器",
      "nav.routes": "技术路线",
      "nav.equip": "设备参考",
      "nav.method": "计算口径",
      "nav.result": "查看结果",
      "nav.start": "开始仿真",
      "foot.desc": "一个参数化的液冷方案框架生成工具。输入机柜功率与场地条件，输出技术路线、系统配置、成本与算力、设备清单与分期建议，用于售前沟通与方案讨论。",
      "foot.nav": "导航",
      "foot.includes": "计算结果包含",
      "foot.usage": "使用说明",
      "foot.inc1": "技术路线与判定依据",
      "foot.inc2": "CDU 规格与数量",
      "foot.inc3": "流量、管径与末端数量",
      "foot.inc4": "成本与算力性价比",
      "foot.use1": "结果实时更新",
      "foot.use2": "可一键导出 / 打印",
      "foot.use3": "中英文切换",
      "foot.use4": "输出为估算，非正式设计",
      "foot.copy": "© {year} 液冷方案仿真器 · 开源静态站点",
      "foot.qr": "WhatsApp 扫码联系",
      "foot.qrTip": "用手机相机或 WhatsApp 扫码，直接发起对话",
      "foot.note": "参数与系数为工程经验值，正式项目以现场勘测与设备规格书为准。",

      /* ---------- 首页 ---------- */
      "idx.h1": "输入几个参数，先看方案框架",
      "idx.lede": "不用填表、不用等报价。把机柜功率、数量、场地条件和整机配置填进去，工具会算出技术路线、CDU 配置、流量与管径、整机成本、设备清单、分期计划和投资区间。想省事可以直接点左侧面板顶部的一组示例数据。",
      "idx.panel": "参数输入",
      "idx.panelHint": "改动任意一项，结果实时更新。",
      "idx.preset.small": "小型推理",
      "idx.preset.mid": "中型训练",
      "idx.preset.large": "大型训练",
      "idx.preset.retro": "存量改造",
      "idx.preset.pod": "预制舱极速",
      "idx.fs.site": "项目条件",
      "idx.fs.compute": "算力配置",
      "idx.fs.server": "服务器组装定制",
      "idx.fs.price": "零件单价（元）",
      "idx.fs.liquid": "液冷参数",
      "idx.fs.econ": "经济性参数",
      "idx.climate": "气候条件",
      "idx.climate.temperate": "温带 / 四季分明",
      "idx.climate.hot": "亚热带湿润 / 高温高湿",
      "idx.climate.cold": "寒冷地区",
      "idx.build": "建设类型",
      "idx.build.new": "新建",
      "idx.build.retro": "存量改造",
      "idx.form": "部署形式",
      "idx.form.room": "机房内",
      "idx.form.pod": "预制舱",
      "idx.urgency": "上线节奏",
      "idx.urgency.normal": "常规（6 个月以上）",
      "idx.urgency.fast": "较快（3–6 个月）",
      "idx.urgency.extreme": "极速（3 个月内）",
      "idx.racks": "机柜数量",
      "idx.racks.unit": "台",
      "idx.rackkw": "单柜功率",
      "idx.rackkw.unit": "kW / 柜",
      "idx.redun": "冗余等级",
      "idx.svc": "是否需要整机定制",
      "idx.svc.yes": "需要",
      "idx.svc.no": "自备整机",
      "idx.gpu": "GPU 平台",
      "idx.gpus": "每节点 GPU 数",
      "idx.gpus.unit": "卡",
      "idx.mem": "内存",
      "idx.mem.unit": "GB / 节点",
      "idx.nvme": "本地存储",
      "idx.nvme.unit": "TB / 节点",
      "idx.nic": "网络",
      "idx.nic.400": "400G IB / 节点 1 张",
      "idx.nic.800": "800G IB / 节点 1 张",
      "idx.nic.100": "100G 以太网 / 节点 1 张",
      "idx.chassis": "机箱形态",
      "idx.chassis.2u": "2U 机架式",
      "idx.chassis.4u": "4U 机架式",
      "idx.chassis.8u": "8U 机架式",
      "idx.assemble": "组装与交付",
      "idx.assemble.factory": "工厂预装",
      "idx.assemble.onsite": "现场组装",
      "idx.priceHint": "默认是示例价，请替换成你手上的实际报价。改完成本与性价比会立即重算。",
      "idx.p.gpu": "GPU 单卡",
      "idx.p.board": "主板 + CPU",
      "idx.p.mem": "内存",
      "idx.p.mem.unit": "元 / 64 GB 条",
      "idx.p.nvme": "NVMe",
      "idx.p.nvme.unit": "元 / 3.84 TB 块",
      "idx.p.psu": "电源",
      "idx.p.chassis": "机箱 + 结构件",
      "idx.p.nic": "网卡 / DPU",
      "idx.p.perNode": "元 / 节点",
      "idx.p.perStick": "元 / 64 GB 条",
      "idx.p.perDrive": "元 / 3.84 TB 块",
      "idx.route": "技术路线",
      "idx.route.auto": "自动推荐",
      "idx.route.dtc": "冷板式",
      "idx.route.imm": "浸没式",
      "idx.route.hybrid": "风液混合",
      "idx.supplyT": "供液温度",
      "idx.supplyT.unit": "°C",
      "idx.deltaT": "供回液温差 ΔT",
      "idx.deltaT.unit": "K",
      "idx.primary": "一次侧形式",
      "idx.primary.dry": "干冷器（闭式，耗水低）",
      "idx.primary.tower": "冷却塔（开式，效率高）",
      "idx.primary.chiller": "冷水机组（可低于露点）",
      "idx.price": "电价",
      "idx.price.unit": "元 / kWh",
      "idx.hours": "年运行小时",
      "idx.hours.unit": "h",
      "idx.pue": "目标 PUE",
      "idx.btn.reset": "恢复默认",
      "idx.btn.print": "导出 / 打印",
      "idx.btn.copy": "复制方案摘要",
      "idx.btn.copied": "已复制",
      "idx.card1": "关键指标",
      "idx.card2": "推荐技术路线",
      "idx.card3": "关键参数",
      "idx.card4": "服务器组装定制",
      "idx.card5": "主要设备清单",
      "idx.card6": "实施分期建议",
      "idx.card7": "需要留意的约束",
      "idx.card8": "下一步需要你提供的资料",
      "idx.card9": "附：多平台方案对比（3090 → B300）",
      "idx.cmpHint": "保持机柜数、单柜功率、机箱形态、内存与存储配置不变，只替换 GPU 平台。用来快速判断「同样的电和机柜，换成另一种卡划不划算」。",
      "idx.disclaimer": "关于这份结果：工具基于工程经验系数做参数化推算（CDU 按标准容量档位选型、流量按水当量比热计算、管径按 1.8 m/s 经济流速、造价按每 kW 区间估算）。它是用来快速对齐方案的讨论框架，不能替代正式设计——实际选型还需现场勘测、设备规格书与当地规范。计算口径见",

      /* ---------- 仿真器输出 ---------- */
      "sim.route.dtc": "冷板式液冷",
      "sim.route.imm": "浸没式液冷",
      "sim.route.hybrid": "风液混合改造",
      "sim.route.air": "风冷优先（不建议液冷）",
      "sim.kpi.itLoad": "实际配置 IT 负载",
      "sim.kpi.gpuCards": "GPU 总卡数",
      "sim.kpi.liquid": "液冷承担",
      "sim.kpi.route": "推荐技术路线",
      "sim.kpi.weeks": "估算工期",
      "sim.unit.card": "卡",
      "sim.unit.week": "周",
      "sim.rec.side": "一次侧：",
      "sim.rec.redun": "冗余：",
      "sim.rec.temp": "供/回液：",
      "sim.rec.basis": "判定依据：",
      "sim.rec.share": "液冷承担 {share}%，其余 {air} kW 由机房空调承担；按 {nodeKW} kW/节点、每柜 {npr} 个节点配置，共 {nodes} 个节点。",
      "sim.rec.pod": "采用预制舱形式，{pods} 个舱体。",
      "sim.rec.room": "采用机房内就地部署。",
      "sim.p.rated": "机柜额定 / 实际配置",
      "sim.p.nodeKW": "单节点功率（{gpu} × {n}）",
      "sim.p.nodes": "节点数（每柜 {npr} 个，受{limit}限制）",
      "sim.p.nodesVal": "{nodes} 个，GPU {cards} 卡",
      "sim.p.liquidAir": "液冷负荷 / 风侧残余",
      "sim.p.fluid": "换热介质",
      "sim.p.flow": "系统总流量",
      "sim.p.dn": "主管管径",
      "sim.p.dnVal": "DN{dn}{mains}（流速约 {v} m/s）",
      "sim.p.mains": " × {n} 路并联",
      "sim.p.qd": "快接头数量（每节点 2 只）",
      "sim.p.plates": "冷板数量（每 GPU 1 片）",
      "sim.p.manifolds": "Manifold 数量（每柜 1 套）",
      "sim.p.flops": "总算力（BF16 标称）",
      "sim.p.density": "算力密度",
      "sim.p.power": "整机功耗（PUE {pue}）",
      "sim.p.ups": "UPS 容量估算",
      "sim.p.area": "面积估算（IT 区 / 含配套）",
      "sim.p.energy": "年耗电 / 相对风冷节省",
      "sim.p.money": "年电费节省（电价 {price} 元/kWh）",
      "sim.p.capex": "液冷系统造价估算",
      "sim.limit.chassis": "机箱",
      "sim.limit.power": "功率",
      "sim.srv.config": "整机配置",
      "sim.srv.configVal": "{gpu} × {n} / 节点（{form}，{tdp} W）",
      "sim.srv.nodeKW": "节点功率",
      "sim.srv.nodeKWVal": "{kw} kW（GPU {gpu} kW + 其他 {ov} kW）",
      "sim.srv.memflops": "单节点显存 / 算力",
      "sim.srv.memflopsVal": "{vram} GB / {flops} TFLOPS（BF16 标称）",
      "sim.srv.mem": "内存",
      "sim.srv.memVal": "{gb} GB / 节点（64 GB/条 → {sticks} 条）",
      "sim.srv.nvme": "本地存储",
      "sim.srv.nvmeVal": "{tb} TB / 节点（3.84 TB NVMe × {n}）",
      "sim.srv.nic": "网络",
      "sim.srv.nic400": "400G IB / 节点 1 张",
      "sim.srv.nic800": "800G IB / 节点 1 张",
      "sim.srv.nic100": "100G 以太网 / 节点 1 张",
      "sim.srv.chassis": "机箱",
      "sim.srv.chassisVal": "{u} 机架式，适配冷板与分水器",
      "sim.srv.nodeCost": "单节点 BOM 成本",
      "sim.srv.nodeCostVal": "{cost}（含 {n} 卡 / 内存 / 存储 / 网卡 / 电源 / 机箱）",
      "sim.srv.totalCost": "整机总成本",
      "sim.srv.totalCostVal": "{cost}（{nodes} 节点，不含液冷与软件）",
      "sim.srv.delivery": "交付方式",
      "sim.srv.factory": "工厂整机预装 + 烧机后出运",
      "sim.srv.onsite": "散件到场后现场组装",
      "sim.srv.labor": "组装人力 / 交期",
      "sim.srv.laborVal": "{days} 人日 / {weeks} 周",
      "sim.srv.fee": "组装与测试服务费",
      "sim.srv.feeVal": "{lo} – {hi}（不含硬件）",
      "sim.srv.summary": "配置摘要",
      "sim.srv.qty": "物料数量",
      "sim.srv.priceNote": "GPU、内存等硬件的采购价随时点与渠道波动较大，本工具只按你输入的单价计算，不内置价格结论。",
      "sim.srv.tests": "出厂前必做的测试项",
      "sim.srv.test1": "冷板装配与气密性测试（保压 / 氦检，逐台留档）",
      "sim.srv.test2": "整机烧机与压力测试（GPU 满载 ≥2 小时，记录温度与功耗曲线）",
      "sim.srv.test3": "液冷回路流量与压差验证，快接头插拔与漏液检查",
      "sim.srv.test4": "BIOS / BMC / 固件版本统一，资产编号与配置清单交付",
      "sim.srv.off": "整机由客户自备。本工具只按 {nodeKW} kW/节点、{nodes} 个节点计算液冷配套（冷板 {plates} 片、快接头 {qd} 只、Manifold {mf} 套）。",
      "sim.srv.off2": "冷板需与整机厂商确认 GPU 封装与安装孔位后再开模。",
      "sim.bom.title": "设备",
      "sim.bom.spec": "规格",
      "sim.bom.qty": "数量",
      "sim.bom.note": "备注",
      "sim.bom.cdu": "CDU 冷却液分配单元",
      "sim.bom.cduNote": "{redun}（其中 {spare} 台备用）",
      "sim.bom.server": "整机（定制组装）",
      "sim.bom.serverNote": "工厂预装",
      "sim.bom.serverNote2": "现场组装",
      "sim.bom.plate": "液冷冷板",
      "sim.bom.plateSpec": "适配 {gpu}",
      "sim.bom.plateNote": "每 GPU 1 片",
      "sim.bom.manifold": "Manifold 分水器",
      "sim.bom.manifoldSpec": "按机柜节点数定制",
      "sim.bom.manifoldNote": "机柜背部安装",
      "sim.bom.uqdNote": "每节点进出各 1 只",
      "sim.bom.pipe": "二次侧管路",
      "sim.bom.pipeNote": "含阀门、排气、注液",
      "sim.bom.dry": "干冷器",
      "sim.bom.tower": "冷却塔",
      "sim.bom.chiller": "冷水机组",
      "sim.bom.drySpec": "约 {kw} kW",
      "sim.bom.dryNote": "含 12% 余量",
      "sim.bom.leak": "漏液检测与监控",
      "sim.bom.leakSpec": "机柜级 + 区域级",
      "sim.bom.leakNote": "接既有 DCIM",
      "sim.bom.pod": "预制液冷舱",
      "sim.bom.podSpec": "单舱约 2 MW",
      "sim.bom.podNote": "工厂预制、现场接水电",
      "sim.bom.rack": "液冷机柜",
      "sim.bom.rackNote": "随舱交付",
      "sim.bom.rackNote2": "就地部署",
      "sim.ph.1": "需求确认与热负荷核算：核实机柜功率曲线、场地条件、一次侧可用水温与配电余量；同步确认 GPU 平台与整机配置，锁定设计工况。",
      "sim.ph.2": "方案设计与下单：确定 CDU 规格与数量、{dn}、机柜排布与冗余策略；GPU 与整机物料齐套，冷板按封装开模。",
      "sim.ph.3": "制造与预装：核心部件生产、冷板装配与气密测试；{assemble}{pod}出厂前完成联调记录。",
      "sim.ph.3a": "整机组装 + 烧机（约 {weeks} 周）；",
      "sim.ph.3b": "舱体装配与保压测试；",
      "sim.ph.4": "到场安装与验收：整机上架、二次侧接管、注液排气、流量与温差调试，逐项验证漏液报警并移交文档。",
      "sim.cmp.platform": "平台",
      "sim.cmp.nodeKW": "节点功率",
      "sim.cmp.perRack": "每柜",
      "sim.cmp.cards": "总卡数",
      "sim.cmp.flops": "总算力",
      "sim.cmp.cost": "整机成本",
      "sim.cmp.perPf": "万元/PF",
      "sim.cmp.density": "算力密度",
      "sim.cmp.liquid": "液冷",
      "sim.cmp.current": "（当前）",
      "sim.cmp.note": "口径：机柜数、单柜功率、机箱形态、内存与存储配置保持不变，只替换 GPU 平台；成本 = 单节点 BOM × 节点数，不含液冷系统与软件；算力为 BF16 稠密估算值，非实测训练吞吐；★ = 单位算力成本最低。",
      "sim.cmp.best": "按当前单价与配置，「{name}」的单位算力成本最低（{v} 万元 / PFLOPS）；但显存、生态与训练效率不在本表口径内，选型需一并考虑。",
      "sim.cmp.unit.rack": "{n} 个",
      "sim.cmp.unit.kw": "{n} kW",
      "sim.cmp.unit.pf": "{n} PF",
      "sim.cmp.unit.wan": "{n} 万",
      "sim.cmp.unit.tfkw": "{n} TF/kW",
      "sim.liquid.optional": "可选（改装冷板）",
      "sim.liquid.optional2": "可选",
      "sim.liquid.suggest": "建议",
      "sim.liquid.must": "必须",
      "sim.liquid.tbd": "待定",
      "sim.need.1": "场地平面图与机柜排布意向（含层高、地板承重）",
      "sim.need.2": "可用配电容量与 UPS 余量",
      "sim.need.3": "一次侧可用水温、水质与室外干球/湿球温度",
      "sim.need.4": "GPU 型号、单节点功耗曲线与整机配置清单（决定冷板开模与电源选型）",
      "sim.need.5": "是否需要整机定制组装，以及内存/存储/网络的品牌与型号偏好",
      "sim.need.6": "上线时间与分期计划",
      "sim.need.7": "是否需要白牌 / OEM 供货，以及目标国别的认证要求",
      "sim.w.air": "单柜功率偏低，本方案不建议上液冷；如后续要升级到 40 kW 以上，建议现在把配电与管井预留到位。",
      "sim.w.dtSmall": "供回液温差 ΔT = {d} K 偏小，流量与管径会被放大，建议 5–8 K。",
      "sim.w.dtBig": "ΔT = {d} K 偏大，末端换热面积需加大，注意机柜内温度均匀性。",
      "sim.w.dry": "供液 {t} °C 低于环境露点安全区间，干冷器一般无法实现，建议改用冷水机组或提高供液温度。",
      "sim.w.vel": "主管流速约 {v} m/s 偏高（建议 ≤2.5），需增加并联路数或放大管径。",
      "sim.w.pue": "PUE 目标 {p} 偏激进，需一次侧与自然冷却同时到位才可能达到。",
      "sim.w.urgent": "极速上线叠加新建机房，土建与并网往往才是瓶颈，液冷与整机都不是关键路径。",
      "sim.w.imm": "单柜 {kw} kW 已超出常见浸没产品区间，需定制槽体与换热器。",
      "sim.w.chassis": "受机箱高度限制：42U 机柜按 {u}U/台只能放 {byU} 个节点，实际每柜仅 {kw} kW，机柜功率只用到 {pct}%。建议改用更低 U 数的机型，或提高单节点 GPU 数。",
      "sim.w.power": "按 {nodeKW} kW/节点配置，每柜只能放 {npr} 个节点（实际 {kw} kW），机柜功率利用率不足 75%，可考虑提高单柜功率选型。",
      "sim.w.generic": "GPU 平台未指定时，整机 BOM 只能按通用口径估算；确定具体型号后，BOM、功耗与冷板规格都要重算。",
      "sim.w.onsite": "到场组装会把整机工期压到关键路径上，快节奏项目建议改为工厂整机预装。",
      "sim.r.auto.air": "单柜 {kw} kW，低于液冷经济阈值（约 25 kW/柜），风冷即可满足。",
      "sim.r.auto.hybrid": "存量改造且单柜 {kw} kW，整柜替换代价高，风液混合可保留原有空调与配电，只换末端。",
      "sim.r.auto.imm": "单柜 {kw} kW 已超出冷板的可靠散热区间（≤130 kW），建议浸没式。",
      "sim.r.auto.dtc": "单柜 {kw} kW 落在冷板式最佳区间（25–130 kW），改造量小、兼容性最好。"
    },

    /* ================= English ================= */
    en: {
      "lang.name": "EN",
      "top.left": "Liquid Cooling Sizer · parametric framework generator",
      "top.right": "Engineering estimate — not a formal design",
      "nav.sim": "Sizer",
      "nav.routes": "Technology",
      "nav.equip": "Equipment",
      "nav.method": "Method",
      "nav.result": "View result",
      "nav.start": "Start",
      "foot.desc": "A parametric tool for liquid cooling frameworks. Enter rack power and site conditions to get the technology route, system sizing, cost and compute economics, equipment list and phasing — for pre-sales discussion.",
      "foot.nav": "Navigation",
      "foot.includes": "Output includes",
      "foot.usage": "Notes",
      "foot.inc1": "Route and decision basis",
      "foot.inc2": "CDU sizing and count",
      "foot.inc3": "Flow, pipe size, endpoints",
      "foot.inc4": "Cost and compute economics",
      "foot.use1": "Live recalculation",
      "foot.use2": "Export / print",
      "foot.use3": "Chinese / English",
      "foot.use4": "Estimate only, not a design",
      "foot.copy": "© {year} Liquid Cooling Sizer · static site",
      "foot.qr": "Chat on WhatsApp",
      "foot.qrTip": "Scan with your phone camera or the WhatsApp app",
      "foot.note": "Coefficients are engineering rules of thumb. Real projects require site survey and datasheets.",

      "idx.h1": "Enter a few parameters, get a framework",
      "idx.lede": "No forms, no waiting for a quote. Put in rack power, rack count, site conditions and server config — the tool returns the technology route, CDU sizing, flow and pipe size, server cost, equipment list, phasing and budget range. In a hurry, click one of the presets at the top of the left panel.",
      "idx.panel": "Parameters",
      "idx.panelHint": "Results recalculate as you type.",
      "idx.preset.small": "Small inference",
      "idx.preset.mid": "Mid training",
      "idx.preset.large": "Large training",
      "idx.preset.retro": "Retrofit",
      "idx.preset.pod": "Fast pod",
      "idx.fs.site": "Project",
      "idx.fs.compute": "Compute",
      "idx.fs.server": "Server build",
      "idx.fs.price": "Part prices (CNY)",
      "idx.fs.liquid": "Liquid loop",
      "idx.fs.econ": "Economics",
      "idx.climate": "Climate",
      "idx.climate.temperate": "Temperate",
      "idx.climate.hot": "Subtropical / hot & humid",
      "idx.climate.cold": "Cold region",
      "idx.build": "Build type",
      "idx.build.new": "New build",
      "idx.build.retro": "Retrofit",
      "idx.form": "Deployment",
      "idx.form.room": "In-room",
      "idx.form.pod": "Prefab pod",
      "idx.urgency": "Timeline",
      "idx.urgency.normal": "Normal (6+ months)",
      "idx.urgency.fast": "Fast (3–6 months)",
      "idx.urgency.extreme": "Extreme (<3 months)",
      "idx.racks": "Rack count",
      "idx.racks.unit": "racks",
      "idx.rackkw": "Power per rack",
      "idx.rackkw.unit": "kW / rack",
      "idx.redun": "Redundancy",
      "idx.svc": "Custom server build",
      "idx.svc.yes": "Yes",
      "idx.svc.no": "Customer-supplied",
      "idx.gpu": "GPU platform",
      "idx.gpus": "GPUs per node",
      "idx.gpus.unit": "cards",
      "idx.mem": "Memory",
      "idx.mem.unit": "GB / node",
      "idx.nvme": "Local storage",
      "idx.nvme.unit": "TB / node",
      "idx.nic": "Network",
      "idx.nic.400": "400G IB / 1 per node",
      "idx.nic.800": "800G IB / 1 per node",
      "idx.nic.100": "100G Ethernet / 1 per node",
      "idx.chassis": "Chassis",
      "idx.chassis.2u": "2U rackmount",
      "idx.chassis.4u": "4U rackmount",
      "idx.chassis.8u": "8U rackmount",
      "idx.assemble": "Assembly & delivery",
      "idx.assemble.factory": "Factory-built",
      "idx.assemble.onsite": "On-site build",
      "idx.priceHint": "Placeholder prices — replace with your own quotes. Costs recalculate immediately.",
      "idx.p.gpu": "GPU card",
      "idx.p.board": "Board + CPU",
      "idx.p.mem": "Memory",
      "idx.p.mem.unit": "CNY / 64 GB stick",
      "idx.p.nvme": "NVMe",
      "idx.p.nvme.unit": "CNY / 3.84 TB drive",
      "idx.p.psu": "PSU",
      "idx.p.chassis": "Chassis + structure",
      "idx.p.nic": "NIC / DPU",
      "idx.p.perNode": "CNY / node",
      "idx.p.perStick": "CNY / 64 GB",
      "idx.p.perDrive": "CNY / 3.84 TB",
      "idx.route": "Technology route",
      "idx.route.auto": "Auto recommend",
      "idx.route.dtc": "Direct-to-chip",
      "idx.route.imm": "Immersion",
      "idx.route.hybrid": "Hybrid",
      "idx.supplyT": "Supply temperature",
      "idx.supplyT.unit": "°C",
      "idx.deltaT": "Supply/return ΔT",
      "idx.deltaT.unit": "K",
      "idx.primary": "Primary loop",
      "idx.primary.dry": "Dry cooler (closed, low water)",
      "idx.primary.tower": "Cooling tower (open, efficient)",
      "idx.primary.chiller": "Chiller (below dew point)",
      "idx.price": "Power price",
      "idx.price.unit": "CNY / kWh",
      "idx.hours": "Operating hours",
      "idx.hours.unit": "h / yr",
      "idx.pue": "Target PUE",
      "idx.btn.reset": "Reset",
      "idx.btn.print": "Export / print",
      "idx.btn.copy": "Copy summary",
      "idx.btn.copied": "Copied",
      "idx.card1": "Key metrics",
      "idx.card2": "Recommended route",
      "idx.card3": "Key parameters",
      "idx.card4": "Server build",
      "idx.card5": "Equipment list",
      "idx.card6": "Phasing",
      "idx.card7": "Constraints to watch",
      "idx.card8": "What we need from you next",
      "idx.card9": "Appendix: multi-platform comparison (3090 → B300)",
      "idx.cmpHint": "Rack count, power per rack, chassis, memory and storage stay fixed — only the GPU platform changes. Use it to judge whether a different card is worth it on the same power and rack budget.",
      "idx.disclaimer": "About this output: the tool applies engineering rules of thumb (CDU selected from standard capacity steps, flow from water-equivalent heat capacity, pipe sized at 1.8 m/s, cost from a per-kW range). It is a discussion framework to align a proposal quickly and cannot replace a formal design — real sizing needs a site survey, datasheets and local codes. Calculation basis:",

      "sim.route.dtc": "Direct-to-chip",
      "sim.route.imm": "Immersion",
      "sim.route.hybrid": "Hybrid retrofit",
      "sim.route.air": "Air cooling (liquid not needed)",
      "sim.kpi.itLoad": "Configured IT load",
      "sim.kpi.gpuCards": "Total GPUs",
      "sim.kpi.liquid": "Liquid-cooled load",
      "sim.kpi.route": "Recommended route",
      "sim.kpi.weeks": "Estimated lead time",
      "sim.unit.card": "cards",
      "sim.unit.week": "weeks",
      "sim.rec.side": "Primary loop: ",
      "sim.rec.redun": "Redundancy: ",
      "sim.rec.temp": "Supply/return: ",
      "sim.rec.basis": "Decision basis: ",
      "sim.rec.share": "Liquid handles {share}%; the remaining {air} kW is left to the room cooling. At {nodeKW} kW/node and {npr} nodes per rack, that is {nodes} nodes in total.",
      "sim.rec.pod": " Delivered as prefabricated pods ({pods}).",
      "sim.rec.room": " Deployed in-room.",
      "sim.p.rated": "Rack rating / configured",
      "sim.p.nodeKW": "Node power ({gpu} × {n})",
      "sim.p.nodes": "Nodes ({npr} per rack, {limit}-limited)",
      "sim.p.nodesVal": "{nodes} nodes, {cards} GPUs",
      "sim.p.liquidAir": "Liquid load / air residual",
      "sim.p.fluid": "Coolant",
      "sim.p.flow": "Total flow",
      "sim.p.dn": "Main pipe",
      "sim.p.dnVal": "DN{dn}{mains} (~{v} m/s)",
      "sim.p.mains": " × {n} parallel",
      "sim.p.qd": "Quick disconnects (2 per node)",
      "sim.p.plates": "Cold plates (1 per GPU)",
      "sim.p.manifolds": "Manifolds (1 per rack)",
      "sim.p.flops": "Total compute (BF16)",
      "sim.p.density": "Compute density",
      "sim.p.power": "Facility power (PUE {pue})",
      "sim.p.ups": "UPS capacity (est.)",
      "sim.p.area": "Area (IT zone / with plant)",
      "sim.p.energy": "Annual energy / saved vs air",
      "sim.p.money": "Annual saving (at {price} CNY/kWh)",
      "sim.p.capex": "Liquid cooling capex (est.)",
      "sim.limit.chassis": "chassis",
      "sim.limit.power": "power",
      "sim.srv.config": "Configuration",
      "sim.srv.configVal": "{gpu} × {n} per node ({form}, {tdp} W)",
      "sim.srv.nodeKW": "Node power",
      "sim.srv.nodeKWVal": "{kw} kW (GPU {gpu} kW + {ov} kW other)",
      "sim.srv.memflops": "VRAM / compute per node",
      "sim.srv.memflopsVal": "{vram} GB / {flops} TFLOPS (BF16)",
      "sim.srv.mem": "Memory",
      "sim.srv.memVal": "{gb} GB per node (64 GB → {sticks} sticks)",
      "sim.srv.nvme": "Local storage",
      "sim.srv.nvmeVal": "{tb} TB per node (3.84 TB NVMe × {n})",
      "sim.srv.nic": "Network",
      "sim.srv.nic400": "400G IB, 1 per node",
      "sim.srv.nic800": "800G IB, 1 per node",
      "sim.srv.nic100": "100G Ethernet, 1 per node",
      "sim.srv.chassis": "Chassis",
      "sim.srv.chassisVal": "{u} rackmount, ready for cold plates and manifold",
      "sim.srv.nodeCost": "BOM per node",
      "sim.srv.nodeCostVal": "{cost} (incl. {n} GPUs, memory, storage, NIC, PSU, chassis)",
      "sim.srv.totalCost": "Total hardware cost",
      "sim.srv.totalCostVal": "{cost} ({nodes} nodes, excl. liquid cooling and software)",
      "sim.srv.delivery": "Delivery",
      "sim.srv.factory": "Factory-built and burn-in tested before shipping",
      "sim.srv.onsite": "Built on site from parts",
      "sim.srv.labor": "Labour / lead time",
      "sim.srv.laborVal": "{days} person-days / {weeks} weeks",
      "sim.srv.fee": "Assembly & test fee",
      "sim.srv.feeVal": "{lo} – {hi} (hardware excluded)",
      "sim.srv.summary": "Configuration",
      "sim.srv.qty": "Bill of materials",
      "sim.srv.priceNote": "Component prices move; the tool uses the unit prices you enter and does not carry a built-in price view.",
      "sim.srv.tests": "Mandatory factory tests",
      "sim.srv.test1": "Cold plate assembly and leak test (pressure hold / helium, recorded per unit)",
      "sim.srv.test2": "Burn-in and stress test (GPU at full load ≥2 h, thermal and power curves logged)",
      "sim.srv.test3": "Loop flow and differential pressure verification, QD mating and leak check",
      "sim.srv.test4": "BIOS / BMC / firmware aligned; asset tags and as-built BOM handed over",
      "sim.srv.off": "Servers supplied by the customer. The tool sizes only the liquid cooling for {nodes} nodes at {nodeKW} kW/node ({plates} cold plates, {qd} QDs, {mf} manifolds).",
      "sim.srv.off2": "Cold plate tooling requires the GPU package and mounting-hole drawing from the server vendor.",
      "sim.bom.title": "Item",
      "sim.bom.spec": "Spec",
      "sim.bom.qty": "Qty",
      "sim.bom.note": "Note",
      "sim.bom.cdu": "CDU",
      "sim.bom.cduNote": "{redun} ({spare} standby)",
      "sim.bom.server": "Server (custom build)",
      "sim.bom.serverNote": "Factory-built",
      "sim.bom.serverNote2": "On-site build",
      "sim.bom.plate": "Cold plates",
      "sim.bom.plateSpec": "For {gpu}",
      "sim.bom.plateNote": "1 per GPU",
      "sim.bom.manifold": "Manifolds",
      "sim.bom.manifoldSpec": "Customised to node count",
      "sim.bom.manifoldNote": "Rear of rack",
      "sim.bom.uqdNote": "Supply and return per node",
      "sim.bom.pipe": "Secondary piping",
      "sim.bom.pipeNote": "Valves, venting, filling",
      "sim.bom.dry": "Dry cooler",
      "sim.bom.tower": "Cooling tower",
      "sim.bom.chiller": "Chiller",
      "sim.bom.drySpec": "~{kw} kW",
      "sim.bom.dryNote": "Includes 12% margin",
      "sim.bom.leak": "Leak detection & monitoring",
      "sim.bom.leakSpec": "Rack level + zone level",
      "sim.bom.leakNote": "Integrates with existing DCIM",
      "sim.bom.pod": "Prefabricated pod",
      "sim.bom.podSpec": "~2 MW per pod",
      "sim.bom.podNote": "Factory-built, connect water and power",
      "sim.bom.rack": "Liquid-cooled racks",
      "sim.bom.rackNote": "Shipped with pod",
      "sim.bom.rackNote2": "In-room",
      "sim.ph.1": "Requirements and heat load: verify rack power profile, site conditions, available primary water temperature and spare electrical capacity; confirm GPU platform and server configuration to lock the design case.",
      "sim.ph.2": "Design and ordering: fix CDU size and count, {dn}, rack layout and redundancy strategy; complete GPU and server material set and cut cold plate tooling to the package.",
      "sim.ph.3": "Manufacturing and pre-assembly: core components produced, cold plates assembled and leak-tested; {assemble}{pod}full integration record completed before shipment.",
      "sim.ph.3a": "server assembly and burn-in (~{weeks} weeks); ",
      "sim.ph.3b": "pod assembly and pressure test; ",
      "sim.ph.4": "Site installation and acceptance: servers racked, secondary loop connected, filling and venting, flow and ΔT commissioned, leak alarms verified item by item, documentation handed over.",
      "sim.cmp.platform": "Platform",
      "sim.cmp.nodeKW": "Node power",
      "sim.cmp.perRack": "Per rack",
      "sim.cmp.cards": "GPUs",
      "sim.cmp.flops": "Compute",
      "sim.cmp.cost": "HW cost",
      "sim.cmp.perPf": "k CNY/PF",
      "sim.cmp.density": "Density",
      "sim.cmp.liquid": "Liquid",
      "sim.cmp.current": " (current)",
      "sim.cmp.note": "Basis: rack count, power per rack, chassis, memory and storage are held constant and only the GPU platform changes. Cost = BOM per node × nodes, excluding liquid cooling and software. Compute is an estimated BF16 dense figure, not measured training throughput. ★ = lowest cost per PFLOPS.",
      "sim.cmp.best": "At the current prices and configuration, {name} has the lowest cost per PFLOPS ({v} k CNY/PF). VRAM, software ecosystem and real training efficiency are outside this table and must be weighed separately.",
      "sim.cmp.unit.rack": "{n}",
      "sim.cmp.unit.kw": "{n} kW",
      "sim.cmp.unit.pf": "{n} PF",
      "sim.cmp.unit.wan": "{n}0k",
      "sim.cmp.unit.tfkw": "{n} TF/kW",
      "sim.liquid.optional": "Optional (retrofit plate)",
      "sim.liquid.optional2": "Optional",
      "sim.liquid.suggest": "Recommended",
      "sim.liquid.must": "Required",
      "sim.liquid.tbd": "TBD",
      "sim.need.1": "Floor plan and rack layout intent (height, floor loading)",
      "sim.need.2": "Available electrical capacity and UPS headroom",
      "sim.need.3": "Primary water temperature, water quality, outdoor dry/wet bulb",
      "sim.need.4": "GPU model, per-node power curve and server BOM (drives cold plate tooling and PSU choice)",
      "sim.need.5": "Whether custom build is required, plus memory/storage/network brand preferences",
      "sim.need.6": "Go-live date and phasing plan",
      "sim.need.7": "White-label / OEM supply, and certification requirements for the destination country",
      "sim.w.air": "Rack power is low; liquid cooling is not warranted here. If you expect to grow past 40 kW/rack later, pre-provision the power and pipe shafts now.",
      "sim.w.dtSmall": "ΔT of {d} K is small and will inflate flow and pipe size; 5–8 K is typical.",
      "sim.w.dtBig": "ΔT of {d} K is large; endpoint heat exchangers must be bigger and rack-level uniformity needs attention.",
      "sim.w.dry": "Supply at {t} °C is below the safe dew-point band; a dry cooler generally cannot deliver this — use a chiller or raise the supply temperature.",
      "sim.w.vel": "Main loop velocity around {v} m/s is high (keep ≤2.5); add a parallel run or increase pipe size.",
      "sim.w.pue": "A PUE target of {p} is aggressive; it needs both an efficient primary loop and free cooling.",
      "sim.w.urgent": "An extreme schedule on a new build usually bottlenecks on civil works and grid connection, not on liquid cooling or servers.",
      "sim.w.imm": "{kw} kW per rack is beyond common immersion products; tank and heat exchanger would be custom.",
      "sim.w.chassis": "Chassis height binds first: at {u}U per unit a 42U rack takes only {byU} nodes, so each rack carries just {kw} kW ({pct}% of rating). Consider a lower-U chassis or more GPUs per node.",
      "sim.w.power": "At {nodeKW} kW/node a rack takes only {npr} nodes ({kw} kW), leaving rack power under 75% utilised. Consider a higher power per rack.",
      "sim.w.generic": "With no GPU platform selected, the server BOM is a generic estimate; once the model is fixed, BOM, power and cold plate specs must be recalculated.",
      "sim.w.onsite": "On-site assembly puts server build on the critical path; for fast projects prefer factory-built units.",
      "sim.r.auto.air": "{kw} kW per rack is below the liquid cooling threshold (~25 kW/rack); air cooling is sufficient.",
      "sim.r.auto.hybrid": "Retrofit at {kw} kW per rack: a full rack swap is costly, so a hybrid keeps the existing air handling and power and replaces only the endpoint.",
      "sim.r.auto.imm": "{kw} kW per rack exceeds the reliable range of cold plates (≤130 kW); immersion is recommended.",
      "sim.r.auto.dtc": "{kw} kW per rack sits in the sweet spot for direct-to-chip (25–130 kW) — least modification, best compatibility."
    }
  };

  var LANG_KEY = "lc.lang";
  var SUPPORTED = ["zh", "en"];
  var current = null;       // null = 尚未决定
  var detected = null;      // 记录自动判断结果，便于排查

  /* 中文优先的时区（港澳台 + 中国大陆）。其余时区一律英文。
     新加坡 / 马来西亚 / 其他地区虽然华人多，但商务场景以英文为主，归入英文。 */
  var ZH_TZ = {
    "Asia/Shanghai": 1, "Asia/Chongqing": 1, "Asia/Urumqi": 1, "Asia/Harbin": 1,
    "Asia/Hong_Kong": 1, "Asia/Macau": 1, "Asia/Taipei": 1,
    "PRC": 1, "Hongkong": 1, "Taipei": 1, "Asia/Beijing": 1
  };

  function normLang(v) {
    if (!v) return null;
    v = String(v).toLowerCase();
    if (v.indexOf("zh") === 0 || v === "cn" || v === "chs" || v === "cht") return "zh";
    if (v.indexOf("en") === 0) return "en";
    return DICT[v] ? v : null;
  }

  /* 按优先级判定语言 */
  function detectLang() {
    /* 1. URL 参数 ?lang=zh / ?lang=en（便于分享和推广链接） */
    try {
      var q = new URLSearchParams(location.search).get("lang");
      var nq = normLang(q);
      if (nq) { detected = "url"; return nq; }
    } catch (e) {}

    /* 2. 访客手动选过，尊重他的选择 */
    try {
      var saved = localStorage.getItem(LANG_KEY);
      if (saved && DICT[saved]) { detected = "saved"; return saved; }
    } catch (e) {}

    /* 3. 时区 → 地区 */
    try {
      var tz = (Intl.DateTimeFormat().resolvedOptions().timeZone) || "";
      if (tz) {
        if (ZH_TZ[tz]) { detected = "tz:" + tz; return "zh"; }
        detected = "tz:" + tz;
        return "en";
      }
    } catch (e) {}

    /* 4. 浏览器语言 */
    try {
      var list = navigator.languages && navigator.languages.length
        ? navigator.languages : [navigator.language || ""];
      for (var i = 0; i < list.length; i++) {
        var nl = normLang(list[i]);
        if (nl) { detected = "nav:" + list[i]; return nl; }
      }
    } catch (e) {}

    /* 5. 兜底：英文（站点主要面向海外客户） */
    detected = "default";
    return "en";
  }

  function getLang() {
    if (!current) current = detectLang();
    return current;
  }

  function t(key, vars) {
    var d = DICT[current] || DICT.zh;
    var s = d[key];
    if (s == null) s = (DICT.zh[key] != null ? DICT.zh[key] : key);
    if (vars) {
      s = s.replace(/\{(\w+)\}/g, function (m, k) {
        return vars[k] != null ? vars[k] : m;
      });
    }
    return s;
  }

  function applyI18n() {
    var d = DICT[current] || DICT.zh;
    document.documentElement.lang = (current === "zh") ? "zh-CN" : "en";

    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      var k = el.getAttribute("data-i18n");
      if (d[k] == null) return;
      if (el.tagName === "OPTION") el.textContent = d[k];
      else el.textContent = d[k];
    });
    document.querySelectorAll("[data-i18n-ph]").forEach(function (el) {
      var k = el.getAttribute("data-i18n-ph");
      if (d[k] != null) el.setAttribute("placeholder", d[k]);
    });
    document.querySelectorAll("[data-i18n-title]").forEach(function (el) {
      var k = el.getAttribute("data-i18n-title");
      if (d[k] != null) el.setAttribute("title", d[k]);
    });
    document.querySelectorAll("[data-lang-btn]").forEach(function (b) {
      b.classList.toggle("on", b.getAttribute("data-lang-btn") === current);
    });
    document.querySelectorAll("[data-lang-show]").forEach(function (el) {
      el.style.display = (el.getAttribute("data-lang-show") === current) ? "" : "none";
    });
    document.dispatchEvent(new CustomEvent("lc:lang", { detail: { lang: current } }));
  }

  function setLang(lang) {
    if (!DICT[lang]) return;
    current = lang;
    detected = "manual";
    try { localStorage.setItem(LANG_KEY, lang); } catch (e) {}
    applyI18n();
  }

  /* 供其它字典文件扩展用（如 i18n-doc.js） */
  function extend(extra) {
    if (!extra) return;
    Object.keys(extra).forEach(function (l) {
      if (!DICT[l]) DICT[l] = {};
      Object.keys(extra[l]).forEach(function (k) { DICT[l][k] = extra[l][k]; });
    });
    applyI18n();
  }

  window.LC = {
    extend: extend,
    t: t,
    setLang: setLang,
    getLang: getLang,
    applyI18n: applyI18n,
    supported: SUPPORTED,
    /* 排查用：返回 { lang, detected } */
    debug: function () { return { lang: getLang(), detected: detected }; }
  };
  window.t = t;

  document.addEventListener("DOMContentLoaded", function () {
    getLang();
    applyI18n();
    document.querySelectorAll("[data-lang-btn]").forEach(function (b) {
      b.addEventListener("click", function () { setLang(b.getAttribute("data-lang-btn")); });
    });
  });
})();
