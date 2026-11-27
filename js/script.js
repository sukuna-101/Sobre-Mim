/* ===== Portfólio — Gabriel Silva Martins | JAVASCRIPT =====
   Edite o conteúdo no objeto D (logo abaixo). O resto é a lógica do site. ===== */
/* ===== EDITE AQUI: todo o conteúdo do site fica neste objeto ===== */
const GH='https://github.com/motebranca122-ctrl';
const D={
  photo:'images/57c114f2-396c-41f7-bc13-e496e7ac20f1.jpeg',photoAlt:'https://z-cdn-media.chatglm.cn/files/57c114f2-396c-41f7-bc13-e496e7ac20f1.jpeg?auth_key=1880613007-3ea1bccec4b64c4c97632ba216e3f7b5-0-24f6595bd29f5aa19e2f86d97f4371d3',
  greet:'Olá, eu sou',name:'Gabriel Silva Martins',
  role:'Desenvolvedor Web Júnior · Front-End',
  typing:['Criador de projetos digitais 🚀','Apaixonado por código & inovação ✨','Construindo o futuro com tecnologia 🌐','Sempre aprendendo, sempre evoluindo 🌱'],
  stats:[{n:10,s:'+',l:'Projetos'},{n:500,s:'+',l:'Horas de estudo'},{n:5,s:'',l:'Tecnologias'},{n:365,s:'+',l:'Dias estudando'}],
  about:['Sou <strong>Gabriel Silva Martins</strong>, desenvolvedor web iniciante apaixonado por tecnologia, programação e criação de projetos digitais. Tenho experiência prática criando sites, aplicações web e PWAs em projetos próprios.','Minha jornada começou pela curiosidade e pela vontade de criar do zero. Hoje desenvolvo com <strong>HTML</strong>, <strong>CSS</strong> e <strong>JavaScript</strong>, entregando interfaces responsivas, modernas e otimizadas para qualquer dispositivo.','Busco minha primeira oportunidade na área de tecnologia para ganhar experiência, crescer e contribuir em projetos reais. Cada projeto é um passo na minha evolução.'],
  hl:[['fas fa-code','Desenvolvedor Web','Sites e aplicações modernas'],['fas fa-mobile-alt','PWA & Responsivo','Apps progressivos e adaptáveis'],['fas fa-lightbulb','Autodidata','Aprendizado contínuo'],['fas fa-shield-alt','Cibersegurança','Noções de segurança digital']],
  info:[['fas fa-user','Nome','Gabriel Silva Martins'],['fas fa-briefcase','Profissão','Desenvolvedor Web Júnior'],['fas fa-map-marker-alt','Localização','Samambaia Sul - DF - Brasil'],['fas fa-graduation-cap','Formação','Ensino Médio (cursando) · prev. 2028'],['fas fa-language','Idiomas','Português (nativo)'],['fas fa-code','Foco','Desenvolvimento Front-End']],
  skills:[['HTML5',92],['CSS3',88],['JavaScript',80],['JavaScript Puro (Vanilla)',78],['Desenvolvimento Web',85],['PWA',70],['Git & GitHub',72],['Design de Interfaces',68],['Responsividade',86],['Cibersegurança',45]],
  soft:['Aprendizado rápido','Proatividade','Resolução de problemas','Adaptabilidade','Organização','Criatividade','Trabalho em equipe'],
  tech:[['fab fa-html5','HTML5'],['fab fa-css3-alt','CSS3'],['fab fa-js-square','JavaScript'],['fab fa-git-alt','Git'],['fab fa-github','GitHub'],['fas fa-mobile-alt','PWA'],['fas fa-shield-alt','Cibersegurança']],
  repos:[
    {img:'images/simo-hayha.webp',badge:'Site imersivo',title:'Simo Häyhä — The White Death',desc:'Recria a experiência de acessar um arquivo ultrassecreto do Valhalla: biografia, arsenal e análise de combate do lendário sniper, com visual tático, efeito de neve, cursor personalizado e modo sniper.',tags:['HTML5','CSS3','JavaScript Vanilla'],code:'https://github.com/gabriel-dev122/Simo-Hayha',live:'https://gabriel-dev122.github.io/Simo-Hayha/'},
    {img:'images/viper-protocol.webp',badge:'Jogo',title:'Viper Protocol',desc:'Shooter espacial top-down rodando 100% no navegador: pilote naves lendárias, enfrente ondas cada vez mais agressivas, derrote chefes colossais e sobreviva até a onda 100.',tags:['HTML5','CSS3','JavaScript'],code:'https://github.com/gabriel-dev122/Meu-jogo',live:'https://gabriel-dev122.github.io/Meu-jogo/'},
    {img:'images/gerador-curriculo.webp',badge:'Web App',title:'Gerador de Currículo',desc:'Construtor de currículos modernos para profissionais de tecnologia: preview em tempo real, personalização visual e exportação para PDF de alta qualidade.',tags:['JavaScript','HTML5 + CSS3','Tailwind (CDN)'],code:'https://github.com/gabriel-dev122/Gerador-de-Curriculo',live:'https://gabriel-dev122.github.io/Gerador-de-Curriculo/'},
    {img:'images/nocturne-books.webp',badge:'Web App',title:'Nocturne Books',desc:'Biblioteca digital pessoal com tema gótico escuro: adicione livros, busque por título ou autor e alterne entre visualização em grade e lista.',tags:['HTML5','CSS3','JavaScript'],code:'https://github.com/motebranca122-ctrl/nome-do-repositorio-4',live:''}
  ],
  gallery:[['images/deee1bf7-abcd-4562-bf8f-dbb09972a01e.jpeg','WSL — Linux no Windows','https://z-cdn-media.chatglm.cn/files/deee1bf7-abcd-4562-bf8f-dbb09972a01e.jpeg?auth_key=1880611055-41d63c062f4c4fe8b989e832f76798d4-0-e5f4091b1db85107aec61c8c066fb937'],['images/7b084547-641e-426b-b560-42d53f856897.jpeg','Editor de código em ação','https://z-cdn-media.chatglm.cn/files/7b084547-641e-426b-b560-42d53f856897.jpeg?auth_key=1880611055-a8ed8048f5854888b7f3cf10f9de56dc-0-b11543fccb51e5c93f75632b968cf9ca'],['images/5a90b95f-df04-431d-94a3-798b4fd7a06d.jpeg','GitHub — perfil & contribuições','https://z-cdn-media.chatglm.cn/files/5a90b95f-df04-431d-94a3-798b4fd7a06d.jpeg?auth_key=1880611055-00071dcb9e6d4faa90a633e58841f541-0-ce4d1faed8d7df03481faef8ea0d3abc']],
  ach:[['fas fa-laptop-code','Projetos próprios','Vários projetos web criados de forma autodidata: sites, PWAs e aplicações responsivas.'],['fas fa-rocket','PWA funcional','Aplicação web progressiva completa, com funcionamento offline e experiência nativa.'],['fas fa-book-open','Estudo contínuo','Dedicação diária a novas tecnologias e ao aprimoramento das habilidades.'],['fas fa-users','Comunidade tech','Participação na comunidade de devs, compartilhando e aprendendo com outros.']],
  tl:[['Início','Primeiro contato com a programação','A curiosidade me levou a descobrir como sites e aplicações funcionam por trás das telas.'],['Evolução','HTML, CSS & JavaScript','Mergulhei nos fundamentos da web de forma autodidata, com cursos e documentações.'],['Prática','Primeiros projetos','Coloquei o conhecimento em prática, enfrentando desafios reais e aprendendo com cada erro.'],['Avanço','PWA & tecnologias modernas','Aprofundei em Progressive Web Apps, criando aplicações com experiência nativa.'],['Agora','Portfólio profissional','Consolidando projetos reais e buscando oportunidades, com evolução constante.'],['Futuro','Primeira oportunidade','Contribuir em projetos reais, crescer profissionalmente e fazer a diferença.']],
  goals:[['Curto prazo','Próximos 6 meses',['Conseguir a primeira oportunidade em tecnologia','Aprimorar JavaScript avançado','Criar projetos cada vez mais profissionais','Aprender React ou Vue']],['Médio prazo','1 a 2 anos',['Evoluir constantemente como dev','Dominar desenvolvimento full-stack','Contribuir com projetos open source','Construir um portfólio sólido']],['Longo prazo','3 a 5 anos',['Trabalhar profissionalmente com web','Desenvolver soluções que impactem pessoas','Dominar tecnologias emergentes','Ser referência na comunidade dev']]],
  contact:[['fas fa-envelope','Email','gabrielsilvaalexandre386@gmail.com','mailto:gabrielsilvaalexandre386@gmail.com','#ff0a3c'],['fab fa-whatsapp','WhatsApp','+55 61 8237-6412','https://wa.me/556182376412','#25D366'],['fab fa-github','GitHub','motebranca122-ctrl',GH,'#ffffff'],['fas fa-map-marker-alt','Localização','Samambaia Sul - DF - Brasil','https://maps.google.com/?q=Samambaia+Sul+DF+Brasil','#ff0a3c']],
  /* Quando tiver Instagram/LinkedIn, adicione: ['fab fa-instagram','https://...'] */
  socials:[['fab fa-github',GH,'GitHub'],['fab fa-whatsapp','https://wa.me/556182376412','WhatsApp'],['fas fa-envelope','mailto:gabrielsilvaalexandre386@gmail.com','Email']],
  footer:'Construindo o futuro, uma linha de código por vez. 🚀'
};

