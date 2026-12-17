// jd_price_ck.js — 京东比价获取脚本
// 获取慢慢买请求的 CK 并存入本地存储，供 jd_price.js 嵌入比价时使用。

export default async function (ctx) {
  const body = await ctx.request.text();
  if (body && body.indexOf("c_mmbDevId") !== -1) {
    if (ctx.storage.get("manmanbuy_val") !== body) ctx.storage.set("manmanbuy_val", body);
    try {
      const fp = fingerprint(body);
      if (ctx.storage.get("manmanbuy_fp") !== fp) {
        ctx.storage.set("manmanbuy_fp", fp);
        ctx.notify({ title: "京东比价", body: "获取慢慢买ck成功🎉" });
      }
    } catch (e) {}
  }
  if (body) return { body };
}

function fingerprint(body) {
  const params = {};
  for (const pair of body.split("&")) {
    const i = pair.indexOf("=");
    if (i === -1) continue;
    params[decodeURIComponent(pair.slice(0, i))] = decodeURIComponent(pair.slice(i + 1) || "");
  }
  for (const k of ["t", "token"]) delete params[k];
  return Object.keys(params).sort().map((k) => k + "=" + params[k]).join("&");
}
