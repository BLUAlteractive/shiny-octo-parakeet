/**
 * Wires the studio controls to the card renderer, and handles the waitlist.
 * No build step, no dependencies, no network calls — the whole preview runs
 * on the visitor's machine so "your photo never leaves your device" is true.
 */
(function () {
  'use strict';

  /**
   * Point this at a form backend (Formspree, Basin, a Worker, whatever) to
   * start collecting real signups. Left blank, the form stores locally and
   * says so rather than pretending an email was captured.
   */
  const FORM_ENDPOINT = '';

  const canvas = document.getElementById('card');
  const state = {
    image: null,
    universe: UNIVERSES[0],
    name: '',
    title: '',
    power: ''
  };

  function draw() {
    MCCard.render(canvas, state);
  }

  /* ── universe picker ──────────────────────────────────────────────── */

  const picker = document.getElementById('universes');

  UNIVERSES.forEach(function (u, i) {
    const chip = document.createElement('button');
    chip.type = 'button';
    chip.className = 'universe';
    chip.dataset.id = u.id;
    chip.setAttribute('role', 'radio');
    chip.setAttribute('aria-checked', String(i === 0));
    chip.style.setProperty('--accent', u.accent);
    chip.innerHTML = '<span class="universe-emoji">' + u.emoji + '</span>' +
                     '<span class="universe-label">' + u.label + '</span>';

    chip.addEventListener('click', function () {
      state.universe = u;
      picker.querySelectorAll('.universe').forEach(function (el) {
        el.setAttribute('aria-checked', String(el === chip));
      });
      document.documentElement.style.setProperty('--stage-accent', u.accent);
      draw();
    });

    picker.appendChild(chip);
  });

  document.documentElement.style.setProperty('--stage-accent', state.universe.accent);

  /* ── photo ────────────────────────────────────────────────────────── */

  const dropzone = document.getElementById('dropzone');
  const fileInput = document.getElementById('photo');

  function loadPhoto(file) {
    if (!file || !file.type.startsWith('image/')) return;

    const reader = new FileReader();
    reader.onload = function (e) {
      const img = new Image();
      img.onload = function () {
        state.image = img;
        dropzone.classList.add('has-photo');
        dropzone.querySelector('.dropzone-text').textContent = 'Photo loaded — swap it any time';
        draw();
      };
      img.src = e.target.result;
    };
    reader.readAsDataURL(file);
  }

  fileInput.addEventListener('change', function () {
    loadPhoto(this.files[0]);
  });

  ['dragenter', 'dragover'].forEach(function (evt) {
    dropzone.addEventListener(evt, function (e) {
      e.preventDefault();
      dropzone.classList.add('dragging');
    });
  });

  ['dragleave', 'drop'].forEach(function (evt) {
    dropzone.addEventListener(evt, function (e) {
      e.preventDefault();
      dropzone.classList.remove('dragging');
    });
  });

  dropzone.addEventListener('drop', function (e) {
    loadPhoto(e.dataTransfer.files[0]);
  });

  /* ── text fields ──────────────────────────────────────────────────── */

  [['hero-name', 'name'], ['hero-title', 'title'], ['hero-power', 'power']]
    .forEach(function (pair) {
      document.getElementById(pair[0]).addEventListener('input', function () {
        state[pair[1]] = this.value;
        draw();
      });
    });

  /* ── download ─────────────────────────────────────────────────────── */

  document.getElementById('download').addEventListener('click', function () {
    const slug = (state.name || 'main-character')
      .toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

    const link = document.createElement('a');
    link.download = 'main-character-' + (slug || 'card') + '.png';
    link.href = canvas.toDataURL('image/png');
    link.click();
  });

  /* ── waitlist ─────────────────────────────────────────────────────── */

  const form = document.getElementById('waitlist-form');
  const status = document.getElementById('form-status');

  form.addEventListener('submit', function (e) {
    e.preventDefault();

    const email = document.getElementById('email').value.trim();
    const who = document.getElementById('who').value.trim();

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      status.textContent = 'That email looks off — check it and try again.';
      status.className = 'form-status is-error';
      return;
    }

    if (!FORM_ENDPOINT) {
      const saved = JSON.parse(localStorage.getItem('mc-waitlist') || '[]');
      saved.push({ email: email, who: who, at: new Date().toISOString() });
      localStorage.setItem('mc-waitlist', JSON.stringify(saved));

      status.textContent = 'Saved locally — no form backend is connected yet. ' +
        'Set FORM_ENDPOINT in assets/js/app.js to start collecting for real.';
      status.className = 'form-status is-note';
      form.reset();
      return;
    }

    status.textContent = 'Sending…';
    status.className = 'form-status';

    fetch(FORM_ENDPOINT, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
      body: JSON.stringify({ email: email, who: who })
    }).then(function (res) {
      if (!res.ok) throw new Error('Request failed');
      status.textContent = "You're on the list. Go find a photo of your dad.";
      status.className = 'form-status is-ok';
      form.reset();
    }).catch(function () {
      status.textContent = "That didn't send. Try again in a moment.";
      status.className = 'form-status is-error';
    });
  });

  /* ── first paint ──────────────────────────────────────────────────── */

  draw();

})();
