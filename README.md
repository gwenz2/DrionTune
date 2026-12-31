<div align="center">
  <img src="assets/icon.png" alt="DrionTune Icon" width="88" height="88" />
  <h1>DrionTune</h1>
  <p><strong>Non-root ADB &amp; Shizuku game booster for Android. Stop background apps from stealing RAM and causing frame drops.</strong></p>
  <p>Built for 3 GB to 6 GB Android phones that stutter mid-match when social, shopping, and background services wake up.</p>

  <p>
    <img src="https://img.shields.io/badge/Android-8.0%E2%80%9316-10b981?style=flat-square&logo=android&logoColor=white" alt="Android 8.0–16" />
    <img src="https://img.shields.io/badge/Root-Not%20Required-38bdf8?style=flat-square" alt="No Root Required" />
    <img src="https://img.shields.io/badge/Mode-Direct%20ADB%20%2F%20Shizuku-6366f1?style=flat-square" alt="Direct ADB or Shizuku" />
    <a href="https://github.com/gwenz2/DrionTune/releases/latest/download/DrionTune-v1.3.5.apk">
      <img src="https://img.shields.io/badge/Download-APK%20v1.3.5-0ea5e9?style=flat-square" alt="Download APK v1.3.5" />
    </a>
  </p>

  <p>
    <a href="https://github.com/gwenz2/DrionTune/releases/latest/download/DrionTune-v1.3.5.apk"><strong>Download DrionTune v1.3.5 (APK)</strong></a>
    &nbsp;|&nbsp;
    <a href="https://driontune.com/guide.html"><strong>Setup Guide &amp; Step 3 Fix</strong></a>
    &nbsp;|&nbsp;
    <a href="https://driontune.com/activate.html"><strong>1-Click WebUSB Activator</strong></a>
    &nbsp;|&nbsp;
    <a href="https://driontune.com/patch-notes.html"><strong>Patch Notes</strong></a>
  </p>
</div>

---

## What's New in v1.3.5

- **Free Reset DNS (System Auto):** Resetting Private DNS in the DNS tab is now free and always resets cleanly to Android **System Auto** (`opportunistic`).
- **Clean Promo Expiry Auto-Restore:** Temporary tweaks and Private DNS revert to default when a promo ends (in-app or next launch with shell connected). Debloated apps stay untouched, and **Restore All** remains free.
- **Sui / KernelSU Next / ReZygisk Support:** Initializes `rikka.sui.Sui` and checks binder availability before checking for the standalone Shizuku APK.
- **Anti-Cheat Safe Mode Defaults ON:** New installs start with Anti-Cheat Safe Mode enabled by default to help prevent game anti-cheat force-closes.

## Earlier in v1.3.4

- **Improved Direct ADB & Boosting Flow:** Direct Wireless ADB no longer forces Developer Options back ON after pairing, and turns off Wireless Debugging automatically once the local shell is ready.
- **Verified Hide Developer Options (No Reboot):** Reads back all 3 debug flags and reports honest status if your ROM blocks silent hide.
- **New Year Free Pro Trial Support:** Server-time promo access unlocks Pro features for all users during the New Year event with a slim live countdown banner at the top of the app.
- **Built-in Debug Console:** Open **3 dots → Debug Console → Copy All** to share exact logs for bug reports.
- **Cleaner Setup & Proportional Display Scaling:** Removed duplicate Anti-Cheat Safe Mode switch from setup sheet and kept display scaling strictly proportional.

## Earlier in v1.3.3

- **Freeze Presets (3 Slots):** Save and reuse custom background-app freeze lists in one tap.
- **Disabled & Suspended App Restore:** Dedicated restore view with Samsung Deep Sleep detection and lazy scanning.
- **Per-App Downscale (Beta):** Test per-game render downscaling on Android 12+ (falls back cleanly if ignored by the ROM).
- **Real-Time HUD Overlay:** Floating FPS / Temp / RAM overlay picker with opacity slider and thermal warnings (no Compose overhead).
- **Shader Compile Fallback:** Automatically falls back across `speed-profile` → `speed` → `quicken` when a ROM blocks default ART compilation.

## Earlier in v1.3.x

