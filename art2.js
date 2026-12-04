const sharp=require('sharp');const PX=200,W=2667,H=1500;
let seed=11;const rnd=()=>{seed=(seed*16807)%2147483647;return seed/2147483647;};
const I=v=>v*PX;
function pines(x0,x1,yb,hmin,n,cols,sc=1,op=1){let s=`<g opacity="${op}">`;for(let i=0;i<n;i++){const x=x0+rnd()*(x1-x0),h=(hmin+rnd()*hmin*0.9)*sc,w=h*0.34,y=yb-rnd()*30,c=cols[Math.floor(rnd()*cols.length)];
 s+=`<rect x="${x-2}" y="${y-5}" width="4" height="9" fill="#4a3a2a"/>`;for(let k=0;k<3;k++){const th=h*(0.5-k*0.1),ty=y-h*0.28*k-5,tw=w*(1-k*0.22);s+=`<polygon points="${x},${ty-th} ${x-tw},${ty} ${x+tw},${ty}" fill="${c}"/>`;}}return s+'</g>';}
function range(x,yb,w,h,cols,snow=true,n=7){let pts=[`${x},${yb}`],pk=[];const step=w/n;for(let i=0;i<=n;i++){const px=x+i*step,py=yb-h*(0.45+rnd()*0.55)*(i==0||i==n?0.5:1);pts.push(`${px},${py}`);pk.push([px,py]);if(i<n){pts.push(`${px+step/2},${yb-h*(0.2+rnd()*0.25)}`);}}pts.push(`${x+w},${yb}`);
 let s=`<polygon points="${pts.join(' ')}" fill="${cols[0]}"/>`;if(snow)pk.forEach(([px,py])=>{if(py<yb-h*0.6){const d=h*0.16;s+=`<polygon points="${px},${py} ${px-d*0.7},${py+d} ${px-d*0.25},${py+d*0.72} ${px},${py+d*1.05} ${px+d*0.3},${py+d*0.72} ${px+d*0.75},${py+d}" fill="#FBFDFF" opacity="0.95"/>`;}});
 return s+`<polygon points="${x},${yb} ${pts.slice(1,-1).join(' ')} ${x+w},${yb}" fill="${cols[1]}" opacity="0.0"/>`;}
