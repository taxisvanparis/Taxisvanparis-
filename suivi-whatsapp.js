/* Compte un clic sur un lien WhatsApp de l'entreprise comme conversion Google Ads
   (« Résa & Contact whatsapp »). */
document.addEventListener('click', function (e) {
  var a = e.target.closest && e.target.closest('a[href*="wa.me/33667402005"]');
  if (!a) return;
  window.dataLayer = window.dataLayer || [];
  (function () { window.dataLayer.push(arguments); })(
    'event', 'conversion', { send_to: 'AW-18457429787/XO3cCPLzoYIdEJuOmOFE' });
}, true);