/* ===== LÓGICA ===== */
addEventListener('DOMContentLoaded',()=>{
const scr=(el,t)=>{const ch='01<>/{}#$%&*ABCDEF';let i=0;const id=setInterval(()=>{el.textContent=[...t].map((c,k)=>k<i||c===' '?c:ch[Math.random()*ch.length|0]).join('');if(i++>=t.length)clearInterval(id)},38)};
window.gErr=im=>{if(!im.dataset.f&&im.dataset.u){im.dataset.f=1;im.src=im.dataset.u}else{im.closest('.gi').remove();if(!document.querySelector('#gg .gi'))document.querySelector('#gallery').hidden=true}};
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)],H=(a,f)=>a.map(f).join(''),R=(c,d=0)=>`class="${c} rv" style="--d:${Math.min(d*.07,.5)}s"`;
document.documentElement.classList.add('js');
const hp=$('#hPhoto');hp.onerror=()=>{hp.onerror=()=>hp.remove();hp.src=D.photoAlt};hp.src=D.photo;$('#hGreet').textContent=D.greet;$('#hName').textContent=D.name;$('#hRole').textContent=D.role;
$$('.sh').forEach(e=>e.innerHTML=`<small>${e.dataset.l}</small><h2>${e.dataset.t}</h2><i></i>`);
$('#stats').innerHTML=H(D.stats,s=>`<div class="st"><b data-t="${s.n}" data-s="${s.s}">0</b><span>${s.l}</span></div>`);
$('#aText').innerHTML=H(D.about,p=>`<p>${p}</p>`);
$('#aHl').innerHTML=H(D.hl,(h,i)=>`<div ${R('card',i)}><i class="${h[0]}"></i><h4>${h[1]}</h4><p>${h[2]}</p></div>`);
$('#info').innerHTML=H(D.info,(f,i)=>`<div ${R('card',i)}><div class="ic"><i class="${f[0]}"></i></div><div><small>${f[1]}</small><b>${f[2]}</b></div></div>`);
$('#sk').innerHTML=H(D.skills,(s,i)=>`<div ${R('',i%2)}><div class="t"><span>${s[0]}</span><em>${s[1]}%</em></div><div class="bar"><i data-w="${s[1]}"></i></div></div>`);
$('#soft').innerHTML=H(D.soft,(s,i)=>`<div ${R('card',i)}><i class="fas fa-check-circle"></i>${s}</div>`);
const tc=H(D.tech,t=>`<div class="tc"><i class="${t[0]}"></i>${t[1]}</div>`);$('#mt').innerHTML=tc+tc;
$('#rg').innerHTML=H(D.repos,(r,i)=>`<article ${R('card rp tilt',i)}><div class="wb"><i></i><i></i><i></i><span>${(r.live||r.code).replace("https://","")}</span></div><div class="th"><span class="bd">${r.badge}</span><i class="fas fa-search-plus zi"></i><img src="${r.img}" alt="Captura de tela do projeto ${r.title}" loading="lazy"></div><div class="rb"><h3><i class="fab fa-github"></i>${r.title}</h3><p>${r.desc}</p><div class="tg">${H(r.tags,t=>`<span>${t}</span>`)}</div><div class="rl"><a class="btn p" href="${r.code}" target="_blank" rel="noopener"><i class="fas fa-code"></i> Código</a>${r.live?`<a class="btn o" href="${r.live}" target="_blank" rel="noopener"><i class="fas fa-arrow-up-right-from-square"></i> Ver online</a>`:''}</div></div></article>`);
$('#allGh').href=GH;
$('#gg').innerHTML=H(D.gallery,(g,i)=>`<button ${R('card gi',i)} data-src="${g[0]}" aria-label="Ampliar: ${g[1]}"><img src="${g[0]}" data-u="${g[2]||''}" alt="${g[1]}" loading="lazy" onerror="gErr(this)"><span>${g[1]}</span></button>`);
$('#ach').innerHTML=H(D.ach,(a,i)=>`<div ${R('card',i)}><div class="ic"><i class="${a[0]}"></i></div><h4>${a[1]}</h4><p>${a[2]}</p></div>`);
$('#tl').innerHTML=H(D.tl,t=>`<div class="ti rv"><div class="card"><small>${t[0]}</small><h4>${t[1]}</h4><p>${t[2]}</p></div></div>`);
$('#gl').innerHTML=H(D.goals,(g,i)=>`<div ${R('card',i)}><em>${g[0]}</em><h4>${g[1]}</h4><ul>${H(g[2],x=>`<li>${x}</li>`)}</ul></div>`);
$('#cg').innerHTML=H(D.contact,(c,i)=>`<a ${R('card',i)} href="${c[3]}" target="_blank" rel="noopener"><div class="ic" style="color:${c[4]};background:${c[4]}18;border-color:${c[4]}40"><i class="${c[0]}"></i></div><div><h4>${c[1]}</h4><p>${c[2]}</p></div></a>`);
$('#fs').innerHTML=H(D.socials,s=>`<a href="${s[1]}" target="_blank" rel="noopener" aria-label="${s[2]}"><i class="${s[0]}"></i></a>`);
$('#fMsg').textContent=D.footer;$('#fCp').textContent=`© ${new Date().getFullYear()} ${D.name}. Todos os direitos reservados.`;
$('#mm').innerHTML=$('#links').innerHTML.replace(/<\/?li>/g,'');

