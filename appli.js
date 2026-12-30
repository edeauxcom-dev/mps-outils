// Bouton « Installer l'appli » du Hub.
// Volontairement sans service worker : aucune copie du Hub n'est gardée sur les appareils,
// donc chaque mise à jour d'index.html arrive chez tout le monde sans réinstallation.
(function () {
  const installee = window.matchMedia('(display-mode: standalone)').matches || navigator.standalone === true;
  if (installee) return;

  const ua = navigator.userAgent;
  const iOS = /iPhone|iPad|iPod/.test(ua) || (/Macintosh/.test(ua) && navigator.maxTouchPoints > 1);
  const android = /Android/.test(ua);
  const safariMac = !iOS && /Macintosh/.test(ua) && /Safari/.test(ua) && !/Chrome|Edg|Firefox/.test(ua);

  let titre, etapes;
  if (iOS) {
    titre = 'Sur iPhone ou iPad';
    etapes = ['Ouvre cette page dans <b>Safari</b>.',
      'Touche <b>Partager</b> (il peut être caché derrière les trois points <b>•••</b>).',
      'Choisis <b>Sur l\'écran d\'accueil</b> et laisse activée l\'option d\'ouverture en appli web si elle s\'affiche.',
      'Touche <b>Ajouter</b>.'];
  } else if (android) {
    titre = 'Sur Android';
    etapes = ['Ouvre cette page dans <b>Chrome</b>.',
      'Touche les trois points <b>⋮</b> en haut à droite.',
      'Choisis <b>Installer et créer un raccourci</b>, puis <b>Installer</b>.'];
  } else if (safariMac) {
    titre = 'Sur Mac, avec Safari';
    etapes = ['Ouvre le menu <b>Fichier</b>.', 'Choisis <b>Ajouter au Dock</b>, puis <b>Ajouter</b>.'];
  } else {
    titre = 'Sur ordinateur';
    etapes = ['Ouvre cette page dans <b>Chrome</b>.',
      'Clique sur les trois points <b>⋮</b> en haut à droite.',
      'Choisis <b>Caster, enregistrer et partager</b>, puis <b>Installer la page en tant qu\'appli</b>.'];
  }

  const style = document.createElement('style');
  style.textContent = `
    .appli-btn{margin-left:auto;background:rgba(11,61,102,.5);-webkit-backdrop-filter:blur(14px) saturate(160%);backdrop-filter:blur(14px) saturate(160%);color:#fff;border:1px solid rgba(255,255,255,.55);border-radius:30px;
      padding:11px 20px;min-height:44px;font:700 .85rem 'DM Sans',sans-serif;cursor:pointer;box-shadow:0 4px 14px rgba(0,0,0,.15);}
    .appli-btn:hover{background:rgba(11,61,102,.8);}
    .appli-btn:focus-visible,.appli-aide button:focus-visible{outline:3px solid #f0b93a;outline-offset:2px;}
    .appli-aide{margin:auto;background:#fff;border:none;border-radius:var(--radius);padding:1.6rem;width:min(420px,calc(100vw - 2rem));
      box-shadow:0 20px 60px rgba(0,0,0,.3);color:var(--noir);}
    .appli-aide::backdrop{background:rgba(17,40,65,.55);}
    .appli-aide h2{text-shadow:none;font:600 1.3rem 'Outfit',sans-serif;margin-bottom:.3rem;}
    .appli-aide p{color:var(--gris);font-size:.88rem;margin-bottom:1rem;}
    .appli-aide ol{padding-left:1.3rem;margin-bottom:1.3rem;}
    .appli-aide li{font-size:.95rem;line-height:1.5;margin-bottom:.55rem;}
    .appli-aide button{width:100%;min-height:44px;border:none;border-radius:30px;background:var(--bleu-dark);color:#fff;
      font:700 .9rem 'DM Sans',sans-serif;cursor:pointer;}
    @media(max-width:560px){.appli-btn{padding:0 14px;}}`;
  document.head.appendChild(style);

  const aide = document.createElement('dialog');
  aide.className = 'appli-aide';
  aide.setAttribute('aria-labelledby', 'appli-titre');
  aide.innerHTML = `<h2 id="appli-titre">Installer l'appli Hub MPS</h2><p>${titre}</p>
    <ol>${etapes.map(e => `<li>${e}</li>`).join('')}</ol>
    <form method="dialog"><button>C'est compris</button></form>`;
  document.body.appendChild(aide);

  const btn = document.createElement('button');
  btn.type = 'button';
  btn.className = 'appli-btn';
  btn.textContent = "📲 Installer l'appli";
  document.querySelector('.hero-top').appendChild(btn);

  // Quand le navigateur sait installer directement, on ouvre sa fenêtre ; sinon, le pas-à-pas.
  let invite = null;
  window.addEventListener('beforeinstallprompt', e => { e.preventDefault(); invite = e; });
  window.addEventListener('appinstalled', () => btn.remove());
  btn.addEventListener('click', () => {
    if (invite) { invite.prompt(); invite = null; } else aide.showModal();
  });
})();
