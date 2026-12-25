window.SimoyNorte = window.SimoyNorte || {};

(function () {
  function formHtml() {
    const cfg = window.SimoyNorte.config;
    return (
      '<form id="inquiry-form" class="grid gap-4" novalidate>' +
      '<div class="grid gap-4 sm:grid-cols-2">' +
      '<div><label class="label" for="full_name">Full name</label><input class="input" id="full_name" name="full_name" required maxlength="120" autocomplete="name"></div>' +
      '<div><label class="label" for="phone">Mobile number</label><input class="input" id="phone" name="phone" required maxlength="20" autocomplete="tel" inputmode="tel"></div>' +
      "</div>" +
      '<div><label class="label" for="email">Email</label><input class="input" id="email" name="email" type="email" required maxlength="120" autocomplete="email"></div>' +
      '<div class="grid gap-4 sm:grid-cols-2">' +
      '<div><label class="label" for="check_in">Check-in</label><input class="input" id="check_in" name="check_in" type="date" required></div>' +
      '<div><label class="label" for="check_out">Check-out</label><input class="input" id="check_out" name="check_out" type="date" required></div>' +
      "</div>" +
      '<div class="grid gap-4 sm:grid-cols-2">' +
      '<div><label class="label" for="guests">Guests</label><input class="input" id="guests" name="guests" type="number" min="1" max="35" value="2" required></div>' +
      '<div><label class="label" for="room_type">Room type</label>' +
      '<select class="input" id="room_type" name="room_type" required>' +
      '<option value="">Select a stay</option>' +
      '<option value="Balay Botolan">Balay Botolan</option>' +
      '<option value="Balay Bulacan">Balay Bulacan</option>' +
      '<option value="Balay Batanes">Balay Batanes</option>' +
      '<option value="Balay Banaue">Balay Banaue</option>' +
      '<option value="Exclusive resort booking">Exclusive resort booking</option>' +
      '<option value="Not sure yet">Not sure yet</option>' +
      "</select></div></div>" +
      '<div><label class="label" for="message">Message</label><textarea class="input min-h-28" id="message" name="message" maxlength="1000" placeholder="Share arrival time, pet details, karaoke rental, or questions."></textarea></div>' +
      '<p class="text-sm text-muted">This opens your email app with a ready-to-send inquiry. It is not a confirmed booking. Rates start from ' +
      cfg.fromRate +
      ".</p>" +
      '<p class="hidden text-sm text-danger" id="inquiry-errors" role="alert"></p>' +
      '<button class="btn-primary w-full sm:w-auto" id="inquiry-submit" type="submit">Send inquiry by email</button>' +
      "</form>"
    );
  }

  function setMinDates() {
    const today = new Date().toISOString().slice(0, 10);
    const checkIn = document.getElementById("check_in");
    const checkOut = document.getElementById("check_out");
    if (checkIn) checkIn.min = today;
    if (checkOut) checkOut.min = today;
  }

  function collect(form) {
    return {
      full_name: form.full_name.value.trim(),
      phone: form.phone.value.trim(),
      email: form.email.value.trim(),
      check_in: form.check_in.value,
      check_out: form.check_out.value,
      guests: form.guests.value,
      room_type: form.room_type.value,
      message: form.message.value.trim(),
    };
  }

  function clientValidate(data) {
    const errors = [];
    if (data.full_name.length < 2) errors.push("Please enter your full name.");
    if (!/^[0-9+\-\s()]{7,20}$/.test(data.phone)) errors.push("Please enter a valid mobile number.");
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) errors.push("Please enter a valid email address.");
    if (!data.check_in || !data.check_out) errors.push("Please choose check-in and check-out dates.");
    else if (data.check_out <= data.check_in) errors.push("Check-out must be after check-in.");
    const guests = Number(data.guests);
    if (!guests || guests < 1 || guests > 35) errors.push("Guests must be between 1 and 35.");
    if (!data.room_type) errors.push("Please select a stay type.");
    return errors;
  }

  function openMailto(data) {
    const cfg = window.SimoyNorte.config;
    const subject = cfg.name + " inquiry from " + data.full_name;
    const body = [
      "Name: " + data.full_name,
      "Phone: " + data.phone,
      "Email: " + data.email,
      "Check-in: " + data.check_in,
      "Check-out: " + data.check_out,
      "Guests: " + data.guests,
      "Stay: " + data.room_type,
      "Message: " + (data.message || "None"),
    ].join("\n");
    const link = document.createElement("a");
    link.href =
      "mailto:" +
      cfg.email +
      "?subject=" +
      encodeURIComponent(subject) +
      "&body=" +
      encodeURIComponent(body);
    link.rel = "noopener";
    document.body.appendChild(link);
    link.click();
    link.remove();
  }

  function bind(form) {
    const errorBox = document.getElementById("inquiry-errors");
    form.addEventListener("submit", function (event) {
      event.preventDefault();
      const data = collect(form);
      const errors = clientValidate(data);
      if (errors.length) {
        errorBox.textContent = errors[0];
        errorBox.classList.remove("hidden");
        window.SimoyNorte.toast(errors[0], "error");
        return;
      }
      errorBox.classList.add("hidden");
      openMailto(data);
      window.SimoyNorte.toast("Your email app should open with the inquiry details.", "success");
    });
  }

  window.SimoyNorte.mountInquiry = function mountInquiry() {
    const root = document.querySelector("[data-inquiry-form]");
    if (!root) return;
    root.innerHTML = formHtml();
    setMinDates();
    bind(document.getElementById("inquiry-form"));
  };
})();