/* nav / scroll */
const nav=$('#nav'),mm=$('#mm'),bg=$('#burger'),tm=m=>{mm.classList.toggle('on',m);document.body.style.overflow=m?'hidden':'';bg.innerHTML=`<i class="fas fa-${m?'times':'bars'}"></i>`};
bg.onclick=()=>tm(!mm.classList.contains('on'));mm.onclick=e=>{if(e.target.closest('a'))tm(false)};
addEventListener('scroll',()=>{const y=scrollY,m=document.documentElement.scrollHeight-innerHeight;nav.classList.toggle('s',y>40);$('#bar').style.width=(m>0?y/m*100:0)+'%';$('#top').classList.toggle('v',y>600)},{passive:true});
$('#top').onclick=()=>scrollTo({top:0});
const links=$$('#links a'),so=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting&&links.some(l=>l.hash==='#'+e.target.id))links.forEach(l=>l.classList.toggle('on',l.getAttribute('href')==='#'+e.target.id))}),{rootMargin:'-45% 0px -50% 0px'});
$$('main section[id]').forEach(s=>so.observe(s));

/* reveal + barras + contadores */
const count=el=>{const t=+el.dataset.t,s=el.dataset.s;let c=0;const id=setInterval(()=>{c+=t/90;if(c>=t){c=t;clearInterval(id)}el.textContent=Math.floor(c)+s},18)};
const ro=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;const el=e.target;el.classList.add('in');setTimeout(()=>el.classList.add('done'),1400);const sm=el.matches('.sh')&&el.querySelector('small');if(sm)scr(sm,sm.textContent);el.querySelectorAll('.bar i').forEach(b=>b.style.width=b.dataset.w+'%');el.querySelectorAll('[data-t]').forEach(count);ro.unobserve(el)}),{threshold:.12,rootMargin:'0px 0px -40px 0px'});
$$('.rv').forEach(e=>ro.observe(e));

