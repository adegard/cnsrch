/* Debug: log home data loading */
const _orig = window.console.error;
window.console.error = function(...args) { _orig.apply(console, args); };
// Add a visible error banner
window.addEventListener('error', (e) => {
  const banner = document.createElement('div');
  banner.style.cssText = 'position:fixed;top:0;left:0;right:0;background:red;color:white;padding:10px;z-index:99999;font-size:12px;';
  banner.textContent = 'JS Error: ' + (e.message || e.error);
  document.body.appendChild(banner);
});
window.addEventListener('unhandledrejection', (e) => {
  const banner = document.createElement('div');
  banner.style.cssText = 'position:fixed;top:0;left:0;right:0;background:orange;color:black;padding:10px;z-index:99999;font-size:12px;';
  banner.textContent = 'Promise Error: ' + (e.reason && e.reason.message ? e.reason.message : e.reason);
  document.body.appendChild(banner);
});