const nav = document.querySelector('.nav');
window.addEventListener('scroll', () => {
if (window.scrollY > 20) {
nav.style.boxShadow = '0 4px 20px rgba(0,0,0,0.4)';
} else {
nav.style.boxShadow = 'none';
}
});
document.querySelectorAll('.nav__menu a').forEach(a => {
a.addEventListener('click', () => document.body.classList.remove('menu-open'));
});
const faqItems = document.querySelectorAll('.faq__item');
faqItems.forEach(item => {
item.addEventListener('toggle', () => {
if (item.open) {
faqItems.forEach(other => {
if (other !== item) other.open = false;
});
}
});
});
const io = new IntersectionObserver((entries) => {
entries.forEach(entry => {
if (entry.isIntersecting) {
entry.target.style.opacity = '1';
entry.target.style.transform = 'translateY(0)';
io.unobserve(entry.target);
}
});
}, { threshold: 0.12 });
document.querySelectorAll('.section__head, .course-card, .tool-card, .bonus-card, .plan, .feature-row, .mini-feature, .guarantee, .expert').forEach((el, i) => {
el.style.opacity = '0';
el.style.transform = 'translateY(24px)';
el.style.transition = `opacity .6s ease ${(i % 6) * 0.06}s, transform .6s ease ${(i % 6) * 0.06}s`;
io.observe(el);
});
