// 把 demo/ 打成一个可单文件分发的 HTML（发给同事只需要一个文件）
const fs = require('fs');
const path = require('path');
const root = __dirname;
const idx = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
const css = fs.readFileSync(path.join(root, 'styles.css'), 'utf8');
const jsFiles = ['data.js', 'js/app-core.js', 'js/pages-x.js', 'js/pages-g.js', 'js/pages-b.js', 'js/pages-c.js', 'js/pages-anno.js'];


// 把 img/ 下的小图转成 base64 内联，保证单文件可分发
function inlineImages(html) {
  const imgDir = path.join(root, 'img');
  if (!fs.existsSync(imgDir)) return html;
  const toDataUrl = (f) => {
    const ext = path.extname(f).toLowerCase().replace('.', '');
    const mime = ext === 'png' ? 'image/png' : 'image/jpeg';
    return 'data:' + mime + ';base64,' + fs.readFileSync(f).toString('base64');
  };
  for (const f of fs.readdirSync(imgDir)) {
    const full = path.join(imgDir, f);
    if (!fs.statSync(full).isFile()) continue;
    if (!/\.(jpe?g|png|webp|gif)$/i.test(f)) continue;
    html = html.split('img/' + f).join(toDataUrl(full));
  }
  return html;
}

let out = idx.replace('<link rel="stylesheet" href="styles.css">', '<style>\n' + css + '\n</style>');
for (const f of jsFiles) {
  const code = fs.readFileSync(path.join(root, f), 'utf8');
  out = out.replace('<script src="' + f + '"></script>', '<script>\n/* ==== ' + f + ' ==== */\n' + code + '\n</script>');
}
// 单文件版标题标注
out = inlineImages(out);
out = out.replace('<title>寺院数字化平台 · 一期演示原型 v0.1</title>',
  '<title>寺院数字化平台 · 一期演示原型 v0.1（单文件版）</title>');
const dest = path.join(root, '..', '寺院平台-一期演示原型.html');
fs.writeFileSync(dest, out, 'utf8');
console.log('written', dest, fs.statSync(dest).size, 'bytes');
