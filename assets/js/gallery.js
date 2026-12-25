window.SimoyNorte = window.SimoyNorte || {};

(function () {
  const items = [
    { src: "assets/images/pool.jpg", alt: "Dip pool with water features at Simoy Norte Private Resort", category: "amenities", title: "Dip pool" },
    { src: "assets/images/pool-jets.jpg", alt: "Pool water jets and cabin beyond", category: "amenities", title: "Pool jets" },
    { src: "assets/images/cabins.jpg", alt: "A-frame and cabin units with wooden decks", category: "exterior", title: "Cabin row" },
    { src: "assets/images/house.jpg", alt: "Two-story Balay Botolan with roof deck stairs", category: "rooms", title: "Balay Botolan" },
    { src: "assets/images/aerial.jpg", alt: "Aerial view of the pool, cabins, and parking", category: "exterior", title: "Resort aerial" },
    { src: "assets/images/pavilion.jpg", alt: "Covered pavilion dining area beside the pool", category: "amenities", title: "Pavilion dining" },
    { src: "assets/images/pavilion-night.jpg", alt: "Pavilion dining tables under hanging plants", category: "amenities", title: "Evening pavilion" },
    { src: "assets/images/lounge.jpg", alt: "Outdoor lounge with curtains and string lights", category: "amenities", title: "Garden lounge" },
    { src: "assets/images/gazebo.jpg", alt: "Covered gazebo lounge and porch swing", category: "exterior", title: "Gazebo lounge" },
    { src: "assets/images/patio.jpg", alt: "Cabin patio with hanging chair", category: "exterior", title: "Cabin patio" },
    { src: "assets/images/kitchen.jpg", alt: "Outdoor kitchen and bar counter", category: "amenities", title: "Outdoor kitchen" },
    { src: "assets/images/loft.jpg", alt: "Loft cabin interior with kitchenette and sofa", category: "rooms", title: "Loft cabin" },
    { src: "assets/images/cabin.jpg", alt: "Cabin living area with loft ladder and kitchenette", category: "rooms", title: "Cabin living area" },
    { src: "assets/images/loft-bed.jpg", alt: "Loft bed above the cabin sofa", category: "rooms", title: "Loft bed" },
    { src: "assets/images/stairs.jpg", alt: "Wooden stairs to the cabin loft", category: "rooms", title: "Loft stairs" },
  ];

  function resolved(item) {
    return {
      src: window.SimoyNorte.asset(item.src),
      alt: item.alt,
      category: item.category,
      title: item.title,
    };
  }

  function renderGrid(root) {
    root.innerHTML = items
      .map(resolved)
      .map(function (item, index) {
        return (
          '<button class="gallery-item card group cursor-pointer text-left" type="button" data-category="' +
          item.category +
          '" data-index="' +
          index +
          '">' +
          '<img class="h-56 w-full object-cover transition duration-300 group-hover:scale-105 sm:h-64" src="' +
          item.src +
          '" alt="' +
          item.alt +
          '">' +
          '<span class="block px-4 py-3 text-sm font-medium text-forest">' +
          item.title +
          "</span></button>"
        );
      })
      .join("");
  }

  function bindFilters() {
    const buttons = document.querySelectorAll("[data-gallery-filter]");
    buttons.forEach(function (button) {
      button.addEventListener("click", function () {
        const filter = button.getAttribute("data-gallery-filter");
        buttons.forEach(function (other) {
          const active = other === button;
          other.classList.toggle("bg-forest", active);
          other.classList.toggle("text-white", active);
          other.classList.toggle("bg-white", !active);
          other.classList.toggle("text-forest", !active);
          other.setAttribute("aria-pressed", active ? "true" : "false");
        });
        document.querySelectorAll(".gallery-item").forEach(function (card) {
          const show = filter === "all" || card.getAttribute("data-category") === filter;
          card.classList.toggle("hidden", !show);
        });
      });
    });
  }

  function bindLightbox() {
    const lightbox = document.getElementById("lightbox");
    if (!lightbox) return;
    const image = document.getElementById("lightbox-image");
    const caption = document.getElementById("lightbox-caption");
    const photos = items.map(resolved);
    let current = 0;

    function show(index) {
      current = (index + photos.length) % photos.length;
      image.src = photos[current].src;
      image.alt = photos[current].alt;
      caption.textContent = photos[current].title;
      lightbox.classList.remove("hidden");
      lightbox.classList.add("flex");
      document.body.classList.add("overflow-hidden");
      document.getElementById("lightbox-close").focus();
    }

    function hide() {
      lightbox.classList.add("hidden");
      lightbox.classList.remove("flex");
      document.body.classList.remove("overflow-hidden");
    }

    document.querySelectorAll(".gallery-item").forEach(function (card) {
      card.addEventListener("click", function () {
        show(Number(card.getAttribute("data-index")));
      });
    });

    document.getElementById("lightbox-close").addEventListener("click", hide);
    document.getElementById("lightbox-prev").addEventListener("click", function () {
      show(current - 1);
    });
    document.getElementById("lightbox-next").addEventListener("click", function () {
      show(current + 1);
    });
    lightbox.addEventListener("click", function (event) {
      if (event.target === lightbox) hide();
    });
    document.addEventListener("keydown", function (event) {
      if (lightbox.classList.contains("hidden")) return;
      if (event.key === "Escape") hide();
      if (event.key === "ArrowLeft") show(current - 1);
      if (event.key === "ArrowRight") show(current + 1);
    });
  }

  window.SimoyNorte.mountGallery = function mountGallery() {
    const root = document.getElementById("gallery-grid");
    if (!root) return;
    renderGrid(root);
    bindFilters();
    bindLightbox();
  };
})();
