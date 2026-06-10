// script.js - beginner-friendly JavaScript for navigation and form handling

document.addEventListener('DOMContentLoaded', function () {
  // Set current year in footer
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  // Smooth scrolling with header offset: account for sticky header height
  const nav = document.querySelector('.site-header');
  const navHeight = nav ? nav.getBoundingClientRect().height : 0;

  document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
    anchor.addEventListener('click', function (e) {
      // Only handle on-page links
      const targetId = this.getAttribute('href').slice(1);
      const target = document.getElementById(targetId);
      if (!target) return;
      e.preventDefault();
      const top = target.getBoundingClientRect().top + window.pageYOffset - navHeight - 12; // small gap
      window.scrollTo({ top, behavior: 'smooth' });
    });
  });

  // Simple contact form submission handler (no backend) — show a friendly message
  const form = document.getElementById('contactForm');
  const formMessage = document.getElementById('formMessage');
  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      const name = form.querySelector('#name').value.trim();
      const email = form.querySelector('#email').value.trim();
      const message = form.querySelector('#message').value.trim();

      if (!name || !email || !message) {
        if (formMessage) formMessage.textContent = 'Please fill out all fields.';
        return;
      }

      // Simulate successful send
      if (formMessage) formMessage.textContent = 'Thanks, ' + (name || 'there') + '! Your message has been sent.';
      form.reset();
    });
  }

  // Highlight active nav link while scrolling
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.main-nav a');

  function onScroll() {
    const fromTop = window.scrollY + navHeight + 20;
    let currentId = '';
    sections.forEach(section => {
      if (section.offsetTop <= fromTop) {
        currentId = section.id;
      }
    });

    navLinks.forEach(link => {
      link.classList.toggle('active', link.getAttribute('href') === '#' + currentId);
    });
  }

  window.addEventListener('scroll', onScroll);
  onScroll();
});
