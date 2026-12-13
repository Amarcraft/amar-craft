(() => {
  const modal = document.getElementById('modal');
  if (!modal) return;

  const title = document.getElementById('modalTitle');
  const message = document.getElementById('modalMessage');
  const closeButton = modal.querySelector('[data-action="close-modal"]');
  let previouslyFocused = null;

  function openModal(heading, details) {
    previouslyFocused = document.activeElement;
    title.textContent = heading;
    message.textContent = details;
    modal.classList.add('show');
    modal.setAttribute('aria-hidden', 'false');
    document.body.classList.add('modal-open');
    closeButton.focus();
  }

  function closeModal() {
    if (!modal.classList.contains('show')) return;
    modal.classList.remove('show');
    modal.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('modal-open');
    if (previouslyFocused instanceof HTMLElement) previouslyFocused.focus();
  }

  document.addEventListener('click', event => {
    const target = event.target instanceof Element ? event.target : null;
    if (!target) return;
    if (target === modal) {
      closeModal();
      return;
    }

    const button = target.closest('[data-action]');
    if (!button) return;

    const product = button.dataset.product;
    switch (button.dataset.action) {
      case 'enquire':
        openModal(`Enquire about ${product}`, 'Online checkout is not connected yet. Add your real email and WhatsApp details to accept enquiries.');
        break;
      case 'buy':
        openModal(`Buy ${product}`, 'Secure checkout is not connected yet. Connect a payment provider before taking orders.');
        break;
      case 'details':
        openModal('Stone-Effect Elephant Planter', 'Design: Elephant-shaped decorative planter\nFinish: Grey stone-effect sculpted look\nStyle: Shown with leafy plants and flowers\nMaterial and dimensions: Please confirm with AMAR CRAFT.');
        break;
      case 'close-modal':
        closeModal();
        break;
    }
  });

  document.addEventListener('keydown', event => {
    if (event.key === 'Escape') closeModal();
  });
})();
