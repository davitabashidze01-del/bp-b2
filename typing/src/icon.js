// draws the app icons: node typing/src/icon.js
const {chromium}=require('playwright');(async()=>{const b=await chromium.launch(),p=await b.newPage({viewport:{width:512,height:512}});
await p.setContent('<body style="margin:0;background:#2a1438;height:512px;display:grid;place-content:center;font:600 210px/1 sans-serif;color:#a48fb5"><div><span style="color:#ffd95e;border-bottom:18px solid #ffd95e">A</span>ბ</div>');
for(const s of [512,192]){const u=await p.screenshot({type:'png'});if(s===512)require('fs').writeFileSync(__dirname+'/../icon-512.png',u);else{const d=await p.evaluate(async([x,s])=>{const i=new Image;i.src='data:image/png;base64,'+x;await i.decode();const c=document.createElement('canvas');c.width=c.height=s;const g=c.getContext('2d');g.imageSmoothingQuality='high';g.drawImage(i,0,0,s,s);return c.toDataURL().split(',')[1]},[u.toString('base64'),s]);require('fs').writeFileSync(__dirname+'/../icon-192.png',Buffer.from(d,'base64'))}}
await b.close()})()
