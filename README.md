# loon-plugins

自用 Loon 插件（规则均对照真实抓包 HAR 生成并本地校验）。

## 高德地图净化（HAR 实测 · 合并版）

- 订阅：`https://raw.githubusercontent.com/abobb414/loon-plugins/main/Amap/Amap-clean.lpx`
- 脚本：`Amap/amap-ai-filter.js`（AI 首页信息流去 `Pmt*` 推广容器，插件通过 `[Script]` 远程引用）

Loon：插件 → + → URL 粘贴上面的订阅地址；或主配置 `[Plugin]` 加一行 `<url>, enabled=true`。

数据来源：高德 iOS 17.06.1.2019 完整抓包 HAR（356 条请求），逐一比对 URL、响应体与配置键。

### 包含内容（均可在插件参数面板分项开关）

| 参数 | 默认 | 作用 |
|---|---|---|
| 过滤AI首页推广卡片 | 开 | `ai.amap.com/v1/ai_rec/*` SSE 流：删 `modules` 里 `Pmt*` 容器并摘掉 `regions.content` 里对应节点，其余内容原样保留 |
| 开屏与活动配置 | 开 | `updatable/1` 响应里把 10 个键 / 20 个数值字段（开屏次数、活动提示、热词、酒店提示、结束页卡片等）置 0，其余 638 个键原样不动 |
| 上报与日志拦截 | 开 | 实测 102 条上报请求：ALC 采集、H5 日志、amapstream 上传、定位指纹、bootevent、支付宝 logUpload、卡顿打点、淘宝 mobileDispatch，返回与真实服务端一致的成功体（避免重试重发） |
| 开屏与搜索广告接口 | 开 | 旧版开屏/热词/搜索推广及 `alimama/splash_screen` 兜底（本次 HAR 未命中） |
| 首页工具与推荐卡片（试验） | 开 | 按简繁体标题过滤；当前版本未见对应端点 |
| 我的页面推广（试验） | 开 | 按简繁体标题过滤；当前版本未见对应端点 |

`[Rule]` 内另有 `DOMAIN,optimus-ads.amap.com,REJECT` 兜底（本次 HAR 未出现）。

### 注意

- `updatable/1` 的改写只把数字改 0，响应体字节长度不变（125,628 B），不能用 Content-Length 判断是否生效，要看 jq 是否被 Loon 正常执行。
- SSE 结束帧 `is_done:true` 原样保留，首页内容不整段 mock。
- 更新插件后需在 Loon 重新拉取插件（等 iCloud 同步或彻底重开 App）。

Mitm：`ai.amap.com, m5.amap.com, m5-x.amap.com, fp.amap.com, awaken.amap.com, mdap.alipay.com, kcart.alipay.com, amdc.m.taobao.com`
