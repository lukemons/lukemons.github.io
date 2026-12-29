{
// Measured values: [temperature in C, resistance in ohms], one list per heating or cooling pass.
const films={"A":[["Heating",[[24,110000],[30.7,93500],[35.2,85000],[37.7,78000],[42.1,70000],[46.4,60600],[48.2,55100],[50.8,46800],[53.5,36500],[57.5,14500],[58.6,8000],[60.2,3900],[62.7,2100],[65,1500],[65.9,1250],[67,1060],[69.8,897],[74,795],[77.6,740]]],["Cooling",[[77.6,740],[73.9,788],[73,800],[71.8,817],[70,846],[69,888],[65.1,960],[65.4,1035],[64,1154],[62.1,1400],[60,1880],[55.7,3300],[53.8,9400],[51,24000],[48.7,39600],[47.8,50000],[43.2,67600],[38.5,78900],[33.8,88400],[29.5,97000],[27.5,105000],[25,112000]]]],"B":[["Heating",[[24,79000],[23.6,80000],[26.4,75200],[28.5,70300],[32,65300]]],["Heating",[[56.5,9000],[58,8000],[59,6300],[60.7,2900],[61.2,1700],[62.4,1200],[64.4,950],[66.1,728],[68.5,600],[70,503],[74.3,463]]],["Cooling",[[74.3,463],[69.7,471],[71,485],[69,495],[68.3,518],[66.7,548],[65,584],[62.5,654],[59.5,794],[57,980],[55.8,1527],[53.9,3300],[51.8,10100],[48.3,26500],[46.8,37700],[45.6,45900],[40,56900],[36.1,63800],[32.3,69500],[29,75000],[25,82000]]],["Heating",[[37.5,62000],[41,57000],[45.2,51600],[48.7,43900],[50.6,37500],[53.5,28900],[54.1,17400],[57.6,7600],[59.5,2700],[62.2,905]]]]};
const $=i=>document.getElementById(i);
const pages={home:['Home','Luke Monshaugen'],sintering:['Laser sintering','Laser sintering'],films:['Materials lab','Materials lab'],starlight:['Starlight','Starlight'],mu0:['Lab redesign','Lab redesign'],resume:['Resume','Resume'],contact:['Contact','Contact']};
const link=(k,t)=>`<a href="#${k}">${t}</a>`;
const mail='lukemons05@gmail.com';

$('menu').innerHTML=[
 ['File',link('home','Home')+link('resume','Open resume')],
 ['Edit','<button id="mcopy">Copy my email address</button>'],
 ['View',link('sintering','Laser sintering simulation')+link('films','Materials lab')+link('starlight','Starlight in clouds')+link('mu0','Physics lab redesign')],
 ['Help',link('contact','Contact Luke')]
].map(([n,b])=>`<details><summary>${n}</summary><div>${b}</div></details>`).join('');
$('task').innerHTML=Object.entries(pages).map(([k,v])=>link(k,v[0])).join('');

const mini=(()=>{const x=t=>(t-20)*3.3+6,y=r=>128-(Math.log10(r)-2.7)*48;
 return '<svg viewBox="0 0 200 140" preserveAspectRatio="none" aria-hidden="true">'+films.A.map(([d,p])=>`<polyline fill="none" stroke="${d=='Heating'?'#c8401b':'#1f5fbf'}" stroke-width="4" points="${p.map(q=>x(q[0])+','+y(q[1])).join(' ')}"/>`).join('')+'</svg>'})();
$('files').innerHTML=[
 ['sintering','Laser sintering simulation','Honors thesis. A 3D printing process modeled down to single powder grains, with up to 5 million cells.','<span class="th" style="background-image:url(img/powder.jpg)"></span>'],
 ['films','Materials lab','A collection of class labs on thin films and how to analyze them.',`<span class="th">${mini}</span>`],
 ['starlight','Starlight in clouds','A Python model that traces 2.1 million light rays per slice.','<span class="th" style="background-image:url(img/cloud.png)"></span>'],
 ['mu0','Physics lab redesign','Our improvement to a lab we did in class. Chosen over every other group.','<span class="th" style="background-image:url(img/lab.jpg)"></span>']
].map(([k,t,s,h])=>`<a href="#${k}">${h}<b>${t}</b><small>${s}</small></a>`).join('');

const menus=[...document.querySelectorAll('#menu details')];
const shut=e=>menus.forEach(m=>{if(m!==e)m.open=false});
menus.forEach(m=>m.addEventListener('toggle',()=>m.open&&shut(m)));
document.addEventListener('click',e=>{if(!e.target.closest('#menu')||e.target.closest('#menu div'))shut()});
document.addEventListener('keydown',e=>{if(e.key==='Escape')shut()});

const say=t=>{$('st').textContent=t};
const copy=()=>navigator.clipboard.writeText(mail).then(()=>say('Email address copied'),()=>say(mail));
$('more').onclick=e=>{e.preventDefault();$('others').scrollIntoView();$('others').focus({preventScroll:true})};
$('copy').onclick=copy;$('mcopy').onclick=copy;

let film='A';
function draw(){
 const s=$('vo2'),W=s.clientWidth,H=380;if(!W)return;
 const L=62,Rr=16,T=34,B=46,x=t=>L+(t-20)/60*(W-L-Rr),y=r=>T+(5.2-Math.log10(r))/2.7*(H-T-B);
 let o='';
 [[1e3,'1 kΩ'],[1e4,'10 kΩ'],[1e5,'100 kΩ']].forEach(([r,l])=>o+=`<path d="M${L} ${y(r)}H${W-Rr}" stroke="#e2e0d9"/><text x="${L-8}" y="${y(r)+5}" text-anchor="end">${l}</text>`);
 for(let t=20;t<=80;t+=10)o+=`<text x="${x(t)}" y="${H-24}" text-anchor="middle">${t}</text>`;
 o+=`<text x="${W-Rr}" y="${H-5}" text-anchor="end">Temperature (°C)</text><text x="8" y="18">Resistance (log scale)</text>`;
 films[film].forEach(([d,p])=>{const h=d==='Heating',c=h?'#c8401b':'#1f5fbf';
  o+=`<polyline fill="none" stroke="${c}" stroke-width="2" points="${p.map(q=>x(q[0])+','+y(q[1])).join(' ')}"/>`+p.map(q=>`<circle cx="${x(q[0])}" cy="${y(q[1])}" r="4.5" fill="${h?c:'#fff'}" stroke="${h?'#fff':c}" stroke-width="${h?1:2.5}"/><circle cx="${x(q[0])}" cy="${y(q[1])}" r="11" fill="transparent"><title>${d}: ${q[0]} °C, ${q[1].toLocaleString('en-US')} Ω</title></circle>`).join('')});
 s.setAttribute('viewBox',`0 0 ${W} ${H}`);
 s.innerHTML=`<g font-family="Arimo,Arial" font-size="14" fill="#44423c">${o}</g>`;
}
function pick(f){film=f;$('fa').setAttribute('aria-pressed',f==='A');$('fb').setAttribute('aria-pressed',f==='B');
 $('vcap').textContent=f==='A'?'Film A: from 110,000 Ω down to 740 Ω. The switch is centered at 58 °C on heating and 54 °C on cooling.':'Film B: from 79,000 Ω down to 463 Ω. The switch is centered at 58 to 59 °C on heating and 53 °C on cooling. The sensor misread for part of the first heating pass, so we heated the film again. Both passes are shown.';
 $('vt').innerHTML=films[f].flatMap(([d,p])=>p.map(q=>`<tr><td>${d}</td><td>${q[0]}</td><td>${q[1].toLocaleString('en-US')}</td></tr>`)).join('');draw()}
$('fa').onclick=()=>pick('A');$('fb').onclick=()=>pick('B');
const ro=new ResizeObserver(draw);ro.observe($('vo2'));

// Each project opens with a short introduction, once per visit.
const intros={
 sintering:'My honors thesis. Some 3D printers fuse powder with a laser. I simulate how that powder melts and fuses.',
 films:'A collection of labs from one class, mainly on thin films and how to analyze them.',
 starlight:'How much starlight reaches the inside of a dust cloud? We traced millions of rays to find out.',
 mu0:'Each group proposed a way to improve a lab we had all done in class. Ours was chosen.'
};
const seen=new Set();let timer;
function intro(k){
 clearInterval(timer);
 const on=k in intros&&!seen.has(k);
 $('intro').hidden=!on;document.documentElement.classList.toggle('loading',on);
 if(!on)return false;
 seen.add(k);$('introt').textContent='Loading '+pages[k][0]+'…';$('introp').textContent=intros[k];
 $('skip').focus({preventScroll:true});
 // Filled block by block from here, not with a CSS animation, so it also works when the computer has animations turned off.
 const start=Date.now(),blocks=24,fill=$('fill');fill.style.width='0';
 timer=setInterval(()=>{const n=Math.floor((Date.now()-start)/4000*blocks);fill.style.width=Math.min(n,blocks)/blocks*100+'%';if(n>blocks)open()},60);
 return true;
}
function open(){clearInterval(timer);if($('intro').hidden)return;$('intro').hidden=true;document.documentElement.classList.remove('loading');$('main').focus({preventScroll:true})}
$('skip').onclick=open;
addEventListener('keydown',e=>{if(e.key==='Escape')open()});

function show(first){
 const k=pages[location.hash.slice(1)]?location.hash.slice(1):'home';
 document.querySelectorAll('[data-p]').forEach(s=>s.hidden=s.dataset.p!==k);
 $('cap').textContent=pages[k][1];say(k==='home'?'Ready':'Opened '+pages[k][0]);
 document.querySelectorAll('#task a').forEach(a=>a.hash==='#'+k?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current'));
 const l=$('ld');l.classList.remove('go');void l.offsetWidth;l.classList.add('go');
 const wait=intro(k);
 if(first!==true){scrollTo(0,0);if(!wait)$('main').focus({preventScroll:true})}
}
addEventListener('hashchange',show);pick('A');show(true);
}
