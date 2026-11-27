// Load the original asset blocks before starting the unchanged game module.
const ids = ["soundAssets", "weaponAssets", "mdlAssets", "assets", "viewAssets", "navAssets"];
try {
  const blocks = await Promise.all(ids.map(async id => {
    const response = await fetch(new URL(`./${id}.json`, import.meta.url));
    if (!response.ok) throw new Error(`${id}: HTTP ${response.status}`);
    const block = document.createElement('script');
    block.id = id;
    block.type = 'application/json';
    block.textContent = await response.text();
    return block;
  }));
  for (const block of blocks) document.body.appendChild(block);
  await import('./game.js');
} catch (error) {
  console.error('Crossfire startup failed:', error);
  const message = document.createElement('div');
  message.style.cssText = 'position:fixed;inset:0;display:grid;place-items:center;padding:2rem;background:#15191d;color:white;text-align:center;z-index:99999;font:16px system-ui';
  message.textContent = 'Game assets could not load. Open the hosted game URL (not a local file), check your connection, and reload.';
  document.body.appendChild(message);
}
