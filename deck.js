const pptxgen=require('pptxgenjs'),fs=require('fs'),React=require('react'),RDS=require('react-dom/server'),sharp=require('sharp'),fa=require('react-icons/fa');
const [,, F1,F2,F3,OUT]=process.argv;const D1=JSON.parse(fs.readFileSync(F1)),D2=JSON.parse(fs.readFileSync(F2)),D3=JSON.parse(fs.readFileSync(F3));
const K={navy:'1E2A4A',title:'1B2A5E',green:'4C7A2B',paper:'FFFDF7',mut:'5C6475',rule:'B9AE92',blue:'2E86C1',grn:'4C9A2A',pink:'D6336C',orange:'F08A24',gold:'E3A400',purple:'7E57C2',red:'C0392B'};
const nm=(s,e,d,l)=>`S${s}|${e}|${d}|-|${l}`;const ic={};
async function icon(n,c){const k=n+c;if(!ic[k]){const svg=RDS.renderToStaticMarkup(React.createElement(fa[n],{color:'#'+c,size:256}));ic[k]='image/png;base64,'+(await sharp(Buffer.from(svg)).resize(256,256).png().toBuffer()).toString('base64');}return ic[k];}
const FH='Arial Black',ON=c=>c==K.gold?K.navy:'FFFFFF';
function mk(pres,bg){const s=pres.addSlide();s.background={path:bg};
 const T=(t,o,name)=>s.addText(t,Object.assign({isTextBox:true,margin:0,fontFace:'Calibri',color:K.navy,valign:'middle'},o,{objectName:name}));
 const circ=(cx,cy,d,o,name)=>s.addShape(pres.shapes.OVAL,Object.assign({x:cx-d/2,y:cy-d/2,w:d,h:d},o,{objectName:name}));
 const rr=(x,y,w,h,o,name)=>s.addShape(pres.shapes.ROUNDED_RECTANGLE,Object.assign({x,y,w,h,rectRadius:0.08},o,{objectName:name}));
 function line(pts,col,step,eff,l,w=5,R=0.3){const n=pts.length,rp=[{p:pts[0],move:true}];
  for(let i=1;i<n-1;i++){const a=pts[i-1],v=pts[i],b=pts[i+1];const u=(p,q)=>{const dx=p[0]-q[0],dy=p[1]-q[1],L=Math.hypot(dx,dy);return[dx/L,dy/L];};const da=u(a,v),db=u(b,v);rp.push({p:[v[0]+da[0]*R,v[1]+da[1]*R]});rp.push({p:[v[0]+db[0]*R,v[1]+db[1]*R],q:v});}
  rp.push({p:pts[n-1]});const xs=pts.map(p=>p[0]),ys=pts.map(p=>p[1]),x=Math.min(...xs),y=Math.min(...ys),ww=Math.max(Math.max(...xs)-x,0.02),hh=Math.max(Math.max(...ys)-y,0.02);
  const points=rp.map(o=>o.move?{x:o.p[0]-x,y:o.p[1]-y,moveTo:true}:o.q?{x:o.p[0]-x,y:o.p[1]-y,curve:{type:'quadratic',x1:o.q[0]-x,y1:o.q[1]-y}}:{x:o.p[0]-x,y:o.p[1]-y});
  s.addShape(pres.shapes.CUSTOM_GEOMETRY,{x,y,w:ww,h:hh,points,line:{color:col,width:w,cap:'round'},objectName:nm(step,eff,0,l)});}
 return {s,T,circ,rr,line,pres};}
// ---------- shared pieces ----------
async function titleBlock(g,t2,ribbon,sub,fs2){const {T,rr,s}=g;
 T('KASOL PLUS',{x:0.35,y:0.2,w:4.2,h:0.6,fontSize:34,bold:true,fontFace:FH,color:K.title},nm(0,'fade',0,'title 1'));
 T(t2,{x:0.35,y:0.76,w:4.4,h:0.6,fontSize:fs2||34,bold:true,fontFace:FH,color:K.green},nm(0,'fade',100,'title 2'));
 rr(0.35,1.42,3.1,0.36,{fill:{color:K.title},line:{color:K.title,width:0}},nm(0,'fade',200,'ribbon'));
 s.addImage({data:await icon('FaMountain','FFFFFF'),x:0.43,y:1.48,w:0.24,h:0.24,objectName:nm(0,'fade',200,'ribbon icon l'),altText:'mountain'});
 s.addImage({data:await icon('FaMountain','FFFFFF'),x:3.13,y:1.48,w:0.24,h:0.24,objectName:nm(0,'fade',200,'ribbon icon r'),altText:'mountain'});
 T(ribbon,{x:0.7,y:1.42,w:2.4,h:0.36,fontSize:10,bold:true,color:'FFFFFF',align:'center',charSpacing:0.3},nm(0,'fade',200,'ribbon text'));
 T(sub,{x:0.35,y:1.84,w:3.1,h:0.62,fontSize:12,color:K.mut,valign:'top'},nm(0,'fade',300,'subtitle'));}
function panel(g,x,y,w,h,title,col,step,dl){const {T,rr,s}=g;
 rr(x,y,w,h,{fill:{color:K.paper,transparency:3},line:{color:col,width:1.25}},nm(step,'fade',dl,'panel '+title));
 s.addShape(g.pres.shapes.RECTANGLE,{x,y,w,h:0.3,fill:{color:col},line:{color:col,width:0},objectName:nm(step,'fade',dl,'panel head '+title)});
 T(title,{x,y,w,h:0.3,fontSize:10.5,bold:true,color:ON(col),align:'center',charSpacing:1},nm(step,'fade',dl,'panel title '+title));}
