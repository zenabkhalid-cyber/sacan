// تفعيل القائمة عند الضغط على أيقونة الثلاث خطوط
const toggle = document.getElementById('menu-toggle');
const nav = document.getElementById('nav');

toggle.addEventListener('click', () => {
  nav.classList.toggle('show');
});

// إخفاء القائمة عند الضغط على أي رابط أو زر
const navLinks = document.querySelectorAll('nav a, nav button');
navLinks.forEach(link => {
  link.addEventListener('click', () => {
    nav.classList.remove('show');
  });
});