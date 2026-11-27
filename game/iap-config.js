/* ==========================================================================
   Cóc Nhảy — In-app purchase product IDs
   Create these exact product IDs in:
     Google Play Console  → Monetize → In-app products
     App Store Connect    → Features → In-App Purchases
   Then the app will pick up the store’s localized price automatically.

   Products Tiến must create:
   1) com.tien.cocnhay.revive2
      Type: CONSUMABLE (Play: "Managed product" / consumable; App Store: Consumable)
      Name: Gói 2 lần hồi sinh
      Price: 10.000 VND  (Play Console default 10.000 VND;
             App Store Vietnam: closest tier to 10.000đ)
   2) com.tien.cocnhay.immortal
      Type: NON-CONSUMABLE (Play: unmanaged/one-time, not consumable;
             App Store: Non-Consumable)
      Name: Mua đứt – bất tử
      Effect: non-consumable "buy the whole game" pack — unlimited
             revive-at-current-level on the game-over screen, and a
             1–50 level select on the solo main menu.
      Price: 500.000 VND  (set in the store consoles; this is only the
             intended price — the store listing is authoritative)

   Legacy (keep working, do not list in the shop):
   3) com.tien.cocnhay.coins10  — old consumable "Gói 10 xu".
      Leftover xu on the device are converted 1:1 into stored revives.
      If this product is purchased again, it grants 10 stored revives.

   Stored revive count and the Bất tử flag are saved only on the device
   (localStorage). Consumable packs are NOT restored; Bất tử is restored
   via "Khôi phục mua hàng" with the same store account.
   ========================================================================== */
window.IAP_CONFIG = {
  revive2: {
    id: 'com.tien.cocnhay.revive2',
    type: 'consumable',
    revives: 2,
    name: 'Gói 2 lần hồi sinh',
    fallbackPrice: '10.000đ'
  },
  immortal: {
    id: 'com.tien.cocnhay.immortal',
    type: 'non_consumable',
    name: 'Mua đứt – bất tử',
    fallbackPrice: '500.000đ'
  },
  coins10: {
    id: 'com.tien.cocnhay.coins10',
    type: 'consumable',
    revives: 10,
    name: 'Gói 10 xu (cũ)',
    fallbackPrice: '10.000đ',
    legacy: true
  }
};