async function badge(g,a,st){const {T,rr,s}=g,b=a.badge;rr(b.x,b.y,b.w,0.34,{fill:{color:a.col},line:{color:a.col,width:0}},nm(st,'fade',100,'badge '+a.name));
 s.addImage({data:await icon(a.icon,ON(a.col)=='FFFFFF'?'FFFFFF':K.navy),x:b.x+0.09,y:b.y+0.07,w:0.2,h:0.2,objectName:nm(st,'fade',100,'badge icon '+a.name),altText:a.name});
 T(a.name,{x:b.x+0.36,y:b.y,w:b.w-0.42,h:0.34,fontSize:10.5,bold:true,color:ON(a.col),charSpacing:1},nm(st,'fade',100,'badge text '+a.name));
 if(b.cap)T(b.cap,{x:b.x,y:b.y+0.37,w:b.w+0.4,h:0.24,fontSize:10,color:K.mut},nm(st,'fade',150,'badge caption '+a.name));}
async function arm(g,a,i,r,vs){const {T,circ,rr,line}=g,st=2+i;line(a.path,a.col,st,a.eff,'line '+a.name);
 a.stations.forEach((t,k)=>{const dl=250+k*200,col=a.col;
  if(t.open){circ(t.x,t.y,r*2,{fill:{color:K.paper},line:{color:K.mut,width:2,dashType:'dash'}},nm(st,'fade',dl,'open station'));}
  else{circ(t.x,t.y,r*2,{fill:{color:t.fill?col:'FFFFFF'},line:{color:col,width:3,dashType:t.dashed?'sysDash':'solid'}},nm(st,'fade',dl,'station '+t.label));
   if(t.val!=null)T(String(t.val),{x:t.x-r,y:t.y-r,w:r*2,h:r*2,fontSize:vs,bold:true,align:'center',color:t.fill?ON(col):K.navy},nm(st,'fade',dl,'value '+t.label));
   if(t.tag){const c=t.tag=='R'?K.red:K.grn;circ(t.x+r*0.85,t.y-r*0.85,0.2,{fill:{color:c},line:{color:'FFFFFF',width:1}},nm(st,'fade',dl,'tag '+t.label));T(t.tag,{x:t.x+r*0.85-0.1,y:t.y-r*0.85-0.1,w:0.2,h:0.2,fontSize:9,bold:true,color:'FFFFFF',align:'center'},nm(st,'fade',dl,'tag letter '+t.label));}}
  const w=t.w||1.5,side=t.side;let o;const fs=t.fs||11;
  if(side=='l')o={x:t.x-r-0.12-w,y:t.y-0.28,w,h:0.56,align:'right'};else if(side=='r')o={x:t.x+r+0.12,y:t.y-0.28,w,h:0.56,align:'left'};
  else if(side=='a')o={x:t.x-w/2,y:t.y-r-0.06-0.52,w,h:0.52,align:'center',valign:'bottom'};else o={x:t.x-w/2,y:t.y+r+0.06,w,h:0.6,align:'center',valign:'top'};
  T(t.label,Object.assign({fontSize:fs,bold:!t.open,italic:!!t.open,color:t.open?K.mut:K.navy},o),nm(st,'fade',dl+60,'label '+t.label));});
 if(a.dist){const d=a.dist;rr(d.x,d.y,0.95,0.3,{fill:{color:K.paper},line:{color:a.col,width:1.25}},nm(st,'fade',500,'distance pill'));T(d.t,{x:d.x,y:d.y,w:0.95,h:0.3,fontSize:11,bold:true,align:'center',color:a.col},nm(st,'fade',500,'distance text'));}
 if(a.note)T(a.note.t,Object.assign({fontSize:10.5,color:K.mut,valign:'top'},a.note),nm(st,'fade',600,'note '+a.name));
 await badge(g,a,st);}
function hub(g,H,d,lines,numText){const {T,circ}=g;circ(H[0],H[1],d,{fill:{color:K.paper},line:{color:K.navy,width:5}},nm(1,'fade',0,'hub ring'));
 if(numText)T(numText,{x:H[0]-0.35,y:H[1]-0.32,w:0.7,h:0.64,fontSize:26,bold:true,align:'center'},nm(1,'fade',100,'hub number'));
 else T(lines,{x:H[0]-d/2+0.05,y:H[1]-d/2+0.05,w:d-0.1,h:d-0.1,align:'center'},nm(1,'fade',100,'hub text'));}