- **Direct Wireless ADB (Built-In):** Pair inside DrionTune via Android 11+ Wireless Debugging with mDNS auto-discovery and auto-reconnect — no separate Shizuku app required (Shizuku remains supported).
- **1-Click WebUSB Activator:** Activate Android 8–16 over USB from Chrome/Edge or another phone via OTG at [driontune.com/activate.html](https://driontune.com/activate.html).
- **Anti-Cheat Safe Mode:** Optional safe mode that disconnects ADB before launching games and locks risky overlays/display tweaks for competitive titles.
- **Tweak Presets & Speed Fixes:** Parallelized package scans, `ContentResolver` fast paths when `WRITE_SECURE_SETTINGS` is granted, `Battery` / `Turbo` / `Custom` tweak presets, and OPPO pairing fixes.

---

## Screenshots

<table>
  <tr>
    <td align="center"><strong>Live CPU, RAM, ZRAM &amp; 1-Click Fix</strong></td>
    <td align="center"><strong>Real App Freezer &amp; Game Launcher</strong></td>
    <td align="center"><strong>Safe System Debloater</strong></td>
    <td align="center"><strong>Deep System Tweaks</strong></td>
  </tr>
  <tr>
    <td><img src="assets/dashboard.jpg" alt="DrionTune Dashboard" width="220" /></td>
    <td><img src="assets/launcher1.jpg" alt="DrionTune Game Launcher" width="220" /></td>
    <td><img src="assets/debloat.jpg" alt="DrionTune Debloater" width="220" /></td>
    <td><img src="assets/tweaks.jpg" alt="DrionTune Tweaks" width="220" /></td>
  </tr>
</table>

---

## <img src="assets/icons/cpu.svg" width="18" height="18" align="absmiddle" /> Why Other "Lag Fixers" Fail

<p align="center">
  <img src="assets/comparison.svg" alt="Play Store Boosters vs Root Tweaks vs DrionTune" width="100%" />
</p>

Normal Play Store booster apps play an animation and kill tasks that Android restarts seconds later, burning more battery and RAM.

DrionTune uses standard Android system commands via Direct Wireless ADB or Shizuku to **suspend/disable** selected background apps (`0%` CPU, `0 MB` RAM) until you tap **Restore All Apps**, downscale GPU render load via `wm size`, and pre-compile game shaders without root.

---

## <img src="assets/icons/check.svg" width="18" height="18" align="absmiddle" /> Core Features

1. **1-Click Fix Lag:** Clears cache bloat, trims memory, and stops heavy background processes with live CPU, RAM, ZRAM, and battery temperature telemetry.
2. **Game Launcher & App Freezer:** Save Freeze Presets, freeze heavy apps before gaming, and restore everything cleanly in one tap.
3. **Resolution Downscale & DPI Control:** Scale GPU render load (`90%` / `80%` / `70%` / `50%`) with 15-second auto-revert safety and factory display restore.
4. **Safe System Debloater:** 65+ safe OEM presets plus custom search with anti-bootloop protection for core Android packages.
5. **System Tweaks & HUD:** 0.5x animations, blur toggle, cached apps freezer, 90/120Hz display refresh lock, and floating FPS/Temp/RAM HUD.

---

## <img src="assets/icons/shield.svg" width="18" height="18" align="absmiddle" /> Setup

- **Android 11+ (No PC):** Use **Direct Wireless ADB** built into DrionTune, or pair **Shizuku**.
- **Android 8–10 (No Wireless Debugging):** Use the [1-Click WebUSB Activator](https://driontune.com/activate.html) (PC Chrome/Edge or OTG phone-to-phone) or the Windows PC Edition.
- Full troubleshooting & brand fixes (Xiaomi, Realme, OPPO, Samsung, Tecno, Infinix): [driontune.com/guide.html](https://driontune.com/guide.html)

---

## <img src="assets/icons/warning.svg" width="18" height="18" align="absmiddle" /> Downsides & Use at Your Own Risk

- **Requires ADB / Shizuku access:** Android blocks normal apps from suspending other apps without Wireless Debugging or USB activation.
- **Frozen apps stay silent:** Frozen apps will not send notifications until you restore them.
- **Hardware limits:** Freeing RAM and reducing GPU load stabilizes frame pacing, though it cannot turn an older chip into a flagship.
- **Use at your own risk:** System-level tweaks can affect app behavior if misused. Keep critical packages untouched and use Restore / Reset Everything if needed.

---

## Links

- Website: [driontune.com](https://driontune.com/)
- Setup Guide: [driontune.com/guide.html](https://driontune.com/guide.html)
- 1-Click USB Activator: [driontune.com/activate.html](https://driontune.com/activate.html)
- Patch Notes: [driontune.com/patch-notes.html](https://driontune.com/patch-notes.html)
- Releases: [GitHub Releases](https://github.com/gwenz2/DrionTune/releases)
- Support: `official@driontune.com`
