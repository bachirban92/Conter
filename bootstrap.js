// Conter hosted startup: report progress and give a visible retry on errors.
const ids = ["soundAssets","weaponAssets","mdlAssets","assets","viewAssets","navAssets"];
const loading = document.getElementById('loading');
const label = loading?.querySelector('p');
let failed = false;
window.conterLoadStage = message => { if (!failed && label) label.textContent = message; };
window.conterStartupFailed = error => {
  if (failed) return;
  failed = true;
  console.error('Conter startup failed:', error);
  if (!loading) return;
  loading.hidden = false;
  loading.style.pointerEvents = 'auto';
  loading.style.zIndex = '99999';
  loading.querySelector('strong').textContent = 'Could not enter the arena';
  label.textContent = String(error?.message || error || 'Unknown startup error').slice(0,220);
  const button = document.createElement('button');
  button.textContent = 'Retry loading';
  button.className = 'action';
  button.style.marginTop = '18px';
  button.onclick = () => { const u = new URL(location.href); u.searchParams.set('retry',Date.now()); location.replace(u); };
  label.after(button);
};
let count = 0;
const controller = new AbortController();
const timeout = setTimeout(() => controller.abort(), 120000);
try {
  window.conterLoadStage('Downloading game assets · 0 / '+ids.length);
  const blocks = await Promise.all(ids.map(async id => {
    const response = await fetch(new URL('./'+id+'.json', import.meta.url), {signal:controller.signal});
    if (!response.ok) throw new Error(id+': HTTP '+response.status);
    const block = document.createElement('script');
    block.id=id; block.type='application/json'; block.textContent=await response.text();
    window.conterLoadStage('Downloading game assets · '+(++count)+' / '+ids.length);
    return block;
  }));
  for (const block of blocks) document.body.appendChild(block);
  clearTimeout(timeout);
  window.conterLoadStage('Preparing game data…');
  const engineWatch = setTimeout(() => window.conterStartupFailed(new Error('Game initialization timed out. Retry on a stable connection.')), 120000);
  try { await import('./game.js?v=hostfix1'); }
  finally { clearTimeout(engineWatch); }
} catch (error) {
  controller.abort();
  window.conterStartupFailed(error);
} finally { clearTimeout(timeout); }
