document.addEventListener('DOMContentLoaded',()=>{
  const y=document.getElementById('year');
  if(y)y.textContent=new Date().getFullYear();
  const b=document.getElementById('menuToggle'),n=document.getElementById('mainNav');
  if(b&&n)b.addEventListener('click',()=>n.classList.toggle('open'));

  // A transparent product-and-community showcase, not fabricated customer feedback.
  const showcase = [
    {eyebrow:'01 / DISCOVER',title:'Find a direction in what you already know.',body:'Explore your skills, experience and interests, then identify practical opportunities worth researching.',points:['Guided skill discovery','Opportunity evaluation','Clear next steps']},
    {eyebrow:'02 / CREATE',title:'Turn useful knowledge into a digital product.',body:'Plan structured resources such as guides, workbooks, templates and learning materials around a real audience need.',points:['Product outlines','Descriptions and sales pages','Offer development']},
    {eyebrow:'03 / GROW',title:'Build a more focused route to market.',body:'Develop content ideas, marketing plans and customer conversations that connect your offer with the people it is designed to help.',points:['Faceless and personal-brand content','Social media strategy','Sales scripts and communication']}
  ];
  const style=document.createElement('style');
  style.textContent=`
    .sc-community-showcase{position:relative;isolation:isolate;overflow:hidden;margin:64px auto 20px;padding:clamp(25px,4vw,46px);border:1px solid rgba(216,180,105,.3);border-radius:28px;background:radial-gradient(ellipse at 100% 0%,rgba(155,134,255,.17),transparent 42%),radial-gradient(ellipse at 0% 100%,rgba(216,180,105,.11),transparent 45%),linear-gradient(145deg,#171a25,#0e1119 75%);box-shadow:0 24px 70px rgba(0,0,0,.24)}
    .sc-community-head{display:flex;justify-content:space-between;gap:22px;align-items:flex-end;margin-bottom:26px}
    .sc-community-kicker{font-size:10px;font-weight:800;letter-spacing:1.8px;color:#e4c47f;margin-bottom:12px}
    .sc-community-head h2{font:600 clamp(27px,3.4vw,40px)/1.12 'Space Grotesk',sans-serif;letter-spacing:-1.3px;margin:0 0 12px;color:#f6f3ec}
    .sc-community-head p{max-width:760px;color:#b8bdca;font-size:14px;line-height:1.75;margin:0}
    .sc-community-count{flex:0 0 auto;color:#e6ca8d;font:600 12px 'Space Grotesk';border:1px solid #d9b76b55;border-radius:99px;padding:9px 13px}
    .sc-feature-slide{min-height:225px;padding:clamp(22px,3vw,34px);border:1px solid rgba(255,255,255,.13);border-radius:21px;background:linear-gradient(125deg,rgba(255,255,255,.075),rgba(255,255,255,.018));display:grid;grid-template-columns:1.2fr .8fr;gap:25px;align-items:center;animation:sc-feature-in .55s ease both}
    .sc-feature-eyebrow{font-size:10px;letter-spacing:1.7px;font-weight:800;color:#7be4d0}
    .sc-feature-slide h3{font:600 clamp(23px,3vw,34px)/1.2 'Space Grotesk';letter-spacing:-.8px;color:#f5f1e8;margin:13px 0}
    .sc-feature-slide p{color:#b8bdca;font-size:14px;line-height:1.8;margin:0;max-width:650px}
    .sc-feature-points{list-style:none;padding:0;margin:0;display:grid;gap:11px}
    .sc-feature-points li{padding:12px 14px;border:1px solid #ffffff13;border-radius:12px;background:#ffffff06;color:#e6e2d9;font-size:12px}
    .sc-feature-points li:before{content:'✦';color:#e0bd70;margin-right:10px}
    .sc-feature-controls{display:flex;align-items:center;justify-content:space-between;gap:15px;margin-top:20px}
    .sc-feature-dots{display:flex;gap:8px}
    .sc-feature-dot{width:8px;height:8px;border:0;border-radius:99px;padding:0;background:#656879;transition:width .25s,background .25s}
    .sc-feature-dot[aria-current="true"]{width:26px;background:#e0bd70}
    .sc-feature-status{color:#9299aa;font-size:11px}
    .sc-feature-note{margin:18px 0 0;color:#9da3b2;font-size:11px;line-height:1.7}
    @keyframes sc-feature-in{from{opacity:.35;transform:translateY(7px)}to{opacity:1;transform:translateY(0)}}
    @media(max-width:700px){.sc-community-head{display:block}.sc-community-count{display:inline-flex;margin-top:16px}.sc-feature-slide{grid-template-columns:1fr;gap:20px;min-height:0}.sc-feature-points{grid-template-columns:1fr}}
    @media(prefers-reduced-motion:reduce){.sc-feature-slide{animation:none}}
  `;
  document.head.appendChild(style);
  const section=document.createElement('section');
  section.className='sc-community-showcase';
  section.setAttribute('aria-label','Skill Cartel platform and community highlights');
  section.innerHTML=`
    <div class="sc-community-head"><div><div class="sc-community-kicker">THE SKILL CARTEL EXPERIENCE</div><h2>Build with clarity. Grow with purpose.</h2><p>Explore the tools, guidance and learning areas available through Skill Cartel. As our member community grows, this space can also feature genuine customer stories shared with permission.</p></div><span class="sc-community-count">A COMMUNITY IN PROGRESS</span></div>
    <div class="sc-feature-stage" aria-live="polite"></div>
    <div class="sc-feature-controls"><div class="sc-feature-dots" aria-label="Choose a highlight"></div><span class="sc-feature-status">Highlights rotate every 4 seconds</span></div>
    <p class="sc-feature-note">This section describes Skill Cartel's platform capabilities. It does not contain customer testimonials, endorsements, ratings or invented member experiences.</p>`;
  const target=document.querySelector('main');
  if(target){
    const existing=document.querySelector('.review-section,.sc-review-universal');
    if(existing)existing.replaceWith(section);else target.appendChild(section);
    const stage=section.querySelector('.sc-feature-stage'),dots=section.querySelector('.sc-feature-dots');
    let current=0,timer=null;
    function render(index){
      current=(index+showcase.length)%showcase.length;
      const item=showcase[current];
      stage.innerHTML=`<article class="sc-feature-slide"><div><div class="sc-feature-eyebrow">${item.eyebrow}</div><h3>${item.title}</h3><p>${item.body}</p></div><ul class="sc-feature-points">${item.points.map(point=>'<li>'+point+'</li>').join('')}</ul></article>`;
      [...dots.children].forEach((dot,i)=>dot.setAttribute('aria-current',i===current?'true':'false'));
    }
    showcase.forEach((item,i)=>{
      const dot=document.createElement('button');dot.type='button';dot.className='sc-feature-dot';dot.setAttribute('aria-label','Show highlight '+(i+1));dot.addEventListener('click',()=>{render(i);restart();});dots.appendChild(dot);
    });
    function restart(){if(timer)clearInterval(timer);if(!window.matchMedia('(prefers-reduced-motion: reduce)').matches)timer=setInterval(()=>render(current+1),4000);}
    render(0);restart();
    section.addEventListener('mouseenter',()=>{if(timer)clearInterval(timer);});
    section.addEventListener('mouseleave',restart);
    section.addEventListener('focusin',()=>{if(timer)clearInterval(timer);});
    section.addEventListener('focusout',restart);
  }
});