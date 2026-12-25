window.SimoyNorte = window.SimoyNorte || {};

window.SimoyNorte.loadSiteData = function loadSiteData() {
  return axios
    .get(window.SimoyNorte.asset("assets/data/site.json"), {
      headers: { Accept: "application/json" },
    })
    .then(function (response) {
      window.SimoyNorte.config = response.data;
      return response.data;
    })
    .catch(function () {
      window.SimoyNorte.config = {
        name: "Simoy Norte Private Resort",
        tagline: "Nature and beach vibes all the way",
        phoneDisplay: "0916 552 8141",
        phoneHref: "tel:+639165528141",
        email: "simoynorteprivateresort@gmail.com",
        inquiryEmail: "simoynorteprivateresort@gmail.com",
        facebook: "https://facebook.com/109088828111922",
        booking: "https://www.booking.com/hotel/ph/simoynorte-private-resort.html",
        address: "Purok 4, Beneg, Botolan, Zambales 2202",
        plusCode: "72M3+X2",
        checkIn: "2:00 PM",
        checkOut: "12:00 PM",
        rating: "4.1",
        reviewCount: "28",
        fromRate: "₱3,000",
        mapEmbed: "https://maps.google.com/maps?q=15.284962,120.002564&z=16&output=embed",
        mapLink:
          "https://www.google.com/maps/search/?api=1&query=Simoy+Norte+Private+Resort+Botolan+Zambales",
      };
      return window.SimoyNorte.config;
    });
};
