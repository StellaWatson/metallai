var $=function(i){return document.getElementById(i)},R=Math.random;
var P={ft:2,m:1.5,p:170,g:25,tt:1580,tm:1535,w:3,rt:240,cap:2,pmax:200,gmax:40,tmax:1650,vf:20000,fe:95,pml:50,col:150,cl:90,dtl:35,mw:50,mr:60,ut:4,lk:50,hn:8,dl:20,dd:26,ce:1000,cg:2000,br:5,bk:30,os:40,nf:3,cx:120};
var IN=[["m","Zaryad massasi","t"],["g","Gaz sarfi","m³/soat"],["tt","Maqsadli harorat","°C"],["tm","Metall erish harorati","°C"],["rt","Kerakli erish vaqti","min"]];
var LI=[["cap","Pech sigʻimi","t"],["gmax","Maks. gaz sarfi","m³/soat"],["tmax","Maks. harorat","°C"],["vf","Shamollatish","m³/soat"],["fe","Filtr samaradorligi","%"],["pml","Chang limiti","mg/m³"],["col","CO limiti","mg/m³"],["cl","Yopiq suv aylanmasi","%"],["dtl","Tashlama suv limiti","°C"],["mw","Qolip sovitish suvi","%"],["mr","Maks. sovish tezligi","°C/min"],["ut","UT maks. nuqson","mm"]];
function mk(a,id){$(id).innerHTML=a.map(function(d){return '<label class="fld"><span>'+d[1]+' <i>'+d[2]+'</i></span><input type="number" step="any" id="i_'+d[0]+'" value="'+P[d[0]]+'"></label>'}).join("")}
function fld(d){if(d[0]=="ft")return '<label class="fld"><span>'+d[1]+'</span><select id="i_ft"><option value="1">Elektr (induksion)</option><option value="2">Gaz (alangali)</option></select></label>';return '<label class="fld"><span>'+d[1]+'<i>'+d[2]+'</i></span><input type="number" step="any" id="i_'+d[0]+'" value="'+P[d[0]]+'"></label>'}
var IQ=[["hn","Plavka soni (1 pech)","kun"],["dl","Operator kechikishi (AIʼsiz)","min"],["dd","Ish kunlari","oyiga"],["cg","Gaz narxi (namuna)","soʻm/m³"],["br","Hozirgi brak","%"],["bk","AI brakni kamaytirishi (taxmin)","%"],["os","Operator qizdirib yuborishi (AIʼsiz)","°C"],["nf","Pechlar soni (kombinatda)","ta"],["cx","Tizim narxi (taxmin)","mln soʻm"]];
var GR=[["Jarayon parametrlari",IN,1],["Pech limitlari",LI.slice(0,3),0],["Gaz punkti limiti",[["lk","Sizish limiti","ppm"]],0],["Qolip va sifat limitlari",LI.slice(9),0],["Iqtisod hisobi (oʻz qiymatingizni kiriting)",IQ,0]];
$("in1").innerHTML=GR.map(function(g){return '<details'+(g[2]?' open':'')+'><summary>'+g[0]+'</summary><div class="fields">'+g[1].map(fld).join("")+'</div></details>'}).join("");
function rd(){for(var k in P){var el=$("i_"+k);if(!el)continue;var v=parseFloat(el.value);if(v>0)P[k]=v}}
document.addEventListener("input",rd);
var S={H:0,T:25,run:0,stop:"",t:0,Ee:0,Eg:0,Pc:0,gc:0,fr:0,wo:25,ph:"Kutish",lh:0,h:[]};
function ai(){return $("ai").checked}
function diag(){var o=[],m=P.m,Pe=P.ft==1?Math.min(P.p,P.pmax):0,ge=P.ft==2?Math.min(P.g,P.gmax):0,Q=.72*Pe+5.1*ge,Ls=Math.sqrt(m/1.5),Lt=.016*Ls*(P.tt-25),Tmx=25+Q/(.016*Ls);
var En=m*(.128*(P.tm-25)+75+(P.tt>P.tm?.222*(P.tt-P.tm):0)),La=.016*Ls*650,tmin=En/Math.max(.1,Q-La)*60;
function a(c,h,t,blk){o.push({c:c,h:h,t:t,b:blk})}
if(m>P.cap)a("bd","Ishlamaydi: zaryad",m+" t pech sigʻimidan ("+P.cap+" t) oshdi. Yechim: "+P.cap+" t + "+(m-P.cap).toFixed(1)+" t qilib ikki zaryadga boʻling.",1);
if(P.tt<=P.tm)a("bd","Ishlamaydi: harorat","Maqsadli harorat "+P.tt+" °C metall erish haroratidan ("+P.tm+" °C) past, metall erimaydi. Maqsadni "+(P.tm+45)+" °C atrofida qoʻying.",1);
if(P.tt>P.tmax)a("bd","Ishlamaydi: limit","Maqsadli harorat "+P.tt+" °C ruxsat etilgan "+P.tmax+" °C dan yuqori.",1);
if(P.ft==2&&P.g>P.gmax)a("bd","Ishlamaydi: gaz","Gaz sarfi "+P.g+" m³/soat limitdan ("+P.gmax+") oshdi, klapan yopiladi. Yechim: "+P.gmax+" dan past kiriting.",1);
if(P.ft==1&&P.p>P.pmax)a("wn","Quvvat cheklandi","Kiritilgan "+P.p+" kW, ruxsat "+P.pmax+" kW. Pech "+P.pmax+" kW da ishlaydi.");
if(P.tt>P.tm&&Q<=Lt+1)a("bd","Ishlamaydi: quvvat yetmaydi","Berilgan issiqlik ("+Q.toFixed(0)+" kW) yoʻqotishni qoplamaydi. Pech eng koʻpi bilan "+Tmx.toFixed(0)+" °C ga yetadi, maqsad "+P.tt+" °C. Yechim: gaz sarfini oshiring.",1);
else if(P.tt>P.tm){var req=En/(P.rt/60)+La,pr=P.ft==1?req/.72:req/5.1;
if(tmin>P.rt)a("wn","Vaqtga ulgurmaydi","Taxminiy erish "+tmin.toFixed(0)+" min, talab "+P.rt+" min. Yechim: "+(P.ft==1?"quvvatni ~"+Math.ceil(pr)+" kW ga":"gaz sarfini ~"+Math.ceil(pr)+" m³/soat ga")+" oshiring yoki massani kamaytiring.");
else a("ok","Parametrlar ishlaydi","Taxminiy erish vaqti "+tmin.toFixed(0)+" min (talab "+P.rt+" min). "+(P.ft==1?"Elektr issiqligi "+(.72*Pe).toFixed(0)+" kW.":"Gaz issiqligi "+(5.1*ge).toFixed(0)+" kW."))}
if(S.stop)a("bd","Avtomatik toʻxtatildi",S.stop+". Parametrlarni tuzating va qayta ishga tushiring.");
if(S.run&&!ai()&&S.T>P.tt+25)a("wn","AI oʻchiq","Harorat maqsaddan oshib ketdi ("+S.T.toFixed(0)+" °C), gaz kamaytirilmayapti. AI avto-rejimni yoqing.");
if(S.run&&ai()&&S.fr>=1)a("ok","AI ishlayapti",P.ft==1?"Metall eridi: elektr quvvati "+S.Pc.toFixed(0)+" kW gacha tushirildi, harorat ushlab turilmoqda.":"Metall eridi: gaz sarfi "+S.gc.toFixed(1)+" m³/soat gacha pasaytirildi, bosim tushdi, harorat ushlab turilmoqda.");
var pr2=(P.tt-40)*.03*P.mw/50,mw2=Math.floor(P.mr*50/((P.tt-40)*.03));
if(pr2>P.mr)a("wn","Qolip tez soviydi","Taxminiy sovish "+pr2.toFixed(0)+" °C/min, limit "+P.mr+". Qolip suvini "+mw2+"% dan oshirmang, aks holda UT brak chiqadi.");
else a("ok","Qolip rejimi","Taxminiy sovish tezligi "+pr2.toFixed(0)+" °C/min, limit ichida.");
if(X.note&&Date.now()-X.nt<5000)a("wn","Quyish mumkin emas",X.note);
if(X.Q[0]&&!X.Q[0].ok)a("bd","UT: brak ("+X.Q[0].id+")","Nuqson "+X.Q[0].d.toFixed(1)+" mm (limit "+P.ut+"). Maks. sovish tezligi "+X.Q[0].r.toFixed(0)+" °C/min. Mahsulot qayta eritishga yuborildi.");
if(!G.v&&P.ft==2)a("bd","Ishlamaydi: gaz klapani yopiq","Sizish limitdan ("+P.lk+" ppm) oshgani uchun ESD klapan yopilgan. Yechim: sizishni bartaraf qilib, «Qayta boshlash» tugmasini bosing.",1);
else if(G.ppm>P.lk*.5)a("wn","Gaz sizishi ehtimoli","Datchik "+G.ppm.toFixed(0)+" ppm koʻrsatyapti (limit "+P.lk+"). Limitdan oshsa klapan avtomatik yopiladi.");
if(ai()&&pr2>P.mr)a("ok","AI: qolip suvi cheklanadi","AI qolip suvini "+mwe(P.tt).toFixed(0)+"% da ushlaydi, sovish tezligi limitdan oshmaydi.");
return o}
function sim(dt){var m=P.m,Ls=Math.sqrt(m/1.5),Hs=m*.128*(P.tm-25),Hl=m*75,Ch=m*.222,Ps=0,gs=0;
if(S.run){Ps=P.ft==1?P.p:0;gs=P.ft==2?P.g:0;if(ai()&&S.fr>=1){var hq=.016*Ls*(S.T-25)+(P.tt-S.T)*Ch*10;if(P.ft==1){Ps=Math.max(0,Math.min(P.p,hq/.72))}else{gs=Math.max(0,Math.min(P.g,hq/5.1))}}}
Ps=Math.min(Ps,P.pmax);gs=Math.min(gs,P.gmax);if(!G.v)gs=0;

S.Pc+=(Ps-S.Pc)*Math.min(1,dt*3);S.gc+=(gs-S.gc)*Math.min(1,dt*2);
var sc=+$("sp").value,dh=dt*sc/60,loss=.016*Ls*(S.T-25),Q=.72*S.Pc+5.1*S.gc;
S.H=Math.max(0,S.H+(Q-loss)*dh);
if(S.run){S.Ee+=S.Pc*dh;S.Eg+=S.gc*dh;S.t+=dt*sc}
S.T=S.H<=Hs?25+S.H/(m*.128):S.H<=Hs+Hl?P.tm:P.tm+(S.H-Hs-Hl)/Ch;
S.fr=Math.max(0,Math.min(1,(S.H-Hs)/Hl));S.wo=25;
if(S.run){var r="";if(S.T>P.tmax)r="Harorat "+S.T.toFixed(0)+" °C limitdan ("+P.tmax+") oshdi";if(r){S.stop=r;S.run=0}}
S.ph=S.stop?"AVTOMATIK TOʻXTATILDI":S.run?(S.H<Hs?"Isitish":S.fr<1?"Erish":S.T>=P.tt-8?"Ushlab turish":"Qizdirish"):S.t>0?"Toʻxtatilgan":"Kutish";
if(S.run&&S.t-S.lh>=2){S.lh=S.t;S.h.push([S.t,S.T,S.gc]);if(S.h.length>500)S.h.shift()}}
$("go").onclick=function(){rd();if(S.run){S.run=0;$("go").textContent="Davom ettirish";return}
if(diag().some(function(d){return d.b})){ui();return}
if(S.stop||S.t==0){S.stop="";if(S.t==0||S.stop===""){}}S.stop="";S.run=1;$("go").textContent="Toʻxtatish"};
$("rst").onclick=function(){S={H:0,T:25,run:0,stop:"",t:0,Ee:0,Eg:0,Pc:0,gc:0,fr:0,wo:25,ph:"Kutish",lh:0,h:[]};$("go").textContent="Ishga tushirish"};
function heat(T){var t=Math.max(0,Math.min(1,(T-700)/900));return "hsl("+(6+t*46)+",92%,"+(22+t*55)+"%)"}
var c=$("sc"),x=c.getContext("2d");x.scale(2,2);
var ch=[],pt=[],sk=[],gph=0,wph=0,i;
for(i=0;i<18;i++)ch.push({x:R(),y:R(),w:26+R()*26,h:16+R()*14});
for(i=0;i<26;i++)pt.push({a:R()*6.28,s:.6+R()*.8,k:i%2,r:.45+R()*.5});
function flame(x0,y0,L,wd,tm){for(var k=0;k<3;k++){var f=1+Math.sin(tm*.012+k*2)*.15;x.beginPath();x.moveTo(x0-wd,y0);x.quadraticCurveTo(x0-wd*.4+Math.sin(tm*.02+k)*4,y0+L*f*.6,x0+Math.sin(tm*.017+k)*5,y0+L*f);x.quadraticCurveTo(x0+wd*.4,y0+L*f*.6,x0+wd,y0);x.closePath();x.fillStyle=k==0?"rgba(255,140,40,.6)":k==1?"rgba(255,215,100,.7)":"rgba(90,170,255,.9)";x.fill();wd*=.6;L*=.8}}
function txt(s,a,b,sz,col,al){x.font="600 "+sz+"px Archivo,sans-serif";x.fillStyle=col||"#cfd8de";x.textAlign=al||"left";x.fillText(s,a,b)}
function scene(tm,dt){var W=720,H=440,m=P.m,hh=40+172*Math.min(1,m/P.cap),yT=372-hh,hl=hh*S.fr,yL=372-hl,bx=288,bw=184,pw=S.Pc/Math.max(1,P.pmax),pr=.3+2.5*S.gc/Math.max(1,P.gmax),off=!!S.stop;
x.clearRect(0,0,W,H);var bg=x.createLinearGradient(0,0,0,H);bg.addColorStop(0,"#161c22");bg.addColorStop(1,"#0c0f12");x.fillStyle=bg;x.fillRect(0,0,W,H);
x.fillStyle="#1d252c";x.fillRect(0,392,W,48);
var gl=Math.max(0,Math.min(1,(S.T-500)/1100)),rg=x.createRadialGradient(380,270,40,380,270,260);rg.addColorStop(0,"rgba(255,120,40,"+(.35*gl)+")");rg.addColorStop(1,"rgba(255,120,40,0)");x.fillStyle=rg;x.fillRect(120,40,520,380);
x.fillStyle="#2c353d";x.fillRect(270,140,220,252);x.fillStyle="#3b2a22";x.fillRect(288,160,184,212);x.fillStyle="#12171b";x.fillRect(bx,yT-0,bw,hh);
if(P.ft==1)for(i=0;i<8;i++){var cy=166+i*25,gw=pw*14;x.save();x.shadowColor="rgba(255,140,60,.9)";x.shadowBlur=gw;x.fillStyle=S.run?"hsl("+(24-pw*10)+",75%,"+(42+pw*14)+"%)":"#a8683a";x.fillRect(254,cy,16,12);x.fillRect(490,cy,16,12);x.restore();}
if(hl>1){var lg=x.createLinearGradient(0,yL,0,372);lg.addColorStop(0,heat(S.T+60));lg.addColorStop(1,heat(S.T-120));x.fillStyle=lg;x.beginPath();x.moveTo(bx,372);x.lineTo(bx,yL);for(var px=0;px<=bw;px+=8)x.lineTo(bx+px,yL+Math.sin(tm*.004+px*.06)*(1+pw*2.2));x.lineTo(bx+bw,372);x.closePath();x.fill();
pt.forEach(function(p){p.a+=dt*p.s*(.6+pw*2.5);var cx=bx+bw*(p.k?.72:.28),cyy=372-hl/2,rx=bw*.2*p.r,ry=hl/2.4*p.r;x.fillStyle="rgba(255,235,170,.55)";x.fillRect(cx+Math.cos(p.a)*rx*(p.k?-1:1),cyy+Math.sin(p.a)*ry,2.5,2.5)})}
var ys=yL-yT,n=Math.ceil((1-S.fr)*18);if(ys>12&&S.fr<1)for(i=0;i<n;i++){var q=ch[i],cx2=bx+4+q.x*(bw-q.w-8),cy2=yT+q.y*(ys-q.h);x.fillStyle="#7b8187";x.fillRect(cx2,cy2,q.w,q.h);x.strokeStyle=S.T>600?"rgba(255,"+(150+gl*60|0)+",60,"+gl+")":"#4a5157";x.lineWidth=2;x.strokeRect(cx2,cy2,q.w,q.h)}
if(S.run&&S.fr>.02&&S.fr<.98&&sk.length<40&&R()<.5)sk.push({x:bx+R()*bw,y:yT,vx:(R()-.5)*60,vy:-40-R()*60,l:1});
sk=sk.filter(function(s){s.l-=dt*1.4;s.x+=s.vx*dt;s.y+=s.vy*dt;s.vy+=120*dt;x.fillStyle="rgba(255,200,90,"+Math.max(0,s.l)+")";x.fillRect(s.x,s.y,2,2);return s.l>0});
var el=P.ft==1;if(el){x.fillStyle="#2c353d";x.fillRect(270,140,18,232);x.fillRect(472,140,18,232);x.fillRect(270,372,220,20);
x.lineCap="round";x.lineJoin="round";x.beginPath();x.moveTo(20,100);x.lineTo(236,100);x.lineTo(236,172);x.lineTo(254,172);x.strokeStyle="#27323b";x.lineWidth=11;x.stroke();
x.setLineDash([9,9]);gph+=dt*pw*60;x.lineDashOffset=-gph;x.strokeStyle=off?"#e25555":"#f2c14e";x.lineWidth=5;x.stroke();x.setLineDash([]);
txt("elektr taʼminoti",20,84,12,"#f2c14e");txt(S.Pc.toFixed(0)+" kW",20,128,24,"#fff");txt("maks. "+P.pmax+" kW",20,146,11,"#cfd8de");
txt("induktor (gʻaltak)",380,132,11,"#cfd8de","center");}else{x.fillStyle="#14191d";x.fillRect(300,396,160,44);x.strokeStyle="#4a5560";x.lineWidth=1;x.strokeRect(300,396,160,44);txt("pastki gorelka",470,420,11,"#cfd8de");
x.fillStyle="#2c353d";x.fillRect(270,140,18,232);x.fillRect(472,140,18,232);x.fillRect(270,372,220,20);
if(S.gc>.4){var fk=S.gc/Math.max(1,P.gmax);x.fillStyle="rgba(255,"+(110+fk*70|0)+",40,.75)";x.fillRect(270,384,220,8);[330,380,430].forEach(function(bx2,k){flame(bx2,408,-(14+22*fk),6+4*fk,tm+k*300)})}
var gw2=5+pr/3.5*9,gc=off?"#e25555":pr<.9&&S.run?"#e0a030":"#4aa8e6";
x.lineCap="round";x.lineJoin="round";x.beginPath();x.moveTo(20,100);x.lineTo(240,100);x.lineTo(240,425);x.lineTo(430,425);x.moveTo(330,425);x.lineTo(330,410);x.moveTo(380,425);x.lineTo(380,410);x.moveTo(430,425);x.lineTo(430,410);x.strokeStyle="#27323b";x.lineWidth=gw2+5;x.stroke();
x.setLineDash([10,10]);gph+=dt*(S.gc/Math.max(1,P.gmax))*60;x.lineDashOffset=-gph;x.strokeStyle=gc;x.lineWidth=gw2;x.stroke();x.setLineDash([]);
x.fillStyle="#cfd8de";x.fillRect(200,100-gw2/2-10,18,10);x.fillRect(200,100+gw2/2,18,10);txt("reduktor",186,70,11);
x.beginPath();x.arc(60,100,10,0,6.28);x.fillStyle=off?"#e25555":"#35b46f";x.fill();txt("klapan",38,128,11);txt("GAZ",20,86,12,"#4aa8e6");
var gx=130,gy=58,gr=30;x.lineWidth=7;[[0,.8,"#e0a030"],[.8,2.5,"#35b46f"],[2.5,3,"#e0a030"],[3,3.5,"#e25555"]].forEach(function(z){x.beginPath();x.arc(gx,gy,gr,.75*Math.PI+1.5*Math.PI*z[0]/3.5,.75*Math.PI+1.5*Math.PI*z[1]/3.5);x.strokeStyle=z[2];x.stroke()});
var na=.75*Math.PI+1.5*Math.PI*Math.min(pr,3.5)/3.5;x.lineWidth=2.5;x.strokeStyle="#fff";x.beginPath();x.moveTo(gx,gy);x.lineTo(gx+Math.cos(na)*(gr-6),gy+Math.sin(na)*(gr-6));x.stroke();txt(pr.toFixed(1)+" bar",gx,gy+gr+14,12,"#fff","center");
}
x.fillStyle="#222b32";x.fillRect(40,190,16,200);x.fillStyle=heat(S.T);var th=Math.min(200,S.T/1800*200);x.fillRect(40,390-th,16,th);
[[P.tm,"#4ad0e0","erish"],[P.tt,"#35b46f","maqsad"],[P.tmax,"#e25555","limit"]].forEach(function(l){var yy=390-Math.min(1800,l[0])/1800*200;x.fillStyle=l[1];x.fillRect(36,yy-1,24,2);txt(l[2],62,yy+4,10,l[1])});
txt(S.T.toFixed(0)+" °C",700,40,34,"#fff","right");txt(S.ph,700,60,13,S.stop?"#ff8a6b":"#ffb070","right");
x.fillStyle="#2a343c";x.fillRect(520,68,180,7);x.fillStyle="#ff9a4a";x.fillRect(520,68,180*S.fr,7);txt("erigan: "+(S.fr*100).toFixed(0)+"%",700,90,11,"#cfd8de","right");
if(S.stop){x.fillStyle="rgba(200,30,30,"+(.12+.1*Math.sin(tm*.008))+")";x.fillRect(0,0,W,H);x.fillStyle="rgba(120,10,10,.88)";x.fillRect(120,185,480,70);txt("TOʻXTATILDI",360,212,20,"#fff","center");txt(S.stop,360,238,13,"#ffd0d0","center")}}
function trend(){var t=$("tr"),y=t.getContext("2d"),W=720,H=170,st=getComputedStyle(document.body),mu=st.getPropertyValue("color");
if(!t.s){y.scale(2,2);t.s=1}y.clearRect(0,0,W,H);var tx=Math.max(60,S.t*1.05),X=function(v){return 36+v/tx*(W-46)},Y=function(v){return H-18-v/1800*(H-30)};
y.strokeStyle="rgba(128,140,150,.35)";y.lineWidth=1;y.font="11px Archivo,sans-serif";y.fillStyle="rgba(128,140,150,.9)";
for(var v=0;v<=1800;v+=600){y.beginPath();y.moveTo(36,Y(v));y.lineTo(W-6,Y(v));y.stroke();y.fillText(v,4,Y(v)+4)}
y.fillText("vaqt, min",W-60,H-3);
[[P.tm,"#4ad0e0"],[P.tt,"#35b46f"]].forEach(function(l){y.setLineDash([5,5]);y.strokeStyle=l[1];y.beginPath();y.moveTo(36,Y(l[0]));y.lineTo(W-6,Y(l[0]));y.stroke()});y.setLineDash([]);
if(S.h.length>1){y.lineWidth=2.5;y.strokeStyle="#ff7a3d";y.beginPath();S.h.forEach(function(p,k){k?y.lineTo(X(p[0]),Y(p[1])):y.moveTo(X(p[0]),Y(p[1]))});y.stroke();
y.strokeStyle="#4aa8e6";y.lineWidth=1.5;y.beginPath();S.h.forEach(function(p,k){var yy=H-18-p[2]/Math.max(1,P.gmax)*(H-30);k?y.lineTo(X(p[0]),yy):y.moveTo(X(p[0]),yy)});y.stroke()}
y.fillStyle="#ff7a3d";y.fillText("Harorat",44,14);y.fillStyle="#4aa8e6";y.fillText("Gaz sarfi",100,14)}
function ui(){var Mt=Math.max(.01,P.m*S.fr);
var d=[["Harorat",S.T.toFixed(0)+" °C"],["Elektr quvvat",S.Pc.toFixed(0)+" kW"],["Gaz sarfi",S.gc.toFixed(1)+" m³/soat"],["Gaz bosimi",(.3+2.5*S.gc/Math.max(1,P.gmax)).toFixed(1)+" bar"],["Suv chiqishda",S.wo.toFixed(0)+" °C"],["Elektr sarfi",S.Ee.toFixed(0)+" kWh"],["Solishtirma",(S.Ee/P.m).toFixed(0)+" kWh/t"],["Jarayon vaqti",S.t.toFixed(0)+" min"],["Chang (moʻri)",X.pm.toFixed(0)+" mg/m³"],["CO",X.co.toFixed(0)+" mg/m³"],["Rekuperatsiya",(.196*S.Pc).toFixed(0)+" kW"],["Brak (UT)",(X.qs.t?X.qs.no/X.qs.t*100:0).toFixed(0)+" %"],["Gaz sizish",G.ppm.toFixed(0)+" ppm"],["Gaz sarfi (jami)",S.Eg.toFixed(0)+" m³"],["Solishtirma gaz",(S.Eg/P.m).toFixed(1)+" m³/t"]];
var TG=[["Pech",P.ft==1?[0,1,5,6,7]:[0,2,13,14,7],[0]],["Gaz punkti",[2,3,12],[4]],["Sifat (UT)",[11],[3,5]]];
$("tiles").innerHTML=TG.map(function(g){return '<div class="grp'+(g[2].indexOf(V)>=0?' on':'')+'"><h3>'+g[0]+'</h3>'+g[1].map(function(j){return '<div><span>'+d[j][0]+'</span><b>'+d[j][1]+'</b></div>'}).join("")+'</div>'}).join("");
var dd=diag(),nb=dd.filter(function(k){return k.c=="bd"}).length,nw=dd.filter(function(k){return k.c=="wn"}).length;
$("dg").innerHTML=dd.map(function(k){return '<li class="'+k.c+'"><b>'+k.h+'</b>'+k.t+'</li>'}).join("");
$("sum").className=nb?"bd":nw?"wn":"ok";$("sum").textContent=nb?nb+" ta xato"+(nw?", "+nw+" ta ogohlantirish":""):nw?nw+" ta ogohlantirish":"Parametrlar meʼyorda";
var stc=S.stop?"stop":S.run?"run":"idle";$("st").className="pill "+stc;$("stt").textContent=S.stop?"Avtomatik toʻxtatildi":S.run?"Ishlayapti":"Kutish";
$("bt").textContent=S.T.toFixed(0)+" °C";$("bph").textContent=S.ph;trend()}
var V=0,X,G,cv=[],gpp=[],pp=[],wv=0,ph2=0,vn=["Pech","Ekologiya","Suv","Qolip","Gaz punkti","Sifat nazorati","Samaradorlik","Reja"];
function rx(){X={pm:0,co:0,vv:P.vf,sc:0,Er:0,Td:25,mp:0,mT:25,m0:1580,mr:0,mmx:0,fill:0,mt:0,hh:[],sp:[],Q:[],qs:{t:0,ok:0,no:0},qn:0,note:"",nt:0,cz:{a:0,b:0,c:0}};G={v:1,ppm:2,sim:0};cv=[];gpp=[]}
rx();$("rst").addEventListener("click",rx);
var TB=[[0,"Pech"],[3,"Qolip"],[4,"Gaz punkti"],[5,"Sifat nazorati"],[6,"Samaradorlik"],[7,"Reja"]];
$("vt").innerHTML=TB.map(function(t,i){return '<button class="tab'+(i?'':' on')+'" data-v="'+t[0]+'">'+t[1]+'</button>'}).join("");
function setV(n){V=n;[].forEach.call($("vt").children,function(b,i){b.classList.toggle("on",+b.dataset.v==V)});$("sc").hidden=V>=6;$("pane").hidden=V<6;if(V>=6)renderPane(1);ui()}
$("vt").onclick=function(e){if(e.target.dataset.v){setV(+e.target.dataset.v)}};
$("pour").onclick=function(){if(S.fr>=1&&!X.mp){X.mp=1;X.mT=S.T;X.m0=S.T;X.mmx=0;X.fill=0;X.mt=0;X.hh=[];X.sp=[];X.mr=0;S.run=0;S.H=0;S.Pc=0;S.gc=0;$("go").textContent="Ishga tushirish";setV(3)}else{X.note="Quyish uchun metall toʻliq erishi kerak (hozir "+(S.fr*100).toFixed(0)+"%).";X.nt=Date.now()}};
function simX(dt){var sc=+$("sp").value,ge=S.gc,vv=P.vf,cn=8*ge*20000/P.vf;
if(G.sim&&G.v)G.ppm+=dt*sc*1.2;else G.ppm=Math.max(2,G.ppm-dt*sc*(G.v?1.5:.15));
if(G.v&&G.ppm>P.lk){G.v=0;G.sim=0;if(S.run&&P.ft==2){S.stop="Gaz sizishi "+G.ppm.toFixed(0)+" ppm (limit "+P.lk+"). Klapan yopildi";S.run=0}}

if(X.mp==1){var ms=sc/3;
if(X.fill<1){X.fill=Math.min(1,X.fill+dt/6)}
else{var lat=(X.mT<P.tm&&X.mT>P.tm-40)?.3:1,r=(X.mT-40)*.03*mwe(X.m0)/50*lat;X.mr=r;X.mmx=Math.max(X.mmx,r);X.mT-=r*dt*ms;X.mt+=dt*ms;
if(!X.hh.length||X.mt-X.hh[X.hh.length-1][0]>=.4){var pf=prof();X.hh.push([X.mt,pf.c,pf.s])}
if(X.mT<=900){X.mp=0;mkProd(X.mmx,Math.abs(X.m0-P.tt))}}}}
function pipe(pts,col,wd,ph,sp){x.beginPath();pts.forEach(function(q,k){k?x.lineTo(q[0],q[1]):x.moveTo(q[0],q[1])});x.strokeStyle="#27323b";x.lineWidth=wd+5;x.stroke();x.setLineDash([9,9]);x.lineDashOffset=-ph*sp;x.strokeStyle=col;x.lineWidth=wd;x.stroke();x.setLineDash([])}
function bar(a,b,w,v,lim,lab){x.fillStyle="#2a343c";x.fillRect(a,b,w,8);var f=Math.min(1.6,v/lim);x.fillStyle=f>1?"#e25555":f>.7?"#e0a030":"#35b46f";x.fillRect(a,b,w*f/1.6,8);x.fillStyle="#fff";x.fillRect(a+w/1.6,b-3,2,14);txt(lab,a,b-6,11)}
function hue(T){return "hsl("+(200-Math.min(1,Math.max(0,(T-25)/45))*190)+",80%,55%)"}
function scX(tm,dt){var W=720,H=440;x.clearRect(0,0,W,H);var bg=x.createLinearGradient(0,0,0,H);bg.addColorStop(0,"#161c22");bg.addColorStop(1,"#0c0f12");x.fillStyle=bg;x.fillRect(0,0,W,H);x.fillStyle="#1d252c";x.fillRect(0,392,W,48);ph2+=dt;wv+=dt;x.lineCap="round";x.lineJoin="round";
if(V==1)eco(tm,dt);else if(V==2)wat(tm,dt);else if(V==4)gasS(tm,dt);else if(V==5)qual(tm,dt);else mold(tm,dt);
if(S.stop){x.fillStyle="rgba(120,10,10,.88)";x.fillRect(100,8,520,40);txt("TOʻXTATILDI: "+S.stop.slice(0,64),360,33,13,"#ffd0d0","center")}}
function eco(tm,dt){var k=X.pm/P.pml,fl=X.vv/P.vf,pw=S.Pc/Math.max(1,P.pmax),i;
x.fillStyle="#2c353d";x.fillRect(30,250,170,130);x.fillStyle="#232b32";x.beginPath();x.moveTo(20,250);x.lineTo(115,205);x.lineTo(210,250);x.closePath();x.fill();
x.fillStyle="rgba(255,"+(120+pw*60|0)+",50,"+(.15+pw*.7)+")";x.fillRect(70,300,90,70);txt("Pech sexi",115,275,12,"#cfd8de","center");
pipe([[200,320],[262,320]],"#9aa6ae",8,ph2,40*fl);
x.fillStyle="#2c353d";x.fillRect(262,240,110,140);for(i=0;i<5;i++){x.fillStyle="#3b4650";x.fillRect(272+i*20,250,12,120)}txt("Filtr "+P.fe+"%",317,232,12,"#cfd8de","center");
pipe([[372,320],[402,320]],"#9aa6ae",8,ph2,40*fl);
x.fillStyle="#2c353d";x.fillRect(402,250,80,130);x.save();x.translate(442,305);x.rotate(ph2*(X.sc?9:2));x.strokeStyle="#cfd8de";x.lineWidth=4;x.beginPath();x.moveTo(-22,0);x.lineTo(22,0);x.moveTo(0,-22);x.lineTo(0,22);x.stroke();x.restore();
if(X.sc)for(i=0;i<10;i++){x.fillStyle="rgba(90,170,255,.8)";x.fillRect(410+((i*37+tm*.08)%64),262+((i*23+tm*.12)%100),2,4)}
txt(X.sc?"Tozalagich: YOQILGAN":"Tozalagich: kutish",442,244,11,X.sc?"#e0a030":"#cfd8de","center");
pipe([[482,320],[537,320],[537,380]],"#9aa6ae",8,ph2,40*fl);x.fillStyle="#2c353d";x.fillRect(520,110,34,270);txt("Moʻri",537,102,12,"#cfd8de","center");
if(pp.length<90&&R()<Math.min(1,.15+k*.7))pp.push({x:537+R()*10-5,y:108,vx:14+R()*10,vy:-22-R()*10,l:1,r:5+R()*4});
pp=pp.filter(function(p){p.l-=dt*.35;p.x+=p.vx*dt;p.y+=p.vy*dt;p.r+=dt*7;var c=k>1?"90,60,40":k>.7?"140,120,90":"150,160,170";x.fillStyle="rgba("+c+","+Math.max(0,p.l*(.25+Math.min(k,1.2)*.35))+")";x.beginPath();x.arc(p.x,p.y,p.r,0,6.28);x.fill();return p.l>0});
[[610,X.pm/P.pml,"Chang"],[670,X.co/P.col,"CO"]].forEach(function(z){x.fillStyle="#4a5560";x.fillRect(z[0],340,4,50);x.beginPath();x.arc(z[0]+2,334,11,0,6.28);x.lineWidth=4;x.strokeStyle=z[1]>1?"#e25555":z[1]>.7?"#e0a030":"#35b46f";x.stroke();txt(z[2],z[0]+2,318,11,"#cfd8de","center")});
bar(30,40,230,X.pm,P.pml,"Chang: "+X.pm.toFixed(0)+" / "+P.pml+" mg/m³");bar(30,80,230,X.co,P.col,"CO: "+X.co.toFixed(0)+" / "+P.col+" mg/m³");txt("Shamollatish: "+X.vv.toFixed(0)+" m³/soat",30,112,11)}
function wat(tm,dt){var To=S.wo,Td=X.Td,sp=P.w/4*30,hot=hue(To),cool=hue(Td),i;
x.fillStyle="#2c353d";x.fillRect(40,130,100,130);x.fillStyle="rgba(255,"+(110+S.Pc*.5|0)+",50,"+(.2+S.Pc/Math.max(1,P.pmax)*.6)+")";x.fillRect(60,160,60,90);txt("Induktor",90,122,12,"#cfd8de","center");
pipe([[140,170],[300,170]],hot,8,wv,sp);txt("chiqish "+To.toFixed(0)+" °C",150,160,11);
x.fillStyle="#2c353d";x.fillRect(300,130,100,100);x.strokeStyle=hot;x.lineWidth=3;x.beginPath();x.moveTo(305,170);x.lineTo(350,150);x.lineTo(350,190);x.lineTo(395,170);x.stroke();txt("Issiqlik almashgich",350,246,11,"#cfd8de","center");
x.strokeStyle="rgba(255,150,70,"+Math.min(.9,S.Pc/100)+")";for(i=0;i<3;i++){x.beginPath();for(var yy=0;yy<45;yy+=3)x.lineTo(325+i*25+Math.sin(yy*.3+tm*.006+i)*4,122-yy);x.stroke()}
txt("+"+(.196*S.Pc).toFixed(0)+" kW sexni isitadi",350,70,12,"#ffb070","center");
pipe([[400,170],[520,170]],cool,8,wv,sp);txt(Td.toFixed(0)+" °C",430,160,11);
x.fillStyle="#2c353d";x.fillRect(520,130,110,130);x.save();x.translate(575,118);x.rotate(wv*3);x.strokeStyle="#cfd8de";x.lineWidth=3;x.beginPath();x.moveTo(-14,0);x.lineTo(14,0);x.moveTo(0,-14);x.lineTo(0,14);x.stroke();x.restore();txt("Sovitish minorasi",575,282,11,"#cfd8de","center");
pipe([[575,260],[575,330],[90,330],[90,260]],"#3aa0e0",8,wv,sp);x.save();x.translate(300,330);x.rotate(wv*4);x.fillStyle="#cfd8de";x.fillRect(-12,-3,24,6);x.fillRect(-3,-12,6,24);x.restore();txt("nasos",300,358,11,"#cfd8de","center");
var dq=P.w*(1-P.cl/100);pipe([[480,330],[480,396]],cool,5,wv,sp*Math.max(.15,1-P.cl/100)*3);
x.fillStyle="#1d4f73";x.fillRect(380,396,340,44);x.strokeStyle="#5aa8d6";x.lineWidth=2;x.beginPath();for(var xx=380;xx<720;xx+=6)x.lineTo(xx,404+Math.sin(xx*.08+tm*.004)*2);x.stroke();
txt("Daryoga: "+dq.toFixed(2)+" m³/soat, "+Td.toFixed(0)+" °C",400,426,12,Td>P.dtl?"#ff8a6b":"#fff");txt("Tejalgan issiqlik: "+X.Er.toFixed(0)+" kWh",30,40,14,"#fff");txt("Yopiq aylanma: "+P.cl+"%",30,62,12)}
function prof(){var r=X.mr||0,D=Math.min(320,6*r),g=Math.max(0,Math.min(1,(X.m0-X.mT)/40));return{c:Math.min(X.m0,X.mT+.6*D*g),s:Math.max(120,X.mT-.4*D*g)}}
function mold(tm,dt){var act=X.mp==1,has=act||X.fill>0,fl=has?X.fill:0,cx0=104,cx1=246,cy0=180,cy1=372,N=14,sw=(cx1-cx0)/N,pf=has?prof():{c:25,s:25},Tm=has?X.mT:25,Tsol=P.tm-40,bd=act&&X.mr>P.mr,i,
mwv=act?mwe(X.m0):0,tw=has?40+(Tm-40)*.12:25,tout=act?25+X.mr*.55:25,ty=cy1-(cy1-cy0)*fl;
function Ts(d){return pf.c-(pf.c-pf.s)*Math.pow(d,1.6)}
x.fillStyle="hsl(20,"+Math.min(55,tw/5|0)+"%,"+(22+Math.min(16,tw/18))+"%)";x.fillRect(70,160,210,225);
x.fillStyle="#12171b";x.fillRect(cx0,cy0,cx1-cx0,cy1-cy0);
x.fillStyle="#1b242b";x.fillRect(80,172,16,204);x.fillRect(254,172,16,204);
pipe([[20,372],[88,372],[88,172],[262,172],[262,372],[300,372]],hue(tout),7,wv,(mwv/50)*30);
x.fillStyle="#3aa0e0";x.fillRect(20,368,60,8);
txt("kirish 25 °C",24,408,10,"#9fd0f0");txt("chiqish "+tout.toFixed(0)+" °C",262,408,10,"#cfd8de","center");
if(fl>.01){for(i=0;i<N;i++){var dd=Math.abs((i+.5)/N*2-1),T=Ts(dd),xx=cx0+i*sw;x.fillStyle=heat(T);x.fillRect(xx,ty,sw+.6,cy1-ty);
if(T<Tsol){x.fillStyle="rgba(44,50,58,.42)";x.fillRect(xx,ty,sw+.6,cy1-ty)}else if(T>P.tm){x.fillStyle="rgba(255,245,210,"+(.10+.08*Math.sin(tm*.006+i))+")";x.fillRect(xx,ty+4+(i%3)*8,sw*.6,3)}}
x.fillStyle="rgba(255,235,170,.6)";x.beginPath();x.moveTo(cx0,ty);for(var px=0;px<=cx1-cx0;px+=6)x.lineTo(cx0+px,ty+(fl<1?Math.sin(tm*.01+px*.15)*1.6:0));x.lineTo(cx1,ty+2);x.lineTo(cx0,ty+2);x.closePath();x.fill()}
x.strokeStyle=bd?"#e25555":"#4a5560";x.lineWidth=4;x.strokeRect(70,160,210,225);
var sx=0,sy=0;
if(act&&fl<1){var th=.3+.4*fl;sx=183+(-8*Math.cos(th)-2*Math.sin(th));sy=112+(8*Math.sin(th)-2*Math.cos(th));
x.save();x.translate(183,112);x.rotate(-th);x.fillStyle="#4a5560";x.beginPath();x.moveTo(-6,-2);x.lineTo(10,12);x.lineTo(60,12);x.lineTo(70,-50);x.lineTo(-10,-46);x.closePath();x.fill();x.fillStyle=heat(X.m0);x.beginPath();x.ellipse(30,-46,40,5,0,0,6.28);x.fill();x.restore();
var sg=x.createLinearGradient(0,sy,0,ty);sg.addColorStop(0,heat(X.m0+60));sg.addColorStop(1,heat(X.m0));x.fillStyle=sg;x.fillRect(sx-3,sy,6,Math.max(0,ty-sy));
for(i=0;i<2;i++)X.sp.push({x:sx,y:ty,vx:(R()-.5)*110,vy:-40-R()*90,l:1})}
X.sp=X.sp.filter(function(q){q.l-=dt*1.6;q.x+=q.vx*dt;q.y+=q.vy*dt;q.vy+=260*dt;x.fillStyle="rgba(255,205,100,"+Math.max(0,q.l)+")";x.fillRect(q.x,q.y,2,2);return q.l>0&&q.y<cy1});
if(fl>.3){var yP=cy1-60,pts=[[175,"A",pf.c],[175-35.5,"B",Ts(.5)],[cx0+4,"C",pf.s],[cx0-8,"D",tw]];pts.forEach(function(q){x.beginPath();x.arc(q[0],yP,4,0,6.28);x.fillStyle="#fff";x.fill();x.strokeStyle="#0c0f12";x.lineWidth=1;x.stroke();txt(q[1],q[0],yP-8,10,"#fff","center")})}
if(!has)txt("Qolip boʻsh",175,276,14,"#cfd8de","center");
var rate=act?X.mr:0,shell=0;if(fl>=1){for(i=0;i<N;i++){if(Ts(Math.abs((i+.5)/N*2-1))<Tsol)shell++}shell=shell/N*100}
bar(330,58,360,rate,P.mr,"Sovish tezligi: "+rate.toFixed(0)+" / "+P.mr+" °C/min");
txt(bd?"Tez soviyapti: yoriq xavfi":act&&fl<1?"Quyilmoqda "+(fl*100|0)+"%":act?"Qotmoqda, qolipda "+X.mt.toFixed(0)+" min":has?"Tayyor: UT ga yuborildi":"Metall erigach «Qolipga quyish» tugmasini bosing",330,90,12,bd?"#ff8a6b":"#cfd8de");
var rows=[["A","Yadro (markaz)",pf.c,heat(pf.c)],["B","Oraliq",Ts(.5),heat(Ts(.5))],["C","Sirt (metall)",pf.s,heat(pf.s)],["D","Qolip devori",tw,"hsl(20,40%,"+(30+Math.min(30,tw/10))+"%)"]];
rows.forEach(function(r,k){var yy=112+k*19;x.fillStyle=r[3];x.fillRect(330,yy-10,10,10);txt(r[0]+"  "+r[1],346,yy,12);txt(has?r[2].toFixed(0)+" °C":"—",690,yy,12,"#fff","right")});
txt("Qotgan qobiq "+shell.toFixed(0)+"%   quyish "+(has?X.m0.toFixed(0):"—")+" °C (maqsad "+P.tt+")",330,206,11,"#cfd8de");
x.fillStyle="#1b2229";x.fillRect(330,216,370,170);txt("Sovish egri chizigʻi",338,232,11,"#fff");
var px0=352,px1=690,py0=244,py1=368,T0=(X.m0>900?X.m0:P.tt),Tmx=T0+40,kk=.03*mwe(T0)/50,est=Math.log(Math.max(1.2,(T0-40)/860))/kk*1.15+2,Xm=Math.max(est,X.mt*1.05);
function gx(t){return px0+t/Xm*(px1-px0)}function gy(T){return py1-(T-900)/(Tmx-900)*(py1-py0)}
x.strokeStyle="#3a444c";x.lineWidth=1;x.beginPath();x.moveTo(px0,py0);x.lineTo(px0,py1);x.lineTo(px1,py1);x.stroke();
[[P.tm,"#4ad0e0","erish"],[Tsol,"#35b46f","qotish"],[900,"#8a949c","chiqarish"]].forEach(function(l){x.setLineDash([4,4]);x.strokeStyle=l[1];x.beginPath();x.moveTo(px0,gy(l[0]));x.lineTo(px1,gy(l[0]));x.stroke();x.setLineDash([]);txt(l[2]+" "+l[0].toFixed(0),px1,gy(l[0])+(l[2]=="qotish"?11:-3),10,l[1],"right")});
if(X.hh.length>1){[[1,"#ff9a4a"],[2,"#6fb8ff"]].forEach(function(l){x.beginPath();X.hh.forEach(function(h,k){k?x.lineTo(gx(h[0]),gy(h[l[0]])):x.moveTo(gx(h[0]),gy(h[l[0]]))});x.strokeStyle=l[1];x.lineWidth=2;x.stroke()})}
txt("yadro",px0+4,py0+10,10,"#ff9a4a");txt("sirt",px0+40,py0+10,10,"#6fb8ff");txt("vaqt, min: 0 → "+Xm.toFixed(0),px1,380,10,"#9aa7b0","right");
txt("Model: soddalashtirilgan, koeffitsiyentlar kalibrlanmagan",700,430,10,"#7d8a94","right");
if(act||X.Q.length){var a=(tm*.003)%1;x.strokeStyle="rgba(90,170,255,.7)";x.lineWidth=2;x.beginPath();x.moveTo(104+a*142,128);x.lineTo(104+a*142,150);x.stroke()}
}
var PD=JSON.parse(JSON.stringify(P));
function mwe(T0){return ai()?Math.min(P.mw,P.mr*50/(((T0||P.tt)-40)*.03)*.95):P.mw}
function mkProd(mm,dev,x0){var c1=mm>P.mr?(mm-P.mr)/P.mr:0,c2=dev>25?(dev-25)/50:0,d=.8+R()*1.4+(mm>P.mr?(mm-P.mr)*.12+R()*1.5:0)+(dev>25?(dev-25)*.03:0),ok=d<=P.ut,k=c1>=c2&&c1>0?"a":c2>0?"b":"c",wy={a:"tez sovish",b:"quyish harorati ogʻishi",c:"aralashma (tasodifiy)"};
X.qn++;X.qs.t++;if(ok)X.qs.ok++;else{X.qs.no++;X.cz[k]++}
X.Q.unshift({id:"P-"+(100+X.qn),d:d,ok:ok,r:mm,why:ok?"":wy[k]});if(X.Q.length>6)X.Q.pop();cv.push({x:x0==null?-20:x0,ok:ok,d:d,fy:0})}
function batchRun(n){for(var i=0;i<n;i++){var T=P.tt+(R()-.5)*50,mm=(T-40)*.03*mwe(T)/50*(1+(R()-.5)*.1);mkProd(mm,Math.abs(T-P.tt),-30-i*60)}}
$("batch").onclick=function(){batchRun(10);setV(5)};
$("leak").onclick=function(){if(G.v)G.sim=1;setV(4)};
function gg(cx,cy,val,mx,lab){var a0=.75*Math.PI,sw=1.5*Math.PI;x.lineWidth=6;x.lineCap="butt";[[0,.6,"#35b46f"],[.6,.85,"#e0a030"],[.85,1,"#e25555"]].forEach(function(z){x.beginPath();x.arc(cx,cy,24,a0+sw*z[0],a0+sw*z[1]);x.strokeStyle=z[2];x.stroke()});var na=a0+sw*Math.min(1,val/mx);x.lineWidth=2.5;x.strokeStyle="#fff";x.beginPath();x.moveTo(cx,cy);x.lineTo(cx+Math.cos(na)*20,cy+Math.sin(na)*20);x.stroke();x.lineCap="round";txt(val.toFixed(1)+" bar",cx,cy+42,12,"#fff","center");txt(lab,cx,cy-32,11,"#cfd8de","center")}
function gasS(tm,dt){var v=G.v,tot=v?S.gc:0,pr=v?Math.min(3.5,.4+2.6*tot/P.gmax):0,fl=Math.min(1,tot/P.gmax),gw=v?5+pr/3.5*9:5,gc=v?"#4aa8e6":"#e25555",i;
txt("AI: pechga kerak "+tot.toFixed(0)+" m³/soat, reduktor bosimi "+pr.toFixed(1)+" bar",20,30,13,"#fff");
txt(v?"Talabdan ortiq gaz berilmaydi, bosim talabga qarab rostlanadi":"Gaz oqimi toʻxtatilgan",20,50,12,v?"#9fe0b0":"#ff8a6b");
txt("Magistral",20,196,12,"#4aa8e6");
pipe([[20,210],[190,210]],gc,12,ph2,v?30+fl*50:0);
x.fillStyle="#2c353d";x.fillRect(80,186,36,48);x.strokeStyle="#4a5560";x.lineWidth=1;for(i=0;i<5;i++){x.beginPath();x.moveTo(86+i*6,190);x.lineTo(86+i*6,230);x.stroke()}txt("filtr",98,250,11,"#cfd8de","center");
x.fillStyle="#2c353d";x.fillRect(190,186,44,48);x.fillStyle="#cfd8de";x.fillRect(200,192,24,Math.max(1,210-gw/2-192));x.fillRect(200,210+gw/2,24,Math.max(1,228-(210+gw/2)));txt("reduktor",212,250,11,"#cfd8de","center");
pipe([[234,210],[520,210]],gc,gw,ph2,v?30+fl*50:0);
gg(130,110,v?6+Math.sin(tm*.001)*.1:0,10,"kirish");gg(212,110,pr,4,"chiqish");
x.beginPath();x.arc(300,210,19,0,6.28);x.fillStyle="#12171b";x.fill();x.lineWidth=3;x.strokeStyle="#4aa8e6";x.stroke();x.save();x.translate(300,210);x.rotate(ph2*fl*8);x.strokeStyle="#cfd8de";x.lineWidth=2;x.beginPath();x.moveTo(-12,0);x.lineTo(12,0);x.moveTo(0,-12);x.lineTo(0,12);x.stroke();x.restore();txt("sarf "+tot.toFixed(0)+" m³/soat",300,180,11,"#cfd8de","center");
x.fillStyle=v?"#35b46f":"#e25555";x.beginPath();x.moveTo(338,198);x.lineTo(362,222);x.lineTo(362,198);x.lineTo(338,222);x.closePath();x.fill();x.strokeStyle="#cfd8de";x.lineWidth=1.5;x.beginPath();x.moveTo(350,210);x.lineTo(350,186);x.stroke();txt("ESD klapan",350,246,11,"#cfd8de","center");
x.fillStyle="#12171b";x.fillRect(520,188,180,44);x.strokeStyle=v?"#35b46f":"#e25555";x.lineWidth=2;x.strokeRect(520,188,180,44);txt("Pech №1",530,206,12,"#fff");txt(S.gc.toFixed(1)+" m³/soat",530,224,12,"#cfd8de");x.fillStyle="#2a343c";x.fillRect(620,216,70,6);x.fillStyle="#4aa8e6";x.fillRect(620,216,70*Math.min(1,S.gc/P.gmax),6);txt("gaz pastki gorelkaga",520,252,11,"#cfd8de");
x.fillStyle="#2c353d";x.fillRect(200,296,24,18);x.strokeStyle="#4a5560";x.lineWidth=2;x.beginPath();x.moveTo(212,296);x.lineTo(212,236);x.stroke();txt("sizish datchigi",212,332,11,"#cfd8de","center");
if(G.ppm>8&&gpp.length<50&&R()<.5)gpp.push({x:206+R()*12,y:188,vx:(R()-.5)*24,vy:-16-R()*16,l:1,r:3});
gpp=gpp.filter(function(q){q.l-=dt*.6;q.x+=q.vx*dt;q.y+=q.vy*dt;q.r+=dt*6;x.fillStyle="rgba(240,200,70,"+Math.max(0,q.l*.5)+")";x.beginPath();x.arc(q.x,q.y,q.r,0,6.28);x.fill();return q.l>0});
bar(30,388,300,G.ppm,P.lk,"Sizish: "+G.ppm.toFixed(0)+" / "+P.lk+" ppm");
if(!v){x.fillStyle="rgba(120,10,10,.9)";x.fillRect(240,318,460,38);txt("Klapan avtomatik yopildi. Telefonga xabar yuborildi",470,342,14,"#ffd0d0","center")}}
function qual(tm,dt){var T0=P.tt,mw=mwe(T0),rate=(T0-40)*.03*mw/50,rr=rate/P.mr,risk=rr<=.9?5+rr*10:Math.min(95,15+(rr-.9)*120),by=140,i;
bar(400,44,290,risk,50,"AI brak xavfi (quyishdan oldin): "+risk.toFixed(0)+" %");
txt("Sovish "+rate.toFixed(0)+" °C/min, limit "+P.mr,400,72,12,"#cfd8de");txt(ai()?"AI qolip suvini "+mw.toFixed(0)+"% da ushlaydi":"AI oʻchiq, suv "+P.mw+"%",400,90,12,ai()?"#9fe0b0":"#ff8a6b");
txt("Ultratovush (UT) nazorati",20,30,13,"#fff");txt("Har mahsulot UT stansiyasidan oʻtadi",20,50,12,"#cfd8de");
x.setLineDash([10,10]);x.lineDashOffset=-tm*.06;x.strokeStyle="#3b4650";x.lineWidth=3;x.beginPath();x.moveTo(20,by+31);x.lineTo(700,by+31);x.stroke();x.setLineDash([]);
x.fillStyle="#2c353d";x.fillRect(285,by-52,8,78);x.fillRect(335,by-52,8,78);x.fillRect(285,by-52,58,8);txt("UT stansiyasi",314,by-60,11,"#cfd8de","center");
x.fillStyle="#3a1f1f";x.fillRect(450,by+44,84,40);x.strokeStyle="#e25555";x.lineWidth=1.5;x.strokeRect(450,by+44,84,40);txt("Qayta eritish",492,by+98,11,"#ff8a6b","center");txt("Tayyor",668,by+58,11,"#9fe0b0","center");
cv.forEach(function(it){it.x+=60*dt;if(!it.ok&&it.x>=470){it.x=470;it.fy+=dt*110}if(it.ok&&it.x>690)it.dead=1;if(it.fy>46)it.dead=1;if(it.x<-30||it.dead)return;
var sc2=it.x>=285&&it.x<=343,col=it.x<310?"#7b8187":it.ok?"#4f8a64":"#b94a4a",yy=by+2+it.fy;x.globalAlpha=it.fy>0?Math.max(0,1-it.fy/46):1;x.fillStyle=col;x.fillRect(it.x,yy,38,24);x.strokeStyle=sc2?"#5aa8ff":"#4a5157";x.lineWidth=2;x.strokeRect(it.x,yy,38,24);
if(sc2){x.strokeStyle="rgba(90,170,255,.8)";x.lineWidth=2;x.beginPath();x.moveTo(314,by-44);x.lineTo(it.x+19,yy);x.stroke()}
if(it.x>343)txt(it.d.toFixed(1),it.x+19,yy-4,10,it.ok?"#9fe0b0":"#ff8a6b","center");x.globalAlpha=1});
cv=cv.filter(function(it){return !it.dead});
if(!X.Q.length&&!cv.length)txt("Qolipga quying yoki «Partiyani tekshirish» tugmasini bosing",360,by+12,13,"#cfd8de","center");
var cz=X.cz,tt=cz.a+cz.b+cz.c;txt("Brak sabablari (AI tahlili)",20,262,13,"#fff");
[["Tez sovish",cz.a,"#e25555"],["Quyish harorati ogʻishi",cz.b,"#e0a030"],["Aralashma (tasodifiy)",cz.c,"#8a96a0"]].forEach(function(r,k){var yy=288+k*32;txt(r[0],20,yy,12);x.fillStyle="#2a343c";x.fillRect(20,yy+6,290,10);x.fillStyle=r[2];x.fillRect(20,yy+6,290*(tt?r[1]/tt:0),10);txt(String(r[1]),322,yy+15,12,"#fff")});
txt("Tekshirildi "+X.qs.t+", oʻtdi "+X.qs.ok+", brak "+X.qs.no,20,392,12,"#fff");
txt("Oxirgi mahsulotlar",380,262,13,"#fff");
X.Q.forEach(function(q,k){var yy=288+k*22;x.fillStyle=q.ok?"rgba(53,180,111,.18)":"rgba(226,85,85,.22)";x.fillRect(378,yy-14,322,20);txt(q.id,384,yy,12);txt(q.d.toFixed(1)+" mm",440,yy,12);txt(q.ok?"OʻTDI":"BRAK",690,yy,12,q.ok?"#35b46f":"#ff8a6b","right");if(!q.ok)txt(q.why,500,yy,11,"#ffd0d0")})}
function fm(n){return Math.round(n).toString().replace(/\B(?=(\d{3})+(?!\d))/g," ")}
function f1(n){return n.toFixed(1)}
function rs(a){return function(){a=(a*1664525+1013904223)%4294967296;return a/4294967296}}
function mc(on){var r=rs(7),n=600,bad=0,i;for(i=0;i<n;i++){var T=P.tt+(r()-.5)*50,w=on?Math.min(P.mw,P.mr*50/((T-40)*.03)*.95):P.mw,mm=(T-40)*.03*w/50*(1+(r()-.5)*.1),dev=Math.abs(T-P.tt),d=.8+r()*1.4+(mm>P.mr?(mm-P.mr)*.12+r()*1.5:0)+(dev>25?(dev-25)*.03:0);if(d>P.ut)bad++}return bad/n*100}
function calcE(){var el=P.ft==1,m=P.m,Pe=el?Math.min(P.p,P.pmax):0,ge=el?0:Math.min(P.g,P.gmax),Ls=Math.sqrt(m/1.5),Q=.72*Pe+5.1*ge,La=.016*Ls*650,Lh=.016*Ls*(P.tt-25),
u=el?.72:5.1,pc=el?P.ce:P.cg,En=m*(.128*(P.tm-25)+75+(P.tt>P.tm?.222*(P.tt-P.tm):0)),th=Math.min(24,En/Math.max(.5,Q-La)),d=P.dl/60,hm=P.hn*P.dd,
fb=el?Pe:ge,ex=m*.222*P.os/u,nb=fb*(th+d)+ex,na=fb*th+Lh/u*d,
cH=Math.max(0,(fb-Lh/u)*d)*hm*pc,cO=ex*hm*pc,tS=hm*m*P.br/100*P.bk/100,cR=tS*(En/m)/u*pc,tot1=cH+cO+cR,tot=tot1*P.nf;
return{el:el,m:m,th:th,nb:nb,na:na,pc:pc,hm:hm,tS:tS,cH:cH,cO:cO,cR:cR,tot1:tot1,tot:tot,pb:tot>0?P.cx*1e6/tot:0,mb:mc(0),ma:mc(1)}}
function brow(l,v,mx){return '<div class="brow"><span>'+l+'</span><div class="tr"><div class="gb" style="width:'+(mx>0?Math.max(2,v/mx*100):0).toFixed(0)+'%"></div></div><b>'+fm(v)+' soʻm</b></div>'}
function dl(a,b){if(!(a>0))return "—";var q=Math.round((1-b/a)*100);return (q>0?"−"+q:q<0?"+"+(-q):"0")+"%"}
function renderPane(a){var c=calcE(),h="",mx=Math.max(c.cH,c.cO,c.cR,1),un=c.el?"kWh/t":"m³/t";
if(V==6){h='<div class="hero"><div><span>Oyiga tejam, '+P.nf+' ta pech (namuna narxlarda)</span><b>'+fm(c.tot)+' <small>soʻm</small></b></div><div><span>Yiliga</span><b>'+fm(c.tot*12/1e6)+' <small>mln soʻm</small></b></div><div><span>Tizim narxi qoplanadi</span><b>'+(c.tot>0?f1(c.pb):"—")+' <small>oy</small></b></div><div><span>1 ta pech, oyiga</span><b>'+fm(c.tot1)+' <small>soʻm</small></b></div></div>'
+'<div><h2>Tejam qayerdan keladi (1 ta pech, oyiga, '+(c.el?"elektr":"gaz")+' pechi)</h2>'+brow("Erishdan keyin gazni pasaytirib ushlab turish",c.cH,mx)+brow("Ortiqcha qizdirib yuborishni oldini olish",c.cO,mx)+brow("Brak kamayishi (qayta eritish)",c.cR,mx)+'</div>'
+'<div class="tw"><table class="cmp"><tr><th>Koʻrsatkich</th><th>Hozir (AIʼsiz)</th><th>AI bilan</th><th>Farq</th></tr>'
+'<tr><td>'+(c.el?"Elektr":"Gaz")+', '+un+'</td><td>'+f1(c.nb/c.m)+'</td><td>'+f1(c.na/c.m)+'</td><td>'+dl(c.nb,c.na)+'</td></tr>'
+'<tr><td>Energiya xarajati, soʻm/t</td><td>'+fm(c.nb*c.pc/c.m)+'</td><td>'+fm(c.na*c.pc/c.m)+'</td><td>'+dl(c.nb,c.na)+'</td></tr>'
+'<tr><td>Brak, %</td><td>'+f1(P.br)+'</td><td>'+f1(P.br*(1-P.bk/100))+'</td><td>−'+P.bk+'% (taxmin)</td></tr></table></div>'
+'<p class="note">Modelda 600 ta quyish sinovi: AI oʻchiq boʻlsa brak '+f1(c.mb)+'%, AI yoqilsa '+f1(c.ma)+'%. Farqni koʻrish uchun «Limit sinovi»dan «Qolip suvi 100%» va «Qolipga quyish» tugmalarini bosing.</p>'
+'<details><summary>Qanday hisoblandi</summary><ul class="kp"><li>Erish uchun energiya: E = m·(0.128·(Tm−25) + 75 + 0.222·(Tmaqsad−Tm)) kWh.</li><li>AIʼsiz operator erishdan keyin '+P.dl+' daqiqa kechiksa, pech toʻliq gaz bilan ishlayveradi. AI bilan gaz faqat issiqlik yoʻqotishini qoplaydigan darajaga tushadi.</li><li>Ortiqcha qizdirish: AIʼsiz harorat maqsaddan '+P.os+' °C oshadi, buning energiyasi m·0.222·'+P.os+' kWh issiqlik.</li><li>Brak: hozirgi brak × AI kamaytirishi × oylik tonna × erish energiyasi.</li><li>Kombinat boʻyicha: 1 pech tejami × pechlar soni ('+P.nf+').</li></ul></details>'
+'<p class="note">Narxlar, kechikish, ortiqcha qizdirish, brak, pechlar soni va tizim narxi namuna qiymatlar. Oʻng ustundagi «Iqtisod hisobi» guruhida kombinat qiymatlarini kiriting, natija darrov yangilanadi.</p>'}
else{var R1=[["Eski pech harorati nazoratsiz","Termopara yoki pirometr, gaz rostlagichi (klapan)","Erishni aniqlash, gazni avto-rostlash",0],["Texnika eskirgan","Retrofit: eski gazli pechga datchiklar oʻrnatiladi","Titrash va haroratdan buzilishni bashorat qilish (pilotda)",0],["Tizim avtomatlashtirilmagan, pechlar nazoratsiz","ESP32 yoki PLC, MQTT, bulut paneli","Yagona panel, limitda avto-toʻxtatish",0],["Sarf (rashod) katta","Gaz sarfi, m³/t hisobi","Erishdan keyin gazni pasaytirish, ortiqcha qizdirishni oldini olish",6],["Gaz punkti raqamlashtirilmagan","Bosim, sarf, sizish datchiklari, ESD klapan","Kerakli gazni hisoblash, sizishda yopish",4],["Qolipdagi sovish nazoratsiz","Qolip harorati va suv oqimi datchiklari","Sovish tezligini limit ichida ushlash",3],["Metall mahsulotlari sifati (asosiy yoʻnalish)","Qolipdagi sovish va UT natijalari raqamlanadi","Brak xavfini oldindan bashorat qilish, sababni aniqlash",5]];
h='<div class="hero"><div><span>AI bilan oyiga tejam</span><b>'+fm(c.tot)+' <small>soʻm</small></b></div><div><span>Energiya xarajati</span><b>'+dl(c.nb,c.na)+' <small>soʻm/t</small></b></div><div><span>Brak</span><b>−'+P.bk+'% <small>taxmin</small></b></div></div>'
+'<div><h2>Muammo, yechim va AI</h2><div class="tw"><table class="cmp"><tr><th>Muammo</th><th>Yechim</th><th>AI qismi</th><th>Demo</th></tr>'+R1.map(function(r){return '<tr><td>'+r[0]+'</td><td>'+r[1]+'</td><td>'+r[2]+'</td><td><button class="lnk" data-go="'+r[3]+'">Koʻrish</button></td></tr>'}).join("")+'</table></div></div>'
+'<div><h2>Amalga oshirish rejasi</h2><ol class="road"><li><b>Pilot: 1 ta eski pech</b>Termopara, gaz sarfi va bosim datchiklari, ESP32, panel. Natija: m³/t va erish vaqti oʻlchanadi.</li><li><b>Gaz punkti</b>Bosim, sarf va sizish datchiklari, avtomatik klapan.</li><li><b>Qolip va sifat</b>Quyish harorati, qolip harorati va UT natijalari bazaga yoziladi. Natija: brak sabablari statistikasi.</li><li><b>AI oʻqitish</b>Haqiqiy maʼlumot bilan brak va buzilish modeli. Natija: bashorat aniqligi tekshiriladi.</li><li><b>Kengaytirish</b>Barcha pechlar, SCADA yoki PLC bilan ulash, Telegram bot, hisobotlar.</li></ol></div>'
+'<div><h2>Pilotdan keyin oʻlchanadigan koʻrsatkichlar</h2><ul class="kp"><li>Gaz sarfi, m³/t</li><li>Brak foizi va brak sabablari</li><li>Avtomatik toʻxtatishlar soni va javob vaqti</li><li>Gaz sizishi hodisalari</li></ul></div>'}
$("pane").className="pane"+(a?" enter":"");$("pane").innerHTML=h}
$("pane").onclick=function(e){var g=e.target.getAttribute("data-go");if(g!=null){setV(+g);$("vt").scrollIntoView({block:"nearest"})}};
document.addEventListener("input",function(e){if(e.target.id&&e.target.id.indexOf("i_")==0){rd();ui();if(V>=6)renderPane(0)}});
var QK=[["Massa 3 t",{m:3}],["Gaz 60 m³/soat",{g:60}],["Gaz 5 m³/soat",{g:5}],["Qolip suvi 100%",{mw:100}],["Qolipga quyish",{__p:1}],["Tiklash",null]];
$("quick").innerHTML=QK.map(function(q,i){return '<button class="btn alt sm" data-q="'+i+'">'+q[0]+'</button>'}).join("");
var ftL=P.ft;
function ftUI(){}
document.addEventListener("change",function(e){if(e.target.id=="i_ft"){rd();ftUI();ui();if(V>=6)renderPane(0)}});
$("quick").onclick=function(e){var i=e.target.dataset.q;if(i==null)return;var q=QK[+i][1],k;
if(q&&q.__p){rd();S.H=P.m*(.128*(P.tm-25)+75+.222*Math.max(0,P.tt-P.tm));S.T=P.tt;S.fr=1;X.mp=0;$("pour").onclick();return}
if(q){for(k in q)$("i_"+k).value=q[k]}else{for(k in PD){if($("i_"+k))$("i_"+k).value=PD[k]}}rd();ftUI();ui();if(V>=6)renderPane(0)};
var last=0,lu=0;
function loop(ts){var dt=Math.min(.1,(ts-last)/1000||0);last=ts;if(!document.hidden){sim(dt);simX(dt);if(V<6)(V==0?scene:scX)(ts,dt);if(ts-lu>300){lu=ts;ui()}}requestAnimationFrame(loop)}
rd();ftUI();ui();requestAnimationFrame(loop);
