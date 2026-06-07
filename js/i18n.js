/* =============================================
   Peluches & Compagnie — Système i18n
   SC 3.1.1 A  — Langue de la page
   SC 3.1.2 AA — Langue des parties
   ============================================= */

'use strict';

/* eslint-disable no-unused-vars */

const TRANSLATIONS = {
  /* ========== FRANÇAIS ========== */
  fr: {
    /* Lien d'évitement */
    'skip.main': 'Aller au contenu principal',

    /* Marque */
    'brand.name': 'Peluches & Compagnie',
    'brand.tagline': 'Votre boutique de peluches artisanales',

    /* Navigation */
    'nav.label':    'Navigation principale',
    'nav.home':     'Accueil',
    'nav.products': 'Nos Peluches',
    'nav.lion':     'Léo le Lion',
    'nav.contact':  'Contact',

    /* Sélecteur de langue */
    'lang.label': 'Changer la langue',
    'lang.fr':    'FR',
    'lang.en':    'EN',

    /* Pied de page */
    'footer.nav.label':    'Navigation du pied de page',
    'footer.address.title':'Notre Boutique',
    'footer.contact.title':'Contact',
    'footer.links.title':  'Liens Rapides',
    'footer.address':      '12 rue des Peluches, 75001 Paris, France',
    'footer.phone':        '+33 1 23 45 67 89',
    'footer.email':        'bonjour@peluches-compagnie.fr',
    'footer.hours':        'Lun–Sam : 10h–19h',
    'footer.copyright':    '© 2025 Peluches & Compagnie. Tous droits réservés.',

    /* Fil d'Ariane */
    'breadcrumb.label':    "Fil d'Ariane",
    'breadcrumb.home':     'Accueil',
    'breadcrumb.products': 'Nos Peluches',

    /* Accueil — Carrousel */
    'carousel.label': 'Peluches en vedette',
    'carousel.prev':  'Produit précédent',
    'carousel.next':  'Produit suivant',
    'carousel.pause': 'Mettre en pause le défilement automatique',
    'carousel.play':  'Reprendre le défilement automatique',
    'carousel.status':'Produit {current} sur {total}',

    /* Diapositive 1 — Lion */
    'slide.lion.title':   'Léo le Lion',
    'slide.lion.desc':    'Une peluche lion majestueuse avec une crinière dorée soyeuse. Idéale dès 3 ans.',
    'slide.lion.price':   '24,99\u202f€',
    'slide.lion.cta':     'Voir Léo le Lion',
    'slide.lion.img.alt': 'Peluche lion dorée avec grande crinière rousse, assise, mesurant 35 cm de hauteur',

    /* Diapositive 2 — Perroquet */
    'slide.parrot.title':   'Kiwi le Perroquet',
    'slide.parrot.desc':    'Un perroquet coloré et bavard — en version silencieuse ! Plumes douces multicolores.',
    'slide.parrot.price':   '19,99\u202f€',
    'slide.parrot.cta':     'Voir Kiwi le Perroquet',
    'slide.parrot.img.alt': 'Peluche perroquet aux plumes vertes, rouges et bleues, perché sur un bâton de bois',

    /* Diapositive 3 — Lapin */
    'slide.rabbit.title':   'Bébé Lapin',
    'slide.rabbit.desc':    'Un adorable lapin tout doux, avec de longues oreilles en velours rose. Parfait pour bébé.',
    'slide.rabbit.price':   '18,99\u202f€',
    'slide.rabbit.cta':     'Voir Bébé Lapin',
    'slide.rabbit.img.alt': 'Peluche lapin blanc avec de longues oreilles roses, nez brodé marron, assis',

    /* Boutique */
    'store.section.label': 'Notre boutique physique',
    'store.title':         'Venez nous rendre visite',
    'store.desc':          'Notre boutique parisienne vous accueille du lundi au samedi. Venez toucher et choisir votre peluche idéale dans un cadre chaleureux et convivial.',
    'store.img.alt':       'Intérieur de la boutique Peluches & Compagnie : rayons en bois colorés remplis de peluches variées, éclairage chaleureux',
    'store.cta':           'Voir nos produits',
    'store.address.label': 'Adresse',
    'store.phone.label':   'Téléphone',

    /* Page liste des produits */
    'products.h1':         'Nos Peluches',
    'products.intro':      'Découvrez notre collection complète de 9 peluches artisanales. Chacune est fabriquée avec soin, en matériaux de qualité, pour le bonheur de petits et grands.',
    'products.grid.label': 'Liste des produits',

    /* Noms des produits */
    'product.lion.name':     'Léo le Lion',
    'product.lion.desc':     'Peluche lion avec crinière dorée, 35 cm',
    'product.lion.price':    '24,99\u202f€',
    'product.lion.img.alt':  'Peluche lion dorée avec grande crinière rousse, assise, 35 cm',

    'product.parrot.name':     'Kiwi le Perroquet',
    'product.parrot.desc':     'Perroquet multicolore en peluche, 28 cm',
    'product.parrot.price':    '19,99\u202f€',
    'product.parrot.img.alt':  'Peluche perroquet colorée aux plumes vertes et rouges, 28 cm',

    'product.rabbit.name':     'Bébé Lapin',
    'product.rabbit.desc':     'Lapin blanc tout doux en velours, 30 cm',
    'product.rabbit.price':    '18,99\u202f€',
    'product.rabbit.img.alt':  'Peluche lapin blanc moelleux avec longues oreilles roses, 30 cm',

    'product.bear.name':       'Nounours Doux',
    'product.bear.desc':       'Ours en peluche brun caramel classique, 40 cm',
    'product.bear.price':      '22,99\u202f€',
    'product.bear.img.alt':    'Peluche ours brun classique avec ruban rouge, 40 cm',

    'product.elephant.name':   "Ellie l'Éléphant",
    'product.elephant.desc':   'Éléphant gris perle avec grandes oreilles, 32 cm',
    'product.elephant.price':  '27,99\u202f€',
    'product.elephant.img.alt':'Peluche éléphant gris perle avec grandes oreilles en tissu, 32 cm',

    'product.fox.name':        'Rox le Renard',
    'product.fox.desc':        'Renard orange rusé avec queue touffue, 33 cm',
    'product.fox.price':       '21,99\u202f€',
    'product.fox.img.alt':     'Peluche renard orange avec museau blanc, oreilles pointues et longue queue touffue, 33 cm',

    'product.koala.name':      'Koko le Koala',
    'product.koala.desc':      'Koala gris doux accroché à son bambou, 25 cm',
    'product.koala.price':     '23,99\u202f€',
    'product.koala.img.alt':   'Peluche koala gris avec grandes oreilles rondes, tenant un brin de bambou, 25 cm',

    'product.unicorn.name':    'Bella la Licorne',
    'product.unicorn.desc':    'Licorne arc-en-ciel magique avec crinière multicolore, 38 cm',
    'product.unicorn.price':   '29,99\u202f€',
    'product.unicorn.img.alt': 'Peluche licorne blanche avec crinière et queue arc-en-ciel, corne argentée, 38 cm',

    'product.panda.name':      'Po le Panda',
    'product.panda.desc':      'Panda noir et blanc câlin avec bambou, 36 cm',
    'product.panda.price':     '25,99\u202f€',
    'product.panda.img.alt':   'Peluche panda noir et blanc assis avec une branche de bambou, 36 cm',

    /* Bouton "Voir" générique */
    'product.view': 'Voir le produit',

    /* Détail produit — Léo le Lion */
    'product.detail.h1':                  'Léo le Lion',
    'product.detail.price':               '24,99\u202f€',
    'product.detail.desc':                "Léo le Lion est une peluche magistrale qui fera le bonheur de tous les enfants. Avec sa majestueuse crinière dorée en fibres soyeuses et ses grands yeux ronds, il dégage une présence royale dans toute chambre d'enfant.",
    'product.detail.long.desc':           'Fabriqué à partir de fibres de polyester super douces, Léo est hypoallergénique et lavable en machine. Sa crinière est réalisée en fibres longues spécialement traitées pour rester douces et volumineuses après chaque lavage. Parfait comme premier animal de compagnie en peluche pour les tout-petits, ou comme compagnon pour les plus grands.',
    'product.detail.specs.h':             'Caractéristiques',
    'product.detail.spec.material.label': 'Matière',
    'product.detail.spec.material.value': 'Polyester 100 % hypoallergénique',
    'product.detail.spec.size.label':     'Dimensions',
    'product.detail.spec.size.value':     '35 cm de haut, 25 cm de large',
    'product.detail.spec.age.label':      'Âge recommandé',
    'product.detail.spec.age.value':      'Dès 3 ans (CE EN71)',
    'product.detail.spec.wash.label':     'Entretien',
    'product.detail.spec.wash.value':     'Lavable en machine à 30 °C',
    'product.detail.quantity':            'Quantité',
    'product.detail.add.cart':            'Ajouter au panier',
    'product.detail.cart.added':          'Léo le Lion a été ajouté à votre panier.',
    'product.detail.related.h':           'Vous pourriez aussi aimer',
    'product.detail.img.alt':             'Léo le Lion, peluche lion 35 cm, vue de face : crinière dorée, yeux ronds, assis',
    'product.detail.img2.alt':            'Léo le Lion, vue de côté montrant la crinière volumineuse et la texture soyeuse',

    /* Formulaire de contact */
    'contact.h1':               'Contact & Commande',
    'contact.intro':            "Vous souhaitez commander une peluche personnalisée ou simplement nous contacter ? Remplissez ce formulaire et nous vous répondrons sous 48\u202fh.",
    'form.required.note':       "Les champs marqués d'un * sont obligatoires.",
    'form.personal.legend':     'Vos coordonnées',
    'form.firstname.label':     'Prénom',
    'form.firstname.placeholder':'Ex : Marie',
    'form.lastname.label':      'Nom',
    'form.lastname.placeholder':'Ex : Dupont',
    'form.email.label':         'Adresse e-mail',
    'form.email.placeholder':   'marie.dupont@exemple.com',
    'form.phone.label':         'Téléphone (facultatif)',
    'form.phone.placeholder':   '+33 6 12 34 56 78',
    'form.order.legend':        'Votre demande',
    'form.product.label':       'Peluche souhaitée',
    'form.product.default':     'Sélectionnez une peluche',
    'form.quantity.label':      'Quantité',
    'form.message.label':       'Message ou demande personnalisée',
    'form.message.placeholder': 'Décrivez votre demande, personnalisation souhaitée…',
    'form.submit':              'Envoyer ma demande',
    'form.success':             'Merci ! Votre demande a bien été envoyée. Nous vous répondrons dans les 48\u202fheures.',
    'form.error.required':      'Ce champ est obligatoire.',
    'form.error.email':         'Veuillez saisir une adresse e-mail valide.',
    'form.error.generic':       'Certains champs contiennent des erreurs. Veuillez les corriger.',
  },

  /* ========== ENGLISH ========== */
  en: {
    'skip.main': 'Skip to main content',

    'brand.name':    'Plush & Co',
    'brand.tagline': 'Your handcrafted stuffed animal shop',

    'nav.label':    'Main navigation',
    'nav.home':     'Home',
    'nav.products': 'Our Plushies',
    'nav.lion':     'Leo the Lion',
    'nav.contact':  'Contact',

    'lang.label': 'Change language',
    'lang.fr':    'FR',
    'lang.en':    'EN',

    'footer.nav.label':    'Footer navigation',
    'footer.address.title':'Our Shop',
    'footer.contact.title':'Contact',
    'footer.links.title':  'Quick Links',
    'footer.address':      '12 rue des Peluches, 75001 Paris, France',
    'footer.phone':        '+33\u00a01\u00a023\u00a045\u00a067\u00a089',
    'footer.email':        'hello@plush-co.com',
    'footer.hours':        'Mon–Sat: 10\u202fam–7\u202fpm',
    'footer.copyright':    '© 2025 Plush & Co. All rights reserved.',

    'breadcrumb.label':    'Breadcrumb',
    'breadcrumb.home':     'Home',
    'breadcrumb.products': 'Our Plushies',

    'carousel.label': 'Featured plushies',
    'carousel.prev':  'Previous product',
    'carousel.next':  'Next product',
    'carousel.pause': 'Pause automatic slideshow',
    'carousel.play':  'Resume automatic slideshow',
    'carousel.status':'Product {current} of {total}',

    'slide.lion.title':   'Leo the Lion',
    'slide.lion.desc':    'A majestic lion plush with a silky golden mane. Suitable from 3 years old.',
    'slide.lion.price':   '€24.99',
    'slide.lion.cta':     'View Leo the Lion',
    'slide.lion.img.alt': 'Golden lion plush with large auburn mane, seated, 35 cm tall',

    'slide.parrot.title':   'Kiwi the Parrot',
    'slide.parrot.desc':    'A colourful chatty parrot — in its silent version! Soft multicoloured feathers.',
    'slide.parrot.price':   '€19.99',
    'slide.parrot.cta':     'View Kiwi the Parrot',
    'slide.parrot.img.alt': 'Parrot plush with green, red and blue feathers, perched on a wooden stick',

    'slide.rabbit.title':   'Baby Bunny',
    'slide.rabbit.desc':    'An adorable soft bunny with long pink velvet ears. Perfect for babies.',
    'slide.rabbit.price':   '€18.99',
    'slide.rabbit.cta':     'View Baby Bunny',
    'slide.rabbit.img.alt': 'White fluffy rabbit plush with long pink ears, brown embroidered nose, seated',

    'store.section.label': 'Our physical store',
    'store.title':         'Come visit us',
    'store.desc':          'Our Parisian store welcomes you Monday to Saturday. Come feel and choose your ideal plush toy in a warm and welcoming setting.',
    'store.img.alt':       'Interior of Plush & Co shop: colourful wooden shelves filled with various stuffed animals, warm lighting',
    'store.cta':           'See our products',
    'store.address.label': 'Address',
    'store.phone.label':   'Phone',

    'products.h1':         'Our Plushies',
    'products.intro':      'Discover our complete collection of 9 handcrafted plush toys. Each is carefully made with quality materials, for the joy of young and old alike.',
    'products.grid.label': 'Product list',

    'product.lion.name':     'Leo the Lion',
    'product.lion.desc':     'Lion plush with golden mane, 35 cm',
    'product.lion.price':    '€24.99',
    'product.lion.img.alt':  'Golden lion plush with large auburn mane, seated, 35 cm',

    'product.parrot.name':     'Kiwi the Parrot',
    'product.parrot.desc':     'Multicoloured parrot plush, 28 cm',
    'product.parrot.price':    '€19.99',
    'product.parrot.img.alt':  'Colourful parrot plush with green and red feathers, 28 cm',

    'product.rabbit.name':     'Baby Bunny',
    'product.rabbit.desc':     'All-soft white velvet bunny, 30 cm',
    'product.rabbit.price':    '€18.99',
    'product.rabbit.img.alt':  'Fluffy white bunny plush with long pink ears, 30 cm',

    'product.bear.name':       'Fluffy Bear',
    'product.bear.desc':       'Classic caramel brown teddy bear, 40 cm',
    'product.bear.price':      '€22.99',
    'product.bear.img.alt':    'Classic brown teddy bear with red ribbon, 40 cm',

    'product.elephant.name':   'Ellie the Elephant',
    'product.elephant.desc':   'Pearl grey elephant with large ears, 32 cm',
    'product.elephant.price':  '€27.99',
    'product.elephant.img.alt':'Pearl grey elephant plush with large fabric ears, 32 cm',

    'product.fox.name':        'Rox the Fox',
    'product.fox.desc':        'Crafty orange fox with a bushy tail, 33 cm',
    'product.fox.price':       '€21.99',
    'product.fox.img.alt':     'Orange fox plush with white muzzle, pointed ears and long bushy tail, 33 cm',

    'product.koala.name':      'Koko the Koala',
    'product.koala.desc':      'Soft grey koala clinging to bamboo, 25 cm',
    'product.koala.price':     '€23.99',
    'product.koala.img.alt':   'Grey koala plush with large round ears, holding a bamboo shoot, 25 cm',

    'product.unicorn.name':    'Bella the Unicorn',
    'product.unicorn.desc':    'Magical rainbow unicorn with multicoloured mane, 38 cm',
    'product.unicorn.price':   '€29.99',
    'product.unicorn.img.alt': 'White unicorn plush with rainbow mane and tail, silver horn, 38 cm',

    'product.panda.name':      'Po the Panda',
    'product.panda.desc':      'Cuddly black and white panda with bamboo, 36 cm',
    'product.panda.price':     '€25.99',
    'product.panda.img.alt':   'Black and white panda plush seated with a bamboo branch, 36 cm',

    'product.view': 'View product',

    'product.detail.h1':                  'Leo the Lion',
    'product.detail.price':               '€24.99',
    'product.detail.desc':                "Leo the Lion is a magnificent plush that will delight children of all ages. With his majestic golden mane made from silky fibres and his big round eyes, he brings a royal presence to any child's bedroom.",
    'product.detail.long.desc':           'Made from super-soft polyester fibres, Leo is hypoallergenic and machine washable. His mane is crafted from specially treated long fibres that stay soft and voluminous after every wash. Perfect as a first stuffed animal for toddlers, or as a companion for older children.',
    'product.detail.specs.h':             'Specifications',
    'product.detail.spec.material.label': 'Material',
    'product.detail.spec.material.value': '100% hypoallergenic polyester',
    'product.detail.spec.size.label':     'Dimensions',
    'product.detail.spec.size.value':     '35 cm tall, 25 cm wide',
    'product.detail.spec.age.label':      'Recommended age',
    'product.detail.spec.age.value':      'From 3 years old (CE EN71)',
    'product.detail.spec.wash.label':     'Care',
    'product.detail.spec.wash.value':     'Machine washable at 30\u202f°C',
    'product.detail.quantity':            'Quantity',
    'product.detail.add.cart':            'Add to cart',
    'product.detail.cart.added':          'Leo the Lion has been added to your cart.',
    'product.detail.related.h':           'You might also like',
    'product.detail.img.alt':             'Leo the Lion, 35 cm lion plush, front view: golden mane, round eyes, seated',
    'product.detail.img2.alt':            'Leo the Lion, side view showing the voluminous mane and silky texture',

    'contact.h1':               'Contact & Order',
    'contact.intro':            "Would you like to order a personalised plush or just get in touch? Fill out this form and we'll get back to you within 48\u202fhours.",
    'form.required.note':       'Fields marked with * are required.',
    'form.personal.legend':     'Your details',
    'form.firstname.label':     'First name',
    'form.firstname.placeholder':'E.g.: Marie',
    'form.lastname.label':      'Last name',
    'form.lastname.placeholder':'E.g.: Dupont',
    'form.email.label':         'Email address',
    'form.email.placeholder':   'marie.dupont@example.com',
    'form.phone.label':         'Phone (optional)',
    'form.phone.placeholder':   '+33 6 12 34 56 78',
    'form.order.legend':        'Your enquiry',
    'form.product.label':       'Plush toy of interest',
    'form.product.default':     'Select a plush toy',
    'form.quantity.label':      'Quantity',
    'form.message.label':       'Message or custom order details',
    'form.message.placeholder': 'Describe your request, desired personalisation…',
    'form.submit':              'Send my enquiry',
    'form.success':             "Thank you! Your enquiry has been sent. We'll get back to you within 48\u202fhours.",
    'form.error.required':      'This field is required.',
    'form.error.email':         'Please enter a valid email address.',
    'form.error.generic':       'Some fields contain errors. Please correct them.',
  }
};

