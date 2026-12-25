window.SimoyNorte = window.SimoyNorte || {};

(function () {
  function start() {
    window.SimoyNorte.loadSiteData().then(function () {
      if (window.SimoyNorte.mountLayout) window.SimoyNorte.mountLayout();
      if (window.SimoyNorte.mountGallery) window.SimoyNorte.mountGallery();
      if (window.SimoyNorte.mountInquiry) window.SimoyNorte.mountInquiry();
      if (window.SimoyNorte.mountMap) window.SimoyNorte.mountMap();
      document.dispatchEvent(new CustomEvent("simoynorte:ready"));
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", start);
  } else {
    start();
  }
})();
