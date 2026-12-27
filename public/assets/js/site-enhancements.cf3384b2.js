/*
 * Small progressive enhancements for the static PPEMF clone.
 * 1) Event schedule tabs (replaces the 11 MB WP Event Solution bundle on event pages).
 * 2) Contact Form 7 forms: the clone is frontend-only, so a valid submission opens a
 *    pre-filled email draft to info@ppemf.org instead of posting to a WordPress backend.
 */
(function () {
  "use strict";

  // ---- 1) Event schedule tabs -------------------------------------------------
  document.addEventListener("click", function (event) {
    var tab = event.target && event.target.closest ? event.target.closest(".etn-tab-a") : null;
    if (!tab) return;
    var wrapper = tab.closest(".etn-tab-wrapper");
    if (!wrapper) return;
    event.preventDefault();
    var id = tab.getAttribute("data-id");
    var tabs = wrapper.querySelectorAll(".etn-tab-a");
    for (var i = 0; i < tabs.length; i++) tabs[i].classList.toggle("etn-active", tabs[i] === tab);
    var panels = wrapper.querySelectorAll(".etn-tab");
    for (var j = 0; j < panels.length; j++) {
      panels[j].classList.toggle("tab-active", panels[j].getAttribute("data-id") === id);
    }
  });

  // ---- 2) Contact forms (Contact Form 7 markup) --------------------------------
  function fieldValue(form, selector) {
    var el = form.querySelector(selector);
    return el ? String(el.value || "").trim() : "";
  }

  function textInputByPlaceholder(form, pattern) {
    var inputs = form.querySelectorAll('input[type="text"]');
    for (var i = 0; i < inputs.length; i++) {
      if (pattern.test(inputs[i].getAttribute("placeholder") || "")) return inputs[i].value.trim();
    }
    return "";
  }

  document.addEventListener("submit", function (event) {
    var form = event.target;
    if (!form || !form.classList || !form.classList.contains("wpcf7-form")) return;
    event.preventDefault();

    var output = form.querySelector(".wpcf7-response-output");
    if (typeof form.reportValidity === "function" && !form.reportValidity()) {
      if (output) {
        output.textContent = "Please fill in the required fields.";
        output.style.display = "block";
        output.style.color = "#c0392b";
      }
      return;
    }

    var name = textInputByPlaceholder(form, /name/i);
    var phone = textInputByPlaceholder(form, /phone|mobile|contact/i);
    var email = fieldValue(form, 'input[type="email"]');
    var select = form.querySelector("select");
    var message = fieldValue(form, "textarea");
    var subject = select && select.value ? select.value : "Website enquiry";
    var body = [
      "Name: " + name,
      email ? "Email: " + email : "",
      phone ? "Phone: " + phone : "",
      select && select.value ? "Subject: " + select.value : "",
      "",
      message,
    ].filter(Boolean).join("\n");

    var mailto = "mailto:Info@ppemf.org?subject=" + encodeURIComponent(subject) + "&body=" + encodeURIComponent(body);
    if (output) {
      output.innerHTML =
        'Thank you for your message! Your email app is opening with your enquiry addressed to <a href="mailto:Info@ppemf.org">Info@ppemf.org</a>. ' +
        'You can also call us at <a href="tel:+923002131655">+92-300-2131655</a>. ' +
        '<a href="' + mailto + '">Open the email draft again</a>.';
      output.style.display = "block";
      output.style.color = "#1e7e34";
      output.classList.add("wpcf7-mail-sent-ok");
    }
    window.location.href = mailto;
  });
})();
