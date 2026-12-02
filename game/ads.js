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
  let Share = null, initPromise = null, adEventsHooked = false, adShowed = false, adShowFailed = false;
  const adLog = [];
  window.__cocAdsLog = adLog;

  function detectPlat(){
    try {
      if (window.Capacitor && typeof window.Capacitor.getPlatform === 'function'){
        return window.Capacitor.getPlatform() || 'android';
      }
    } catch(e){}
    return 'android';
  }
  plat = detectPlat();

  function logAd(){
    const parts = ['[cocAds]'];
    for (let i = 0; i < arguments.length; i++){
      const v = arguments[i];
      try { parts.push(typeof v === 'string' ? v : (v && v.message) ? v.message : JSON.stringify(v)); }
      catch(e){ parts.push(String(v)); }
    }
    const msg = parts.join(' ');
    try { console.log(msg); } catch(e){}
    adLog.push({ t: Date.now(), msg: msg });
    if (adLog.length > 40) adLog.shift();
  }
  function useTestIds(){
    const C = window.ADS_CONFIG || {};
    return C.USE_TEST_IDS === true;
  }
  function timeout(ms, label){
    return new Promise(function(_, rej){ setTimeout(function(){ rej(new Error(label || 'timeout')); }, ms); });
  }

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
    plat = detectPlat();
    const ios = plat === 'ios';
    const real = ios ? C.iosReal : C.androidReal;
    const test = ios ? C.ios : C.android;
    const hasReal = !!(real && real.rewarded && real.appId && String(real.appId).indexOf('3940256099942544') < 0);
    if (useTestIds() || !hasReal) return test || {};
    return real || {};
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

  function hookAdEvents(){
    if (adEventsHooked || !AdMob || typeof AdMob.addListener !== 'function') return;
    adEventsHooked = true;
    const on = function(name, fn){ try { AdMob.addListener(name, fn); } catch(e){ logAd('listen fail', name, e); } };
    on('onRewardedVideoAdLoaded', function(){ logAd('event loaded'); });
    on('onRewardedVideoAdFailedToLoad', function(e){ logAd('event failedToLoad', e); });
    on('onRewardedVideoAdShowed', function(){ adShowed = true; logAd('event showed'); });
    on('onRewardedVideoAdFailedToShow', function(e){ adShowFailed = true; logAd('event failedToShow', e); });
    on('onRewardedVideoAdReward', function(e){ logAd('event reward', e); });
    on('onRewardedVideoAdDismissed', function(){ logAd('event dismissed'); });
  }
  async function init(){
    paintReviveBtns();
    if (!isNative){ return; }
    try {
      plat = detectPlat();
      logAd('init start plat=', plat);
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
        hookAdEvents();
        await consentAndATT();
        await AdMob.initialize({ initializeForTesting: useTestIds() });
        ready = true;
        logAd('init ready, units=', cfg());
        preloadInterstitial(); preloadRewarded();
      } else {
        logAd('init: no AdMob plugin');
      }
    } catch (e) { ready = false; logAd('init failed', e); }
    paintReviveBtns();
  }
  function startInit(){
    if (!initPromise) initPromise = init();
    return initPromise;
  }
  function preloadInterstitial(){ if (!ready) return; const id = cfg().interstitial; AdMob.prepareInterstitial({ adId: id, isTesting: useTestIds() }).catch((e) => { logAd('preload interstitial fail', e); }); }
  function preloadRewarded(){ if (!ready) return; const id = cfg().rewarded; AdMob.prepareRewardVideoAd({ adId: id, isTesting: useTestIds() }).catch((e) => { logAd('preload rewarded fail', e); }); }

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
      /* Returns true if the player earned the reward by watching an ad,
         'fallback' if the ad failed to load/show (grant the reward anyway),
         or false if the player dismissed the ad without earning it. */
      if (!isNative) return false;
      if (adsLeft() <= 0){ if (window.toast) window.toast(tr('adsOutToast')); paintReviveBtns(); return false; }
      const LOAD_MS = 8000, SHOW_MS = 5000;
      const grantFallback = function(reason){
        logAd('fallback grant:', reason);
        incAd();
        paintReviveBtns();
        return 'fallback';
      };
      try {
        await Promise.race([startInit(), timeout(LOAD_MS, 'init-timeout')]);
      } catch(e){ logAd('init wait', e); }
      plat = detectPlat();
      if (!ready || !AdMob){
        return grantFallback(!AdMob ? 'no-plugin' : 'not-ready');
      }
      const units = cfg();
      logAd('showRewarded plat=', plat, 'rewarded=', units.rewarded, 'testing=', useTestIds());
      adShowed = false;
      adShowFailed = false;
      try {
        await Promise.race([
          AdMob.prepareRewardVideoAd({ adId: units.rewarded, isTesting: useTestIds() }),
          timeout(LOAD_MS, 'prepare-timeout')
        ]);
        logAd('rewarded prepared');
      } catch(e){
        preloadRewarded();
        return grantFallback('prepare:' + (e && e.message || e));
      }
      try {
        const showP = AdMob.showRewardVideoAd();
        if (adEventsHooked){
          const start = Date.now();
          while (!adShowed && !adShowFailed && (Date.now() - start) < SHOW_MS){
            await new Promise(function(r){ setTimeout(r, 200); });
          }
          if (!adShowed){
            /* Don't wait forever on a blank screen; grant if the ad never appeared. */
            logAd('ad did not appear in', SHOW_MS, 'ms; failed=', adShowFailed);
            preloadRewarded();
            return grantFallback(adShowFailed ? 'failed-to-show' : 'no-show-event');
          }
        }
        const r = await showP;
        preloadRewarded();
        if (r){ incAd(); paintReviveBtns(); logAd('reward from ad', r); return true; }
        logAd('ad dismissed without reward');
        return false;
      } catch(e){
        preloadRewarded();
        return grantFallback('show:' + (e && e.message || e));
      }
    }
  };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', startInit); else startInit();
})();