/* typing */
(()=>{const el=$('#typ');let p=0,c=0,d=0;(function t(){const s=[...D.typing[p]];c+=d?-1:1;el.textContent=s.slice(0,c).join('');let w=d?28:65;if(!d&&c===s.length){w=1800;d=1}else if(d&&!c){d=0;p=(p+1)%D.typing.length;w=350}setTimeout(t,w)})()})();

/* spotlight + tilt + cursor */
addEventListener('pointermove',e=>{const c=e.target.closest&&e.target.closest('.card');if(!c)return;const r=c.getBoundingClientRect(),x=e.clientX-r.left,y=e.clientY-r.top;c.style.setProperty('--mx',x+'px');c.style.setProperty('--my',y+'px');if(c.classList.contains('tilt')&&e.pointerType==='mouse')c.style.transform=`perspective(900px) rotateX(${(.5-y/r.height)*6}deg) rotateY(${(x/r.width-.5)*6}deg) translateY(-6px)`});
$$('.tilt').forEach(c=>c.addEventListener('pointerleave',()=>c.style.transform=''));
(()=>{const d=$('#dot'),r=$('#ring');let x=0,y=0,rx=0,ry=0;addEventListener('pointermove',e=>{x=e.clientX;y=e.clientY;d.style.transform=`translate(${x}px,${y}px)`;r.classList.toggle('h',!!e.target.closest('a,button,.card'))});(function f(){rx+=(x-rx)*.18;ry+=(y-ry)*.18;r.style.transform=`translate(${rx}px,${ry}px)`;requestAnimationFrame(f)})()})();

