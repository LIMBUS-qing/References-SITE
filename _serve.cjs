// 本地预览服务器：服务此脚本所在目录（即 references-site）。
// 用法：  node _serve.cjs          （默认端口 8080）
//         node _serve.cjs 9000     （指定端口）
// 关闭：在运行它的窗口按 Ctrl + C。预览期间窗口必须保持开着。
const http = require('http'), fs = require('fs'), path = require('path');
const root = __dirname;                       // 服务脚本所在目录 = references-site
const port = parseInt(process.argv[2], 10) || 8080;
const t = {
  'html': 'text/html; charset=utf-8',
  'js': 'text/javascript; charset=utf-8',
  'json': 'application/json',
  'pdf': 'application/pdf',
  'css': 'text/css',
  'png': 'image/png', 'jpg': 'image/jpeg', 'svg': 'image/svg+xml'
};
const server = http.createServer((q, s) => {
  let u = decodeURIComponent(q.url.split('?')[0]);
  if (u === '/') u = '/index.html';
  const f = path.join(root, u);
  fs.readFile(f, (e, d) => {
    if (e) { s.writeHead(404); s.end('404 not found: ' + u + '\n(根目录: ' + root + ')'); return; }
    const ext = f.split('.').pop().toLowerCase();
    s.writeHead(200, { 'Content-Type': t[ext] || 'application/octet-stream' });
    s.end(d);
  });
});
server.on('error', (err) => {
  if (err.code === 'EADDRINUSE') {
    console.error('\n[错误] 端口 ' + port + ' 已被占用。');
    console.error('解决方法：换一个端口运行，例如：  node _serve.cjs ' + (port + 1));
    console.error('   或先关掉占用它的程序（通常是上一个没关的服务器窗口）。\n');
  } else {
    console.error(err);
  }
  process.exit(1);
});
server.listen(port, '127.0.0.1', () => {
  console.log('本地预览服务器已启动');
  console.log('服务目录: ' + root);
  console.log('请在浏览器访问: http://localhost:' + port + '/');
  console.log('关闭方法: 在此窗口按 Ctrl + C（预览时窗口必须保持开着）');
});
