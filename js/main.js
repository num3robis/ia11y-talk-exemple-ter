/* =============================================
   Peluches & Compagnie — Scripts principaux
   Carrousel, galerie produit, formulaire
   ============================================= */

'use strict';

/* -----------------------------------------------
   Utilitaire : raccourci t()
   ----------------------------------------------- */
function t(key) {
  return (window.PlushApp && window.PlushApp.t) ? window.PlushApp.t(key) : key;
}

/* -----------------------------------------------
   CARROUSEL
   SC 2.2.2 A  — Contrôle du défilement automatique
   SC 2.1.1 A  — Navigation clavier
   SC 4.1.3 AA — Région live pour le statut
   ----------------------------------------------- */
(function initCarousel() {
  var carousel     = document.querySelector('[data-carousel]');
  if (!carousel) return;

  var track        = carousel.querySelector('.carousel-track');
  var slides       = carousel.querySelectorAll('.carousel-slide');
  var prevBtn      = document.getElementById('carousel-prev');
  var nextBtn      = document.getElementById('carousel-next');
  var pauseBtn     = document.getElementById('carousel-pause');
  var dotsWrap     = document.getElementById('carousel-dots');
  var liveRegion   = document.getElementById('carousel-status');

  if (!track || slides.length === 0) return;

  var currentIndex  = 0;
  var isPlaying     = false;
  var autoPlayTimer = null;
  var INTERVAL      = 5000;

  /* ---- Création des points de navigation ---- */
  slides.forEach(function (slide, i) {
    var dot = document.createElement('button');
    dot.className = 'carousel-dot';
    dot.setAttribute('aria-pressed', i === 0 ? 'true' : 'false');
    dot.setAttribute('aria-label', 'Diapositive ' + (i + 1));
    dot.dataset.index = String(i);
    dotsWrap.appendChild(dot);

    dot.addEventListener('click', function () {
      goTo(i);
      stopAutoPlay();
      dot.focus();
    });
  });
  var dots = dotsWrap.querySelectorAll('.carousel-dot');

  /* ---- Mise à jour visuelle ---- */
  function updateUI(index) {
    /* Déplacement du rail */
    track.style.transform = 'translateX(-' + (index * 100) + '%)';

    /* Masquer/afficher les diapositives — SC 1.3.1 */
    slides.forEach(function (slide, i) {
      var hidden = i !== index;
      slide.setAttribute('aria-hidden', hidden ? 'true' : 'false');
      /* Rendre non focalisables les éléments hors vue */
      slide.querySelectorAll('a, button, input, select, textarea, [tabindex]').forEach(function (el) {
        if (hidden) {
          el.setAttribute('data-prev-tabindex', el.getAttribute('tabindex') || '');
          el.setAttribute('tabindex', '-1');
        } else {
          var prev = el.getAttribute('data-prev-tabindex');
          if (prev === '') {
            el.removeAttribute('tabindex');
          } else if (prev !== null) {
            el.setAttribute('tabindex', prev);
          }
        }
      });
    });

    /* Points */
    dots.forEach(function (dot, i) {
      dot.setAttribute('aria-pressed', i === index ? 'true' : 'false');
    });

    /* Région live — SC 4.1.3 AA */
    if (liveRegion) {
      liveRegion.textContent = t('carousel.status')
        .replace('{current}', String(index + 1))
        .replace('{total}',   String(slides.length));
    }
  }

  function goTo(index) {
    currentIndex = ((index % slides.length) + slides.length) % slides.length;
    updateUI(currentIndex);
  }

  function startAutoPlay() {
    clearInterval(autoPlayTimer);
    autoPlayTimer = setInterval(function () { goTo(currentIndex + 1); }, INTERVAL);
    isPlaying = true;
    if (pauseBtn) {
      pauseBtn.setAttribute('aria-label', t('carousel.pause'));
      pauseBtn.setAttribute('data-i18n-aria-label', 'carousel.pause');
      pauseBtn.textContent = '⏸';
    }
  }

  function stopAutoPlay() {
    clearInterval(autoPlayTimer);
    isPlaying = false;
    if (pauseBtn) {
      pauseBtn.setAttribute('aria-label', t('carousel.play'));
      pauseBtn.setAttribute('data-i18n-aria-label', 'carousel.play');
      pauseBtn.textContent = '▶';
    }
  }

  /* Pause au survol / à la mise au point — SC 2.2.2 A */
  carousel.addEventListener('mouseenter', stopAutoPlay);
  carousel.addEventListener('focusin',    stopAutoPlay);
  carousel.addEventListener('mouseleave', function () { if (!isPlaying) startAutoPlay(); });

  if (prevBtn) {
    prevBtn.addEventListener('click', function () { goTo(currentIndex - 1); stopAutoPlay(); });
  }
  if (nextBtn) {
    nextBtn.addEventListener('click', function () { goTo(currentIndex + 1); stopAutoPlay(); });
  }
  if (pauseBtn) {
    pauseBtn.addEventListener('click', function () {
      if (isPlaying) { stopAutoPlay(); } else { startAutoPlay(); }
    });
  }

  /* Navigation clavier — SC 2.1.1 A */
  carousel.addEventListener('keydown', function (e) {
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      goTo(currentIndex - 1);
      stopAutoPlay();
      if (prevBtn) prevBtn.focus();
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      goTo(currentIndex + 1);
      stopAutoPlay();
      if (nextBtn) nextBtn.focus();
    }
  });

  /* SC 2.3.3 AAA — ne pas lancer si réduction de mouvement préférée */
  var prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  updateUI(0);
  if (!prefersReduced) startAutoPlay();
})();