/* lightbox */
const lb=$('#lb'),cl=()=>{lb.classList.remove('on');document.body.style.overflow=''};
$('#gg').onclick=e=>{const b=e.target.closest('.gi');if(!b)return;$('#lbi').src=b.querySelector('img').currentSrc||b.dataset.src;lb.classList.add('on');document.body.style.overflow='hidden'};
lb.onclick=e=>{if(e.target!==$('#lbi'))cl()};addEventListener('keydown',e=>{if(e.key==='Escape')cl()});

/* copiar e-mail */
const toast=m=>{const t=$('#toast');t.textContent=m;t.classList.add('v');setTimeout(()=>t.classList.remove('v'),2400)};
$('#copyMail').onclick=async()=>{const m=D.contact[0][2];try{await navigator.clipboard.writeText(m);toast('E-mail copiado! ✉️')}catch{location.href='mailto:'+m}};

/* partículas */
(()=>{if(matchMedia('(prefers-reduced-motion:reduce)').matches)return;const c=$('#bg'),x=c.getContext('2d'),m={x:-999,y:-999};let w,h,P;const rs=()=>{w=c.width=innerWidth;h=c.height=innerHeight;P=Array.from({length:Math.min(70,w*h/18000|0)},()=>({x:Math.random()*w,y:Math.random()*h,vx:(Math.random()-.5)*.3,vy:(Math.random()-.5)*.3,r:Math.random()*1.6+.4}))};rs();addEventListener('resize',rs);addEventListener('pointermove',e=>{m.x=e.clientX;m.y=e.clientY});
(function f(){x.clearRect(0,0,w,h);if(!document.hidden)P.forEach((p,i)=>{p.x+=p.vx;p.y+=p.vy;if(p.x<0||p.x>w)p.vx*=-1;if(p.y<0||p.y>h)p.vy*=-1;x.fillStyle='rgba(255,40,80,.6)';x.beginPath();x.arc(p.x,p.y,p.r,0,6.3);x.fill();for(let j=i+1;j<P.length;j++){const q=P[j],d=Math.hypot(p.x-q.x,p.y-q.y);if(d<120){x.strokeStyle=`rgba(255,10,60,${(1-d/120)*.14})`;x.beginPath();x.moveTo(p.x,p.y);x.lineTo(q.x,q.y);x.stroke()}}const k=Math.hypot(p.x-m.x,p.y-m.y);if(k<150){x.strokeStyle=`rgba(255,10,60,${(1-k/150)*.35})`;x.beginPath();x.moveTo(p.x,p.y);x.lineTo(m.x,m.y);x.stroke()}});requestAnimationFrame(f)})()})();

/* extras */
$$('.btn').forEach(b=>{b.addEventListener('pointermove',e=>{const r=b.getBoundingClientRect();b.style.transform=`translate(${(e.clientX-r.left-r.width/2)*.18}px,${(e.clientY-r.top-r.height/2)*.3}px)`});b.addEventListener('pointerleave',()=>b.style.transform='')});
const tl=$('#tl'),pg=()=>{const r=tl.getBoundingClientRect();tl.style.setProperty('--p',Math.max(0,Math.min(1,(innerHeight*.65-r.top)/r.height))*100+'%')};addEventListener('scroll',pg,{passive:true});pg();
$('#rg').addEventListener('click',e=>{const t=e.target.closest('.th');if(!t)return;$('#lbi').src=t.querySelector('img').src;lb.classList.add('on');document.body.style.overflow='hidden'});
const ld=$('#ld');let seen;try{seen=sessionStorage.getItem('ld');sessionStorage.setItem('ld','1')}catch(e){}
if(seen)ld.remove();else setTimeout(()=>{ld.classList.add('x');setTimeout(()=>ld.remove(),900);scr($('#hName'),D.name)},1800);
});
