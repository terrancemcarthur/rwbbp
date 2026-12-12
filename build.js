// Publish only public site files; keep repository, tests and design sources private.
const fs = require('node:fs');
const path = require('node:path');
const output = path.join(__dirname, 'public');
fs.rmSync(output, {recursive:true, force:true});
fs.mkdirSync(output, {recursive:true});
for (const name of fs.readdirSync(__dirname)) {
  if (/\.html$/.test(name) || ['styles.css','ui.css','fonts.css','script.js','email-signature.js','robots.txt','sitemap.xml','favicon.ico','_headers'].includes(name)) {
    fs.copyFileSync(path.join(__dirname,name), path.join(output,name));
  }
}
fs.cpSync(path.join(__dirname,'assets'),path.join(output,'assets'),{recursive:true});
console.log('Public site built in public/');
