/* 把 src/ 拆分的源码内联成单文件 index.html（与工作电脑上的导出方式一致） */
const fs = require('fs');
const path = require('path');
const root = __dirname;
const src = path.join(root, 'src');
let html = fs.readFileSync(path.join(src, 'index.html'), 'utf8');
const css = fs.readFileSync(path.join(src, 'styles.css'), 'utf8').replace(/\s+$/, '');
html = html.replace(
  '<link rel="stylesheet" href="styles.css">',
  '<style>\n' + css + '\n</style>'
);
html = html.replace(/<script src="([^"]+)"><\/script>/g, function (m, p) {
  const body = fs.readFileSync(path.join(src, p), 'utf8').replace(/\s+$/, '');
  return '<script>\n/* ==== ' + p + ' ==== */\n' + body + '\n</script>';
});
fs.writeFileSync(path.join(root, 'index.html'), html, 'utf8');
console.log('built index.html', Buffer.byteLength(html), 'bytes');
