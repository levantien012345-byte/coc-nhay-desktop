/* ==========================================================================
   Cóc Nhảy — AdMob IDs
   Right now this file uses Google's official TEST IDs so ads never charge
   anyone during development. When Tiến has a real AdMob account, paste the
   real IDs into androidReal / iosReal below, set USE_TEST_IDS to false, then
   ALSO put the same real App ID into:
     android/app/src/main/AndroidManifest.xml  (APPLICATION_ID)
     ios/App/App/Info.plist                    (GADApplicationIdentifier)
   Docs: https://developers.google.com/admob/android/test-ads
         https://developers.google.com/admob/ios/test-ads
   ========================================================================== */
window.ADS_CONFIG = {
  USE_TEST_IDS: false, // <-- set to false after pasting real IDs below
  // Official Google test App IDs and ad unit IDs (do not use in production):
  android: {
    appId: 'ca-app-pub-3940256099942544~3347511713',
    interstitial: 'ca-app-pub-3940256099942544/1033173712',
    rewarded: 'ca-app-pub-3940256099942544/5224354917'
  },
  ios: {
    appId: 'ca-app-pub-3940256099942544~1458002511',
    interstitial: 'ca-app-pub-3940256099942544/4411468910',
    rewarded: 'ca-app-pub-3940256099942544/1712485313'
  },
  // REAL IDs — paste from AdMob console, then set USE_TEST_IDS to false:
  androidReal: {
    appId: 'ca-app-pub-8536017937609591~3695354262',
    interstitial: 'ca-app-pub-8536017937609591/6600592898',
    rewarded: 'ca-app-pub-8536017937609591/3974429558'
  },
  iosReal: {
    appId: 'ca-app-pub-8536017937609591~2852919574',
    interstitial: 'ca-app-pub-8536017937609591/1771451397',
    rewarded: 'ca-app-pub-8536017937609591/4944856756'
  }
};
