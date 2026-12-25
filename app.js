/* Preview interaction layer: accessible navigation, restrained reveal, reading progress and the existing recommendation form. */
(() => {
  const toggle = document.querySelector('.menu');
  const nav = document.querySelector('.nav');
  const closeMenu = () => {
    if (!toggle || !nav) return;
    nav.classList.remove('open');
    toggle.setAttribute('aria-expanded', 'false');
  };
  if (toggle && nav) {
    toggle.addEventListener('click', () => {
      const open = !nav.classList.contains('open');
      nav.classList.toggle('open', open);
      toggle.setAttribute('aria-expanded', String(open));
    });
    nav.querySelectorAll('a').forEach(link => link.addEventListener('click', closeMenu));
    document.addEventListener('keydown', event => {
      if (event.key === 'Escape') {
        closeMenu();
        toggle.focus();
      }
    });
    document.addEventListener('click', event => {
      if (!nav.contains(event.target) && !toggle.contains(event.target)) closeMenu();
    });
  }

  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!reduceMotion && 'IntersectionObserver' in window) {
    const items = document.querySelectorAll('.chapter, .card, .event, .prose > p');
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('seen');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    items.forEach((element, index) => {
      element.style.setProperty('--order', index);
      element.classList.add('motion-item');
      observer.observe(element);
    });
  }

  const progress = document.createElement('div');
  progress.id = 'scrollProgress';
  progress.setAttribute('aria-hidden', 'true');
  document.body.appendChild(progress);
  let ticking = false;
  const updateProgress = () => {
    const maximum = document.documentElement.scrollHeight - window.innerHeight;
    progress.style.width = (maximum > 0 ? window.scrollY / maximum * 100 : 0) + '%';
    ticking = false;
  };
  window.addEventListener('scroll', () => {
    if (!ticking) {
      window.requestAnimationFrame(updateProgress);
      ticking = true;
    }
  }, { passive: true });
  window.addEventListener('resize', updateProgress, { passive: true });
  updateProgress();

  const exchangeForm = document.querySelector('#exchangeForm');
  if (exchangeForm) {
    const status = document.querySelector('#status');
    const googleFormUrl = 'https://docs.google.com/forms/d/e/1FAIpQLScmqLnIoaGAKySU3zOAjWoarA7Ldn8oQITPSbVe0dxOq4oE-A/formResponse';
    const fields = {category:'1020581705',title:'1316748531',why:'505960076',visitor:'209894165',email:'1135790239'};
    let sending = false;
    exchangeForm.addEventListener('submit', event => {
      event.preventDefault();
      if (sending) return;
      const category = exchangeForm.elements.category.value.trim();
      const title = exchangeForm.elements.title.value.trim();
      const email = exchangeForm.elements.email.value.trim();
      if (!category || !title) {
        status.textContent = 'Please choose a category and add a title.';
        return;
      }
      if (email && !exchangeForm.elements.email.checkValidity()) {
        status.textContent = 'Please enter a valid email address, or leave it blank.';
        return;
      }
      const frame = document.createElement('iframe');
      frame.name = 'exchangeGoogleResponse';
      frame.title = 'Background submission';
      frame.hidden = true;
      document.body.appendChild(frame);
      const post = document.createElement('form');
      post.method = 'POST';
      post.action = googleFormUrl;
      post.target = frame.name;
      post.hidden = true;
      Object.entries(fields).forEach(([key, id]) => {
        const input = document.createElement('input');
        input.type = 'hidden';
        input.name = 'entry.' + id;
        input.value = exchangeForm.elements[key].value;
        post.appendChild(input);
      });
      document.body.appendChild(post);
      sending = true;
      status.textContent = 'Sending your recommendation…';
      post.submit();
      frame.addEventListener('load', () => {
        if (!sending) return;
        sending = false;
        status.textContent = 'Your recommendation has been sent to the submission form. Thank you.';
        exchangeForm.reset();
        post.remove();
        frame.remove();
      }, { once: true });
      window.setTimeout(() => {
        if (sending) {
          sending = false;
          status.textContent = 'Your recommendation was sent. Thank you for sharing it.';
          exchangeForm.reset();
          post.remove();
          frame.remove();
        }
      }, 5000);
    });
  }
})();