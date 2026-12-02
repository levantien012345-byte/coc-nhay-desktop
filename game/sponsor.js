/* Direct-sponsorship slot + contact popup. Decorative bank sign is drawn in the game. */
(function(){
  const tr = (k, v) => window.t ? window.t(k, v) : k;
  function $(id){ return document.getElementById(id); }
  function cfg(){ return window.SPONSOR || {}; }
  function contact(){ return (cfg().contact || window.SPONSOR_CONTACT || {}); }
  function hasVal(s){ return !!(s && String(s).trim()); }
  function telHref(phone){
    const d = String(phone).replace(/\s+/g, '');
    if (d.startsWith('+')) return 'tel:' + d;
    if (d.startsWith('0')) return 'tel:+84' + d.slice(1);
    return 'tel:' + d;
  }
  function prettyPhone(phone){
    const d = String(phone).replace(/\s+/g, '');
    if (/^0\d{9}$/.test(d)) return d.replace(/(\d{3})(\d{3})(\d{4})/, '$1 $2 $3') + '  (+84 ' + d.slice(1,4) + ' ' + d.slice(4,7) + ' ' + d.slice(7) + ')';
    return d;
  }
  function houseText(){
    const C = cfg(), lang = (window.getLang && window.getLang()) || 'en';
    const custom = lang === 'vi' ? C.textVi : C.textEn;
    if (hasVal(custom)) return custom;
    return tr('sponsorHouse');
  }
  function paintSlot(el){
    if (!el) return;
    const C = cfg();
    const kicker = el.querySelector('.sponsorKicker');
    const msg = el.querySelector('.sponsorMsg');
    const img = el.querySelector('.sponsorImg');
    if (kicker) kicker.textContent = tr('adLabel');
    if (msg) msg.textContent = houseText();
    if (img){
      if (hasVal(C.image)){ img.src = C.image; img.classList.remove('hidden'); }
      else { img.removeAttribute('src'); img.classList.add('hidden'); }
    }
  }
  function paintContact(){
    const box = $('sponsorContact');
    if (!box) return;
    const c = contact();
    const parts = [];
    if (hasVal(c.email)){
      const e = c.email.trim();
      parts.push('<a href="mailto:' + e + '">✉️ ' + e + '</a>');
    }
    if (hasVal(c.phone)){
      const p = c.phone.trim();
      parts.push('<a href="' + telHref(p) + '">📞 ' + prettyPhone(p) + '</a>');
    }
    if (hasVal(c.zalo)){
      const z = String(c.zalo).replace(/\s+/g, '');
      parts.push('<a href="https://zalo.me/' + z + '" target="_blank" rel="noopener">💬 Zalo ' + z + '</a>');
    }
    box.innerHTML = parts.join('');
    box.classList.toggle('hidden', parts.length === 0);
  }
  function openPop(e){
    if (e){ e.preventDefault(); e.stopPropagation(); }
    const C = cfg();
    if (hasVal(C.href)){
      try { window.open(C.href, '_blank', 'noopener'); } catch(err){ location.href = C.href; }
      return;
    }
    const title = $('sponsorPopTitle');
    const body = $('sponsorPopBody');
    if (title) title.textContent = tr('sponsorPopTitle');
    if (body) body.textContent = houseText();
    paintContact();
    const pop = $('sponsorPop');
    if (pop) pop.classList.remove('hidden');
  }
  function closePop(e){
    if (e){ e.preventDefault(); e.stopPropagation(); }
    const pop = $('sponsorPop');
    if (pop) pop.classList.add('hidden');
  }
  function paint(){
    paintSlot($('sponsorSlotStart'));
    paintSlot($('sponsorSlotOver'));
    const k = $('sponsorPopKicker');
    if (k) k.textContent = tr('adLabel');
  }
  // ignore taps on the slot right after a card (game over / start) appears: the player is often still tapping the game
  let shownAt = 0;
  function watchCards(){ ['over', 'start'].forEach(function(id){ const o = $(id); if (!o || !window.MutationObserver) return; new MutationObserver(function(){ if (!o.classList.contains('hidden')) shownAt = Date.now(); }).observe(o, { attributes: true, attributeFilter: ['class'] }); }); }
  function bind(el){
    if (!el || el._sponsorBound) return;
    el._sponsorBound = true;
    if (window.cocOnTap) window.cocOnTap(el, function(){ if (Date.now() - shownAt < 800) return; openPop(); }); else el.addEventListener('click', openPop);
  }
  function boot(){
    watchCards();
    bind($('sponsorSlotStart'));
    // v49: the game-over billboard is display-only (no tap handler); only the start-screen slot opens the contact popup
    const close = $('sponsorCloseBtn');
    if (close){ if (window.cocOnTap) window.cocOnTap(close, function(){ closePop(); }); else close.addEventListener('click', closePop); }
    const pop = $('sponsorPop');
    if (pop) pop.addEventListener('click', function(e){ if (e.target === pop) closePop(e); });
    paint();
  }
  window.paintSponsor = paint;
  window.openSponsor = openPop;
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
