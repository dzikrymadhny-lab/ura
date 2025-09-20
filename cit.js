// Hamburger menu toggle
const hamburgerBtn = document.getElementById('hamburger-btn');
const mainNav = document.getElementById('main-nav');

hamburgerBtn.addEventListener('click', () => {
  mainNav.classList.toggle('hidden');
  hamburgerBtn.classList.toggle('active');
});

document.addEventListener('click', (e) => {
  if (!mainNav.contains(e.target) && !hamburgerBtn.contains(e.target)) {
    mainNav.classList.add('hidden');
    hamburgerBtn.classList.remove('active');
  }
});

// Language switch demo (simple)
const langEn = document.getElementById('lang-en');
const langId = document.getElementById('lang-id');

langEn.addEventListener('click', () => {
  langEn.classList.add('active');
  langId.classList.remove('active');
  // In full implementation, swap all texts to English
  alert('English version is not available in demo.');
});
langId.addEventListener('click', () => {
  langId.classList.add('active');
  langEn.classList.remove('active');
  // In full implementation, swap all texts to Indonesian
  alert('Halaman dalam bahasa Indonesia sudah tampil.');
});