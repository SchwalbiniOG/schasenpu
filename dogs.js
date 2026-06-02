(function () {
  function dogCardHTML(d) {
    var tags = (d.tags || []).slice(0, 2).map(function (t) {
      return '<span class="dog-tag">' + t + '</span>';
    }).join('');
    return (
      '<button class="dog-card" data-dog-id="' + d.id + '">' +
        '<div class="dog-photo" data-tone="' + d.tone + '">' + d.emoji + '</div>' +
        '<div class="dog-info">' +
          '<div class="dog-name">' + d.name + '</div>' +
          '<div class="dog-meta">' + d.breed + ' · ' + d.age + ' · ' + d.sex + '</div>' +
          '<div class="dog-tags">' + tags + '</div>' +
        '</div>' +
      '</button>'
    );
  }

  window.renderDogs = function (container, list) {
    if (!container) return;
    container.innerHTML = (list || []).map(dogCardHTML).join('');
    container.addEventListener('click', function (e) {
      var card = e.target.closest('[data-dog-id]');
      if (!card) return;
      var dog = (window.DOGS || []).find(function (d) { return d.id === card.dataset.dogId; });
      if (dog) openDogModal(dog);
    });
  };

  function openDogModal(d) {
    var modal = document.getElementById('dog-modal');
    if (!modal) return;
    var facts = [
      ['Rasse', d.breed], ['Alter', d.age], ['Geschlecht', d.sex],
      ['Größe', d.size], ['Gewicht', d.weight], ['Mag besonders', d.likes]
    ].map(function (kv) {
      return '<div><dt>' + kv[0] + '</dt><dd>' + kv[1] + '</dd></div>';
    }).join('');
    var tagHTML = (d.tags || []).map(function (t) {
      return '<span class="dog-tag">' + t + '</span>';
    }).join('');
    modal.innerHTML =
      '<div class="modal" role="document">' +
        '<div class="modal-header" style="font-size:6rem">' +
          '<button class="modal-close" aria-label="Schließen">✕</button>' +
          d.emoji +
        '</div>' +
        '<div class="modal-body">' +
          '<h2>' + d.name + '</h2>' +
          '<div class="modal-meta">' + d.breed + ' · ' + d.age + ' · ' + d.sex + '</div>' +
          '<div class="dog-tags" style="margin-bottom:1.2rem">' + tagHTML + '</div>' +
          '<p>' + d.story + '</p>' +
          '<dl class="modal-facts">' + facts + '</dl>' +
          (d.notes ? '<p class="muted"><strong>Hinweis:</strong> ' + d.notes + '</p>' : '') +
          '<div class="modal-actions">' +
            '<a class="btn btn-primary" href="kontakt">Kennenlernen anfragen</a>' +
            '<a class="btn btn-ghost" href="helfen">' + d.name + ' unterstützen</a>' +
          '</div>' +
        '</div>' +
      '</div>';
    modal.classList.add('open');
    var close = function () { modal.classList.remove('open'); document.removeEventListener('keydown', escClose); };
    var escClose = function (ev) { if (ev.key === 'Escape') close(); };
    modal.querySelector('.modal-close').addEventListener('click', close);
    modal.addEventListener('click', function (ev) { if (ev.target === modal) close(); });
    document.addEventListener('keydown', escClose);
  }

  window.openDogModal = openDogModal;
})();
