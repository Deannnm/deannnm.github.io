const PDF=new URLSearchParams(location.search).has('pdf'), STILL=PDF||matchMedia('(prefers-reduced-motion:reduce)').matches;
document.documentElement.classList.toggle('pdf',PDF);
const $=s=>document.querySelector(s), A=n=>`assets/t/${n}.webp`;
const work=['tb_final','c_instal','ba_final','signup','festival','seed_host','c_tap','explore','stat','seed_guide','c_cash','v_wizard','seed_ops','c_sino'];
// 首屏一開始看得到的位置（7–15 與 20–2），放九張定稿
const hero=['explore','c_instal','stat','seed_guide','c_tap','v_wizard','c_cash','signup','seed_host','ba_final','tb_final','seed_guide','festival','c_transfer','seed_ops','stat','c_sino','tb_final','seed_host','bz_2','signup','festival'];
const card=(n,w,h)=>{const d=document.createElement('div');d.className='card';if(w)d.style.cssText=`width:calc(var(--u)*${w});height:calc(var(--u)*${h})`;d.innerHTML=`<img src="${A(n)}" alt="" loading="eager">`;return d;};
const px=v=>`calc(var(--u)*${v})`;

// 1. 首屏：作品環繞標題（前半圈走標題下方，後半圈走上方）
const ring=document.createElement('div');ring.className='ring';$('#ring').append(ring);
{const n=22,R=930,w=232,h=290;for(let i=0;i<n;i++){const c=card(hero[i],w,h);c.style.left=px(-w/2);c.style.top=px(-h/2);c.style.transform=`rotateY(${360/n*i}deg) translateZ(${px(R)})`;c.classList.add('two');c.append(Object.assign(new Image(),{src:A(hero[i]),alt:'',className:'back'}));if(PDF)c.children[Math.cos((360/n*i+8)*Math.PI/180)>0?1:0].remove();ring.append(c);}}
const turn=a=>ring.style.transform=`rotateZ(-6deg) rotateX(-22deg) rotateY(${a}deg)`;

