// Language switch for the legal pages: ?lang=vi or ?lang=en, English by default.
(function () {
  var root = document.documentElement;
  var links = document.querySelectorAll('.lang a');

  function pick(lang) {
    if (lang !== 'vi') lang = 'en';
    root.setAttribute('data-lang', lang);
    root.setAttribute('lang', lang);
    for (var i = 0; i < links.length; i++) {
      links[i].setAttribute('aria-current', links[i].getAttribute('data-lang') === lang ? 'true' : 'false');
    }
    var title = document.querySelector('.doc[lang="' + lang + '"]');
    if (title && title.getAttribute('data-title')) document.title = title.getAttribute('data-title');
    return lang;
  }

  root.classList.add('js');
  pick(new URLSearchParams(location.search).get('lang'));

  for (var i = 0; i < links.length; i++) {
    links[i].addEventListener('click', function (e) {
      e.preventDefault();
      var lang = pick(this.getAttribute('data-lang'));
      history.replaceState(null, '', lang === 'vi' ? '?lang=vi' : location.pathname);
      window.scrollTo(0, 0);
    });
  }
})();
