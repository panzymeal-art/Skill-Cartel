document.addEventListener('DOMContentLoaded',()=>{
  const y=document.getElementById('year');
  if(y)y.textContent=new Date().getFullYear();
  const b=document.getElementById('menuToggle'),n=document.getElementById('mainNav');
  if(b&&n)b.addEventListener('click',()=>n.classList.toggle('open'));

  // Clearly labelled illustrative review examples — never presented as real customer feedback.
  const reviewMarkup = `
    <div class="sc-review-heading">
      <div><div class="sc-review-kicker">ILLUSTRATIVE EXAMPLES · NOT CUSTOMER TESTIMONIALS</div>
      <h2>What a clearer next move could look like.</h2>
      <p>These sample scenarios demonstrate the kind of progress Skill Cartel is designed to support. They are fictional examples, not statements from actual customers or members.</p></div>
      <span class="sc-review-mark" aria-hidden="true">✦</span>
    </div>
    <div class="sc-review-grid">
      <article class="sc-review-card"><div class="sc-review-top"><span class="sc-review-stars" aria-label="Decorative sample stars">★★★★★</span><span class="sc-review-tag">SAMPLE SCENARIO</span></div><h3>From scattered skills to a direction</h3><blockquote>“I had a few skills but wasn't sure how to turn them into an offer. A structured discovery process helped me see a practical direction to explore.”</blockquote><div class="sc-review-person"><span class="sc-review-avatar">01</span><span><strong>Illustrative beginner</strong><small>Skill discovery journey</small></span></div></article>
      <article class="sc-review-card"><div class="sc-review-top"><span class="sc-review-stars" aria-label="Decorative sample stars">★★★★★</span><span class="sc-review-tag">SAMPLE SCENARIO</span></div><h3>Making an idea more useful</h3><blockquote>“Breaking a broad idea into an audience, a problem and a simple product outline made the next steps feel more manageable.”</blockquote><div class="sc-review-person"><span class="sc-review-avatar">02</span><span><strong>Illustrative creator</strong><small>Digital product planning</small></span></div></article>
      <article class="sc-review-card"><div class="sc-review-top"><span class="sc-review-stars" aria-label="Decorative sample stars">★★★★★</span><span class="sc-review-tag">SAMPLE SCENARIO</span></div><h3>A more focused content plan</h3><blockquote>“Having content ideas connected to a clear offer helped me think beyond posting randomly and focus on serving a specific audience.”</blockquote><div class="sc-review-person"><span class="sc-review-avatar">03</span><span><strong>Illustrative business builder</strong><small>Marketing strategy journey</small></span></div></article>
    </div>
    <p class="sc-review-disclaimer">Transparency note: These are fictional sample scenarios created for website design purposes. They are not verified reviews, endorsements, customer stories or ratings. Genuine feedback will replace these examples when available and published with permission.</p>`;
  const style = document.createElement('style');
  style.textContent = `
    .sc-review-universal{position:relative;isolation:isolate;overflow:hidden;margin:64px auto 20px;padding:clamp(24px,4vw,42px);border:1px solid rgba(216,180,105,.28);border-radius:26px;background:radial-gradient(ellipse at 100% 0%,rgba(155,134,255,.16),transparent 40%),radial-gradient(ellipse at 0% 100%,rgba(216,180,105,.10),transparent 45%),linear-gradient(145deg,#171a25,#0e1119 75%);box-shadow:0 24px 70px rgba(0,0,0,.22)}
    .sc-review-heading{display:flex;justify-content:space-between;gap:24px;align-items:flex-start;margin-bottom:26px}
    .sc-review-kicker{font-size:10px;font-weight:800;letter-spacing:1.7px;color:#e4c47f;margin-bottom:12px}
    .sc-review-heading h2{font-size:clamp(25px,3vw,36px);line-height:1.16;letter-spacing:-1px;margin:0 0 12px;color:#f6f3ec}
    .sc-review-heading p{max-width:760px;color:#b8bdca;font-size:14px;line-height:1.75;margin:0}
    .sc-review-mark{font-size:62px;line-height:1;color:#d9b76b;opacity:.65}
    .sc-review-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:15px}
    .sc-review-card{padding:22px;border:1px solid rgba(255,255,255,.11);border-radius:18px;background:linear-gradient(145deg,rgba(255,255,255,.075),rgba(255,255,255,.025));min-width:0}
    .sc-review-top{display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:18px}
    .sc-review-stars{font-size:13px;letter-spacing:2px;color:#d9b76b}
    .sc-review-tag{font-size:8px;letter-spacing:1px;font-weight:800;color:#e5d4a9;border:1px solid rgba(216,180,105,.3);border-radius:20px;padding:5px 8px;white-space:nowrap}
    .sc-review-card h3{font-size:17px;line-height:1.35;color:#f4f1e9;margin:0 0 11px}
    .sc-review-card blockquote{margin:0;color:#c3c6d0;font-size:13px;line-height:1.8}
    .sc-review-person{display:flex;align-items:center;gap:10px;margin-top:20px;padding-top:15px;border-top:1px solid rgba(255,255,255,.1)}
    .sc-review-avatar{width:34px;height:34px;display:grid;place-items:center;border-radius:50%;background:linear-gradient(135deg,#d9b76b,#8c6a35);color:#14120e;font-size:11px;font-weight:900}
    .sc-review-person strong,.sc-review-person small{display:block}
    .sc-review-person strong{font-size:11px;color:#f0d58e}
    .sc-review-person small{font-size:10px;color:#9da3b2;margin-top:2px}
    .sc-review-disclaimer{margin:22px 0 0;padding:13px 15px;border:1px solid rgba(216,180,105,.18);border-radius:12px;background:rgba(216,180,105,.055);color:#c9c1ae;font-size:11px;line-height:1.7}
    @media(max-width:800px){.sc-review-grid{grid-template-columns:1fr}.sc-review-mark{font-size:44px}}
    @media(max-width:520px){.sc-review-heading{gap:8px}.sc-review-mark{display:none}.sc-review-card{padding:19px}}
  `;
  document.head.appendChild(style);
  const existing=document.querySelector('.review-section');
  const target=existing || document.querySelector('main');
  if(target){
    if(existing){existing.classList.add('sc-review-universal');existing.innerHTML=reviewMarkup;}
    else {const section=document.createElement('section');section.className='sc-review-universal';section.setAttribute('aria-label','Illustrative review examples');section.innerHTML=reviewMarkup;target.appendChild(section);}
  }
});