// Commun aux trois tableaux de bord (fichier identique dans chaque dossier) :
// bandeau de licence et installation sur l'ordinateur ou le téléphone.
// La licence est contrôlée par le serveur ; ici on ne fait que l'afficher.
(function () {
  var css = document.createElement('style')
  css.textContent =
    '#licenceBandeau{padding:11px 20px;font-size:13.5px;line-height:1.45;font-weight:600;text-align:center}' +
    '#licenceBandeau.alerte{background:#FFF4D6;color:#6B4E00;border-bottom:1px solid #F0D58A}' +
    '#licenceBandeau.fin{background:#FBE3E0;color:#8A1F14;border-bottom:1px solid #EFB4AD}' +
    '#installer{position:fixed;right:18px;bottom:18px;z-index:2000;display:flex;box-shadow:0 6px 24px rgba(0,0,0,.25);border-radius:10px;overflow:hidden}' +
    '#installer button{border:0;background:#1A5319;color:#fff;font:600 14px sans-serif;padding:12px 16px;min-height:44px;cursor:pointer}' +
    '#installer button+button{border-left:1px solid rgba(255,255,255,.25);padding:12px 14px}' +
    '@media print{#installer,#licenceBandeau{display:none!important}}'
  document.head.appendChild(css)

  window.afficherLicence = function (licence) {
    var el = document.getElementById('licenceBandeau')
    if (!el) return
    var message = licence && licence.message
    el.hidden = !message
    el.textContent = message || ''
    el.className = licence && licence.etat === 'active' ? 'alerte' : 'fin'
    document.body.classList.toggle('licence-finie', !!licence && licence.etat !== 'active')
  }

  if ('serviceWorker' in navigator) {
    navigator.serviceWorker.register('sw.js').catch(function (e) { console.warn('sw', e) })
  }

  // Chrome et Edge signalent eux-mêmes que la page peut être installée. Ailleurs,
  // le bouton n'apparaît pas et le site reste utilisable normalement.
  var invite = null
  function retirer() { var b = document.getElementById('installer'); if (b) b.remove() }
  window.addEventListener('beforeinstallprompt', function (e) {
    e.preventDefault()
    invite = e
    if (document.getElementById('installer')) return
    var boite = document.createElement('div')
    boite.id = 'installer'
    var oui = document.createElement('button')
    oui.textContent = "Installer l'application"
    oui.onclick = function () { retirer(); if (invite) { invite.prompt(); invite = null } }
    var non = document.createElement('button')
    non.textContent = '×'
    non.setAttribute('aria-label', 'Fermer')
    non.onclick = retirer
    boite.appendChild(oui); boite.appendChild(non)
    document.body.appendChild(boite)
  })
  window.addEventListener('appinstalled', retirer)
})()
