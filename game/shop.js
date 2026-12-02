/* Cóc Nhảy shop: stored revives + Bất tử IAP (hồi sinh màn + chọn màn). No-op / hidden on plain web.
   Test: ?immortal=1 (or #immortal=1) pretends the pack is owned; ?immortal=0 forces it off. */
(function(){
  const isNative = !!(window.Capacitor && typeof window.Capacitor.isNativePlatform === 'function' && window.Capacitor.isNativePlatform());
  const tr = (k, v) => window.t ? window.t(k, v) : k;
  const KEY_C = 'cocNhay_coins', KEY_R = 'cocNhay_revives', KEY_I = 'cocNhay_immortal';
  let coins = 0, revives = 0, immortal = false, IAP = null, prices = {};
  let productsReady = false, productsPromise = null;

  function testImmortal(){
    if (isNative) return null;   // test hook is web-only: never lets a store build skip the purchase
    try {
      const q = new URLSearchParams(location.search);
      const h = (location.hash.match(/immortal=([01])/) || [])[1];
      const v = q.get('immortal') || h;
      if (v === '1') return true;
      if (v === '0') return false;
    } catch(e){}
    return null;
  }
  function isImmortal(){
    const t = testImmortal();
    if (t === true) return true;
    if (t === false) return false;
    return immortal;
  }
  function load(){
    try {
      coins = Math.max(0, parseInt(localStorage.getItem(KEY_C) || '0', 10) || 0);
      revives = Math.max(0, parseInt(localStorage.getItem(KEY_R) || '0', 10) || 0);
      immortal = localStorage.getItem(KEY_I) === '1';
      if (coins > 0){ revives += coins; coins = 0; save(); }
    } catch(e){}
  }
  function save(){
    try {
      localStorage.setItem(KEY_C, '0');
      localStorage.setItem(KEY_R, String(revives));
      localStorage.setItem(KEY_I, immortal ? '1' : '0');
    } catch(e){}
  }
  function $(id){ return document.getElementById(id); }
  function label(){ return tr('revivesCount', { n: revives }); }
  function paint(){
    const owned = isImmortal();
    const C = window.IAP_CONFIG || {};
    ['coinHud','shopCoins','startCoins'].forEach(id => { const el = $(id); if (el) el.textContent = label(); });
    const rb = $('buyReviveBtn');
    if (rb && C.revive2) rb.textContent = tr('productRevive2') + ' — ' + (prices[C.revive2.id] || C.revive2.fallbackPrice);
    const ib = $('buyImmortalBtn');
    if (ib){
      ib.disabled = owned;
      const price = (C.immortal && (prices[C.immortal.id] || C.immortal.fallbackPrice)) || '';
      ib.textContent = owned ? tr('immortalOwned') : (tr('productImmortal') + (price ? ' — ' + price : ''));
    }
    const st = $('immortalTag'); if (st) st.classList.toggle('hidden', !owned);
    const cb = $('coinBtn');
    if (cb) cb.textContent = tr('useRevive', { n: revives });
    if (window.paintLevelSelect) window.paintLevelSelect();
    if (window.cocAds && window.cocAds.paintReviveBtns) window.cocAds.paintReviveBtns();
  }
  function showAppOnly(){ document.querySelectorAll('.appOnly').forEach(el => el.classList.remove('hidden')); }

  async function loadProducts(){
    const C = window.IAP_CONFIG || {};
    const TYPE = window.__CocIAP && window.__CocIAP.PURCHASE_TYPE;
    const ids = [C.revive2 && C.revive2.id, C.immortal && C.immortal.id, C.coins10 && C.coins10.id].filter(Boolean);
    if (!IAP || !ids.length) return;
    const r = await IAP.getProducts({ productIdentifiers: ids, productType: TYPE && TYPE.INAPP });
    (r.products || []).forEach(p => { prices[p.productIdentifier || p.identifier] = p.priceString || p.localizedPrice || p.price || ''; });
    productsReady = !!(r.products && r.products.length);
  }
  async function ensureProducts(){
    if (productsReady) return;
    if (productsPromise){ try { await productsPromise; } catch(e){} }
    if (!productsReady){
      try { await loadProducts(); } catch(e){}
    }
  }
  async function init(){
    load(); paint();
    if (!isNative) return;
    showAppOnly();
    try {
      if (!window.__CocIAP){
        await new Promise((res, rej) => { const s = document.createElement('script'); s.src = 'iap-native.js'; s.onload = res; s.onerror = rej; document.head.appendChild(s); });
      }
      IAP = window.__CocIAP && window.__CocIAP.NativePurchases;
      const C = window.IAP_CONFIG || {};
      productsPromise = loadProducts();
      try { await productsPromise; } catch(e){ productsPromise = null; }
      const rb = $('buyReviveBtn'); if (rb && C.revive2) rb.textContent = tr('productRevive2') + ' — ' + (prices[C.revive2.id] || C.revive2.fallbackPrice);
      // immortal button label is set in paint()
      await restore(true);
    } catch(e){}
    paint();
  }
  async function buy(kind){
    const C = window.IAP_CONFIG || {};
    const item = C[kind]; if (!item) return;
    if (!isNative || !IAP){ if (window.toast) window.toast(tr('buyAppOnly')); return; }
    await ensureProducts();
    try {
      const TYPE = window.__CocIAP.PURCHASE_TYPE;
      const tx = await IAP.purchaseProduct({ productIdentifier: item.id, productType: TYPE && TYPE.INAPP, isConsumable: item.type === 'consumable' });
      if (item.type === 'consumable'){
        if (tx && tx.purchaseToken && IAP.consumePurchase){ try { await IAP.consumePurchase({ purchaseToken: tx.purchaseToken }); } catch(e){} }
        const n = item.revives || item.coins || 0;
        revives += n; save(); paint();
        if (window.toast) window.toast(tr('addedRevives', { n: n }));
      } else {
        immortal = true; save(); paint(); if (window.toast) window.toast(tr('unlockedImmortal'));
      }
    } catch(e){
      const msg = String((e && (e.message || e)) || '');
      if (/cancel|user.?cancel|cancelled/i.test(msg)) return;
      if (window.toast) window.toast(tr('buyFail'));
    }
  }
  async function restore(silent){
    if (!isNative || !IAP){ if (!silent && window.toast) window.toast(tr('restoreAppOnly')); return; }
    try {
      // restorePurchases() = AppStore.sync() on iOS (asks for Apple ID password): only when the player taps the button, not silently at launch
      if (!silent && IAP.restorePurchases) await IAP.restorePurchases();
      const C = window.IAP_CONFIG || {}, TYPE = window.__CocIAP.PURCHASE_TYPE;
      const r = await IAP.getPurchases({ productType: TYPE && TYPE.INAPP });
      const list = (r && r.purchases) || [];
      let changed = false;
      if (C.immortal && list.some(t => (t.productIdentifier || t.productId) === C.immortal.id)){
        if (!immortal){ immortal = true; changed = true; }
      }
      // leftover unconsumed coins10 → revives (do not consume twice if already converted; consumables should be consumed at purchase)
      if (changed) save();
      paint();
      if (!silent){
        if (isImmortal() && window.toast) window.toast(tr('restoredImmortal'));
        else if (window.toast) window.toast(tr('noImmortalFound'));
      }
    } catch(e){ if (!silent && window.toast) window.toast(tr('restoreFail')); }
  }

  window.cocShop = {
    isNative(){ return isNative; },
    coins(){ return revives; },
    revives(){ return revives; },
    immortal(){ return isImmortal(); },
    spend(n){ n = n || 1; if (revives < n) return false; revives -= n; save(); paint(); return true; },
    paint, buy, restore,
    open(){ if (window.showOnly) window.showOnly('shop'); paint(); if (isNative && IAP && !productsReady) ensureProducts().then(paint); },
    close(){ if (window.showOnly) window.showOnly('start'); }
  };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
