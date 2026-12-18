(()=>{
const one=(q)=>document.querySelector(q),num=i=>String(i).padStart(2,'0');
const modes={
 F:['固定棚燈','遠區亮、近區暗。先試遠區 80%、近區 30%，若燈板分區不合，維持均勻棚光再局部壓暗。','關閉，確認臉部特寫仍有眼神。','關閉。標好三個全身站位，整段保持燈板不變。'],
 A:['冷白側光','保留黃牆，白平衡 4000 K 起試。先拍棚燈，讓牆比原先暗約半格。','關閉。檢查鞋影、裙襬和畫面邊緣。','柔光罩＋格柵，6000 K，10% 起試。'],
 B:['透射傘與冷色輪廓','先壓暗背景約一格。白傘穿透光照臉，青色只留在髮絲。','白色透射傘，左前 45°，傘面距臉約 1 m，高過眼睛 30 cm。手動 1/128 起，24 mm，確認傘面均勻。','柔光罩＋格柵，右後 135°，H 205°、S 15%、10% 起試。'],
 C:['低位青光','棚燈保留微弱頂光。先看鼻影方向，再調青光強度。','關閉。看眼窩及鼻影，提醒模特手掌不要遮住光。','柔光罩＋格柵，H 185°、S 12%、5% 起試。'],
 D:['低位硬閃與牆影','棚光壓低約 1 格。先單開 V1 找到影子，再加微弱補光。','裸閃，左前 35°，離地 60 cm，距人 1 m，24 mm、手動 1/128 起。往右上投影。','柔光罩＋格柵，右前 40°，H 195°、S 10%、5% 起試。'],
 E:['加拍・紅色警示燈','降低兩區棚燈，檢查紅色通道有無過曝。','保留 B 的白傘，左前 45°，高過眼睛 30 cm，距臉 1 m，1/128 起。','右後側朝右牆打，H 5°、S 90%、20% 起試。格柵控制紅光，避免整張臉變紅。']
};
const shots=[
['F','五連拍','遠處清楚，越接近鏡頭，臉越暗。第 5 張看不清眼睛時，先提高近區燈，再從頭重拍。','整段不移燈，朋友 A 看機位，朋友 B 引導站位。'],
['A','正面站姿','左臉亮、右臉留暗，白襯衫仍看得見布紋。眼窩太深就把燈降低。','左前 40°，距臉 1.3 m，高過眼睛 20 cm。'],
['B','矮牆坐姿','手和臉柔亮，右肩有細藍邊。牆面太亮就把傘向上轉一點。','右後距肩 1.2 m，比頭頂高 15 cm，斜切肩線。'],
['A','柱邊回望','髮絲和肩膀先亮，柱面留暗。柱子比臉亮時把燈往左移。','左前 55°，距肩 1 m，高過眼睛 25 cm，避開柱面。'],
['C','椅上凝視','鼻影微微朝上，瞳孔可見。下巴太亮就把燈往側邊移。','左前 25°，離地 45 cm，距人 1.1 m，仰打臉。'],
['A','地板俯拍','冷光沿髮絲掃過臉，地毯保留暖色。手臂若遮光，就把燈往頭側移。','以成片左側為準，從頭側斜打，離地 70 cm，距臉 1.2 m。'],
['C','洞口回頭','顴骨和掌根帶冷光，洞內維持黑色。手掌太亮就轉向臉部。','左前 35°，離地 20 cm，距臉 1 m，從鏡頭左方微仰。'],
['A','購物車旁','白衣亮，車身只留細反光。先移燈避開車框直射，再微調功率。','左前 30°，高過眼睛 30 cm，距人 1.5 m，光束越過把手。'],
['D','靠牆仰望','影子往右上延伸。背貼牆時貼合處影子會小，想放大就讓人離牆半步、雙腳站穩。','距臉 1.3 m，眼高，避開後牆；空間不足可往鏡頭靠。'],
['B','牆角抱膝','暖光照臉，髮梢與右肩浮出冷邊。右後空間不足就把燈移到正右側。','右後距肩約 1 m，燈心略高於坐姿頭頂，朝髮尾壓低。左側碰牆時，白傘收至左前 15°。'],
['D','離地懸浮','人影與腳底分離。雙腳站穩拍攝，後期連同牆影分層上移，再重畫柔和地影。示意圖漏了腿影，實拍請保留右腿在牆上的投影。','眼高，距人 1.5 m，光只掃過暗側臉。'],
['E','購物車旁','背景一側轉紅，臉仍接近自然膚色。重新拍空景和只有車的素材。','距牆 0.8 m，燈心齊肩，向外轉，避開金屬車框。']
];
const order=[0,1,3,7,5,4,6,2,9,11,8,10];
const colors=['#80e2ec','#ffda80'];
function diagram(i,side){
 const m=shots[i][0],floor=i===5,seat=[2,4,9].includes(i),y=floor?171:i===6?137:i===9?128:seat?95:68;
 const line=(x,y,a,b,c='#79796a',w=2)=>'<path d="M'+x+' '+y+' L'+a+' '+b+'" stroke="'+c+'" stroke-width="'+w+'"/>';
 const word=(x,y,t,c='#efe9d4')=>'<text x="'+x+'" y="'+y+'" text-anchor="middle" fill="'+c+'" font-size="13">'+t+'</text>';
 const dot=(x,y,c,r=8)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+c+'"/>';
 const block=(x,y,w,h,c)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="3" fill="'+c+'"/>';
 const cam=(x,y)=>block(x-11,y-7,22,14,'#faf7e2')+dot(x,y,'#33362c',4);
 let s=word(64,20,side?'側視 · 左為前方':'俯視 · 下為前方','#efcf75')+word(270,20,shots[i][1]);
 if(m==='F'){
 s+=side?line(15,189,324,189)+cam(21,100):cam(170,202);
 for(let j=0;j<4;j++){let x=side?285-j*60:170,z=side?106:46+j*42;s+=dot(x,z,'#e9d497',11)+word(x,z+5,'0'+(j+2),'#13140f');if(side)s+=line(x,z+12,x,187,'#bcb9a8',4)}
 for(let j=0;j<2;j++){let x=side?100+j*150:64,z=side?40:157-j*110;s+=block(x-27,z,54,6,j?'#ffe695':'#84764b')+word(x,z+23,j?'遠區亮':'近區暗')}
 s+=word(266,211,'01 空景無人')
 }else{
 let tx=170,ty=side?y:100;
 if(side){
 s+=line(10,190,330,190)+line(324,40,324,190)+block(147,32,65,5,'#d5bc75');
 if(floor)s+=line(181,176,283,176,'#aea991',11);
 else if(i===6)s+=line(180,142,249,143,'#aea991',9)+line(184,144,173,187)+line(248,145,248,187);
 else s+=line(170,y+11,170,seat?159:184,'#aea991',9)+(seat?line(170,159,143,159,'#aea991',7)+line(143,159,143,186,'#aea991',5):'');
 s+=floor?cam(201,53):cam(24,i===6?165:seat?125:110);
 }else{
 s+=line(12,34,328,34)+cam(170,201);
 if(i===3)s+=block(198,60,35,55,'#635938')+word(215,92,'柱');
 if(i===2)s+=block(102,103,145,13,'#766342');
 if(i===7||i===11)s+=block(58,80,77,40,'#54564c')+word(96,104,'車');
 if(i===6)s+=block(210,33,55,23,'#575646')+word(237,50,'洞');
 if(i===4)s+=block(147,78,46,36,'#55533f');
 if(i===9)s+=line(119,34,119,112);
 if(i===8)s+=line(216,35,216,128);
 if(floor)s+=line(177,108,238,153,'#ada68d',12)+word(230,179,'相機在上方');
 }
 function lamp(type,x,z,a=tx,b=ty){
 const c=colors[type],angle=Math.atan2(b-z,a-x),dx=14*Math.sin(angle),dy=14*Math.cos(angle);
 s+='<polygon points="'+x+','+z+' '+(a+dx)+','+(b-dy)+' '+(a-dx)+','+(b+dy)+'" fill="'+c+'" opacity=".19"/>'+line(x,z,a,b,c)+block(x-26,z-10,52,21,c)+word(x,z+5,type?m==='D'?'V1 裸':'V1 傘':'ML100R','#12150c');
 }
 if(m==='A'||m==='C'){
 const pos={1:[78,161,49],3:[48,141,46],4:[125,165,158],5:[60,63,144],6:[83,163,176],7:[120,170,44]}[i];
 lamp(0,side?90:pos[0],side?pos[2]:pos[1]);
 }else if(m==='D'){
 lamp(1,side?62:87,side?148:159);lamp(0,side?100:259,side?y:155);
 s+=line(181,ty-7,side?324:i===8?216:249,side?38:i===8?60:34,'#ffda80')+word(267,64,'投影');
 }else{
 lamp(1,side?80:i===9?135:70,side?y-25:164);
 lamp(0,side?251:265,side?y-10:69,m==='E'?side?322:295:170,m==='E'?side?y:34:ty+6)
 }
 s+=dot(tx,ty,'#fbf6df',10)+word(tx,ty+5,'人','#111');
 }
 return '<svg role="img" aria-label="'+shots[i][1]+(side?'側視燈位':'俯視燈位')+'" viewBox="0 0 340 222">'+s+'</svg>'
}
function panel(i){
 const [m,t,goal,pos]=shots[i], [mode,ambient,flash,led]=modes[m];
 const p=document.createElement('details');
 p.className='lighting';p.id='light'+i;
 p.innerHTML='<summary>'+m+'　'+mode+'　／　燈位與光效</summary>'+
 '<div class="lightView"><div><a href="look-'+(i||11)+'.png" target="_blank" rel="noopener"><img loading="lazy" alt="'+t+'預期光效" src="look-'+(i||11)+'.png"></a><p><b>看光線　</b>'+goal+'</p><small>AI 光效示意 · 點圖放大</small></div>'+
 '<div class="maps">'+diagram(i,false)+diagram(i,true)+'</div></div>'+
 '<div class="tasks"><p><b>棚燈與曝光</b>'+ambient+'</p><p><b>朋友 A　／　V1</b>'+flash+'</p><p><b>朋友 B　／　ML100R</b>'+led+' '+pos+'</p></div>'+
 '<small>左右以攝影師為準，圖示不按比例。出力為試拍起點。拍空景時保持燈位、出力與曝光。</small>';
 if(i===11)addChecks(p,'red07','紅光購物車');
 return p
}
if(one('#stage')){
 const p=panel(0);one('main').after(p);p.open=true;
 const btn=document.createElement('button');btn.textContent='試播暗場光效';let dark=false;
 btn.onclick=()=>{dark=!dark;one('#photo').style.backgroundImage='url('+(dark?'look-11':'approach')+'.png)';btn.textContent=dark?'切回原光':'試播暗場光效'};
 one('#stage').parentElement.querySelector('.row').after(btn);
 const disable=()=>{btn.hidden=one('#photo').hidden};new MutationObserver(disable).observe(one('#photo'),{attributes:true,attributeFilter:['hidden']});
 return
}
const cards=Array.from(document.querySelectorAll('article'));
cards.forEach((a,i)=>a.append(panel(i+1)));
const extra=panel(11),ref=one('#ref');ref.before(extra);
const route=document.createElement('div');route.id='route';
route.innerHTML='<h2>依燈法開拍</h2><p>先清空走道拍五連拍，再開 ML100R。拍完低位光才裝白傘，紅光拍完再拆傘。</p>';
for(const [j,m] of [...'FACBED'].entries()){
 const row=document.createElement('div');row.className='step';
 row.innerHTML='<b>'+num(j+1)+'　'+m+' · '+modes[m][0]+'</b>';
 for(const i of order.filter(k=>shots[k][0]===m)){
  const link=document.createElement('a');link.href=i?'#light'+i:'approach.html';link.textContent=(i===11?'07＋':i?num(i)+' ':'')+shots[i][1];
  if(i)link.onclick=()=>one('#light'+i).open=true;
  row.append(link)
 }
 route.append(row)
}
const sort=document.createElement('button');route.append(sort);
const anchor=one('nav');anchor.after(route);
anchor.insertAdjacentHTML('afterbegin','<a href="#route">燈序</a>');
function reorder(grouped){
 for(const i of grouped?order.slice(1):[1,2,3,4,5,6,7,8,9,10,11]) ref.before(i===11?extra:cards[i-1]);
 sort.textContent=grouped?'目前依燈法排列 → 改按編號':'目前依編號排列 → 改按燈法';
 sort.onclick=()=>reorder(!grouped)
}
reorder(true);
if(location.hash.startsWith('#light')){const panelNode=document.getElementById(location.hash.slice(1));if(panelNode){panelNode.open=true;panelNode.scrollIntoView()}}
})();

