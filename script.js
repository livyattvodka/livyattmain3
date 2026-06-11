const ageGate = document.getElementById('ageGate');
const enterSite = document.getElementById('enterSite');
const exitSite = document.getElementById('exitSite');
const navToggle = document.querySelector('.nav-toggle');
const navLinks = document.getElementById('navLinks');
const signupForm = document.getElementById('signupForm');
const year = document.getElementById('year');

const CONTACT_EMAIL = 'livyattvodka@gmail.com';

// New key forces the age gate to show again after this update,
// even if an older test version already saved "yes" in your browser.
const AGE_GATE_KEY = 'livyatt_age_verified_dob_v1';

function showAgeGate() {
  if (!ageGate) return;
  ageGate.classList.remove('is-hidden');
  ageGate.classList.add('is-visible');
  document.body.classList.add('gate-open');
}

function hideAgeGate() {
  if (!ageGate) return;
  ageGate.classList.remove('is-visible');
  ageGate.classList.add('is-hidden');
  document.body.classList.remove('gate-open');
}

if (year) {
  year.textContent = new Date().getFullYear();
}

// Gate is visible by default in the HTML.
// Only hide it if this exact final version has already been verified.
if (localStorage.getItem(AGE_GATE_KEY) === 'true') {
  hideAgeGate();
} else {
  showAgeGate();
}

function isAtLeast21(month, day, year) {
  const birthDate = new Date(year, month - 1, day);
  if (
    Number.isNaN(birthDate.getTime()) ||
    birthDate.getFullYear() !== year ||
    birthDate.getMonth() !== month - 1 ||
    birthDate.getDate() !== day
  ) {
    return false;
  }

  const today = new Date();
  let age = today.getFullYear() - birthDate.getFullYear();
  const hasHadBirthdayThisYear =
    today.getMonth() > birthDate.getMonth() ||
    (today.getMonth() === birthDate.getMonth() && today.getDate() >= birthDate.getDate());

  if (!hasHadBirthdayThisYear) age -= 1;
  return age >= 21;
}

enterSite?.addEventListener('click', () => {
  const month = Number(document.getElementById('birthMonth')?.value || 0);
  const day = Number(document.getElementById('birthDay')?.value || 0);
  const yearValue = Number(document.getElementById('birthYear')?.value || 0);
  const ageError = document.getElementById('ageError');

  if (isAtLeast21(month, day, yearValue)) {
    localStorage.setItem(AGE_GATE_KEY, 'true');
    hideAgeGate();
    return;
  }

  if (ageError) {
    ageError.textContent = 'You must be 21 or older to enter this website.';
  }
});

exitSite?.addEventListener('click', () => {
  window.location.href = 'https://www.google.com';
});

if (navToggle && navLinks) {
  navLinks.classList.remove('open');
  navToggle.setAttribute('aria-expanded', 'false');

  navToggle.addEventListener('click', (event) => {
    event.stopPropagation();
    const isOpen = navLinks.classList.toggle('open');
    navToggle.setAttribute('aria-expanded', String(isOpen));
  });

  navLinks.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('open');
      navToggle.setAttribute('aria-expanded', 'false');
    });
  });

  document.addEventListener('click', (event) => {
    if (!navLinks.classList.contains('open')) return;
    if (navLinks.contains(event.target) || navToggle.contains(event.target)) return;
    navLinks.classList.remove('open');
    navToggle.setAttribute('aria-expanded', 'false');
  });
}

signupForm?.addEventListener('submit', (event) => {
  event.preventDefault();
  const formData = new FormData(signupForm);
  const email = String(formData.get('email') || '').trim();
  const subject = encodeURIComponent('LIVYATT List Signup');
  const body = encodeURIComponent(`Please add this email to the LIVYATT list: ${email}`);
  window.location.href = `mailto:${CONTACT_EMAIL}?subject=${subject}&body=${body}`;
});
