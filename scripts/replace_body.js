
// let body = $response.body;

// if (body) {
//   // 方式一：正则全局替换（还原你示例中的替换逻辑）
//   body = body.replace(/"rxrq"\s*:\s*"(?:\\u[0-9a-fA-F]{4}){1,22}"/g, '"rxrq":"2026年09月01日"');
//   body = body.replace(/"byrq"\s*:\s*"(?:\\u[0-9a-fA-F]{4}){1,22}"/g, '"byrq":"2030年06月30日"');
//   body = body.replace(/"xjzt"\s*:\s*"[^"]*"/g, '"xjzt":"在籍（注册学籍）"');
//   body = body.replace(/"xz"\s*:\s*"[^"]*"/g, '"xz":"4年"');
//   body = body.replace(/"yxmc"\s*:\s*"[^"]*"/g, '"yxmc":"清华大学"');
// }

// $done({ body });


let body = $response.body;

if (body) {
  // 截取前 200 个字符，避免响应体过长导致系统弹窗被截断或无法弹出
  let preview = body.length > 200 ? body.substring(0, 200) + "..." : body;

  // 发送系统通知弹窗：参数依次为 (标题, 副标题, 正文内容)
  $notification.post("接口响应捕获", $request.url, preview);
}

// 必须调用 $done() 放行请求，否则页面会一直处于加载卡死状态
$done({ body });