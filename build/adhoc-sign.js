// afterSign hook (runs on the merged app, after electron-builder's own signing step is skipped): ad-hoc sign the merged universal macOS app (Apple Silicon refuses to run unsigned arm64 code).
// No Apple Developer certificate needed; users still see the "unidentified developer" prompt (see download page).
const { execFileSync } = require('child_process');
const path = require('path');
exports.default = async function (context) {
  if (context.electronPlatformName !== 'darwin') return;
  if (/-temp$/.test(context.appOutDir)) return;   // only the final merged app, not the x64/arm64 parts
  const app = path.join(context.appOutDir, context.packager.appInfo.productFilename + '.app');
  console.log('  • ad-hoc signing', app);
  execFileSync('codesign', ['--force', '--deep', '--sign', '-', '--timestamp=none', app], { stdio: 'inherit' });
  execFileSync('codesign', ['--verify', '--deep', '--strict', '--verbose=2', app], { stdio: 'inherit' });
};
