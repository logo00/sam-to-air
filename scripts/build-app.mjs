// Builds the iOS app's web files into www/: the same index.html as the website, but with three.js bundled
// (no internet needed to play) instead of loaded from the CDN. Run with: npm run build
import {mkdirSync,readFileSync,writeFileSync,copyFileSync,existsSync} from 'node:fs';
const CDN="https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.module.js";
const html=readFileSync('index.html','utf8');
if(!html.includes(CDN))throw new Error('three.js CDN import not found in index.html');
mkdirSync('www/vendor',{recursive:true});
writeFileSync('www/index.html',html.replace(CDN,'./vendor/three.module.js'));
copyFileSync('node_modules/three/build/three.module.js','www/vendor/three.module.js');
for(const f of ['privacy.html'])if(existsSync(f))copyFileSync(f,'www/'+f);
console.log('www/ built: index.html + vendor/three.module.js');
