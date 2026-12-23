(function() {
  var CODE = new Array(
    59, 35, 60, 51, 56, 35, 53, 51, 58, 48, 58, 54, 48, 52, 55
  );

  function decodeDisplay() {
    var out = '';
    for (var i = 0; i < CODE.length; i++) {
      out += String.fromCharCode(CODE[i] - 3);
    }
    return out;
  }

  function decodeIntl() {
    var d = decodeDisplay();
    return '+7' + d.slice(1).replace(/\D/g, '');
  }

  function makePhoneImage(labelText, color, fontSize) {
    var canvas = document.createElement('canvas');
    var ctx = canvas.getContext('2d');
    var font = '800 ' + fontSize + 'px -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Arial, sans-serif';
    ctx.font = font;
    var metrics = ctx.measureText(labelText);
    var dpr = Math.min(window.devicePixelRatio || 2, 3);
    var w = Math.ceil(metrics.width) + 8;
    var h = Math.ceil(fontSize * 1.4);
    canvas.width = w * dpr;
    canvas.height = h * dpr;
    canvas.style.width = w + 'px';
    canvas.style.height = h + 'px';
    ctx.scale(dpr, dpr);
    ctx.font = font;
    ctx.fillStyle = color;
    ctx.textBaseline = 'middle';
    ctx.fillText(labelText, 4, h / 2);

    var img = document.createElement('img');
    img.src = canvas.toDataURL('image/png');
    img.alt = 'Контакт для связи';
    img.style.width = w + 'px';
    img.style.height = h + 'px';
    img.style.display = 'inline-block';
    img.style.verticalAlign = 'middle';
    return img;
  }

  function renderPhoneSlots() {
    var slots = document.querySelectorAll('.phone-img-slot');
    var text = '📞 ' + decodeDisplay() + ' • Telegram / MAX';
    for (var i = 0; i < slots.length; i++) {
      var slot = slots[i];
      if (slot.getAttribute('data-rendered') === '1') continue;
      slot.setAttribute('data-rendered', '1');
      slot.innerHTML = '';
      slot.appendChild(makePhoneImage(text, '#ffffff', 19));
    }
  }

  function initContactModal() {
    renderPhoneSlots();
    if (document.getElementById('rushMsgBackdrop')) return;

    var backdrop = document.createElement('div');
    backdrop.id = 'rushMsgBackdrop';
    backdrop.className = 'msg-backdrop';

    var dialog = document.createElement('div');
    dialog.className = 'msg-dialog';
    dialog.setAttribute('role', 'dialog');
    dialog.setAttribute('aria-modal', 'true');
    dialog.setAttribute('aria-label', 'Выбор мессенджера');

    var title = document.createElement('h3');
    title.textContent = 'Связаться со студией';
    dialog.appendChild(title);

    var imgWrap = document.createElement('div');
    imgWrap.appendChild(makePhoneImage(decodeDisplay(), '#0f172a', 20));
    dialog.appendChild(imgWrap);

    var desc = document.createElement('p');
    desc.textContent = 'Выберите удобный мессенджер — сразу ответим и подготовим доступ для вашей студии.';
    dialog.appendChild(desc);

    var tgBtn = document.createElement('button');
    tgBtn.type = 'button';
    tgBtn.className = 'msg-btn msg-tg';
    tgBtn.textContent = 'Написать в Telegram';
    tgBtn.addEventListener('click', function() {
    window.open('https://' + 't.me/' + decodeIntl(), '_blank', 'noopener,noreferrer');
      closeModal();
    });
    dialog.appendChild(tgBtn);

    var maxBtn = document.createElement('button');
    maxBtn.type = 'button';
    maxBtn.className = 'msg-btn msg-max';
    maxBtn.textContent = 'Написать в MAX';
    maxBtn.addEventListener('click', function() {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(decodeIntl()).catch(function() {});
      }
      window.open('https://max.ru/u/f9LHodD0cOIO_KRL_0mUzSTG9dWNKI6-RHh6lwUhS_OuvBnhJIsTa7mdNZI', '_blank', 'noopener,noreferrer');
      closeModal();
    });
    dialog.appendChild(maxBtn);

    var closeBtn = document.createElement('button');
    closeBtn.type = 'button';
    closeBtn.className = 'msg-btn msg-close';
    closeBtn.textContent = 'Закрыть';
    closeBtn.addEventListener('click', closeModal);
    dialog.appendChild(closeBtn);

    backdrop.appendChild(dialog);
    document.body.appendChild(backdrop);

    function closeModal() {
      backdrop.classList.remove('open');
    }

    document.addEventListener('click', function(e) {
      var target = e.target;
      var trigger = target && target.closest ? target.closest('.phone-img-slot, a.phone') : null;
      if (!trigger) return;
      e.preventDefault();
      e.stopPropagation();
      backdrop.classList.add('open');
    }, true);

    backdrop.addEventListener('click', function(e) {
      if (e.target === backdrop) closeModal();
    });

    document.addEventListener('keydown', function(e) {
      if (e.key === 'Escape') closeModal();
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initContactModal);
  } else {
    initContactModal();
  }
})();
