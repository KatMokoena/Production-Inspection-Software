// Minimal static server for previewing the simulator locally: node serve.js
//   http://localhost:8765/        the installed line
//   http://localhost:8765/50cm    trial layout: reject station 50 cm after the cameras
const http = require('http'), fs = require('fs'), path = require('path');
const files = { '/': 'blendcor-3d-line-simulator.html', '/50cm': 'blendcor-3d-line-simulator-50cm.html' };
http.createServer((req, res) => {
  const name = files[req.url.split('?')[0]] || files['/'];
  res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-store' });
  fs.createReadStream(path.join(__dirname, name)).pipe(res);
}).listen(8765, () => console.log('Simulator at http://localhost:8765/ (installed) and http://localhost:8765/50cm (50 cm trial)'));
