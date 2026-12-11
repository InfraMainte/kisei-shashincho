// Webアプリ本体（1つ上のフォルダ）を www にコピーし、iPhoneアプリ用の部品（capacitor.js）を差し込む
import {cpSync,rmSync,mkdirSync,readFileSync,writeFileSync} from 'node:fs';
rmSync('www',{recursive:true,force:true});mkdirSync('www');
for(const f of ['index.html','manifest.webmanifest','icon-192.png','icon-512.png','apple-touch-icon.png','lib'])cpSync('../'+f,'www/'+f,{recursive:true});
cpSync('node_modules/@capacitor/core/dist/capacitor.js','www/lib/capacitor.js');
const tag='<script src="lib/jspdf.umd.min.js"></script>';
let h=readFileSync('www/index.html','utf8');
if(!h.includes(tag))throw new Error('差し込み位置が見つかりません');
h=h.replace(tag,'<script src="lib/capacitor.js"></script>\n'+tag);
writeFileSync('www/index.html',h);
console.log('www を更新しました');
