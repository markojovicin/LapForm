// Jezik pre prvog crtanja, da ne trepne pogrešan jezik (spoljni fajl: ekstenzija ne dozvoljava inline skripte).
(function () { try {
  var n = navigator.language || '';
  var j = localStorage.getItem('lapform:jezik') || (/^(sr|hr|bs|sh|me|cnr)\b/i.test(n) ? 'sr' : 'en'); // DE/DA/ES/FR/HU samo ručnim izborom
  if (['en', 'sr', 'de', 'da', 'es', 'fr', 'hu'].indexOf(j) < 0) j = 'en';
  document.documentElement.dataset.jezik = j; document.documentElement.lang = j === 'sr' ? 'sr-Latn' : j;
  if (localStorage.getItem('lapform:tema') === 'svetla') document.documentElement.dataset.tema = 'svetla'; // LapForm 4.1: svetla tema
  if (localStorage.getItem('lapform:privatnost-ok')) document.documentElement.classList.add('pv-ok'); // traka o privatnosti zatvorena
} catch (e) {} })();
