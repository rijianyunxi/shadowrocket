
let body = $response.body;

if (body) {
  // 方式一：正则全局替换（还原你示例中的替换逻辑）
  body = body.replace(/"rxrq"\s*:\s*"(?:\\u[0-9a-fA-F]{4}){1,22}"/g, '"rxrq":"2026年09月01日"');
  body = body.replace(/"byrq"\s*:\s*"(?:\\u[0-9a-fA-F]{4}){1,22}"/g, '"byrq":"2030年06月30日"');
  body = body.replace(/"xjzt"\s*:\s*"[^"]*"/g, '"xjzt":"在籍（注册学籍）"');
  body = body.replace(/"xz"\s*:\s*"[^"]*"/g, '"xz":"4年"');
  body = body.replace(/"yxmc"\s*:\s*"[^"]*"/g, '"yxmc":"清华大学"');
}
$notification.post("接口响应捕获");
$done({ body });

