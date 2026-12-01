// Keeps the Return Book page and Member Dashboard in sync on this browser.
document.addEventListener("DOMContentLoaded", function () {
  "use strict";
  var STORAGE_KEY = "libraryMemberReturns";

  function readReturns() {
    try {
      var value = JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}");
      return value && typeof value === "object" ? value : {};
    } catch (error) {
      return {};
    }
  }

  function saveReturns(value) {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(value)); }
    catch (error) { console.warn("Return status could not be saved.", error); }
  }

  var returned = readReturns();

  // Return page: restore saved state and handle Return Book actions.
  document.querySelectorAll(".return-record").forEach(function (card) {
    var id = card.id;
    var button = card.querySelector(".return-button");
    if (!id || !button) return;

    function showReturned() {
      button.textContent = "Returned";
      button.disabled = true;
      card.classList.add("is-returned");
      if (!card.querySelector(".return-status")) {
        var status = document.createElement("span");
        status.className = "return-status";
        status.textContent = "Book returned";
        card.appendChild(status);
      }
    }

    if (returned[id]) showReturned();

    button.addEventListener("click", function () {
      returned[id] = true;
      saveReturns(returned);
      showReturned();
    });
  });

  // Member Dashboard: update each matching return link from saved state.
  document.querySelectorAll('.borrowed-book a[href^="return.html#"]').forEach(function (link) {
    var id = link.getAttribute("href").split("#")[1];
    if (id && returned[id]) {
      link.textContent = "Returned";
      link.classList.add("is-returned");
      link.setAttribute("aria-disabled", "true");
      link.removeAttribute("href");
    }
  });
});
