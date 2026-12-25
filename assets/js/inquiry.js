window.SimoyNorte = window.SimoyNorte || {};

(function () {
  function formHtml() {
    const cfg = window.SimoyNorte.config;
    const email = resortEmail();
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
      '<div class="hidden" aria-hidden="true"><label for="company">Company</label><input id="company" name="company" tabindex="-1" autocomplete="off"></div>' +
      '<p class="text-sm text-muted">This sends your inquiry to the resort at ' +
      email +
      ". It is not a confirmed booking. Rates start from " +
      cfg.fromRate +
      ".</p>" +
      '<p class="hidden text-sm text-danger" id="inquiry-errors" role="alert"></p>' +
      '<button class="btn-primary w-full disabled:cursor-not-allowed disabled:opacity-70 sm:w-auto" id="inquiry-submit" type="submit">Send inquiry</button>' +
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
      company: form.company.value.trim(),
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

  function resortEmail() {
    const cfg = window.SimoyNorte.config || {};
    return String(cfg.inquiryEmail || cfg.email || "").trim();
  }

  function inquiryPayload(data) {
    const cfg = window.SimoyNorte.config;
    return {
      name: data.full_name,
      phone: data.phone,
      email: data.email,
      check_in: data.check_in,
      check_out: data.check_out,
      guests: data.guests,
      stay: data.room_type,
      message: data.message || "None",
      _subject: cfg.name + " inquiry from " + data.full_name,
      _replyto: data.email,
      _template: "table",
      _captcha: "false",
      _honey: data.company,
    };
  }

  function sendSucceeded(payload) {
    return payload && (payload.success === true || payload.success === "true");
  }

  function sendInquiry(data) {
    const email = resortEmail();
    return axios.post("https://formsubmit.co/ajax/" + email, inquiryPayload(data), {
      headers: {
        Accept: "application/json",
        "Content-Type": "application/json",
      },
    });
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
      resortEmail() +
      "?subject=" +
      encodeURIComponent(subject) +
      "&body=" +
      encodeURIComponent(body);
    link.rel = "noopener";
    document.body.appendChild(link);
    link.click();
    link.remove();
  }

  function setSending(form, sending) {
    const button = document.getElementById("inquiry-submit");
    if (!button) return;
    button.disabled = sending;
    button.textContent = sending ? "Sending…" : "Send inquiry";
    form.setAttribute("aria-busy", sending ? "true" : "false");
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
      if (data.company) {
        form.reset();
        setMinDates();
        window.SimoyNorte.toast("Your inquiry was sent to the resort email.", "success");
        return;
      }
      const email = resortEmail();
      if (!email) {
        const message = "The resort email is unavailable. Please call or message Facebook.";
        errorBox.textContent = message;
        errorBox.classList.remove("hidden");
        window.SimoyNorte.toast(message, "error");
        return;
      }
      errorBox.classList.add("hidden");
      setSending(form, true);
      sendInquiry(data)
        .then(function (response) {
          if (!sendSucceeded(response.data)) {
            throw new Error("send-failed");
          }
          form.reset();
          setMinDates();
          window.SimoyNorte.toast("Your inquiry was sent to " + email + ".", "success");
        })
        .catch(function () {
          openMailto(data);
          window.SimoyNorte.toast(
            "The inquiry could not be delivered automatically. Your email app should open a message to " + email + ".",
            "error"
          );
        })
        .finally(function () {
          setSending(form, false);
        });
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
