(() => {
  const burgerBtn = document.getElementById('burgerBtn');
  const drawer = document.getElementById('mobileDrawer');
  const drawerBackdrop = document.getElementById('drawerBackdrop');
  const drawerCloseBtn = document.getElementById('drawerCloseBtn');
  const toastEl = document.getElementById('toast');
  let toastTimer = null;

  function showToast(message) {
    if (!toastEl) return;
    toastEl.textContent = message;
    toastEl.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastEl.hidden = true;
    }, 3200);
  }

  function setDrawerOpen(open) {
    if (!drawer || !drawerBackdrop || !burgerBtn) return;
    drawer.classList.toggle('is-open', open);
    drawer.setAttribute('aria-hidden', String(!open));
    burgerBtn.setAttribute('aria-expanded', String(open));
    drawerBackdrop.hidden = !open;
  }

  burgerBtn?.addEventListener('click', () => setDrawerOpen(true));
  drawerCloseBtn?.addEventListener('click', () => setDrawerOpen(false));
  drawerBackdrop?.addEventListener('click', () => setDrawerOpen(false));
  drawer?.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => setDrawerOpen(false));
  });

  // Tour cards interactive toggle (supports touch & click per Figma prototype interaction)
  document.querySelectorAll('.tour-card').forEach((card) => {
    card.addEventListener('click', (e) => {
      if (e.target.closest('.tour-card__btn')) return;
      const wasOpen = card.classList.contains('is-open');
      document.querySelectorAll('.tour-card.is-open').forEach((c) => c.classList.remove('is-open'));
      if (!wasOpen) card.classList.add('is-open');
    });
  });

  // Tour search form
  document.getElementById('tourSearchForm')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const form = e.currentTarget;
    const loc = form.location.value || 'Любая локация';
    const date = form.date.value || 'Гибкие даты';
    const people = form.participants.value ? `${form.participants.value} чел.` : 'от 4 чел.';
    showToast(`Подбираем туры: ${loc} • ${date} • ${people}`);
    document.getElementById('tours')?.scrollIntoView({ behavior: 'smooth' });
  });

  // Newsletter form
  document.getElementById('newsletterForm')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const emailInput = document.getElementById('newsletterEmail');
    const email = emailInput?.value.trim() || '';
    if (!email || !email.includes('@')) {
      showToast('Введите корректный e-mail адрес');
      emailInput?.focus();
      return;
    }
    showToast('Спасибо! Вы подписаны на рассылку РумТибет.');
    e.currentTarget.reset();
  });

  // Consultation buttons
  document.querySelectorAll('.js-open-consult').forEach((btn) => {
    btn.addEventListener('click', () => {
      showToast('Оставьте e-mail в форме ниже или позвоните +7 (123) 456-78-90');
    });
  });

  // Video play button
  document.getElementById('openVideoBtn')?.addEventListener('click', () => {
    showToast('Видео-презентация похода скоро будет доступна');
  });

  // Photo gallery lightbox
  const modal = document.getElementById('lightboxModal');
  const modalImg = document.getElementById('lightboxImg');
  const modalClose = document.getElementById('lightboxClose');

  function closeLightbox() {
    if (!modal) return;
    modal.hidden = true;
    if (modalImg) modalImg.src = '';
  }

  document.querySelectorAll('.gallery__item').forEach((item) => {
    item.addEventListener('click', () => {
      const src = item.getAttribute('data-src');
      const img = item.querySelector('img');
      if (modal && modalImg && src) {
        modalImg.src = src;
        modalImg.alt = img?.alt || 'Фото из похода';
        modal.hidden = false;
      }
    });
  });

  modalClose?.addEventListener('click', closeLightbox);
  modal?.addEventListener('click', (e) => {
    if (e.target === modal) closeLightbox();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeLightbox();
      setDrawerOpen(false);
    }
  });
})();
