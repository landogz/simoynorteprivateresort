window.SimoyNorte = window.SimoyNorte || {};

window.SimoyNorte.mountMap = function mountMap() {
  const frame = document.getElementById("resort-map");
  if (!frame || !window.SimoyNorte.config) return;
  frame.src = window.SimoyNorte.config.mapEmbed;
  const link = document.getElementById("resort-map-link");
  if (link) link.href = window.SimoyNorte.config.mapLink;
};
