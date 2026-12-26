# loon-plugins

自用 Loon 插件（规则均对照真实抓包 HAR 生成并本地校验）。

## 高德地图净化（HAR 实测版）

- 订阅：`https://raw.githubusercontent.com/abobb414/loon-plugins/main/Amap/Amap-clean.lpx`
- 脚本：`Amap/amap-ai-filter.js`（AI 首页信息流去 `PmtContainer` 推广容器）

Loon：插件 → + → URL 粘贴上面的订阅地址；或主配置 `[Plugin]` 加一行 `<url>, enabled=true`。

### 包含内容

1. `ai.amap.com/v1/ai_rec/*` SSE 流：删掉 `modules` 里 `Pmt*` 推广容器并从 `regions.content` 摘掉（参数 `过滤AI首页推广卡片` 可关）。
2. `m5.amap.com/ws/shield/frogserver/aocs/updatable/1`：把 32 个开屏/活动/推广/商家入驻类开关置为 `{"status":1,"version":"","value":""}`。
3. 上报追踪拦截：`amdc.m.taobao.com/amdc/mobileDispatch`、`m5-x.amap.com` 的 `alc/collect` 与 `amapstream/upload`、`fp.amap.com/.../fp/reports`、`awaken.amap.com/ws/h5_log`、`m5.amap.com/ws/feature/preheat/bootevent`、`mdap.alipay.com/loggw/logUpload.do`、`kcart.alipay.com/web/bi.do`，以及 `m5.amap.com/ws/valueadded/alimama/splash_screen` 兜底。

Mitm：`m5.amap.com, m5-x.amap.com, fp.amap.com, awaken.amap.com, ai.amap.com, mdap.alipay.com, kcart.alipay.com, amdc.m.taobao.com`
