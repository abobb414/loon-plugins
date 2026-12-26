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

## 闲鱼去广告

- 订阅：`https://raw.githubusercontent.com/abobb414/loon-plugins/main/Goofish/Goofish-remove-ads.lpx`

插件内容（文件原样发布，见 `#!desc`）：

- 开屏广告、首页与同城信息流广告、搜索结果广告、详情页推荐广告、首页悬浮广告
- `[Argument]` 1 个开关：`tidy` 精简推荐内容（默认关）
- 基于闲鱼 iOS 7.29.70 抓包；启用后需卸载重装闲鱼；需开启 MitM 并信任 Loon 证书

## 京东去广告

- 订阅：`https://raw.githubusercontent.com/abobb414/loon-plugins/main/JD/JD-remove-ads.lpx`

插件内容（文件原样发布，见 `#!desc`）：

- 开屏广告、首页弹窗与悬浮广告、我的/订单/物流页推广横幅
- `[Argument]` 1 个开关：`tidy` 精简推荐内容（默认关）
- 整理自公开规则（zbsdsb / Hey-sayiwanna / y0unge / RuCu6 等），无京东抓包、未实测；建议启用后重装京东；需开启 MitM 并信任 Loon 证书