// 2. 兩疊卡片，點分類會把作品抽到中間
const pile=[['signup','seed'],['c_instal','reel'],['seed_host','seed'],['ba_final','tea'],['explore','seed'],['v_wizard','film'],['c_tap','reel'],['festival','tea'],['tb_final','seed'],['bz_2','film'],['seed_guide','seed'],['c_cash','reel'],['stat','tea'],['seed_ops','seed'],['v_pov','film'],['c_sino','reel'],['c_transfer','reel'],['c_fee','reel']];
// 菁英種子營點開後的左到右順序：報名開始、Team Building、自我探索、I、II、III
const seedOrder=['signup','tb_final','explore','seed_host','seed_guide','seed_ops'];
const pc=pile.map(([n,t])=>{const c=card(n);c.dataset.t=t;c.dataset.n=n;$('#piles').append(c);return c;});
let cur_f='all';
function layout(f=cur_f){cur_f=f;
  const m=innerWidth<=760&&!PDF, on=pc.filter(c=>f!=='all'&&c.dataset.t===f).sort((a,b)=>seedOrder.indexOf(a.dataset.n)-seedOrder.indexOf(b.dataset.n));
  $('#index').style.minHeight=m?(on.length?470+Math.ceil(on.length/2)*183:850)+'px':'';
  pc.forEach((c,i)=>{const k=i%8,up=i>=8,j=on.indexOf(c);let x,y,z,r;
    if(j>=0){const cols=m?2:on.length,g=m?244:Math.min(254,1200/cols),sc=m?1:Math.min(1,g/244);x=m?(innerWidth/.6-(on.length>1?2:1)*g)/2+(j%2)*g+7:720-cols*g/2+j*g+12;y=m?50+Math.floor(j/2)*304:545;c.style.transform=`translate3d(${px(x)},${px(y)},${px(0)}) scale(${sc})`;c.style.zIndex=20+j;}
    else{x=m?(up?330:-10)+k*26:(up?850:215)+k*68;y=m?(up?30:330)-k*20+(up?60:0):(up?330:640)-k*(up?39:26);z=-k*46;r=m?42:46;
      c.style.transform=`translate3d(${px(x)},${px(y)},${px(z)}) rotateY(${r}deg) rotateX(8deg) rotateZ(-2deg)`;c.style.zIndex=10-k;}
    c.style.opacity=f==='all'||j>=0?1:.22;});
  document.querySelectorAll('#filter button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.f===f));
}
layout();$('#filter').onclick=e=>{const b=e.target.closest('button');if(b)layout(b.getAttribute('aria-pressed')==='true'?'all':b.dataset.f);};

// 3. 黑底隧道：作品貼在圓筒內壁
const tun=document.createElement('div');tun.className='ring';$('#tunnel').append(tun);
for(let l=0;l<5;l++)for(let i=0;i<8;i++){const w=300,h=250,c=card(work[(i*3+l*5)%14],w,h);c.style.left=px(-w/2);c.style.top=px(-h/2);c.style.transform=`rotateZ(${i*45+l*21}deg) translateY(${px(-470)}) translateZ(${px(120-l*330)}) rotateX(-82deg)`;PDF?c.style.opacity=1-l*.15:c.style.filter=`brightness(${1-l*.15})`;tun.append(c);}
const spin=a=>tun.style.transform=`rotateZ(${a}deg)`;

// 4. 兩排走馬燈
[['#rows',2],['#rows2',1]].forEach(([s,n])=>{for(let r=0;r<n;r++){const d=document.createElement('div');d.className='row';const l=[...work.slice(r*5),...work.slice(0,r*5)];d.innerHTML=[...l,...l].map(x=>`<img src="${A(x)}" alt="">`).join('');$(s).append(d);}});

// 5. 文字隨捲動逐句亮起
const rv=$('#reveal');[...rv.childNodes].forEach(n=>{const t=n.textContent,wrap=s=>{const o=document.createDocumentFragment();s.split(/(?<=[，。])/).forEach(x=>{const e=document.createElement('span');e.textContent=x;o.append(e);});return o;};if(n.nodeType===3)n.replaceWith(wrap(t));else{n.textContent='';n.append(wrap(t));}});
const words=[...rv.querySelectorAll('span')];

// 6. 影片
const dev=$('.device'),vid=dev.querySelector('video');
// 換播別支時要真的停掉下載，否則暫停的影片會繼續佔用頻寬
const stop=v=>{v.pause();v.removeAttribute('src');v.load();},vsrc=vid.getAttribute('src');let vt=0;
$('.play').onclick=()=>{if(!vid.hasAttribute('src')){vid.src=vsrc;vid.currentTime=vt;}vid.paused?vid.play():vid.pause();};
vid.onplay=()=>{dev.classList.add('playing');$('.play').setAttribute('aria-label','暫停影片');};vid.onpause=()=>{dev.classList.remove('playing');$('.play').setAttribute('aria-label','播放影片');};

// 7. 社群影片：點海報在視窗裡播放
const dlg=$('#player'),box=dlg.querySelector('div');
document.querySelectorAll('button.clip').forEach(b=>b.onclick=()=>{if(vid.hasAttribute('src')){vt=vid.currentTime;stop(vid);vid.onpause();}
  const e=Object.assign(document.createElement('video'),{src:b.dataset.video,poster:b.querySelector('img').src,controls:true,autoplay:true,playsInline:true});
  box.replaceChildren(e);dlg.showModal();});
dlg.querySelector('.x').onclick=()=>dlg.close();dlg.onclick=e=>{if(e.target===dlg)dlg.close();};dlg.onclose=()=>{if(dlg.open)return;box.querySelectorAll('video').forEach(stop);box.replaceChildren();};

const secs=[...document.querySelectorAll('.sec')],links=[...document.querySelectorAll('.pill a')];
function scroll(){
  const y=innerHeight*.06,m=innerHeight*.5;
  const s=secs.find(e=>{const r=e.getBoundingClientRect();return r.top<=y&&r.bottom>y;});if(s)document.body.dataset.tone=s.dataset.tone;
  const r=rv.getBoundingClientRect(),p=STILL?1:(innerHeight*.85-r.top)/(innerHeight*.6);words.forEach((w,i)=>w.classList.toggle('on',p>=(i+.5)/words.length));
  let cur='';['index','case1','case2','case3','films','contact'].forEach(id=>{if($('#'+id).getBoundingClientRect().top<m)cur=id;});links.forEach(a=>a.classList.toggle('on',a.hash==='#'+cur));
}
addEventListener('scroll',scroll,{passive:true});addEventListener('resize',()=>{layout();scroll();});scroll();
const seen=new Set(),io=new IntersectionObserver(es=>es.forEach(e=>e.isIntersecting?seen.add(e.target.id):seen.delete(e.target.id)));['ring','tunnel'].forEach(i=>io.observe($('#'+i)));
turn(8);spin(0);
if(!STILL){const t0=performance.now();(function f(t){const s=(t-t0)/1000;if(seen.has('ring'))turn(8-s*5);if(seen.has('tunnel'))spin(s*2.5+scrollY*.012);requestAnimationFrame(f);})(t0);}
