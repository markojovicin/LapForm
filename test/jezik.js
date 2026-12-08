// Jezik pre prvog crtanja, da ne trepne pogrešan jezik (spoljni fajl: ekstenzija ne dozvoljava inline skripte).
(function () { try {
  var n = navigator.language || '';
  var j = localStorage.getItem('lapform:jezik') || (/^(sr|hr|bs|sh|me|cnr)\b/i.test(n) ? 'sr' : /^de\b/i.test(n) ? 'de' : /^da\b/i.test(n) ? 'da' : 'en');
  if (['en', 'sr', 'de', 'da'].indexOf(j) < 0) j = 'en';
  document.documentElement.dataset.jezik = j; document.documentElement.lang = j === 'sr' ? 'sr-Latn' : j;
} catch (e) {} })();
