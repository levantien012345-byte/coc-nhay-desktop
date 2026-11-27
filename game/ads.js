/* Cóc Nhảy ads: interstitial every 3 deaths + rewarded revive (daily cap).
   On plain web (no Capacitor) ads/IAP buttons stay hidden; share-to-revive may show (3/day). */
(function(){
  const tr = (k, v) => window.t ? window.t(k, v) : k;
  const isNative = !!(window.Capacitor && typeof window.Capacitor.isNativePlatform === 'function' && window.Capacitor.isNativePlatform());
  window.__cocAdsNative = isNative;
  /* Daily cap for user-initiated rewarded revives: 3 per calendar day (Asia/Saigon). */
  const AD_MAX = 3, KEY_AD = 'cocNhay_adDay';
  /* Web-only share-to-revive: 3 per local calendar day. Hidden in the store apps. */
  const SHARE_MAX = 3, KEY_SHARE = 'cocNhay_shareDay';
  let ready = false, deathN = 0, lastSafePad = null, AdMob = null, plat = 'android';
  let Share = null;

  function $(id){ return document.getElementById(id); }
  function vnDate(){
    try { return new Date().toLocaleDateString('en-CA', { timeZone: 'Asia/Saigon' }); }
    catch(e){ const d = new Date(Date.now() + 7*3600*1000); return d.toISOString().slice(0, 10); }
  }
  function adState(){
    let date = '1970-01-01', n = 0;
    try { const o = JSON.parse(localStorage.getItem(KEY_AD) || '{}'); date = o.date || date; n = o.n | 0; } catch(e){}
    const today = vnDate();
    if (date !== today){ date = today; n = 0; }
    return { date, n };
  }
  function adsLeft(){ return Math.max(0, AD_MAX - adState().n); }
  function incAd(){
    const s = adState(); s.n++;
    try { localStorage.setItem(KEY_AD, JSON.stringify(s)); } catch(e){}
  }
  function localDate(){
    try { return new Date().toLocaleDateString('en-CA'); }
    catch(e){
      const d = new Date();
      return d.getFullYear() + '-' + String(d.getMonth()+1).padStart(2,'0') + '-' + String(d.getDate()).padStart(2,'0');
    }
  }
  function shareState(){
    let date = '1970-01-01', n = 0;
    try { const o = JSON.parse(localStorage.getItem(KEY_SHARE) || '{}'); date = o.date || date; n = o.n | 0; } catch(e){}
    const today = localDate();
    if (date !== today){ date = today; n = 0; }
    return { date, n };
  }
  function sharesLeft(){ return Math.max(0, SHARE_MAX - shareState().n); }
  function incShare(){
    const s = shareState(); s.n++;
    try { localStorage.setItem(KEY_SHARE, JSON.stringify(s)); } catch(e){}
  }
  function cfg(){
    const C = window.ADS_CONFIG || {};
    const useTest = C.USE_TEST_IDS !== false;
    const ios = plat === 'ios';
    return useTest ? (ios ? C.ios : C.android) : (ios ? C.iosReal : C.androidReal);
  }
  function canShareWeb(){
    if (isNative) return false;
    return true;   // share sheet and/or clipboard fallback
  }

  function paintReviveBtns(){
    const left = adsLeft();
    const b = $('reviveBtn');
    if (b){
      if (!isNative) b.classList.add('hidden');
      else {
        if (left <= 0){
          b.classList.remove('hidden');
          b.disabled = true;
          b.textContent = tr('adsOutToday', { max: AD_MAX });
        } else {
          b.classList.remove('hidden');
          b.disabled = false;
          b.textContent = tr('watchAdReviveLeft', { n: left, max: AD_MAX });
        }
      }
    }
    const c = $('coinBtn');
    if (c){
      if (!isNative) c.classList.add('hidden');
      else {
        c.classList.remove('hidden');
        const n = window.cocShop ? window.cocShop.revives() : 0;
        c.textContent = tr('useRevive', { n: n });
      }
    }
    const sh = $('shareReviveBtn');
    if (sh){
      // Store apps: no reward for sharing (Apple 3.2.2 / Google incentivised-action policies). Web only.
      const ok = canShareWeb();
      const left = sharesLeft();
      sh.classList.toggle('hidden', !ok);
      if (ok){
        sh.disabled = left <= 0;
        sh.textContent = left <= 0 ? tr('shareOutToday', { max: SHARE_MAX }) : tr('shareReviveLeft', { n: left, max: SHARE_MAX });
      }
    }
  }

  /* Consent (Google UMP: EEA/UK GDPR form) + iOS App Tracking Transparency prompt, before the first ad request.
     Every step is optional: a failure here must never stop ads or the game. */
  async function consentAndATT(){
    try {
      const info = await AdMob.requestConsentInfo({});
      if (info && info.isConsentFormAvailable && info.status === 'REQUIRED') await AdMob.showConsentForm();
    } catch(e){}
    if (plat === 'ios'){
      try {
        await new Promise(r => setTimeout(r, 1200));   // ATT only shows once the app is fully active
        const s = await AdMob.trackingAuthorizationStatus();
        if (s && s.status === 'notDetermined') await AdMob.requestTrackingAuthorization();
      } catch(e){}
    }
  }

  async function init(){
    paintReviveBtns();
    if (!isNative){ return; }
    try {
      plat = (window.Capacitor.getPlatform && window.Capacitor.getPlatform()) || 'android';
      if (!window.__CocAdMob){
        await new Promise((res, rej) => {
          const s = document.createElement('script'); s.src = 'ads-native.js'; s.onload = res; s.onerror = rej; document.head.appendChild(s);
        });
      }
      AdMob = window.__CocAdMob;
      if (!window.__CocShare){
        try {
          await new Promise((res, rej) => {
            const s = document.createElement('script'); s.src = 'share-native.js'; s.onload = res; s.onerror = rej; document.head.appendChild(s);
          });
        } catch(e){}
      }
      Share = window.__CocShare || null;
      if (AdMob){
        await consentAndATT();
        await AdMob.initialize({ initializeForTesting: !!(window.ADS_CONFIG && window.ADS_CONFIG.USE_TEST_IDS !== false) });
        ready = true;
        preloadInterstitial(); preloadRewarded();
      }
    } catch (e) { ready = false; }
    paintReviveBtns();
  }
  function preloadInterstitial(){ if (!ready) return; const id = cfg().interstitial; AdMob.prepareInterstitial({ adId: id, isTesting: !!(window.ADS_CONFIG && window.ADS_CONFIG.USE_TEST_IDS !== false) }).catch(() => {}); }
  function preloadRewarded(){ if (!ready) return; const id = cfg().rewarded; AdMob.prepareRewardVideoAd({ adId: id, isTesting: !!(window.ADS_CONFIG && window.ADS_CONFIG.USE_TEST_IDS !== false) }).catch(() => {}); }

  async function copyLink(text){
    try {
      if (navigator.clipboard && navigator.clipboard.writeText){
        await navigator.clipboard.writeText(text);
        return true;
      }
    } catch(e){}
    try {
      const ta = document.createElement('textarea');
      ta.value = text; ta.setAttribute('readonly',''); ta.style.cssText = 'position:fixed;left:-9999px;top:0';
      document.body.appendChild(ta); ta.select(); ta.setSelectionRange(0, text.length);
      const ok = document.execCommand('copy');
      document.body.removeChild(ta);
      return !!ok;
    } catch(e){ return false; }
  }
  function isShareCancel(e){
    const name = (e && e.name) || '';
    const msg = String((e && (e.message || e)) || '');
    return name === 'AbortError' || /cancel|abort|share.?cancel/i.test(msg);
  }
  async function shareRevive(){
    if (isNative) return false;
    if (sharesLeft() <= 0){ if (window.toast) window.toast(tr('shareOutToast')); paintReviveBtns(); return false; }
    const data = { title: tr('shareTitle'), text: tr('shareText'), url: 'https://tien-coc-nhay.deed.page/', dialogTitle: tr('shareDialog') };
    const payload = (data.text ? data.text + ' ' : '') + data.url;
    let shared = false;
    if (navigator.share && window.isSecureContext !== false){
      try {
        await navigator.share({ title: data.title, text: data.text, url: data.url });
        shared = true;
      } catch(e){
        if (isShareCancel(e)) return false;
        // non-cancel failure: try clipboard; only revive if copy succeeds
      }
    }
    if (!shared){
      const ok = await copyLink(payload);
      if (!ok){ if (window.toast) window.toast(tr('shareFail')); return false; }
    }
    incShare();
    paintReviveBtns();
    if (window.reviveFrog) window.reviveFrog(shared ? tr('shareOk') : tr('shareCopied'));
    return true;
  }

  window.cocAds = {
    isNative(){ return isNative; },
    adMax: AD_MAX, shareMax: SHARE_MAX,
    adsLeft, sharesLeft, paintReviveBtns, shareRevive,
    resetRun(){ lastSafePad = null; paintReviveBtns(); },
    rememberPad(p){ if (p) lastSafePad = p; },
    lastPad(){ return lastSafePad; },
    onGameOver(){
      deathN++;
      paintReviveBtns();
      if (!ready || deathN % 3 !== 0) return;
      AdMob.showInterstitial().then(() => preloadInterstitial()).catch(() => { preloadInterstitial(); });
    },
    async showRewarded(){
      if (!isNative) return false;
      if (adsLeft() <= 0){ if (window.toast) window.toast(tr('adsOutToast')); paintReviveBtns(); return false; }
      if (!ready) return false;
      try {
        const r = await AdMob.showRewardVideoAd();
        preloadRewarded();
        if (r){ incAd(); paintReviveBtns(); }
        return !!r;
      } catch (e) {
        try {
          await AdMob.prepareRewardVideoAd({ adId: cfg().rewarded, isTesting: !!(window.ADS_CONFIG && window.ADS_CONFIG.USE_TEST_IDS !== false) });
          const r = await AdMob.showRewardVideoAd();
          preloadRewarded();
          if (r){ incAd(); paintReviveBtns(); }
          return !!r;
        } catch (e2) { preloadRewarded(); return false; }
      }
    }
  };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
