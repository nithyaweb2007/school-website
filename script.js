/* ===== EDIT HERE: your photos and video =====
   Add image file names to PHOTOS, e.g. {t:"Sports Day", img:"sports.jpg"} */
var PHOTOS=[
{t:"Morning assembly",c:"#14305c,#2d6a9f"},{t:"Science lab",c:"#1f7a5c,#0b1f3d"},{t:"Sports day",c:"#8c1c2b,#ffc83d"},{t:"Library hour",c:"#3a1f6b,#14305c"},
{t:"Art class",c:"#c2570c,#8c1c2b"},{t:"Music room",c:"#0b1f3d,#6b3fa0"},{t:"Computer lab",c:"#14305c,#1f9ab5"},{t:"Annual day",c:"#8c1c2b,#14305c"}];
function mk(id,list){var h="";list.concat(list).forEach(function(p){h+='<div class="ph" style="background-image:'+(p.img?'url('+p.img+')':'linear-gradient(135deg,'+p.c+')')+'"><span>'+p.t+'</span></div>'});document.getElementById(id).innerHTML=h}
var PHOTOS2=[{t:"Yoga and fitness",c:"#1f7a5c,#14305c"},{t:"Robotics club",c:"#6b3fa0,#0b1f3d"},{t:"Smart classroom",c:"#14305c,#1f9ab5"},{t:"Cricket ground",c:"#2d7a2d,#0b1f3d"},{t:"Dance practice",c:"#8c1c2b,#c2570c"},{t:"Science exhibition",c:"#0b1f3d,#ffc83d"},{t:"School bus",c:"#c28a0c,#14305c"},{t:"Canteen time",c:"#c2570c,#3a1f6b"}];
var ALL=PHOTOS.concat(PHOTOS2),rg=document.getElementById("ring");rg.innerHTML=ALL.map(function(p,i){return '<div class="ph" style="--i:'+i+';background-image:'+(p.img?'url('+p.img+')':'linear-gradient(135deg,'+p.c+')')+'"><span>'+p.t+'</span></div>'}).join("");rg.style.setProperty("--n",ALL.length);
/* ===== EDIT HERE: toppers. Add img:"photo.jpg" for each student photo ===== */
var TOP={"Class 10":[{n:"Ananya R.",m:496,o:500,img:""},{n:"Karthik S.",m:492,o:500,img:""},{n:"Divya M.",m:489,o:500,img:""},{n:"Harish P.",m:485,o:500,img:""}],
"Class 12":[{n:"Meenakshi V.",m:589,o:600,img:""},{n:"Arjun K.",m:583,o:600,img:""},{n:"Priya T.",m:578,o:600,img:""},{n:"Vignesh D.",m:574,o:600,img:""}]};
var ORD=["1st","2nd","3rd","4th","5th"];
function tp(c){var tt=document.getElementById("tt");tt.innerHTML="";Object.keys(TOP).forEach(function(k){var b=document.createElement("button");b.textContent=k;b.className=k===c?"on":"";b.onclick=function(){tp(k)};tt.appendChild(b)});
document.getElementById("tg").innerHTML=TOP[c].map(function(p,i){var ini=p.n.split(" ").map(function(w){return w[0]}).join("");
return '<div class="tc"><div class="rk">'+ORD[i]+' Rank</div><div class="av"'+(p.img?' style="background-image:url('+p.img+')"':'')+'>'+(p.img?'':ini)+'</div><h3>'+p.n+'</h3><div class="cl">'+c+'</div><div class="mk">'+p.m+' <small>/ '+p.o+'</small></div><div class="pc">'+(p.m/p.o*100).toFixed(1)+'%</div></div>'}).join("")}
tp("Class 10");
var s=document.querySelectorAll(".slide"),d=document.querySelectorAll("#dots i"),k=0;
setInterval(function(){s[k].classList.remove("on");d[k].classList.remove("on");k=(k+1)%s.length;s[k].classList.add("on");d[k].classList.add("on")},5000);
var cv=document.getElementById("cv"),g=cv.getContext("2d"),lv=document.getElementById("lvid"),S=[],t0=0,W=300;
for(var i=0;i<36;i++)S.push({x:Math.random()*W,y:Math.random()*W,r:1+Math.random()*2.5,v:.2+Math.random()*.6});
function fr(){t0+=.004;var q=g.createRadialGradient(150,150,10,150,150,160);q.addColorStop(0,"#1d4a85");q.addColorStop(1,"#0b1f3d");g.fillStyle=q;g.fillRect(0,0,W,W);
g.save();g.translate(150,150);g.rotate(t0);for(var i=0;i<12;i++){g.rotate(Math.PI/6);g.fillStyle="rgba(255,200,61,.14)";g.beginPath();g.moveTo(0,0);g.lineTo(-18,-170);g.lineTo(18,-170);g.fill()}g.restore();
S.forEach(function(p){p.y-=p.v;if(p.y<-4){p.y=W+4;p.x=Math.random()*W}g.fillStyle="rgba(255,224,138,.85)";g.beginPath();g.arc(p.x,p.y,p.r,0,7);g.fill()});
if(!matchMedia("(prefers-reduced-motion:reduce)").matches)requestAnimationFrame(fr)}
if(lv.getAttribute("src")){lv.hidden=false;lv.play().catch(function(){});cv.hidden=true}else fr();
var v=document.getElementById("vid");
if(v.getAttribute("src")){v.hidden=false;v.preload="auto";v.play().catch(function(){})}
function cnt(e){var n=+e.dataset.n,i=0,st=Math.max(1,Math.ceil(n/60));var t=setInterval(function(){i=Math.min(n,i+st);e.textContent=i.toLocaleString()+(n>=1000?"+":"");if(i>=n)clearInterval(t)},25)}
var io=new IntersectionObserver(function(es){es.forEach(function(x){if(x.isIntersecting){cnt(x.target);io.unobserve(x.target)}})});
document.querySelectorAll("[data-n]").forEach(function(e){io.observe(e)});
var DAY=[["8:30","Morning assembly","Prayer, thought of the day and a proud start together."],["9:15","Smart classrooms","Bright, digital classrooms where every child is heard."],["12:30","Lunch and library","Healthy meals, then quiet reading time."],["1:30","Labs and projects","Science, computers and hands-on learning."],["3:15","Sports, music and art","The playground, stage and studio come alive."],["4:30","Safe dismissal","Supervised pickup and bus rides home."]];
var SKY=[["#2b3f78","#ff9a5c"],["#2d6fc4","#8ecbff"],["#1e7fd8","#bfe6ff"],["#2a6fc0","#ffe9a8"],["#a2492f","#ffb347"],["#1b1f4b","#d4546a"]];
var dy=document.getElementById("day"),skyE=document.getElementById("sky"),sun=document.getElementById("sun"),pg=document.getElementById("pg"),swp=document.getElementById("swp"),cur=-1;
pg.innerHTML=DAY.map(function(d){return "<span>"+d[0]+"</span>"}).join("");
function hx(h){return[1,3,5].map(function(i){return parseInt(h.substr(i,2),16)})}
function mx(a,b,t){var A=hx(a),B=hx(b);return"rgb("+A.map(function(v,i){return Math.round(v+(B[i]-v)*t)}).join(",")+")"}
function sc(){var r=dy.getBoundingClientRect(),H=dy.offsetHeight-innerHeight,p=Math.min(1,Math.max(0,-r.top/H)),f=p*5,i=Math.min(4,Math.floor(f)),t=f-i,n=Math.min(5,Math.round(f));
skyE.style.background="linear-gradient("+mx(SKY[i][0],SKY[i+1][0],t)+","+mx(SKY[i][1],SKY[i+1][1],t)+")";
sun.style.left=(10+p*80)+"%";sun.style.top=(78-62*Math.sin(Math.PI*p))+"%";pg.style.setProperty("--p",p);
if(n!==cur){cur=n;document.getElementById("tm").textContent=DAY[n][0];document.getElementById("ti").textContent=DAY[n][1];document.getElementById("de").textContent=DAY[n][2];swp.classList.remove("go");void swp.offsetWidth;swp.classList.add("go");[].forEach.call(pg.children,function(s,j){s.className=j<=n?"on":""})}}
addEventListener("scroll",sc,{passive:true});addEventListener("resize",sc);sc();
var acc=document.getElementById("acc"),pn=[].slice.call(acc.querySelectorAll(".pn")),ai=0;
function setp(i){ai=i;pn.forEach(function(p,j){p.classList.toggle("on",j===i)})}
pn.forEach(function(p,j){p.onclick=function(){setp(j)};p.onmouseenter=function(){setp(j)};p.onkeydown=function(e){if(e.key==="Enter")setp(j)}});
setInterval(function(){if(!acc.matches(":hover"))setp((ai+1)%pn.length)},4500);
var cls=document.getElementById("cls");document.querySelectorAll("#pl button").forEach(function(b){b.onclick=function(){document.querySelectorAll("#pl button").forEach(function(x){x.classList.remove("on")});b.classList.add("on");cls.value=b.textContent;if(innerWidth<=900)document.getElementById("f").scrollIntoView({behavior:"smooth",block:"center"})}});
document.getElementById("f").onsubmit=function(e){e.preventDefault();document.getElementById("ok").textContent="Thank you. We have received your enquiry and will call you within one working day.";this.reset()};
