document.addEventListener('DOMContentLoaded', () => {
  const modal = document.getElementById('test-modal');
  const openBtns = document.querySelectorAll('.open-modal');
  const closeEls = modal.querySelectorAll('[data-close]');

  openBtns.forEach(btn =>
    btn.addEventListener('click', () => modal.hidden = false)
  );

  closeEls.forEach(el =>
    el.addEventListener('click', () => modal.hidden = true)
  );
});