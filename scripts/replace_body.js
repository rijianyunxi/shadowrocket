let body = $response.body;
$notification.post("111");

if (!body || typeof body !== "string" || !body.includes('"rxrq"')) {
  $done({});
  return;
}

body = body.replace(/"rxrq"\s*:\s*"[^"]*"/g, '"rxrq":"2026年09月01日"');
body = body.replace(/"byrq"\s*:\s*"[^"]*"/g, '"byrq":"2030年06月30日"');
body = body.replace(/"xjzt"\s*:\s*"[^"]*"/g, '"xjzt":"在籍（注册学籍）"');
body = body.replace(/"xz"\s*:\s*"[^"]*"/g, '"xz":"4年"');
body = body.replace(/"yxmc"\s*:\s*"[^"]*"/g, '"yxmc":"清华大学"');

$notification.post("接口响应捕获", "", "学籍字段替换完成");

$done({ body });