/* -----------------------------------------------
   GALERIE PRODUIT (miniatures)
   SC 2.1.1 A — activation clavier
   ----------------------------------------------- */
(function initGallery() {
  var thumbBtns = document.querySelectorAll('.product-detail-thumb-btn');
  var mainImg   = document.getElementById('product-main-img');
  if (!thumbBtns.length || !mainImg) return;

  thumbBtns.forEach(function (btn, i) {
    btn.addEventListener('click', function () {
      var src = btn.dataset.src;
      var alt = btn.dataset.alt;
      if (src) mainImg.src = src;
      if (alt) mainImg.alt = alt;
      thumbBtns.forEach(function (b, j) {
        b.setAttribute('aria-pressed', j === i ? 'true' : 'false');
      });
    });
    /* Activation à la barre espace — SC 2.1.1 A (les boutons gèrent Enter nativement) */
    btn.addEventListener('keydown', function (e) {
      if (e.key === ' ') { e.preventDefault(); btn.click(); }
    });
  });
})();

/* -----------------------------------------------
   BOUTON "AJOUTER AU PANIER"
   SC 4.1.3 AA — message de statut via région live
   ----------------------------------------------- */
(function initAddToCart() {
  var form         = document.getElementById('add-to-cart-form');
  var notification = document.getElementById('cart-notification');
  if (!form || !notification) return;

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var msg = t('product.detail.cart.added');
    notification.textContent = msg;
    notification.classList.add('visible');
    /* SC 4.1.3 AA — rôle status (polite) annonce le message */
    /* Cache après 4 s */
    setTimeout(function () { notification.classList.remove('visible'); }, 4000);
  });
})();

/* -----------------------------------------------
   FORMULAIRE DE CONTACT
   SC 3.3.1 A  — Identification des erreurs
   SC 3.3.3 AA — Suggestion de correction
   SC 3.3.4 AA — Prévention des erreurs
   SC 4.1.3 AA — Messages de statut
   ----------------------------------------------- */
(function initContactForm() {
  var form         = document.getElementById('contact-form');
  var statusRegion = document.getElementById('form-status');
  if (!form) return;

  /* ----- Helpers ----- */
  function isValidEmail(val) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val);
  }

  function showError(input, msgKey) {
    var errorEl = document.getElementById(input.id + '-error');
    input.setAttribute('aria-invalid', 'true');
    if (errorEl) {
      errorEl.textContent = t(msgKey);
      errorEl.removeAttribute('hidden');
    }
  }

  function clearError(input) {
    var errorEl = document.getElementById(input.id + '-error');
    input.removeAttribute('aria-invalid');
    if (errorEl) {
      errorEl.textContent = '';
      errorEl.setAttribute('hidden', '');
    }
  }

  function validateInput(input) {
    if (!input.value.trim() && input.required) {
      showError(input, 'form.error.required');
      return false;
    }
    if (input.type === 'email' && input.value && !isValidEmail(input.value)) {
      showError(input, 'form.error.email');
      return false;
    }
    clearError(input);
    return true;
  }

  /* Validation en temps réel (à la perte du focus) — SC 3.3.1 A */
  form.querySelectorAll('input, select, textarea').forEach(function (input) {
    input.addEventListener('blur',  function () { validateInput(input); });
    input.addEventListener('input', function () {
      if (input.getAttribute('aria-invalid') === 'true') validateInput(input);
    });
  });

  /* Soumission */
  form.addEventListener('submit', function (e) {
    e.preventDefault();

    var hasErrors      = false;
    var firstErrorEl   = null;

    form.querySelectorAll('input, select, textarea').forEach(function (input) {
      var valid = validateInput(input);
      if (!valid && !firstErrorEl) firstErrorEl = input;
      if (!valid) hasErrors = true;
    });

    if (hasErrors) {
      /* SC 3.3.1 A — déplacer le focus vers la première erreur */
      if (firstErrorEl) firstErrorEl.focus();
      if (statusRegion) {
        statusRegion.className    = 'form-status form-status--error';
        statusRegion.textContent  = t('form.error.generic');
        statusRegion.removeAttribute('hidden');
      }
      return;
    }

    /* Succès simulé */
    form.reset();
    if (statusRegion) {
      statusRegion.className   = 'form-status form-status--success';
      statusRegion.textContent = t('form.success');
      statusRegion.removeAttribute('hidden');
      /* SC 4.1.3 AA — déplacer le focus vers le message de succès */
      statusRegion.setAttribute('tabindex', '-1');
      statusRegion.focus();
    }
  });
})();