function hill(yb,amp,col,op=1,ph=0){let d=`M0 ${H} L0 ${yb}`;for(let x=0;x<=W;x+=60){d+=` L${x} ${yb-Math.sin(x/260+ph)*amp-Math.sin(x/97+ph*2)*amp*0.35}`;}return `<path d="${d} L${W} ${H}Z" fill="${col}" opacity="${op}"/>`;}
function tent(x,y,s,c){return `<polygon points="${x-30*s},${y} ${x},${y-36*s} ${x+30*s},${y}" fill="${c}"/><polygon points="${x-9*s},${y} ${x},${y-20*s} ${x+9*s},${y}" fill="#3B2A22"/><line x1="${x}" y1="${y-36*s}" x2="${x}" y2="${y-44*s}" stroke="#6a5a48" stroke-width="2"/><polygon points="${x},${y-44*s} ${x+14*s},${y-40*s} ${x},${y-36*s}" fill="#D6352E"/>`;}
function cabin(x,y,s){return `<rect x="${x-44*s}" y="${y-42*s}" width="${88*s}" height="${42*s}" fill="#B07A44"/><polygon points="${x-54*s},${y-42*s} ${x},${y-80*s} ${x+54*s},${y-42*s}" fill="#6E3B22"/><rect x="${x+22*s}" y="${y-86*s}" width="${10*s}" height="${22*s}" fill="#5a3a2a"/><rect x="${x-10*s}" y="${y-26*s}" width="${20*s}" height="${26*s}" fill="#4a2e1c"/><rect x="${x-36*s}" y="${y-32*s}" width="${16*s}" height="${14*s}" fill="#FFD66B"/><rect x="${x+20*s}" y="${y-32*s}" width="${16*s}" height="${14*s}" fill="#FFD66B"/>`;}
function fire(x,y,s){return `<circle cx="${x}" cy="${y-14*s}" r="${46*s}" fill="url(#glow)"/><line x1="${x-20*s}" y1="${y}" x2="${x+20*s}" y2="${y-6*s}" stroke="#5a3a22" stroke-width="${6*s}" stroke-linecap="round"/><line x1="${x+20*s}" y1="${y}" x2="${x-20*s}" y2="${y-6*s}" stroke="#4a2e1c" stroke-width="${6*s}" stroke-linecap="round"/><path d="M${x} ${y-6*s} C ${x-20*s} ${y-20*s}, ${x-8*s} ${y-36*s}, ${x} ${y-46*s} C ${x+8*s} ${y-34*s}, ${x+22*s} ${y-22*s}, ${x} ${y-6*s}Z" fill="#F08A24"/><path d="M${x} ${y-6*s} C ${x-10*s} ${y-16*s}, ${x-4*s} ${y-26*s}, ${x} ${y-32*s} C ${x+5*s} ${y-24*s}, ${x+11*s} ${y-16*s}, ${x} ${y-6*s}Z" fill="#FFD23F"/>`;}
function flags(x1,y1,x2,y2,sag){let s=`<path d="M${x1} ${y1} Q ${(x1+x2)/2} ${(y1+y2)/2+sag} ${x2} ${y2}" fill="none" stroke="#6a5a48" stroke-width="2"/>`;const cs=['#2E6FD0','#F4F4F4','#D6352E','#3F9B3A','#F2C21A'];const n=Math.round(Math.hypot(x2-x1,y2-y1)/45);for(let i=0;i<=n;i++){const t=i/n,x=(1-t)*(1-t)*x1+2*(1-t)*t*((x1+x2)/2)+t*t*x2,y=(1-t)*(1-t)*y1+2*(1-t)*t*((y1+y2)/2+sag)+t*t*y2;s+=`<rect x="${x-8}" y="${y}" width="16" height="20" fill="${cs[i%5]}"/>`;}return s;}
function contour(cx,cy,rx,ry,wob,ph){let p=[];for(let a=0;a<=360;a+=4){const r=a*Math.PI/180,k=1+wob*Math.sin(r*3+ph)+wob*0.6*Math.sin(r*5+ph*2);p.push(`${(cx+Math.cos(r)*rx*k).toFixed(1)},${(cy+Math.sin(r)*ry*k).toFixed(1)}`);}return `<polyline points="${p.join(' ')}" fill="none" stroke="#D5C9AE" stroke-width="2" opacity="0.45"/>`;}
function base(){seed=11;let cont='';for(let k=0;k<9;k++)cont+=contour(1380,820,330+k*170,200+k*105,0.05,k*0.7);
 return `<defs><radialGradient id="paper" cx="52%" cy="52%" r="75%"><stop offset="0" stop-color="#FBF7EC"/><stop offset="1" stop-color="#EFE7D4"/></radialGradient>
 <radialGradient id="glow"><stop offset="0" stop-color="#FFB347" stop-opacity="0.7"/><stop offset="1" stop-color="#FFB347" stop-opacity="0"/></radialGradient>
 <linearGradient id="lake" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#58B0D2"/><stop offset="1" stop-color="#2E7FA6"/></linearGradient>
 <linearGradient id="fadeB" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#fff"/><stop offset="0.7" stop-color="#fff"/><stop offset="1" stop-color="#000"/></linearGradient>
 <linearGradient id="fadeL" x1="0" x2="1" y1="0" y2="0"><stop offset="0" stop-color="#000"/><stop offset="0.35" stop-color="#fff"/></linearGradient>
 <filter id="grain"><feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" seed="3"/><feColorMatrix values="0 0 0 0 0.45  0 0 0 0 0.40  0 0 0 0 0.30  0 0 0 0.10 0"/></filter></defs>
 <rect width="${W}" height="${H}" fill="url(#paper)"/>${cont}`;}
function river(){return `<path d="M2210 330 C 2020 450, 2260 620, 2060 780 C 1860 940, 2110 1110, 1810 1260 C 1600 1360, 1150 1290, 930 1420 L 760 1520" fill="none" stroke="#A9D4DE" stroke-width="54" stroke-linecap="round" opacity="0.40"/><path d="M2210 330 C 2020 450, 2260 620, 2060 780 C 1860 940, 2110 1110, 1810 1260 C 1600 1360, 1150 1290, 930 1420 L 760 1520" fill="none" stroke="#D3ECF2" stroke-width="22" stroke-linecap="round" opacity="0.5"/>`;}
function topRight(){ // peaks + lake + flags, masked fade to the left and bottom
 return `<mask id="m1"><rect x="${I(8.6)}" y="0" width="${W-I(8.6)}" height="${I(1.95)}" fill="url(#fadeB)"/></mask><mask id="m2"><rect width="${W}" height="${H}" fill="url(#fadeL)"/></mask>
 <g mask="url(#m2)"><g mask="url(#m1)">
 <polygon points="1700,420 1850,250 1950,320 2100,100 2250,260 2370,150 2520,280 2667,190 2667,420" fill="#BFCCDD"/>
 <polygon points="2100,100 2056,210 2090,185 2106,225 2138,185 2166,218 2152,160" fill="#FBFDFF"/><polygon points="2370,150 2334,230 2360,212 2380,240 2404,208 2422,232" fill="#FBFDFF"/><polygon points="1850,250 1822,300 1846,284 1862,304 1884,280" fill="#FBFDFF"/>
 <polygon points="1700,420 1900,330 2050,380 2200,300 2400,360 2550,310 2667,350 2667,420" fill="#8FA6BF"/>
 <rect x="1700" y="372" width="967" height="70" fill="url(#lake)"/>
 <path d="M1700 420 C1900 330 2100 370 2300 330 C2450 305 2560 330 2667 315 L2667 425 L1700 425Z" fill="#6E9A4D"/>
 ${pines(1720,2650,418,56,36,['#2F5E35','#3C7040','#27502E'])}${flags(1900,290,2400,240,80)}</g></g>`;}
