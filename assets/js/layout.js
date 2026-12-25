window.SimoyNorte = window.SimoyNorte || {};

(function () {
  const navItems = [
    { href: "index.html", label: "Home", id: "home" },
    { href: "pages/about.html", label: "About", id: "about" },
    { href: "pages/rooms.html", label: "Rooms", id: "rooms" },
    { href: "pages/amenities.html", label: "Amenities", id: "amenities" },
    { href: "pages/dining.html", label: "Dining", id: "dining" },
    { href: "pages/gallery.html", label: "Gallery", id: "gallery" },
    { href: "pages/location.html", label: "Location", id: "location" },
    { href: "pages/contact.html", label: "Contact", id: "contact" },
  ];

  function currentPage() {
    return document.body.getAttribute("data-page") || "home";
  }

  function headerHtml() {
    const cfg = window.SimoyNorte.config;
    const asset = window.SimoyNorte.asset;
    const page = window.SimoyNorte.page;
    const isHome = currentPage() === "home";
    const headerClass = isHome
      ? "sticky top-0 z-50 border-b border-white/10 bg-forest-dark/85 pt-[env(safe-area-inset-top)] text-white backdrop-blur-md"
      : "sticky top-0 z-50 border-b border-line bg-cream/95 pt-[env(safe-area-inset-top)] text-ink backdrop-blur-md";

    const desktopLinks = navItems
      .map(function (item) {
        const active = currentPage() === item.id;
        const color = isHome
          ? active
            ? "text-white"
            : "text-white/80 hover:text-white"
          : active
            ? "text-forest"
            : "text-ink/80 hover:text-forest";
        return (
          '<a class="text-sm font-medium ' +
          color +
          '" href="' +
          page(item.href) +
          '"' +
          (active ? ' aria-current="page"' : "") +
          ">" +
          item.label +
          "</a>"
        );
      })
      .join("");

    const mobileLinks = navItems
      .map(function (item) {
        const active = currentPage() === item.id;
        return (
          '<a class="block rounded-2xl px-4 py-3 text-base font-medium ' +
          (active ? "bg-leaf-soft text-forest" : "text-ink hover:bg-leaf-soft") +
          '" href="' +
          page(item.href) +
          '"' +
          (active ? ' aria-current="page"' : "") +
          ">" +
          item.label +
          "</a>"
        );
      })
      .join("");

    return (
      '<a class="skip-link" href="#main">Skip to content</a>' +
      '<header class="' +
      headerClass +
      '">' +
      '<div class="container-page flex min-h-16 items-center justify-between gap-3 py-2">' +
      '<a class="flex min-h-11 items-center gap-3" href="' +
      page("index.html") +
      '">' +
      '<img class="h-12 w-12 rounded-full bg-white object-cover" src="' +
      asset("assets/images/logo.jpg") +
      '" alt="' +
      cfg.name +
      ' logo">' +
      '<span class="hidden sm:block">' +
      '<span class="block font-display text-lg leading-none ' +
      (isHome ? "text-white" : "text-forest") +
      '">Simoy Norte</span>' +
      '<span class="mt-1 block text-[11px] uppercase tracking-[0.18em] ' +
      (isHome ? "text-white/70" : "text-muted") +
      '">Private Resort</span></span></a>' +
      '<nav class="hidden items-center gap-5 xl:flex" aria-label="Primary">' +
      desktopLinks +
      "</nav>" +
      '<div class="flex items-center gap-2">' +
      '<a class="btn-primary hidden sm:inline-flex" href="' +
      page("pages/book.html") +
      '">Book Now</a>' +
      '<button class="inline-flex min-h-11 min-w-11 items-center justify-center rounded-full border xl:hidden ' +
      (isHome ? "border-white/30 text-white" : "border-line text-forest") +
      '" type="button" id="menu-toggle" aria-expanded="false" aria-controls="mobile-menu" aria-label="Open menu">' +
      '<svg class="h-6 w-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16"/></svg>' +
      "</button></div></div>" +
      '<div class="hidden border-t border-line bg-cream xl:hidden" id="mobile-menu">' +
      '<nav class="container-page flex flex-col gap-1 py-4" aria-label="Mobile">' +
      mobileLinks +
      '<a class="btn-primary mt-3" href="' +
      page("pages/book.html") +
      '">Book Now</a>' +
      '<a class="btn-outline mt-2" href="' +
      cfg.phoneHref +
      '">Call ' +
      cfg.phoneDisplay +
      "</a></nav></div></header>"
    );
  }

  function footerHtml() {
    const cfg = window.SimoyNorte.config;
    const asset = window.SimoyNorte.asset;
    const page = window.SimoyNorte.page;
    return (
      '<footer class="mt-16 bg-forest-dark text-white">' +
      '<div class="container-page grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-4">' +
      "<div>" +
      '<img class="mb-4 h-16 w-16 rounded-full bg-white object-cover" src="' +
      asset("assets/images/logo.jpg") +
      '" alt="">' +
      '<p class="font-display text-2xl">' +
      cfg.name +
      "</p>" +
      '<p class="mt-2 text-sm text-white/75">' +
      cfg.tagline +
      "</p></div>" +
      "<div>" +
      '<p class="text-xs font-semibold uppercase tracking-[0.18em] text-white/60">Visit</p>' +
      '<p class="mt-3 text-sm leading-6 text-white/85">' +
      cfg.address +
      "</p>" +
      '<p class="mt-2 text-sm text-white/70">Plus code ' +
      cfg.plusCode +
      "</p>" +
      '<p class="mt-3 text-sm text-white/85">Check-in ' +
      cfg.checkIn +
      "<br>Check-out " +
      cfg.checkOut +
      "</p></div>" +
      "<div>" +
      '<p class="text-xs font-semibold uppercase tracking-[0.18em] text-white/60">Reservations</p>' +
      '<a class="mt-3 block min-h-11 text-sm text-white hover:underline" href="' +
      cfg.phoneHref +
      '">' +
      cfg.phoneDisplay +
      "</a>" +
      '<a class="block min-h-11 text-sm text-white hover:underline" href="mailto:' +
      cfg.email +
      '">' +
      cfg.email +
      "</a></div>" +
      "<div>" +
      '<p class="text-xs font-semibold uppercase tracking-[0.18em] text-white/60">Explore</p>' +
      '<a class="mt-3 block min-h-11 text-sm hover:underline" href="' +
      page("pages/rooms.html") +
      '">Rooms and rates</a>' +
      '<a class="block min-h-11 text-sm hover:underline" href="' +
      page("pages/gallery.html") +
      '">Photo gallery</a>' +
      '<a class="block min-h-11 text-sm hover:underline" href="' +
      cfg.facebook +
      '" target="_blank" rel="noopener noreferrer">Facebook</a>' +
      '<a class="block min-h-11 text-sm hover:underline" href="' +
      cfg.booking +
      '" target="_blank" rel="noopener noreferrer">Booking.com</a>' +
      "</div></div>" +
      '<div class="border-t border-white/10"><div class="container-page flex flex-col gap-2 py-5 text-xs text-white/60 sm:flex-row sm:items-center sm:justify-between">' +
      "<p>© " +
      new Date().getFullYear() +
      " " +
      cfg.name +
      ". All rights reserved.</p>" +
      "<p>Beneg, Botolan, Zambales</p></div></div></footer>"
    );
  }

  function bindMenu() {
    const toggle = document.getElementById("menu-toggle");
    const menu = document.getElementById("mobile-menu");
    if (!toggle || !menu) return;

    function setOpen(open) {
      menu.classList.toggle("hidden", !open);
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
      toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    }

    toggle.addEventListener("click", function () {
      setOpen(menu.classList.contains("hidden"));
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape") setOpen(false);
    });
  }

  window.SimoyNorte.mountLayout = function mountLayout() {
    const headerMount = document.getElementById("site-header");
    const footerMount = document.getElementById("site-footer");
    if (headerMount) headerMount.outerHTML = headerHtml();
    if (footerMount) footerMount.outerHTML = footerHtml();
    bindMenu();
  };
})();
