/* ============================================
   ANCHOR & ARBOR — Gallery + Lightbox JS
   ============================================ */

(function () {
  'use strict';

  // --- Filter tabs ---
  var filterBtns  = document.querySelectorAll('.filter-btn');
  var galleryItems = document.querySelectorAll('.gallery-item');

  filterBtns.forEach(function (btn) {
    btn.addEventListener('click', function () {
      filterBtns.forEach(function (b) { b.classList.remove('active'); });
      btn.classList.add('active');

      var filter = btn.getAttribute('data-filter');
      galleryItems.forEach(function (item) {
        if (filter === 'all' || item.getAttribute('data-category') === filter) {
          item.style.display = '';
          setTimeout(function () { item.style.opacity = '1'; item.style.transform = 'scale(1)'; }, 10);
        } else {
          item.style.opacity = '0';
          item.style.transform = 'scale(0.95)';
          setTimeout(function () { item.style.display = 'none'; }, 250);
        }
      });
    });
  });

  // --- Lightbox ---
  var lightbox      = document.getElementById('lightbox');
  var lbImg         = document.getElementById('lb-img');
  var lbCaption     = document.getElementById('lb-caption');
  var lbClose       = document.getElementById('lb-close');
  var lbPrev        = document.getElementById('lb-prev');
  var lbNext        = document.getElementById('lb-next');
  var currentIndex  = 0;
  var visibleItems  = [];

  function openLightbox(index) {
    visibleItems = Array.from(document.querySelectorAll('.gallery-item:not([style*="display: none"]) .gallery-img'));
    currentIndex = index;
    showImage(currentIndex);
    lightbox.classList.add('open');
    document.body.style.overflow = 'hidden';
  }

  function closeLightbox() {
    lightbox.classList.remove('open');
    document.body.style.overflow = '';
  }

  function showImage(idx) {
    var img = visibleItems[idx];
    if (!img) return;
    lbImg.src = img.src;
    lbImg.alt = img.alt;
    lbCaption.textContent = img.getAttribute('data-caption') || img.alt;
  }

  if (lightbox) {
    document.querySelectorAll('.gallery-item').forEach(function (item, i) {
      item.addEventListener('click', function () {
        visibleItems = Array.from(document.querySelectorAll('.gallery-item:not([style*="display: none"]) .gallery-img'));
        var img = item.querySelector('.gallery-img');
        var idx = visibleItems.indexOf(img);
        openLightbox(idx >= 0 ? idx : 0);
      });
    });

    lbClose.addEventListener('click', closeLightbox);
    lightbox.addEventListener('click', function (e) {
      if (e.target === lightbox) closeLightbox();
    });

    lbPrev.addEventListener('click', function () {
      currentIndex = (currentIndex - 1 + visibleItems.length) % visibleItems.length;
      showImage(currentIndex);
    });

    lbNext.addEventListener('click', function () {
      currentIndex = (currentIndex + 1) % visibleItems.length;
      showImage(currentIndex);
    });

    document.addEventListener('keydown', function (e) {
      if (!lightbox.classList.contains('open')) return;
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowLeft') { currentIndex = (currentIndex - 1 + visibleItems.length) % visibleItems.length; showImage(currentIndex); }
      if (e.key === 'ArrowRight') { currentIndex = (currentIndex + 1) % visibleItems.length; showImage(currentIndex); }
    });
  }

})();
