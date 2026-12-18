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
function elevation(i){
 const m=shots[i][0],seated=i===2||i===4;
 const eye=seated?97:i===9?145:i===6?148:i===5?191:61;
 const x=i===5?160:i===6?165:i===9?190:202;
 const path=(d,c,w)=>'<path d="'+d+'" stroke="'+c+'" stroke-width="'+w+'" fill="none" stroke-linecap="round" stroke-linejoin="round"/>';
 const txt=(x,y,t,c='#eee9d7')=>'<text x="'+x+'" y="'+y+'" fill="'+c+'" text-anchor="middle" font-size="14">'+t+'</text>';
 const skin='#e8debf',metal='#94988d',gold=colors[1],ice=colors[0];
 function head(x,y,angle=0){
 return '<g transform="translate('+x+' '+y+') rotate('+angle+')"><ellipse rx="10" ry="12" fill="'+skin+'"/><path d="M-9 -4l-5 7h6 M-10 -5Q-5 -18 8 -10Q15 -5 12 19L4 10L2 -5Z" fill="'+skin+'"/><circle cx="-6" cy="0" r="1.8" fill="#161810"/></g>'
 }
 function stand(x,y){return path('M'+x+' '+y+'V183l-12 21m12 -21l12 21',metal,2)}
 function camera(y){return (i===5?'':stand(28,y))+'<g transform="translate('+(i===5?222:28)+' '+y+') rotate('+(i===5?90:0)+')"><rect x="-11" y="-8" width="20" height="16" rx="3" fill="#f8f3de"/><path d="M10 -4l8 -3v14l-8 -3Z" fill="#f8f3de"/></g>'}
 let s=path('M10 205H350V27','#5e614e',2);
 const notes=[];
 function lamp(type,lx,ly,tx,ty,note){
 const c=type?gold:ice,name=type?(m==='D'?'V1 裸閃':'V1 白傘'):'ML100R';
 const angle=Math.atan2(ty-ly,tx-lx)*180/Math.PI,len=Math.hypot(tx-lx,ty-ly)-13;
 const shape=type?(m==='D'?'M-10 -6h19v12h-19Z':'M-8 -5h9v10h-9Z M3 -19Q26 0 3 19L10 0Z'):'M-12 -5h10l12 -9v28L-2 5h-10Z';
 s+=stand(lx,ly)+'<g transform="translate('+lx+' '+ly+') rotate('+angle+')"><path fill="'+c+'" opacity=".17" d="M8 -5L'+len+' -15v30L8 5Z"/>'+path('M9 0H'+len+'l-8 -5m8 5l-8 5',c,2.5)+'<path fill="'+c+'" d="'+shape+'"/></g>';
 s+=txt(lx,ly<41?ly+36:ly-21,name,c);
 notes.push('<div><strong style="color:'+c+'">'+name+'</strong>　'+note+'</div>')
 }
 if(i===0){
 s+=camera(89);
 for(let k=0;k<4;k++){
 const xx=101+k*63;
 s+='<g opacity="'+(.46+k*.18)+'">'+head(xx,90)+path('M'+xx+' 106v44l-5 48h-8',skin,10)+path('M'+xx+' 109l-8 28',skin,6)+'</g>'+txt(xx,227,'0'+(5-k))
 }
 s+=path('M75 38H175','#71684a',6)+path('M220 38H321',gold,6)+txt(125,24,'近區 30%')+txt(270,24,'遠區 80%',gold)+path('M301 62H97l8 -5m-8 5l8 5',gold,2);
 notes.push('相機固定在左邊。先拍空景，再從右往左靠近相機。')
 }else{
 if(m==='D'){
 lamp(1,76,150,x,eye+23,'離地 60 cm，向上打胸口。');
 lamp(0,132,eye,x,eye,'與眼睛等高，水平補臉。');
 }else if(m==='B'||m==='E'){
 lamp(1,94,eye-27,x,eye,'傘心高過眼睛 30 cm，向下照臉。');
 if(m==='E')lamp(0,277,eye+24,350,eye+24,'燈心與肩同高，轉向右牆。');
 else lamp(0,285,eye-27,x+6,eye+23,'高過頭頂約 15 cm，向下掃後肩。')
 }else{
 const [h,note]={1:[43,'高過眼睛 20 cm，向下照臉。'],3:[39,'高過眼睛 25 cm，向下掃肩線。'],4:[164,'離地 45 cm，向上照臉。'],5:[142,'離地 70 cm，從頭側斜向下打。'],6:[186,'離地 20 cm，從臉前向上打。'],7:[34,'高過眼睛 30 cm，向下照臉。']}[i];
 lamp(0,90,h,x,i===3?eye+22:eye,note)
 }
 if(i===5)s+=camera(63)+txt(222,39,'上方俯拍')+path('M222 81V161l-5 -7m5 7l5 -7',metal,2);
 else s+=camera(i===6?177:i===9?145:i===4?117:i===2||i===8?90:124);
 if(seated)s+=path(i===2?'M174 158H252V204H174Z':'M172 158H225V112M220 160V204M177 160V204',metal,4)+path('M202 113V150H166V198H152',skin,10)+path('M201 116L186 139L167 143',skin,6);
 else if(i===5)s+=path('M177 196H304l-4 -13',skin,12);
 else if(i===6)s+=path('M181 153H255V198H319',skin,11)+path('M189 155L167 200H153',skin,7);
 else if(i===9)s+=path('M206 156L223 198L164 154L154 198H143',skin,10)+path('M205 162L161 174L156 161',skin,6);
 else s+=path('M202 76V139L'+(i===8?'171':'202')+' 198h-14',skin,11)+path('M201 83l-9 45',skin,6);
 s+=head(x,eye,i===5?90:i===8?30:0)+txt(i===5?222:28,226,i===5?'地板':'相機')+txt(332,226,'牆面');
 if(i===10)notes.push('雙腳先踩地，懸浮留到後期。')
 }
 return '<div class="profile"><b>② 從側面看　燈要多高？</b><svg role="img" aria-label="'+shots[i][1]+'側視燈位" viewBox="0 0 360 235">'+s+'</svg>'+notes.join('')+'</div>'
}
// Plan-view bearings start at the line from the model to the camera.
const cameraSettings=['','35 mm · 3 m','35 mm · 2.6 m','28 mm · 2.6 m','35 mm · 2.5 m','24 mm · 高約 2 m','35 mm · 2 m','28 mm · 2.6 m','35 mm · 3 m','50 mm · 2.4 m','28 mm · 3 m','28 mm · 2.6 m'];
const rigs=[
 [],[[-40,1.3]], [[-45,1,'傘'],[135,1.2]], [[-55,1]], [[-25,1.1]], [[-120,1.2]], [[-35,1]], [[-30,1.5]],
 [[-35,1,'裸閃'],[40,1.3]], [[-15,1,'傘'],[135,1]], [[-35,1,'裸閃'],[40,1.5]], [[-45,1,'傘'],[120,0.8,'牆']]
];
function diagram(i,alt){
 const text=(x,y,s,c='#f4efdf',size=15)=>'<text text-anchor="middle" x="'+x+'" y="'+y+'" fill="'+c+'" font-size="'+size+'" font-weight="600">'+s+'</text>';
 const line=(d,c='#787c68',attrs='')=>'<path fill="none" stroke="'+c+'" stroke-width="2" '+attrs+' d="'+d+'"/>';
 const rect=(x,y,w,h,c)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="4" fill="'+c+'"/>';
 const model=(x,y,angle=0)=>'<g transform="translate('+x+' '+y+') rotate('+angle+')"><rect x="-25" y="-9" width="50" height="18" rx="9" fill="#b8ada0"/><circle r="15" fill="#292b29" stroke="#f5debc" stroke-width="2"/><path d="M-13 5 Q0 26 13 5 L3 8Z M-3 12L0 19L3 12" fill="#f5debc"/></g>';
 const cam=(x,y)=>'<g transform="translate('+x+' '+y+')" fill="#faf6e4"><rect x="-20" y="-9" width="40" height="21" rx="4"/><path d="M-10 -9v-14h20v14Z"/><rect x="-13" y="-24" width="26" height="5" rx="2"/><circle cx="13" cy="-3" r="4" fill="#444638"/><rect x="-12" y="5" width="23" height="4" fill="#444638"/></g>';
 let s=line('M12 26H388V284')+text(200,18,'背景牆','#cbc8ac',14);
 if(!i){
  s+=cam(200,315)+text(200,354,'相機固定 · 0° · 28 mm 起試');
  s+=line('M151 56V257l-6 -10m6 10l6 -10','#edcf7c');
  ['最遠約 5 m','中段約 3 m','近處約 2 m','特寫約 0.5 m'].forEach((d,k)=>{
   const y=62+63*k;s+=model(200,y)+text(310,y+6,'0'+(k+2)+'  '+d);
  });
  s+=rect(26,51,92,8,'#ffde83')+text(72,84,'遠區 80%')+rect(26,205,92,8,'#85795c')+text(72,238,'近區 30%')+text(84,145,'01 先拍空景')+text(84,168,'兩燈關閉','#bebca3',14);
 }else{
  const floor=i===5;
  const cx=200,cy=138;
  if(i===2)s+=rect(97,108,206,21,'#635939')+text(200,99,'矮牆');
  if(i===3)s+=rect(244,79,57,74,'#615a40')+text(272,122,'柱');
  if(i===4)s+=rect(166,98,68,50,'#635939')+text(200,89,'椅背');
  if(i===6)s+=rect(182,27,56,42,'#47493b')+text(210,54,'洞口');
  if(i===7||i===11)s+=rect(28,100,114,54,'#484942')+text(85,133,'購物車');
  if(i===8)s+=line('M231 26V151','#b3a67a')+text(282,87,'側牆');
  if(i===9)s+=line('M159 26V155','#b3a67a')+text(113,86,'牆角');
  if(i===10||i===8)s+=line(i===8?'M215 121L231 92':'M215 121L282 27','#f2cf7d','stroke-dasharray="4 4"')+text(i===8?270:305,52,'牆影');
  s+=line('M200 155V293','#adb09e','stroke-dasharray="5 6"');
  if(floor)s+=line('M212 150L276 214','#d6c6ac','style="stroke-width:20;stroke-linecap:round"')+cam(247,176)+text(312,179,'正上方');
  s+=model(cx,cy,floor?135:0)+text(200,105-(i===2||i===4?40:0),'模特');
  for(const [angle,dist,shape] of rigs[i]){
   const flash=shape==='傘'||shape==='裸閃',wall=shape==='牆',c=colors[flash?1:0];
   const rad=angle*Math.PI/180,r=angle< -90||angle>90?115:130;
   const dx=Math.sin(rad),dy=Math.cos(rad),x=cx+r*dx,y=cy+r*dy;
   const end=r-30;
   let icon=flash?(shape==='傘'?'M-22 -5Q0 -32 22 -5L0 -10Z M-6 0h12v10H-6Z':'M-10 -13h20v15h-20Z M-6 4h12v10h-12Z'):'M-19 -15H19L8 3H-8Z M-8 5H8V17H-8Z';
   const beam=wall?85:end;
   s+='<g transform="translate('+x+' '+y+') rotate('+(wall?90:-angle)+')"><path fill="'+c+'" opacity=".14" d="M-14 -13L-18 -'+beam+'H18L14 -13Z"/>'+line('M0 -15V-'+beam+'l-6 9m6 -9l6 9',c)+'<path fill="'+c+'" d="'+icon+'"/></g>';
   const right=angle>0,tx=right?315:85,ty=y<135?y+49:Math.min(300,y+42);
   const name=flash?'V1 '+(shape==='傘'?'白傘':shape):'ML100R';
   const dir=(right?'右':'左')+(Math.abs(angle)>90?'後':'前');
   s+=line('M'+x+' '+(y+19)+'L'+tx+' '+(ty-16),c)+rect(tx-72,ty-14,144,48,'#24271f')+text(tx,ty+2,name,c)+text(tx,ty+24,dir+Math.abs(angle)+'° · '+(wall?'距牆':'')+dist+' m',c,wall?13:15);
  }
  if(!floor)s+=cam(200,317);
  s+=text(200,353,(floor?'相機垂直俯拍 90°':'相機 0°')+'　'+(alt||cameraSettings[i]),'#faf6e4',16);
 }
 return '<svg role="img" aria-label="'+shots[i][1]+'俯視燈位" viewBox="0 0 400 372">'+s+'</svg><small>'+
 (!i?'距離從相機起算。退不到 5 m 就用最遠可用位置。':(i===5?'以成片下方為 0°，從模特頭部量燈距。相機高度從地面起算。':'從模特位置往相機的連線為 0°，左右依攝影師看出去的方向。')+'燈距量到照射部位，白傘從傘面量。相機距離為橫幅試拍起點。')+'</small>'
}
const cuts={
 1:['鞋底細節','85 mm · 1.5 m','相機壓到鞋面高度，鞋放左側，右邊留出一隻鞋的位置。ML100R 沿用左前 40°，把光束下移到襪口。保留鞋底最黑的接觸影。'],
 3:['柱邊遠景','24 mm · 5 m','退到走廊，人物放在右側三分線。棚內退距有限時可改 20 mm，讓牆面多佔畫面。示意圖的縱深為想像；注意把燈和助理藏在柱後或畫外。'],
 4:['眼神大特寫','100 mm · 0.9 m','鏡頭升至眼高，對焦靠近鏡頭那隻眼睛。保留瀏海陰影，裁到鼻樑。鏡頭無法近拍就退後再裁切。'],
 7:['握把半身中景','50 mm · 2 m','機位抬到胸口，框進整雙手和車把。人看鏡頭，手指只輕輕扣住握把，避免指節反光過亮。'],
 9:['抱膝近景','85 mm · 1.5 m','蹲到眼睛高度，畫面留住臉頰與膝蓋交界、手指和一點牆面。對焦眼睛，留意膝蓋別比臉亮。']
};
function addCut(i){
 const [title,lens,note]=cuts[i], cut=document.createElement('details');
 cut.className='lighting';cut.id='cut'+i;
 cut.innerHTML='<summary>加拍 '+num(i)+'　／　'+title+'</summary><div class="lightView"><div><a href="cut-'+i+'.png" target="_blank" rel="noopener"><img loading="lazy" alt="'+title+'" src="cut-'+i+'.png"></a><b>'+lens+'</b><p>'+note+'</p><small>AI 景別參考 · 沿用本組燈法。換機位後另拍空景。</small></div><div class="maps">'+diagram(i,lens)+'</div></div>';
 addChecks(cut,'detail-'+i,title);return cut
}

