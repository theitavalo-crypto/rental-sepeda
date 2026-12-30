/* ============================================================
   RENTAL SEPEDA — script.js
   ============================================================ */

// ===== KONFIGURASI =====
// Ganti nomor ini dengan nomor WhatsApp bisnis Anda (format: 62xxxxxxxxxx)
const WA_NUMBER = '6281234567890';

/**
 * Membuka WhatsApp dengan pesan yang sudah di-encode.
 */
function openWhatsApp(message) {
  const encoded = encodeURIComponent(message);
  const url = `https://wa.me/${WA_NUMBER}?text=${encoded}`;
  window.open(url, '_blank', 'noopener,noreferrer');
}

document.addEventListener('DOMContentLoaded', () => {

  // 1. Tombol dengan atribut data-wa → buka WhatsApp
  document.querySelectorAll('[data-wa]').forEach((button) => {
    button.addEventListener('click', () => {
      const message = button.getAttribute('data-wa') || 'Halo Rental Sepeda!';
      openWhatsApp(message);
    });
  });

  // 2. Smooth scroll untuk navigasi
  document.querySelectorAll('.nav-links a').forEach((link) => {
    link.addEventListener('click', (e) => {
      const targetId = link.getAttribute('href');
      if (targetId && targetId.startsWith('#')) {
        e.preventDefault();
        const targetEl = document.querySelector(targetId);
        if (targetEl) {
          targetEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }
    });
  });

});