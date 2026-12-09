"use strict";

document.querySelectorAll("[data-year]").forEach((year) => {
  year.textContent = String(new Date().getFullYear());
});

const contactForm = document.getElementById("contact-form");
if (contactForm) {
  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const status = document.getElementById("form-status");
    if (!contactForm.reportValidity()) {
      status.textContent = "Revisa los campos obligatorios y corrige los datos indicados.";
      status.classList.remove("is-success");
      return;
    }

    status.textContent = "El formulario es válido, pero no se envió ni se guardó ningún dato. Contacta directamente con el taller para continuar.";
    status.classList.add("is-success");
  });
}