function legendRows(g,x,y,w,rows,step){const {T,circ,rr,s}=g;rr(x,y,w,0.16+rows.length*0.26,{fill:{color:K.paper,transparency:5},line:{color:K.mut,width:0.75,dashType:'dash'}},nm(step,'fade',0,'legend box'));
 rows.forEach((l,i)=>{const yy=y+0.1+i*0.26;
  if(l.k=='line')s.addShape(g.pres.shapes.LINE,{x:x+0.12,y:yy+0.12,w:0.3,h:0,line:{color:K.blue,width:3},objectName:nm(step,'fade',0,'legend line')});
  else if(l.k=='tag'){circ(x+0.27,yy+0.12,0.2,{fill:{color:l.c},line:{color:'FFFFFF',width:1}},nm(step,'fade',0,'legend tag '+i));T(l.l,{x:x+0.17,y:yy+0.02,w:0.2,h:0.2,fontSize:9,bold:true,color:'FFFFFF',align:'center'},nm(step,'fade',0,'legend tagl '+i));}
  else circ(x+0.27,yy+0.12,0.18,{fill:{color:l.k=='fill'?K.navy:'FFFFFF'},line:{color:K.navy,width:1.75,dashType:l.k=='dash'?'sysDash':'solid'}},nm(step,'fade',0,'legend key '+i));
  T(l.t,{x:x+0.52,y:yy,w:w-0.58,h:0.24,fontSize:10.5},nm(step,'fade',0,'legend text '+i));});}
function compass(g,foot){const {T,circ,rr,s,pres}=g;circ(12.9,6.45,0.34,{fill:{type:'none'},line:{color:K.mut,width:1}},nm(9,'fade',1200,'compass ring'));
 s.addShape(pres.shapes.STAR_4_POINT,{x:12.77,y:6.32,w:0.26,h:0.26,fill:{color:K.navy},line:{color:K.navy,width:0},objectName:nm(9,'fade',1200,'compass star')});
 rr(0.3,7.22,12.75,0.25,{fill:{color:K.paper,transparency:15},line:{color:K.paper,width:0}},nm(9,'fade',1300,'footnote bar'));T(foot,{x:0.4,y:7.22,w:12.55,h:0.25,fontSize:10,color:K.mut},nm(9,'fade',1300,'footnote'));}
async function chipStrip(g,y,chips,x0,step=9){const {T,rr,circ,s}=g;const w=3.0;for(let i=0;i<chips.length;i++){const c=chips[i],x=x0+i*(w+0.1);
 rr(x,y,w,0.46,{fill:{color:K.paper,transparency:2},line:{color:c.col,width:1.25}},nm(step,'fade',900+i*150,'chip '+i));
 T(c.n,{x:x+0.08,y,w:0.92,h:0.46,fontSize:c.fs||14,bold:true,color:c.col==K.gold?'9A6F00':c.col,align:'center'},nm(step,'fade',950+i*150,'chip num '+i));
 T(c.t,{x:x+1.0,y,w:w-1.05,h:0.46,fontSize:10},nm(step,'fade',950+i*150,'chip text '+i));}}
