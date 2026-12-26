// 高德 AI 首页信息流去推广卡片（Loon response script）
// 目标：ai.amap.com/v1/ai_rec/home_explore、home_qs 的 SSE 响应
// 做什么：删掉 modules 里以 Pmt 开头的推广容器（PmtContainer / PmtMultiCard），
//         并把它们从 regions.content 的渲染顺序里摘掉；其余事件原样保留。
(function () {
  var body = ($response && $response.body) || "";
  if (!body || body.indexOf("Pmt") === -1) { $done({}); return; }
  var changed = false;

  function clean(obj) {
    if (!obj || typeof obj !== "object") return;
    if (obj.modules && typeof obj.modules === "object" && !Array.isArray(obj.modules)) {
      Object.keys(obj.modules).forEach(function (k) {
        if (/^Pmt/.test(k)) { delete obj.modules[k]; changed = true; }
      });
    }
    if (obj.regions && obj.regions.content && Array.isArray(obj.regions.content)) {
      var before = obj.regions.content.length;
      obj.regions.content = obj.regions.content.filter(function (n) {
        return typeof n !== "string" || !/^Pmt/.test(n);
      });
      if (obj.regions.content.length !== before) changed = true;
    }
    Object.keys(obj).forEach(function (k) { clean(obj[k]); });
  }

  var out = body.split("\n").map(function (line) {
    if (line.indexOf("data:") !== 0) return line;
    var payload = line.slice(5).trim();
    if (!payload || payload === "[DONE]") return line;
    try {
      var j = JSON.parse(payload);
      clean(j);
      return "data: " + JSON.stringify(j);
    } catch (e) {
      return line;
    }
  });

  if (!changed) { $done({}); return; }
  $done({ body: out.join("\n") });
})();
