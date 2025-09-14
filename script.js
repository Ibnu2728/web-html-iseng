
const navToggle = document.querySelector('.nav-toggle');
const navList = document.querySelector('.site-nav ul');


navToggle.addEventListener('click', () => {
  navList.classList.toggle('active');

  if (navList.classList.contains('active')) {
    navToggle.textContent = '✖'; // ikon close
  } else {
    navToggle.textContent = '☰'; // ikon burger
  }
});