const SUMN={13:'Stay + trek bundles',14:'College clubs & ambassadors',3:'Google Maps & local search',2:'Hostel-comparison pages'};
const SH2={1:'Itinerary & destination hub',2:'Hostel-comparison pages',3:'Google Maps & local search',4:'Reddit & forum participation',5:'WhatsApp traveller community',6:'Guest reviews & UGC loop',7:'Vloggers & micro creators',8:'Creator-hosted stays',9:'Stand-up comedy collabs',10:'Bonfire & jam nights',11:'Trek challenges',12:'Themed event weekends',13:'Stay + trek / transport bundles',14:'College clubs & ambassadors',15:'Free market ↔ Plus shuttle',16:'Retargeting & geo-ads',17:'Referral & loyalty'};
(async()=>{
const pres=new pptxgen();pres.layout='LAYOUT_WIDE';pres.title='goSTOPS Kasol PLUS – Case Presentation (route-map style)';
// =============== SLIDE 1 ===============
{const d=D1,n=d.n,f=d.nFull,g=mk(pres,'bg1.png'),{T,circ,rr,s}=g;
 await titleBlock(g,'SURVEY MAP','SURVEY & CONSUMER INSIGHT','Travellers would consider us — if they knew and trusted us');
 T([{text:'TRAVELLERS SURVEYED',options:{fontSize:11,bold:true,breakLine:true}},{text:'Kasol PLUS · start of the route',options:{fontSize:10.5,color:K.mut}}],{x:7.95,y:4.2,w:2.1,h:0.5,valign:'top'},nm(1,'fade',200,'hub label'));
 const arms=[
  {name:'WHAT STOPS THEM',icon:'FaBan',col:K.orange,eff:'wipeB',path:[[6.9,3.55],[6.9,0.85]],badge:{x:7.2,y:0.5,w:2.15,cap:`of ${n} · multiple answers`},stations:[['Too few reviews / info',d.barriers.reviews,1],['Prefer hotels / homestays',d.barriers.hotels],['Price',d.barriers.price],['Distance from market',d.barriers.location],["Travel dates don't match",d.barriers.dates]].map(([label,val,fill],k)=>({x:6.9,y:3.05-k*0.55,side:'l',w:2.0,label,val:`${val}/${n}`,fill}))},
  {name:'AWARENESS',icon:'FaEyeSlash',col:K.pink,eff:'wipeL',path:[[7.12,3.78],[8.5,2.4],[12.4,2.4]],badge:{x:8.85,y:2.7,w:1.9},stations:[['Heard of goSTOPS',d.heard],['Never heard of goSTOPS',n-d.heard,1],['Stayed before',d.stayed]].map(([label,val,fill],k)=>({x:9.3+k*1.3,y:2.4,side:'a',w:1.25,label,val:`${val}/${n}`,fill}))},
  {name:'WHERE THEY LOOK',icon:'FaInstagram',col:K.blue,eff:'wipeL',path:[[7.3,3.95],[12.45,3.95]],badge:{x:10.2,y:4.22,w:2.15},stations:[{x:9.4,y:3.95,side:'a',w:1.75,label:'Discover on Instagram / YouTube / reels',val:`${d.ig}/${n}`,fill:1},{x:11.2,y:3.95,side:'a',w:1.75,label:'Book on MakeMyTrip',val:`${d.mmt}/${n}`}]},
  {name:'WHAT WOULD WIN',icon:'FaThumbsUp',col:K.grn,eff:'wipeL',path:[[7.1,4.12],[8.4,5.42],[12.45,5.42]],badge:{x:10.2,y:6.2,w:2.15},stations:[['Clear pricing, no hidden costs',d.win.pricing],['Food & café on site',d.win.food],['Verified safe stays',d.win.safe],['Private balcony rooms',d.win.balcony]].map(([label,val],k)=>({x:8.9+k,y:5.42,side:k%2?'a':'b',w:1.9,label,val:`${val}/${f}`}))},
  {name:'LOCATION',icon:'FaMapMarkerAlt',col:K.purple,eff:'wipeT',path:[[6.9,4.35],[6.9,6.3]],badge:{x:7.2,y:6.2,w:1.6},dist:{x:7.1,y:5.38,t:'3–4 km'},note:{t:`Survey (of ${f}): ${d.dist.quiet} prefer quieter · ${d.dist.transport} OK with easy transport · ${d.dist.walk} want walking distance`,x:4.45,y:5.15,w:2.05,h:0.7,align:'right'},stations:[{x:6.9,y:4.85,side:'l',w:1.9,label:'Main market (Zostel: walkable)'},{x:6.9,y:6.0,side:'l',w:1.9,label:'goSTOPS PLUS (cab / bus / scooter)',fill:1}]},
  {name:'PRICE SIGNAL',icon:'FaRupeeSign',col:K.gold,eff:'wipeR',path:[[6.5,3.95],[3.8,3.95]],badge:{x:4.15,y:3.4,w:1.95},stations:[['Would pay more for comfort',d.price.comfort],['Want up to ₹300 less / night',d.price.cheaper],['Dorm ₹600–1,000 is fair',d.price.dorm600_1000]].map(([label,val],k)=>({x:5.95-k*1.0,y:3.95,side:'b',w:1.0,label,val:`${val}/${f}`,fs:10}))},
 ];
 for(let i=0;i<arms.length;i++)await arm(g,arms[i],i,0.25,10);
 hub(g,[6.9,3.95],0.78,null,String(n));
 // left column
 legendRows(g,0.35,2.5,3.1,[{k:'plain',t:'Survey finding (x of n)'},{k:'fill',t:'Key finding'},{k:'line',t:'Coloured line = topic'}],8);
 panel(g,0.35,3.5,3.1,1.8,'SO WHAT',K.green,8,200);
 [[K.pink,`${n-d.heard}/${n} never heard of goSTOPS`],[K.orange,`${d.barriers.reviews}/${n} cite too few reviews / info`],[K.blue,`${d.dontknow}/${f} "don't know enough to say"`],[K.gold,`Avg interest ${d.avgInterest.toFixed(1)} / 5, nobody gave 5`],[K.green,'Fix visibility & proof first']].forEach(([c,t],i)=>{const y=3.88+i*0.28;circ(0.58,y+0.13,0.13,{fill:{color:c},line:{color:c,width:0}},nm(8,'fade',300+i*80,'sum dot '+i));T(t,{x:0.8,y,w:2.6,h:0.26,fontSize:11,bold:i==4,color:i==4?K.green:K.navy},nm(8,'fade',300+i*80,'sum text '+i));});
 // stays ladder from comparison chart
 panel(g,0.35,5.4,3.1,1.65,'KASOL STAYS LADDER',K.title,8,400);
 const L=[['Social hostels (incl. PLUS)',[[400,1000,K.grn],[1500,4000,K.blue]],'g'],['Backpacker hubs',[[1800,2200,K.blue]],'g'],['Mid-range hotels',[[2700,3500,K.blue]],'r'],['4-star hotels',[[3800,4500,K.blue]],'a']];
 T([{text:'▬ ',options:{color:K.grn,bold:true}},{text:'Dorm  ',options:{}},{text:'▬ ',options:{color:K.blue,bold:true}},{text:'Private  ',options:{}},{text:'● ',options:{color:K.grn}},{text:'Wi-Fi: green good, red weak',options:{}}],{x:0.45,y:5.72,w:2.95,h:0.2,fontSize:10,color:K.mut},nm(8,'fade',450,'ladder scale'));
 L.forEach(([lab,bars,wf],i)=>{const y=5.97+i*0.255;T(lab,{x:0.45,y,w:1.45,h:0.24,fontSize:10,bold:i==0},nm(8,'fade',500+i*80,'ladder label '+i));
  rr(1.95,y+0.07,1.2,0.1,{fill:{color:'E6DFCB'},line:{color:'E6DFCB',width:0}},nm(8,'fade',500+i*80,'ladder track '+i));
  bars.forEach(([a,b,c],k)=>{rr(1.95+a/4600*1.2,y+0.05,Math.max((b-a)/4600*1.2,0.06),0.14,{fill:{color:c},line:{color:c,width:0}},nm(8,'wipeL',560+i*80,'ladder bar '+i+k));});
  circ(3.28,y+0.12,0.13,{fill:{color:wf=='g'?K.grn:wf=='r'?K.red:K.gold},line:{color:'FFFFFF',width:0.5}},nm(8,'fade',560+i*80,'ladder wifi '+i));});
 // strip
 await chipStrip(g,6.78,[{n:'35.38 L',col:K.blue,t:'Kullu tourists 2024 · 19.6% of Himachal (UNDP HDR)'},{n:'53%',col:K.orange,t:'rate YouTube vlogs most influential · FINN × GSIQ 2025'},{n:'59%',col:K.pink,t:'trust creators for planning · Kantar × Google'}],3.75);
 compass(g,`Source: primary survey, n = ${n} (${f} completed every question) · Kasol stay-comparison table · market stats sourced · small sample, directional only`);
 s.addNotes(`Talk track (about 70 s): start at the interchange: ${n} travellers surveyed. Awareness: ${n-d.heard} of ${n} never heard of goSTOPS. Where they look: Instagram/YouTube and MakeMyTrip (${d.ig}/${n}, ${d.mmt}/${n}). What stops them: ${d.barriers.reviews} of ${n} cite too few reviews or information. Location: PLUS is 3–4 km before the market. Price: ${d.price.cheaper}/${f} want up to ₹300 less, ${d.price.comfort}/${f} would pay more for comfort. What would win them: clear pricing, café, safety, balcony rooms. The stays ladder (from our comparison chart) shows where PLUS sits against walkable hubs, mid-range and 4-star hotels. The gap is awareness and trust. Small sample (n=${n}), directional; market stats are sourced (UNDP HDR via ETV Bharat 4 Nov 2025; FINN Partners × GSIQ 7 May 2025; Kantar × Google via Fone Arena).`);}
// =============== SLIDE 2 ===============
{const it=id=>D2.items.find(i=>i.id==id);const g=mk(pres,'bg2.png'),{T,circ,rr,s}=g;
 const stn=(id,x,y,side,w,fs)=>{const i=it(id);return{x,y,side,w,fs,label:SH2[id],val:Math.round(i.score),fill:i.score>=70,dashed:i.horizon=='LT'};};
 const ENG={seo:K.blue,com:K.grn,cre:K.pink,exp:K.orange,par:K.gold,acc:K.purple};
 await titleBlock(g,'GROWTH MAP','NOT JUST A HOSTEL','Six engines turn awareness into bookings, experiences and repeat visits (travellers 20–35)');
 const arms=[
  {name:'COMMUNITY',icon:'FaUsers',col:K.grn,eff:'wipeB',path:[[6.9,3.58],[6.9,1.3]],badge:{x:7.2,y:0.62,w:1.9},stations:[stn(6,6.9,2.95,'l',1.9),stn(5,6.9,2.2,'l',1.9),stn(4,6.9,1.45,'l',1.9)]},
  {name:'CREATOR',icon:'FaVideo',col:K.pink,eff:'wipeL',path:[[7.12,3.78],[8.5,2.4],[12.4,2.4]],badge:{x:8.85,y:2.68,w:1.6},stations:[stn(7,9.3,2.4,'a',1.25),stn(8,10.6,2.4,'a',1.25),stn(9,11.9,2.4,'a',1.25)]},
  {name:'EXPERIENCE',icon:'FaFire',col:K.orange,eff:'wipeL',path:[[7.25,3.95],[12.45,3.95]],badge:{x:10.3,y:4.2,w:1.85},stations:[stn(10,9.0,3.95,'a',1.3),stn(11,10.4,3.95,'a',1.3),stn(12,11.8,3.95,'a',1.3)]},
  {name:'PARTNERSHIP',icon:'FaHandshake',col:K.gold,eff:'wipeL',path:[[7.1,4.12],[8.4,5.42],[11.3,5.42]],badge:{x:8.95,y:4.76,w:1.95},stations:[stn(13,9.4,5.42,'b',1.4),stn(14,10.8,5.42,'b',1.4)]},
  {name:'ACCESS & CONVERSION',icon:'FaRoute',col:K.purple,eff:'wipeT',path:[[6.9,4.3],[6.9,6.3]],badge:{x:7.35,y:6.18,w:2.3},stations:[stn(15,6.9,4.85,'l',1.8),stn(16,6.9,5.5,'l',1.8),stn(17,6.9,6.15,'l',1.8)]},
  {name:'SEO & CONTENT',icon:'FaSearch',col:K.blue,eff:'wipeR',path:[[6.55,3.95],[3.8,3.95]],badge:{x:4.15,y:3.4,w:1.95},stations:[stn(1,5.95,3.95,'b',1.0,10),stn(3,4.95,3.95,'b',1.0,10),stn(2,3.95,3.95,'b',1.0,10)]},
 ];
 for(let i=0;i<arms.length;i++)await arm(g,arms[i],i,0.22,11);
 hub(g,[6.9,3.95],1.0,[{text:'goSTOPS',options:{fontSize:10.5,bold:true,breakLine:true}},{text:'KASOL PLUS',options:{fontSize:10.5,bold:true,color:K.blue,breakLine:true}},{text:'ENGINE',options:{fontSize:10,color:K.mut}}]);
 // legend chips top of map
 [['fill','Filled = priority (score ≥ 70)'],['plain','Solid ring = short-term bookings'],['dash','Dashed ring = long-term equity'],['plain','Number = score out of 100']].forEach(([k,t],i)=>{const x=3.7+i*2.35;rr(x,0.14,2.25,0.3,{fill:{color:K.paper,transparency:5},line:{color:K.mut,width:0.75,dashType:'dash'}},nm(8,'fade',0,'legend chip '+i));circ(x+0.2,0.29,0.17,{fill:{color:k=='fill'?K.navy:'FFFFFF'},line:{color:K.navy,width:1.5,dashType:k=='dash'?'sysDash':'solid'}},nm(8,'fade',0,'legend key '+i));T(t,{x:x+0.35,y:0.14,w:1.88,h:0.3,fontSize:9.5},nm(8,'fade',0,'legend text '+i));});
 // matrix panel
 const cls=D2.items.map(i=>({i,hi:i.ratings[0]>=7,hf:i.ratings[2]>=7}));const nmx=c=>(SUMN[c.i.id]||SH2[c.i.id]).replace('Guest reviews & UGC loop','Guest reviews').replace('Google Maps & local search','Google Maps').replace('Hostel-comparison pages','Hostel pages').replace('Retargeting & geo-ads','Retargeting').replace('Referral & loyalty','Referral').replace('Vloggers & micro creators','Vloggers').replace('Free market ↔ Plus shuttle','Plus shuttle').replace('Stay + trek bundles','Stay+trek bundles').replace('WhatsApp traveller community','WhatsApp group').replace('Bonfire & jam nights','Bonfire nights').replace('College clubs & ambassadors','College clubs').replace('Reddit & forum participation','Reddit').replace('Stand-up comedy collabs','Comedy collabs').replace('Creator-hosted stays','Hosted stays').replace('Itinerary & destination hub','Itinerary hub').replace('Themed event weekends','Themed weekends');
 const Q=[['HIGH IMPACT · HIGH FEASIBILITY',K.grn,cls.filter(c=>c.hi&&c.hf)],['HIGH IMPACT · HARDER TO EXECUTE',K.orange,cls.filter(c=>c.hi&&!c.hf)],['LOWER IMPACT · EASY TO RUN',K.blue,cls.filter(c=>!c.hi&&c.hf)],['EXPERIMENTAL · TEST SMALL',K.purple,cls.filter(c=>!c.hi&&!c.hf)]];
 panel(g,0.35,2.5,3.1,2.62,'PRIORITISATION MATRIX',K.title,8,100);let yy=2.86;
 Q.forEach(([lab,col,list],qi)=>{const txt=list.map(nmx).join(' · ');const lines=Math.max(1,Math.ceil(txt.length/44));const h=0.2+lines*0.17;
  T(lab,{x:0.45,y:yy,w:2.95,h:0.2,fontSize:10,bold:true,color:col==K.blue?K.blue:col},nm(8,'fade',150+qi*100,'matrix head '+qi));
  T(txt,{x:0.45,y:yy+0.2,w:2.95,h:lines*0.17+0.02,fontSize:10,valign:'top'},nm(8,'fade',200+qi*100,'matrix list '+qi));yy+=h+0.07;});
 const top=[...D2.items].sort((a,b)=>b.score-a.score).slice(0,7);
 panel(g,0.35,5.22,3.1,1.85,'TOP 7 ROUTES (SCORE ≥ 70)',K.green,8,500);
 top.forEach((t,i)=>{const y=5.58+i*0.2;circ(0.62,y+0.1,0.2,{fill:{color:ENG[t.engine]},line:{color:ENG[t.engine],width:0}},nm(8,'fade',550+i*70,'top chip '+i));T(String(Math.round(t.score)),{x:0.52,y,w:0.2,h:0.2,fontSize:9,bold:true,color:ON(ENG[t.engine]),align:'center'},nm(8,'fade',550+i*70,'top num '+i));T(SUMN[t.id]||SH2[t.id],{x:0.85,y,w:2.55,h:0.21,fontSize:10.5},nm(8,'fade',550+i*70,'top text '+i));});
 // stage strip
 const stg=[['AWARE','FaBullhorn',[K.blue,K.pink,K.grn]],['CONSIDER','FaStar',[K.blue,K.grn,K.pink]],['BOOK','FaCalendarCheck',[K.gold,K.purple,K.blue]],['EXPERIENCE','FaFire',[K.orange,K.purple]],['REPEAT','FaRedo',[K.grn,K.purple,K.orange]]];
 rr(3.7,6.55,9.0,0.62,{fill:{color:K.paper,transparency:25},line:{color:K.paper,width:0}},nm(9,'fade',800,'strip bar'));
 T('HOW THE ENGINES WORK TOGETHER  ·  dots = engines feeding each stage (team mapping)',{x:3.75,y:6.57,w:8.0,h:0.2,fontSize:10,bold:true,color:K.title},nm(9,'fade',800,'strip title'));
 s.addShape(pres.shapes.LINE,{x:4.0,y:6.98,w:8.6,h:0,line:{color:K.rule,width:1.25,dashType:'dash'},objectName:nm(9,'wipeL',900,'strip line')});
 for(let i=0;i<stg.length;i++){const [lab,ico,cols]=stg[i],x=3.8+i*1.85;circ(x+0.2,6.98,0.38,{fill:{color:K.navy},line:{color:K.paper,width:2}},nm(9,'fade',1000+i*120,'strip circle '+lab));
  s.addImage({data:await icon(ico,'FFFFFF'),x:x+0.1,y:6.88,w:0.2,h:0.2,objectName:nm(9,'fade',1000+i*120,'strip icon '+lab),altText:lab});T(lab,{x:x+0.46,y:6.77,w:1.15,h:0.22,fontSize:10.5,bold:true},nm(9,'fade',1020+i*120,'strip label '+lab));cols.forEach((c,k)=>circ(x+0.52+k*0.19,7.1,0.13,{fill:{color:c},line:{color:K.paper,width:0.5}},nm(9,'fade',1040+i*120,'strip dot '+lab+k)));}
 compass(g,'Score = weighted model (booking 25 · fit 20 · feasibility 15 · cost 15 · scale 15 · differentiation 10) · team estimates · sources in backup workbook');
 s.addNotes(`Talk track (about 75 s): goSTOPS Kasol PLUS is the interchange. Six coloured lines are six marketing engines; each station is a strategy and the number is its score out of 100 from our weighted model. Filled stations score 70+: ${top.map(i=>`${SH2[i.id]} (${Math.round(i.score)})`).join('; ')}. Solid rings are short-term booking plays, dashed rings are long-term brand equity. The prioritisation matrix groups strategies by booking impact and feasibility (from our ratings). Bottom strip: how engines feed awareness, consideration, booking, experience and repeat visits. Scores are team estimates informed by sources (Google Search Central Mar 2024, FINN Partners May 2025, Kofluence Jun 2025, Zostel via afaqs Jul 2025, Tribune Jul 2024, own survey n=7). Reddit, WhatsApp and retargeting have no verified source: treat as hypotheses.`);}
// =============== SLIDE 3 ===============
{const g=mk(pres,'bg3.png'),{T,circ,rr,s}=g;const PC={des:K.blue,acc:K.purple,love:K.pink,exp:K.orange,dig:K.gold,life:K.grn};
 const it=id=>D3.items.find(i=>i.id==id);const SHORT={1:'Signature experiences',2:'Travel-content engine',3:'Shuttle & pickup',4:'Local experiences market',5:'Community rituals',6:'Guest journey',7:'Segment packages',8:'Standard ops',9:'Hero photography',10:'Humorous brand voice',11:'Metro ads (test)',12:'Self-made travel vlogs',13:'Year-in-mountains recap',14:'Local celebration',15:'Mountain Office',16:'Youth-art common room'};
 const st=(id,x,y,side,w,fs)=>{const i=it(id);return{x,y,side,w,fs,label:SHORT[id],val:Math.round(i.score),fill:i.score>=70,dashed:i.horizon=='LT',tag:i.tag};};
 await titleBlock(g,'ECOSYSTEM MAP','MOUNTAIN GROWTH SYSTEM','Six pillars, sixteen strategies, one idea: a place worth travelling for',23);
 // central idea banner
 rr(0.35,2.5,3.1,0.78,{fill:{color:K.title},line:{color:K.title,width:0}},nm(0,'fade',400,'idea banner'));
 T([{text:'CENTRAL IDEA',options:{fontSize:10,bold:true,color:'FFD23F',charSpacing:2,breakLine:true}},{text:'FROM A PLACE TO STAY TO A PLACE WORTH TRAVELLING FOR.',options:{fontSize:11.5,bold:true,color:'FFFFFF'}}],{x:0.45,y:2.52,w:2.9,h:0.74,valign:'middle'},nm(0,'fade',450,'idea text'));
 const H=[8.4,4.05];
 const arms=[
  {name:'DESTINATION DESIRABILITY',icon:'FaCamera',col:PC.des,eff:'wipeB',path:[[8.4,3.38],[8.4,1.1]],badge:{x:8.72,y:1.0,w:2.85},stations:[st(9,8.4,2.95,'l',1.9),st(12,8.4,2.4,'l',1.9),st(2,8.4,1.85,'l',1.9),st(4,8.4,1.3,'l',1.9)]},
  {name:'BRAND LOVE',icon:'FaHeart',col:PC.love,eff:'wipeL',path:[[8.86,3.59],[9.96,2.5],[12.85,2.5]],badge:{x:10.0,y:2.78,w:1.75},stations:[st(10,10.55,2.5,'a',1.15,10.5),st(5,11.6,2.5,'a',1.0,10.5),st(14,12.55,2.5,'a',0.95,10.5)]},
  {name:'EXPERIENCE DIFFERENTIATION',icon:'FaFire',col:PC.exp,eff:'wipeL',path:[[9.08,4.05],[12.85,4.05]],badge:{x:9.95,y:4.32,w:2.95},stations:[st(1,10.0,4.05,'a',1.1,10.5),st(15,11.15,4.05,'a',1.0,10.5),st(16,12.3,4.05,'a',1.0,10.5)]},
  {name:'DIGITAL DISCOVERY',icon:'FaSearch',col:PC.dig,eff:'wipeL',path:[[8.86,4.51],[9.86,5.5],[12.85,5.5]],badge:{x:10.45,y:5.78,w:2.2},stations:[st(11,10.75,5.5,'a',1.1,10.5),st(7,12.0,5.5,'a',1.1,10.5)]},
  {name:'FRICTIONLESS ACCESS',icon:'FaRoute',col:PC.acc,eff:'wipeT',path:[[8.4,4.73],[8.4,6.1]],badge:{x:8.7,y:6.2,w:2.3},stations:[st(3,8.4,5.2,'l',1.8),st(6,8.4,5.8,'l',1.8)]},
  {name:'CUSTOMER LIFECYCLE',icon:'FaRedo',col:PC.life,eff:'wipeR',path:[[7.75,4.05],[4.2,4.05]],badge:{x:4.1,y:3.5,w:2.2},stations:[st(13,6.7,4.05,'b',1.2,10.5),st(8,5.4,4.05,'b',1.2,10.5)]},
 ];
 for(let i=0;i<arms.length;i++)await arm(g,arms[i],i,0.22,11);
 hub(g,H,1.3,[{text:'goSTOPS',options:{fontSize:11,bold:true,breakLine:true}},{text:'KASOL PLUS',options:{fontSize:11,bold:true,color:K.blue,breakLine:true}},{text:'DEMAND ENGINE',options:{fontSize:10,bold:true,color:K.mut}}]);
 // legend + top5 + action tags (left column)
 legendRows(g,0.35,3.38,3.1,[{k:'fill',t:'Filled = priority (score ≥ 70)'},{k:'dash',t:'Dashed ring = long-term equity'},{k:'tag',c:K.grn,l:'Q',t:'Q = quick win'},{k:'tag',c:K.red,l:'R',t:'R = redesign before launch'}],8);
 const top=[...D3.items].sort((a,b)=>b.score-a.score).slice(0,5);
 panel(g,0.35,4.62,3.1,1.62,'TOP 5 PRIORITIES',K.green,8,300);
 top.forEach((t,i)=>{const y=4.98+i*0.25,c=PC[t.pillar];circ(0.62,y+0.11,0.21,{fill:{color:c},line:{color:c,width:0}},nm(8,'fade',350+i*70,'top chip '+i));T(String(Math.round(t.score)),{x:0.52,y,w:0.2,h:0.22,fontSize:9,bold:true,color:ON(c),align:'center'},nm(8,'fade',350+i*70,'top num '+i));T(t.label,{x:0.82,y,w:2.6,h:0.23,fontSize:10.5},nm(8,'fade',350+i*70,'top text '+i));});
 panel(g,0.35,6.32,3.1,0.78,'REDESIGN BEFORE LAUNCH',K.red,8,600);
 T('Metro ads → measured pilot vs digital · Anime room → local-art common room',{x:0.45,y:6.64,w:2.9,h:0.44,fontSize:10,valign:'top'},nm(8,'fade',650,'redesign text'));
 // proof points (upper-left of map)
 T('PROOF POINTS (SOURCED)',{x:3.75,y:1.0,w:2.5,h:0.22,fontSize:10,bold:true,color:K.title,charSpacing:1},nm(9,'fade',700,'proof head'));
 [[K.pink,'500M+','Spotify Wrapped 2025 shares · TechCrunch, 4 Dec 2025'],[K.blue,'+42%','more direction requests with photos · Google (internal data)'],[K.grn,'31%','of self-drive trips by ages 18–25 · Zoomcar, 14 Aug 2025']].forEach(([c,n,t],i)=>{const y=1.24+i*0.74;
  rr(3.75,y,2.55,0.68,{fill:{color:K.paper,transparency:2},line:{color:c,width:1.25}},nm(9,'fade',750+i*120,'proof card '+i));T(n,{x:3.8,y,w:0.9,h:0.68,fontSize:15,bold:true,color:c,align:'center'},nm(9,'fade',780+i*120,'proof num '+i));T(t,{x:4.7,y:y+0.02,w:1.58,h:0.64,fontSize:10},nm(9,'fade',780+i*120,'proof text '+i));});
 rr(4.1,5.2,2.3,0.3,{fill:{color:K.title},line:{color:K.title,width:0}},nm(9,'fade',1000,'camp sign'));T('KASOL PLUS · 3–4 km to market',{x:4.1,y:5.2,w:2.3,h:0.3,fontSize:10,bold:true,color:'FFFFFF',align:'center'},nm(9,'fade',1000,'camp sign text'));
 await chipStrip(g,6.78,[{n:'DISCOVERY',fs:10.5,col:K.blue,t:'Hero photos + vlogs + SEO pages (slide 2)'},{n:'ACCESS',fs:10.5,col:K.purple,t:'Shuttle + guest journey + bundles (slide 2)'},{n:'REPEAT',fs:10.5,col:K.grn,t:'Reviews + referral (slide 2) + Wrapped recap'}],3.75,9);
 compass(g,'Score = weighted model (booking 25 · Gen Z 15 · cost 15 · scale 15 · feasibility 15 · long-term brand 15) · team estimates · sources in backup workbook');
 s.addNotes(`Talk track (about 90 s): the central idea is "from a place to stay to a place worth travelling for". goSTOPS Kasol PLUS sits at the centre of a mountain map with six pillars: destination desirability, brand love, experience differentiation, digital discovery, frictionless access and customer lifecycle. Each station is one strategy with its score out of 100. Top 5: ${top.map(t=>`${t.label} (${Math.round(t.score)})`).join('; ')}. Q marks quick wins, R marks ideas to redesign before launch (metro ads become a measured pilot, the anime room becomes a local-art common room). Proof points are sourced (TechCrunch 4 Dec 2025, Google playbook, Business Today 14 Aug 2025). The bottom chips show how these strategies link with slide 2. Scores are team estimates informed by sources; Duolingo/Zomato-style voice, local celebration and the anime room have no verified effectiveness data, so they are flagged as hypotheses or redesigns.`);}
await pres.writeFile({fileName:OUT});console.log('ok');
})();
