(function() {
  var imgs = document.querySelectorAll('.shot img');
  if (!imgs.length) return;

  var modal = document.createElement('div');
  modal.className = 'zoom-modal';
  var big = document.createElement('img');
  modal.appendChild(big);
  document.body.appendChild(modal);

  function closeModal() {
    modal.classList.remove('open');
  }

  for (var i = 0; i < imgs.length; i++) {
    imgs[i].addEventListener('click', function() {
      big.src = this.src;
      big.alt = this.alt || '';
      modal.classList.add('open');
    });
  }

  modal.addEventListener('click', closeModal);
  document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape') closeModal();
  });
})();
