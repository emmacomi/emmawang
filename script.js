// Find all the hobby buttons and all the photo panels on the page
const buttons = document.querySelectorAll('.hobby-btn');
const panels = document.querySelectorAll('.hobby-panel');

// Do this for each button...
buttons.forEach(function (button) {

  // ...when it is clicked:
  button.addEventListener('click', function () {

    // Find the panel this button points to (using its data-target)
    const target = document.getElementById(button.dataset.target);

    // Remember whether that panel was already open
    const wasOpen = !target.hidden;

    // Close every panel and un-highlight every button
    panels.forEach(function (panel) { panel.hidden = true; });
    buttons.forEach(function (b) { b.classList.remove('active-hobby'); });

    // If it was closed, open it and highlight the button.
    // (If it was already open, it stays closed, so a second click hides it.)
    if (!wasOpen) {
      target.hidden = false;
      button.classList.add('active-hobby');
    }
  });
});

// ----- Fade elements in every time they scroll into view -----
(function () {
  const targets = document.querySelectorAll(
    '.hero > *, .page-header, section h2, .about-grid > *, .about-block, .card, .resume-section > *, .contact-section > *'
  );

  // If an old browser can't do this, just show everything normally
  if (!('IntersectionObserver' in window)) return;

  const observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');      // fade in
      } else {
        entry.target.classList.remove('visible');   // reset, ready to fade in again
      }
    });
  }, { threshold: 0.15 });

  targets.forEach(function (el) {
    el.classList.add('reveal');
    observer.observe(el);
  });
})();


// ===== EXPANDABLE PROJECT DETAILS =====

const projectButtons = document.querySelectorAll(".project-toggle");

projectButtons.forEach(function (button) {

  button.addEventListener("click", function () {

    // Find the description directly after the button
    const description = button.nextElementSibling;

    // Check whether the description is currently open
    const isOpen = button.getAttribute("aria-expanded") === "true";

    // Show or hide the description
    description.hidden = isOpen;

    // Update the button's expanded status
    button.setAttribute("aria-expanded", String(!isOpen));

    // Change the plus sign to a minus sign
    const arrow = button.querySelector(".arrow");
    arrow.textContent = isOpen ? "＋" : "−";

  });

});