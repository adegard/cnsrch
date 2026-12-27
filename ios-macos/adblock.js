// Remove holiday particles (snow) on load
(function() {
  const removeSnow = () => {
    document.querySelectorAll('.holiday-particles').forEach(el => el.remove());
    document.querySelectorAll('.holiday-hat').forEach(el => el.remove());
  };
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', removeSnow);
  } else {
    removeSnow();
  }
  setInterval(removeSnow, 500);
})();