/* Langue active (persistée) */
let _currentLang = localStorage.getItem('plush-lang') || 'fr';

/**
 * Retourne la traduction d'une clé.
 * SC 3.1.1 A — exposée globalement pour main.js
 * @param {string} key
 * @param {string} [lang]
 * @returns {string}
 */
function t(key, lang) {
  const l = lang || _currentLang;
  return (TRANSLATIONS[l] && TRANSLATIONS[l][key] !== undefined)
    ? TRANSLATIONS[l][key]
    : key;
}

/**
 * Applique toutes les traductions au DOM.
 * SC 3.1.1 A — met à jour l'attribut lang du document.
 * @param {string} lang
 */
function setLang(lang) {
  if (!TRANSLATIONS[lang]) return;
  _currentLang = lang;
  localStorage.setItem('plush-lang', lang);

  /* SC 3.1.1 A — langue du document */
  document.documentElement.lang = lang;

  /* Titre de page */
  const titleKey = document.documentElement.dataset.titleKey;
  if (titleKey) document.title = t(titleKey);

  /* Contenu texte */
  document.querySelectorAll('[data-i18n]').forEach(function (el) {
    var val = t(el.dataset.i18n);
    if (val !== el.dataset.i18n) el.textContent = val;
  });

  /* Attribut placeholder */
  document.querySelectorAll('[data-i18n-placeholder]').forEach(function (el) {
    var val = t(el.dataset.i18nPlaceholder);
    if (val !== el.dataset.i18nPlaceholder) el.placeholder = val;
  });

  /* Attribut alt */
  document.querySelectorAll('[data-i18n-alt]').forEach(function (el) {
    var val = t(el.dataset.i18nAlt);
    if (val !== el.dataset.i18nAlt) el.alt = val;
  });

  /* Attribut aria-label */
  document.querySelectorAll('[data-i18n-aria-label]').forEach(function (el) {
    var val = t(el.dataset.i18nAriaLabel);
    if (val !== el.dataset.i18nAriaLabel) el.setAttribute('aria-label', val);
  });

  /* Boutons de langue — SC 1.4.1 — aria-pressed signale l'état actif */
  document.querySelectorAll('.lang-btn').forEach(function (btn) {
    btn.setAttribute('aria-pressed', btn.dataset.lang === lang ? 'true' : 'false');
  });

  _markCurrentNavLink();
}

/**
 * Marque le lien de navigation de la page courante.
 * SC 2.4.4 A — le contexte du lien courant est rendu explicite via aria-current.
 */
function _markCurrentNavLink() {
  var currentFile = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-link').forEach(function (link) {
    var linkFile = (link.getAttribute('href') || '').split('/').pop();
    if (linkFile === currentFile || (currentFile === '' && linkFile === 'index.html')) {
      link.setAttribute('aria-current', 'page');
    } else {
      link.removeAttribute('aria-current');
    }
  });
}

/** Initialisation */
function initI18n() {
  setLang(_currentLang);
  document.querySelectorAll('.lang-btn').forEach(function (btn) {
    btn.addEventListener('click', function () {
      setLang(btn.dataset.lang);
    });
  });
}

/* Exposition globale pour main.js */
window.PlushApp = { t: t, setLang: setLang };

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initI18n);
} else {
  initI18n();
}
