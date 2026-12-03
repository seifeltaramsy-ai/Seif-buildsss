const menuButton = document.querySelector('.menu-toggle');
const nav = document.querySelector('#primary-nav');

menuButton.addEventListener('click', () => {
  const open = menuButton.getAttribute('aria-expanded') === 'true';
  menuButton.setAttribute('aria-expanded', String(!open));
  menuButton.setAttribute('aria-label', open ? 'Open navigation' : 'Close navigation');
  nav.classList.toggle('is-open', !open);
});

nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
  menuButton.setAttribute('aria-expanded', 'false');
  menuButton.setAttribute('aria-label', 'Open navigation');
  nav.classList.remove('is-open');
}));

document.querySelectorAll('.filter-button').forEach(button => button.addEventListener('click', () => {
  document.querySelectorAll('.filter-button').forEach(item => item.classList.remove('active'));
  button.classList.add('active');
  document.querySelectorAll('.project-card').forEach(card => {
    card.classList.toggle('is-hidden', button.dataset.filter !== 'all' && card.dataset.category !== button.dataset.filter);
  });
}));

const siteType = document.querySelector('#site-type');
const estimateInputs = document.querySelectorAll('.estimate-checks input');
const extraPageToggle = document.querySelector('#extra-page-toggle');
const extraPageCount = document.querySelector('#extra-page-count');
const priceDisplay = document.querySelector('#estimate-price');
const explainer = document.querySelector('#estimate-explainer');
let currentEstimate = 'From EGP 5,000';
function updateEstimate() {
  if (siteType.value === 'custom') {
    currentEstimate = 'Let’s talk';
    explainer.textContent = 'Custom requirements vary. Share what you have in mind and I’ll prepare a tailored quote after we talk.';
  } else {
    const total = Number(siteType.value) + [...estimateInputs].filter(input => input.checked && input !== extraPageToggle).reduce((sum, input) => sum + Number(input.value), 0) + (extraPageToggle.checked ? Number(extraPageCount.value) * 1000 : 0);
    currentEstimate = `From EGP ${total.toLocaleString('en-EG')}`;
    explainer.textContent = 'A free, non-binding starting estimate in Egyptian pounds. Final pricing is confirmed after we discuss your goals and content.';
  }
  priceDisplay.textContent = currentEstimate;
}
siteType.addEventListener('change', updateEstimate);
estimateInputs.forEach(input => input.addEventListener('change', updateEstimate));
extraPageToggle.addEventListener('change', () => {
  extraPageCount.disabled = !extraPageToggle.checked;
  updateEstimate();
});
extraPageCount.addEventListener('change', updateEstimate);
document.querySelector('#estimate-continue').addEventListener('click', () => {
  const selected = siteType.options[siteType.selectedIndex].text;
  const extras = [...estimateInputs].filter(input => input.checked && input !== extraPageToggle).map(input => input.parentElement.querySelector('span').textContent);
  if (extraPageToggle.checked) extras.push(`${extraPageCount.value} extra page${extraPageCount.value === '1' ? '' : 's'}`);
  const notes = document.querySelector('#estimate-notes').value.trim();
  const brief = `Project type: ${selected}\nIncluded options: ${extras.length ? extras.join(', ') : 'None selected'}\nFree starting estimate: ${currentEstimate}${notes ? `\n\nProject notes: ${notes}` : ''}`;
  document.querySelector('#message').value = brief;
});

document.querySelector('#contact-form').addEventListener('submit', event => {
  event.preventDefault();
  const form = new FormData(event.currentTarget);
  const subject = `Website enquiry from ${form.get('name')} — ${form.get('business')}`;
  const body = `Name: ${form.get('name')}\nBusiness: ${form.get('business')}\nEmail: ${form.get('email')}\n\nProject details:\n${form.get('message')}`;
  const mailto = `mailto:seif.buildsss@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  document.querySelector('#form-note').textContent = 'Opening your email app with your enquiry ready to send…';
  window.location.href = mailto;
});

document.querySelector('#year').textContent = new Date().getFullYear();
