// Root page: send the visitor to their saved language, else the browser language, else English.
// Kept in a file (not inline) so the Content-Security-Policy can forbid inline scripts.
(function () {
  var langs = ["kk", "ru", "en"], pick = null;
  try { pick = localStorage.getItem("lang"); } catch (e) {}
  if (langs.indexOf(pick) < 0) {
    var nav = (navigator.languages || [navigator.language || "en"]).map(function (x) { return String(x).slice(0, 2); });
    pick = nav.filter(function (x) { return langs.indexOf(x) >= 0; })[0] || "en";
  }
  location.replace(pick + "/index.html");
})();
