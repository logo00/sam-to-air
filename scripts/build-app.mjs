// Builds the iOS app's web files into www/: the same index.html as the website, but with three.js bundled
// (no internet needed to play) instead of loaded from the CDN. Run with: npm run build
import {mkdirSync,readFileSync,writeFileSync,copyFileSync,existsSync} from 'node:fs';
const CDN="https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.module.js";
const html=readFileSync('index.html','utf8');
if(!html.includes(CDN))throw new Error('three.js CDN import not found in index.html');
mkdirSync('www/vendor',{recursive:true});
writeFileSync('www/index.html',html.replace(CDN,'./vendor/three.module.js'));
copyFileSync('node_modules/three/build/three.module.js','www/vendor/three.module.js');
mkdirSync('www/icons',{recursive:true});
mkdirSync('www/planes',{recursive:true});mkdirSync('www/maps',{recursive:true});
for(const m of ['continental','desert','alpine','jungle','islands'])if(existsSync('maps/'+m+'.jpg'))copyFileSync('maps/'+m+'.jpg','www/maps/'+m+'.jpg');   // map thumbnails

for(const c of ['f22','f117','f18','a10','sr71','mig21','f82','spit','camel','wright'])if(existsSync('planes/'+c+'.jpg'))copyFileSync('planes/'+c+'.jpg','www/planes/'+c+'.jpg');   // menu photos
for(const f of ['privacy.html','logo-512.jpg','icons/favicon-32.png','icons/icon-192.png','icons/apple-touch-icon.png'])if(existsSync(f))copyFileSync(f,'www/'+f);
console.log('www/ built: index.html + vendor/three.module.js');
