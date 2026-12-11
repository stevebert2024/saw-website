document.getElementById('yr').textContent = new Date().getFullYear();
document.getElementById('next').value = location.origin + '/thanks.html';

// Build steps viewer
const steps = document.querySelectorAll('.step');
const img = document.getElementById('stage-img');
const src = document.getElementById('stage-src');
const cap = document.getElementById('stage-cap');
steps.forEach((btn, i) => {
  btn.addEventListener('click', () => {
    steps.forEach(b => { b.classList.remove('on'); b.setAttribute('aria-selected', 'false'); });
    btn.classList.add('on'); btn.setAttribute('aria-selected', 'true');
    img.classList.add('fade');
    setTimeout(() => {
      src.srcset = 'img/' + btn.dataset.img + '.webp';
      img.src = 'img/' + btn.dataset.img + '.jpg';
      cap.innerHTML = '';
      const b = document.createElement('b'); b.textContent = 'Step 0' + (i + 1);
      cap.append(b, ' ' + btn.dataset.cap);
      img.onload = () => img.classList.remove('fade');
    }, 200);
  });
});

// Lightbox
const lb = document.getElementById('lb');
const lbImg = lb.querySelector('img');
document.querySelectorAll('.gallery a').forEach(a => {
  a.addEventListener('click', e => {
    e.preventDefault();
    lbImg.src = a.href; lbImg.alt = a.querySelector('img').alt;
    lb.hidden = false;
  });
});
lb.addEventListener('click', () => { lb.hidden = true; lbImg.src = ''; });
document.addEventListener('keydown', e => { if (e.key === 'Escape') lb.hidden = true; });

// Card tilt
const fine = matchMedia('(pointer:fine)').matches && !matchMedia('(prefers-reduced-motion:reduce)').matches;
if (fine) document.querySelectorAll('.tilt').forEach(c => {
  c.addEventListener('mousemove', e => {
    const r = c.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
    c.style.transform = `perspective(800px) rotateY(${x * 8}deg) rotateX(${-y * 8}deg) translateY(-4px)`;
  });
  c.addEventListener('mouseleave', () => { c.style.transform = ''; });
});

// Reveal on scroll
const io = 'IntersectionObserver' in window && new IntersectionObserver(es => {
  es.forEach(en => { if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); } });
}, { threshold: .12 });
if (io) document.querySelectorAll('.section h2, .card, .stage, .gallery a, .about-img, .form').forEach(el => {
  el.classList.add('reveal'); io.observe(el);
});
