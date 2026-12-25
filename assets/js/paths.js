window.SimoyNorte = window.SimoyNorte || {};

window.SimoyNorte.inPages = function inPages() {
  return /\/pages\//.test(window.location.pathname);
};

window.SimoyNorte.asset = function asset(path) {
  return (window.SimoyNorte.inPages() ? "../" : "") + path;
};

window.SimoyNorte.page = function page(path) {
  if (path === "index.html") {
    return window.SimoyNorte.inPages() ? "../index.html" : "index.html";
  }
  return window.SimoyNorte.inPages() ? path.replace("pages/", "") : path;
};
