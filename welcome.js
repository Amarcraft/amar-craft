(() => {
  const welcome = document.getElementById('welcome-screen');
  if (!welcome) return;

  const storageKey = 'amar-craft-welcome-seen-v2';
  let alreadySeen = false;
  try {
    alreadySeen = sessionStorage.getItem(storageKey) === 'yes';
    if (!alreadySeen) sessionStorage.setItem(storageKey, 'yes');
  } catch (error) {
    console.warn('Welcome animation will repeat because session storage is unavailable.', error);
  }
  if (alreadySeen) return;

  const dismissButton = welcome.querySelector('.welcome-dismiss');
  const handleKeydown = event => {
    if (event.key === 'Escape') dismiss();
    if (event.key === 'Tab') {
      event.preventDefault();
      dismissButton.focus();
    }
  };
  const dismiss = () => {
    if (welcome.hidden || welcome.classList.contains('is-leaving')) return;
    welcome.classList.add('is-leaving');
    document.body.classList.remove('welcome-open');
    document.removeEventListener('keydown', handleKeydown);
    window.setTimeout(() => { welcome.hidden = true; }, 500);
  };
  welcome.hidden = false;
  document.body.classList.add('welcome-open');
  dismissButton.addEventListener('click', dismiss);
  dismissButton.focus();
  document.addEventListener('keydown', handleKeydown);
  const delay = window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 900 : 4500;
  window.setTimeout(dismiss, delay);
})();
