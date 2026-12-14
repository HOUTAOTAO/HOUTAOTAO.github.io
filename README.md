# Liquid Cooling Sizer · 液冷方案仿真器

一个**纯静态**的参数化液冷方案框架生成器。输入机柜功率、场地条件与整机配置，实时输出技术路线、CDU 配置、流量管径、服务器组装方案、成本与算力性价比、设备清单、分期计划，并附 **3090 → B300 十二平台对比表**。

无框架、无构建、无后端、无外部依赖。

**线上地址**：<https://mkay.site/>

---

## 本地预览

```
python serve.py          # 默认 8080，占用了会自动 +1
python serve.py 9000     # 指定端口
```

Windows 下也可以双击 `start.bat`。浏览器会自动打开。

---

## 多语言

启用 **简体中文 / English**，右上角可手动切换，选择会记在 `localStorage`（键名 `lc.lang`）。

### 首次访问时的自动判断顺序

| 优先级 | 依据 | 说明 |
|---|---|---|
| 1 | URL 参数 `?lang=zh` / `?lang=en` | 便于分享和推广链接，优先级最高 |
| 2 | `localStorage` 里的选择 | 访客手动切过就尊重他的选择 |
| 3 | **浏览器时区** | `Asia/Shanghai`、`Hong_Kong`、`Macau`、`Taipei` 判为中文；其余地区判为英文 |
| 4 | `navigator.languages` | 时区拿不到时，看浏览器首选语言是否 `zh` 开头 |
| 5 | 兜底 | 英文 |

新加坡、马来西亚等华人较多但商务以英文为主的地区，归入英文。

调试：浏览器控制台执行 `LC.debug()` 可看到当前语言和判定依据。

### 加一门语言

1. 打开 `assets/js/i18n.js`，复制 `DICT.zh` 整块，改键名为新语言码（如 `ja`）。
2. 逐条翻译，保留 `{变量名}` 占位符不动。
3. 在 `SUPPORTED` 数组里加上语言码。
4. 在页面 `.lang` 容器里加按钮：`<button data-lang-btn="ja">日本語</button>`。

其余代码不用改。

---

## 目录结构

```
├── index.html              仿真器（主页面）
├── solutions.html          技术路线参考
├── products.html           设备参考
├── method.html             计算口径与假设
├── assets/
│   ├── css/style.css       设计系统
│   ├── css/sim.css         仿真器样式（含打印样式）
│   ├── js/i18n.js          多语言引擎 + 地区判断 + 字典
│   ├── js/sim.js           计算模型 + 渲染
│   ├── js/main.js          导航、滚动显隐
│   └── img/                原创矢量图 + WhatsApp 二维码
├── serve.py                本地预览服务器（线上不需要）
├── start.bat               Windows 一键启动
├── .nojekyll               跳过 Jekyll
└── CNAME                   自定义域名
```

### 改计算口径

全部集中在 `assets/js/sim.js` 顶部常量：`CDU_CAPS`、`DN_LIST`、`RACK_AREA`、`V_MAIN`、
`NODE_OVERHEAD`、`MEM_STICK`、`NVME_DRIVE`、`GPU`、`PRICE`、`ROUTE`、`CLIMATE`。
改完同步更新 `method.html` 里的口径说明。

---

## 部署

仓库 `HOUTAOTAO/HOUTAOTAO.github.io` 通过 `.github/workflows/static.yml` 部署根目录，
推送 `main` 分支即自动发布。

### 自定义域名

`CNAME` 文件内容即对外域名。换域名时：

1. 改 `CNAME`（只写主机名，不带 `https://`）；
2. 到域名商配置解析：

   **裸域（mkay.site）** → 4 条 A 记录指向 GitHub Pages：

   ```
   185.199.108.153
   185.199.109.153
   185.199.110.153
   185.199.111.153
   ```

   **www 子域** → CNAME 指向 `houtaotao.github.io`

3. 仓库 **Settings → Pages** 里确认 Custom domain 已填好，并勾选 Enforce HTTPS。

> 域名解析生效通常几分钟到几小时。在解析生效前访问会 404，这是正常的。

---

## 已知边界

输出是**讨论框架**，不是设计文件。真实项目还需要逐时气象耦合、水力平衡与泵扬程、
冗余拓扑（环网 / A-B 路）、当地规范与认证。详见 `method.html` 的「已知局限」。

- 算力为 BF16 稠密估算值，**不是实测训练吞吐**（实测通常只有标称的 30–50%）。
- 成本只含硬件 BOM 与组装服务费，**不含液冷系统、软件与集群网络**。
- 组装交期是产能推算（120 节点/周），不是承诺交期。

---

## 浏览器支持

Chrome / Edge / Safari / Firefox 近两年版本。用到 `Object.assign`、`IntersectionObserver`、
CSS Grid 与 CSS 变量，不支持 IE。
