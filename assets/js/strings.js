const fileNames = [
  "index.html",
  "styles.css",
  "script.js",
  "about.html",
  "contact.html",
  "home.html",
  "blog-post-1.html",
  "blog-post-2.html",
  "services.html",
  "portfolio.html",
  "projects.html",
  "gallery.html",
  "faq.html",
  "terms.html",
  "privacy-policy.html",
];

const fileNamesWeb = fileNames.filter((item) => item.endsWith(".html"));

let cities = "Київ, Львів, Одеса, Харків";
const citiesArr = cities.split(", ");
citiesArr.push("Дніпро");
cities = citiesArr.join(" - ");