function panel(i){
 const [m,t,goal,pos]=shots[i], [mode,ambient,flash,led]=modes[m];
 const p=document.createElement('details');
 p.className='lighting';p.id='light'+i;
 p.innerHTML='<summary>'+m+'　'+mode+'　／　燈位與光效</summary>'+
 '<div class="lightView"><div><a href="look-'+(i||11)+'.png" target="_blank" rel="noopener"><img loading="lazy" alt="'+t+'預期光效" src="look-'+(i||11)+'.png"></a><p><b>看光線　</b>'+goal+'</p><small>AI 光效示意 · 點圖放大</small></div>'+
 '<div class="maps">'+'<b>① 從上面看　燈放哪邊？</b>'+diagram(i)+elevation(i)+'</div></div>'+
 '<div class="tasks"><p><b>棚燈與曝光</b>'+ambient+'</p><p><b>朋友 A　／　V1</b>'+(i===9?flash.replace('左前 45°','左前 15°'):flash)+'</p><p><b>朋友 B　／　ML100R</b>'+led+' '+pos+'</p></div>'+
 '<small>左右以攝影師為準，圖示不按比例。出力為試拍起點。拍空景時保持燈位、出力與曝光。</small>';
 if(i===11)addChecks(p,'red07','紅光購物車');
 return p
}
if(one('#stage')){
 const p=panel(0);one('main').after(p);p.open=false;
 const btn=document.createElement('button');btn.textContent='試播暗場光效';let dark=false;
 btn.onclick=()=>{dark=!dark;one('#photo').style.backgroundImage='url('+(dark?'look-11':'approach')+'.png)';btn.textContent=dark?'切回原光':'試播暗場光效'};
 one('#stage').parentElement.querySelector('.row').after(btn);
 const disable=()=>{btn.hidden=one('#photo').hidden};new MutationObserver(disable).observe(one('#photo'),{attributes:true,attributeFilter:['hidden']});
 return
}
const cards=Array.from(document.querySelectorAll('article')),pick=one('#pick'),sort=one('#sort'),ref=one('#ref');
const items=new Map();
let chosenView=1;
function setup(i,isCut=false){
 const bonus=i===11, key=isCut?'cut'+i:bonus?'light11':'s'+(i-1);
 const mode=shots[i][0],title=isCut?cuts[i][0]:shots[i][1];
 const label=(bonus?'07紅光':num(i)+(isCut?'＋':''))+' '+title;
 const a=bonus||isCut?document.createElement('article'):cards[i-1];
 const info=panel(i), lightID='light'+i;
 const extra=isCut?addCut(i):null;
 const q=s=>a.querySelector(s);
 if(bonus||isCut){
  a.id=key;a.innerHTML='<figure></figure><section><small></small><h2></h2><p></p></section>';
  q('h2').textContent=title;q('small').textContent=isCut?cuts[i][1]:'28 mm · 2.6 m';
  q('p').textContent=isCut?cuts[i][2]:shots[i][2];
  q('section').append((extra||info).querySelector('.checks'));
  ref.before(a);info.removeAttribute('id');
  if(isCut)info.querySelector('.maps').replaceWith(extra.querySelector('.maps'));
 }
 const section=q('section'),fig=q('figure'),checks=q('.checks');
 const meta=q('small'),heading=q('h2');
 meta.textContent=meta.textContent.split(/[／/]/).pop().trim();
 heading.innerHTML='<span>'+label.split(' ')[0]+'</span> '+title;
 const lead=document.createElement('div');lead.className='lead';lead.append(heading,meta);
 a.prepend(lead);section.prepend(checks);
 const first=q('p');if(first.querySelector('b'))first.querySelector('b').remove();
 const post=section.querySelectorAll('p')[1];
 if(post){
  const d=document.createElement('details');d.innerHTML='<summary>後期提醒</summary>';
  post.querySelector('b').remove();d.append(post);section.append(d);
 }
 info.querySelector('summary').textContent='燈位圖 · '+mode+' '+modes[mode][0];
 const demo=info.querySelector('.lightView>div'),img=demo.querySelector('a');
 if(isCut)fig.append(extra.querySelector('a'));else fig.append(img);
 demo.querySelector('small').remove();
 const original=q('figure svg');
 if(original){
  const tabs=document.createElement('div');tabs.className='tabs';
  const legend=document.createElement('small');legend.className='key';legend.innerHTML='白線　左腿位置　 <em>紅線　投影</em>';
  fig.append(tabs,legend);
  const show=v=>{
   chosenView=v;a.classList.toggle('on',v===1);original.hidden=v===2;original.style.display=v===2?'none':'block';img.hidden=v!==2;legend.hidden=v!==1;
   [...tabs.children].forEach((b,j)=>b.setAttribute('aria-pressed',v===j))
  };
  ['原圖','腳位','光效'].forEach((name,j)=>{const b=document.createElement('button');b.textContent=name;b.onclick=()=>show(j);tabs.append(b)});
  show(1);a.show=show
 }
 section.insertBefore(info,post?section.querySelector('details'):null);
 a.hidden=true;items.set(key,{a,i,label,mode,info,checks})
}
for(let i=1;i<=11;i++){setup(i);if(cuts[i])setup(i,true)}
let keys,current;
function done(item){return !item.checks.querySelector('input:not(:checked)')}
function update(){
 let n=0;
 for(const opt of pick.options){
  const item=items.get(opt.value),complete=done(item);
  if(complete)n++;
  opt.textContent=(complete?'✓ ':'')+item.label
 }
 one('#progress').textContent=n+' / '+keys.length+' 組完成';
}
function arrange(){
 const ids=sort.value==='number'?[1,2,3,4,5,6,7,11,8,9,10]:order.slice(1);
 keys=ids.flatMap(i=>[...items.keys()].filter(k=>items.get(k).i===i));
 pick.replaceChildren();
 let parent=pick,last;
 for(const k of keys){
  const item=items.get(k);
  if(sort.value==='light'&&last!==item.mode){
   last=item.mode;parent=document.createElement('optgroup');parent.label=last+' · '+modes[last][0];pick.append(parent)
  }
  parent.append(new Option(item.label,k))
 }
 update();if(current)pick.value=current;
}
function display(key,open=false){
 if(!items.has(key))key=keys[0];
 current=key;pick.value=key;
 for(const [k,{a}] of items)a.hidden=k!==key;
 const item=items.get(key);item.a.show?.(chosenView);if(open)item.info.open=true;
 one('#prev').disabled=key===keys[0];one('#next').disabled=key===keys.at(-1);
 ref.open=false;window.scrollTo(0,0);
 if(open) item.info.scrollIntoView({block:'start'});
}
function go(k){if(k){display(k);try{history.replaceState(null,'',location.href.split('#')[0]+'#'+k)}catch{}}}
function restore(){
 const hash=location.hash.slice(1),id=Number(hash.slice(5));
 const light=hash.startsWith('light')&&id>0&&id<=11;
 display(light&&id!==11?'s'+(id-1):hash==='angles'?'cut3':hash,light);
 if(hash==='ref'){ref.open=true;ref.scrollIntoView()}
}
sort.onchange=()=>{arrange();display(current);try{localStorage.setItem('guide-sort',sort.value)}catch{}};
try{if(localStorage.getItem('guide-sort')==='number')sort.value='number'}catch{}
one('#prev').onclick=()=>go(keys[keys.indexOf(current)-1]);
one('#next').onclick=()=>go(keys[keys.indexOf(current)+1]);
pick.onchange=()=>go(pick.value);
document.addEventListener('change',e=>{if(e.target.type==='checkbox')update()});
window.addEventListener('hashchange',restore);
arrange();restore();
})();
