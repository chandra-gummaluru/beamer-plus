// Builds student/circuit-lab.html from student/circuit-lab.src.html:
// compiles every <script type="text/babel"> block (JSX) ahead of time, so the
// page doesn't load Babel or compile in the browser, and switches React to
// its production build.
//
//   npm install --no-save @babel/standalone@7.29.0
//   node tools/build_circuit_lab.js
const Babel = require('@babel/standalone');
const fs = require('fs');
const path = require('path');
const root = path.join(__dirname, '..', 'student');
let s = fs.readFileSync(path.join(root, 'circuit-lab.src.html'), 'utf8');
let n = 0;
s = s.replace(/<script type="text\/babel">([\s\S]*?)<\/script>/g, (m, code) => {
  n++;
  return '<script>' + Babel.transform(code, { presets: ['react'], sourceType: 'script', retainLines: true }).code + '</script>';
});
s = s.replace(/<script src="https:\/\/cdn\.jsdelivr\.net\/npm\/@babel\/standalone@[^"]*" crossorigin><\/script>\r?\n/, '');
s = s.replace('react@18.3.1/umd/react.development.js', 'react@18.3.1/umd/react.production.min.js')
     .replace('react-dom@18.3.1/umd/react-dom.development.js', 'react-dom@18.3.1/umd/react-dom.production.min.js');
fs.writeFileSync(path.join(root, 'circuit-lab.html'), s);
console.log(`circuit-lab.html: ${n} script blocks compiled`);
