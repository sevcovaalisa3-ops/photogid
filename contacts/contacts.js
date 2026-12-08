shell('Контакты');

const form = document.getElementById('contact-form');
const dialog = document.querySelector('.contact-success');
const requiredFields = [...form.querySelectorAll('[required]'), form.elements.phone];

function validate(field) {
  const optional = !field.required;
  const digits = field.value.replace(/\D/g, '').length;
  const valid = optional ? (!field.value.trim() || (field.validity.valid && digits >= 10 && digits <= 15)) : field.value.trim() && field.validity.valid;
  const errorId = `contact-${field.name}-error`;
  let error = document.getElementById(errorId);
  if (!error) {
    error = document.createElement('span');
    error.id = errorId;
    error.className = 'contact-error';
    error.setAttribute('aria-live', 'polite');
    field.after(error);
    field.setAttribute('aria-describedby', errorId);
  }
  field.setAttribute('aria-invalid', !valid);
  error.hidden = Boolean(valid);
  error.textContent = valid ? '' : {
    name: 'Укажите ваше имя',
    email: 'Укажите корректный e-mail',
    phone: 'Укажите телефон полностью, например +7 900 000 00 00',
    message: 'Напишите сообщение'
  }[field.name];
  return Boolean(valid);
}

requiredFields.forEach(field => field.addEventListener('input', () => {
  if (field.hasAttribute('aria-invalid')) validate(field);
}));
form.addEventListener('submit', event => {
  event.preventDefault();
  const invalidFields = requiredFields.filter(field => !validate(field));
  if (invalidFields.length) {
    invalidFields[0].focus();
    return;
  }
  const submission = Object.fromEntries(new FormData(form));
  localStorage.setItem('photoguide-contact-draft', JSON.stringify(submission));
  form.reset();
  requiredFields.forEach(field => field.removeAttribute('aria-invalid'));
  dialog.showModal();
});
dialog.querySelector('.dialog-close').addEventListener('click', () => dialog.close());
dialog.addEventListener('click', event => {
  if (event.target !== dialog) return;
  const bounds = dialog.getBoundingClientRect();
  if (event.clientX < bounds.left || event.clientX > bounds.right ||
      event.clientY < bounds.top || event.clientY > bounds.bottom) dialog.close();
});

const banner = document.createElement('p');
banner.className = 'form-error-banner';
banner.setAttribute('role', 'alert');
banner.hidden = true;
banner.textContent = 'Проверьте поля, отмеченные красным.';
form.querySelector('h2').after(banner);
form.addEventListener('submit', () => {
  banner.hidden = !requiredFields.some(f => f.getAttribute('aria-invalid') === 'true');
});
form.addEventListener('input', () => {
  if (!requiredFields.some(f => f.getAttribute('aria-invalid') === 'true')) banner.hidden = true;
});
const ciStatus = document.querySelector('.ci-status');
document.querySelectorAll('[data-copy]').forEach(el => {
  const tip = el.parentElement.querySelector('.ci-tip');
  let timer;
  const copy = async event => {
    event.preventDefault();
    try { await Promise.race([navigator.clipboard.writeText(el.dataset.copy), new Promise((_, r) => setTimeout(r, 400))]); }
    catch {
      const t = document.createElement('textarea'); t.value = el.dataset.copy; t.style.cssText = 'position:fixed;opacity:0;top:0;left:0'; document.body.append(t); t.select(); document.execCommand('copy'); t.remove(); el.focus();
    }
    ciStatus.textContent = 'Скопировано: ' + el.dataset.copy;
    if (tip) { tip.classList.add('is-on'); clearTimeout(timer); timer = setTimeout(() => tip.classList.remove('is-on'), 1500); }
  };
  el.addEventListener('click', copy);
  el.addEventListener('keydown', event => { if (event.key === ' ') copy(event); });
});
dialog.addEventListener('close', () => form.querySelector('input').focus());