function bottomBand(){seed=5;return `<mask id="mb"><rect x="0" y="${I(6.75)}" width="${W}" height="${H-I(6.75)}" fill="url(#fadeB2)"/></mask>
 <linearGradient id="fadeB2" x1="0" x2="0" y1="1" y2="0"><stop offset="0" stop-color="#fff"/><stop offset="1" stop-color="#000"/></linearGradient>
 <g opacity="0.9">${range(I(3.6),H,W-I(3.6),I(1.1),['#B8C7D8','#9FB3C8'],true,9)}${hill(H-I(0.5),30,'#8FB07A',0.9,1)}${hill(H-I(0.28),22,'#6E9A55',0.95,2.2)}${pines(I(3.7),W,H-I(0.22),44,60,['#3F7040','#2F5E35','#4C8048'],1,0.95)}</g>`;}
let vn=0;function vignette(x,y,w,h,inner){vn++;return `<radialGradient id="vg${vn}"><stop offset="0.5" stop-color="#fff"/><stop offset="1" stop-color="#000"/></radialGradient><mask id="vm${vn}"><rect x="${x}" y="${y}" width="${w}" height="${h}" fill="url(#vg${vn})"/></mask><g mask="url(#vm${vn})">${inner}</g>`;}
const out=(name,svg)=>sharp(Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">${svg}<rect width="${W}" height="${H}" filter="url(#grain)"/></svg>`)).png().toFile(name);
(async()=>{
 // bg1: survey
 seed=21;await out('bg1.png',base()+river()+topRight()+bottomBand()+`<g>${pines(I(3.9),I(6.0),I(6.78),44,12,['#3F7040','#2F5E35'],1,0.9)}${tent(I(4.5),I(6.62),1.5,'#E3A400')}${tent(I(5.25),I(6.68),1.2,'#D6336C')}${fire(I(5.85),I(6.7),1.2)}</g>`);
 seed=31;await out('bg2.png',base()+river()+topRight()+bottomBand()+
  vignette(I(3.65),I(0.55),I(1.6),I(2.8),`<ellipse cx="${I(4.45)}" cy="${I(3.0)}" rx="${I(0.8)}" ry="${I(0.45)}" fill="#8FB07A"/>${range(I(3.7),I(2.9),I(1.5),I(1.9),['#BFCCDD','#9FB3C8'],true,3)}${pines(I(3.75),I(5.15),I(3.05),64,12,['#2F5E35','#3C7040','#4C8048'])}`)+
  vignette(I(11.3),I(4.55),I(1.9),I(1.9),`<ellipse cx="${I(12.25)}" cy="${I(6.0)}" rx="${I(0.95)}" ry="${I(0.4)}" fill="#8FB07A"/>${pines(I(11.45),I(13.05),I(6.1),62,9,['#2F5E35','#3C7040','#4C8048'])}${tent(I(12.0),I(6.0),1.7,'#E3A400')}${fire(I(12.65),I(6.05),1.3)}`));
 seed=41;await out('bg3.png',base()+river()+topRight()+bottomBand()+
  `<g>${pines(I(3.9),I(7.6),I(6.5),48,26,['#3F7040','#2F5E35','#4C8048'],1.1,0.95)}${cabin(I(4.9),I(6.35),1.7)}${tent(I(6.15),I(6.45),1.7,'#E3A400')}${tent(I(6.85),I(6.5),1.4,'#7E57C2')}${fire(I(7.45),I(6.5),1.5)}
   <path d="M${I(3.8)} ${I(6.62)} C ${I(5)} ${I(6.4)}, ${I(6)} ${I(6.7)}, ${I(7.8)} ${I(6.55)}" fill="none" stroke="#C9B98E" stroke-width="10" stroke-dasharray="26 16" opacity="0.8"/></g>`);
 console.log('bgs ok');
})();
