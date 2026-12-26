# loon-plugins

自用 Loon 插件。

## 高德地图去广告

- 订阅：`https://raw.githubusercontent.com/abobb414/loon-plugins/main/Amap/Amap-clean.lpx`

Loon：插件 → + → URL 粘贴上面的订阅地址；或主配置 `[Plugin]` 加一行 `<url>, enabled=true`。

插件内容（文件原样发布，见 `#!desc`）：

- 开屏广告、首页打车卡、榜单推荐流、导航结束页广告卡、打车与酒店运营弹窗
- `[Argument]` 4 个开关：`taxi` 隐藏首页打车卡、`feed` 隐藏首页榜单推荐流、`explore` 清空探索推荐流（默认关）、`extra` 补充规则（搜索/打车/我的）
- 基于高德 iOS 17.06.1 抓包；需开启 MitM 并信任 Loon 证书

`Amap/amap-ai-filter.js` 是早期版本通过 `[Script]` 引用的辅助脚本，当前插件已不再引用，仅留作备份。
