// Opens the start page in the visitor's browser language. English is the default.
// Runs only for the bare address (".../sincora-site/"). Links inside the site point to "index.html",
// so choosing English in the language menu is respected. Nothing is stored or sent.
if (location.pathname.endsWith("/")) {
  const supported = ["en", "de", "es", "fr"];
  const wanted = navigator.languages
    .map((language) => language.toLowerCase().split("-")[0])
    .find((language) => supported.includes(language));
  if (wanted && wanted !== "en") location.replace(wanted + "/index.html");
}
