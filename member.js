/* Member Dashboard (FR-12, FR-13, FR-15): everything is read from LibraryStore. */
(function () {
  "use strict";
  document.addEventListener("DOMContentLoaded", function () {
    if (!window.LibraryStore || !document.getElementById("loan-list")) return;

    var user = null;
    try { user = JSON.parse(localStorage.getItem("libraryCurrentUser") || "null"); } catch (e) {}
    if (!user || String(user.role).toLowerCase() !== "member") return;
    var memberId = Number(user.memberId);

    function $(id) { return document.getElementById(id); }
    function text(tag, value, cls) {
      var el = document.createElement(tag);
      el.textContent = value;
      if (cls) el.className = cls;
      return el;
    }
    function longDate(iso) { return iso ? LibraryStore.longDate ? LibraryStore.longDate(iso) : iso : "—"; }

    function titleOf(state, copyId) {
      var copy = state.copies.filter(function (c) { return c.id === copyId; })[0];
      var book = copy && state.books.filter(function (b) { return b.isbn === copy.isbn; })[0];
      return { copy: copy, book: book, title: book ? book.title : "Unknown book" };
    }

    function render() {
      var state = LibraryStore.load();
      var member = state.members.filter(function (m) { return m.id === memberId; })[0];
      if (!member) return;
      var today = LibraryStore.todayISO();
      var rate = LibraryStore.finePerDay;

      $("member-welcome").textContent = "Welcome, " + member.name + " (" + (member.memberType || "Member") + ")";

      /* ---- current loans + renew ---- */
      var open = state.loans.filter(function (l) { return l.memberId === memberId && !l.returnDate; });
      var overdue = open.filter(function (l) { return l.dueDate < today; });
      $("current-borrowed-count").textContent = open.length;
      $("overdue-books-count").textContent = overdue.length;
      $("outstanding-fines").textContent = LibraryStore.memberFine(memberId) + " EGP";

      var loanHost = $("loan-list");
      loanHost.textContent = "";
      if (!open.length) loanHost.appendChild(text("p", "You have no books on loan."));
      open.forEach(function (loan) {
        var info = titleOf(state, loan.copyId);
        var box = document.createElement("div");
        box.className = "borrowed-book";
        box.appendChild(text("p", "Book: " + info.title));
        box.appendChild(text("p", "Copy: " + loan.copyId));
        box.appendChild(text("p", "Borrowed: " + loan.issueDate));
        var late = Math.max(0, LibraryStore.daysBetween(loan.dueDate, today));
        box.appendChild(text("p", "Due: " + loan.dueDate + (late ? " — overdue by " + late + " day(s), fine " + late * rate + " EGP" : "")));
        var btn = text("button", loan.renewalCount ? "Renewed" : "Renew Book", "renew-button");
        btn.type = "button";
        btn.disabled = !!loan.renewalCount;
        btn.addEventListener("click", function () {
          var result = LibraryStore.renew(loan.id);
          if (!result.ok) { alert(result.message); return; }
          if (window.addLibraryNotification) window.addLibraryNotification(member.name, "Loan renewed", info.title + " is now due on " + result.loan.dueDate + ".");
          render();
        });
        box.appendChild(btn);
        loanHost.appendChild(box);
      });

      /* ---- borrow requests ---- */
      var reqHost = $("request-list");
      reqHost.textContent = "";
      var reqs = LibraryStore.requests().filter(function (r) { return r.memberId === memberId; }).slice().reverse();
      if (!reqs.length) reqHost.appendChild(text("li", "No borrow requests yet."));
      reqs.forEach(function (r) { reqHost.appendChild(text("li", r.title + " — " + r.status + " — " + r.date)); });

      /* ---- reservations + cancel ---- */
      var active = LibraryStore.reservations().filter(function (r) {
        return r.memberId === memberId && (r.status === "Waiting" || r.status === "Reserved");
      });
      $("reservations-count").textContent = active.length;
      var resHost = $("reservation-list");
      resHost.textContent = "";
      if (!active.length) resHost.appendChild(text("li", "No active reservations."));
      active.forEach(function (r) {
        var li = document.createElement("li");
        li.appendChild(text("span", r.title + " — " + (r.status === "Reserved" ? "Ready: ask a librarian to issue it" : "Waiting for a copy") + " "));
        var cancel = text("button", "Cancel", "renew-button");
        cancel.type = "button";
        cancel.addEventListener("click", function () {
          LibraryStore.cancelReservation(memberId, r.isbn);
          render();
        });
        li.appendChild(cancel);
        resHost.appendChild(li);
      });

      /* ---- fines ---- */
      var fineHost = $("fine-list");
      fineHost.textContent = "";
      var fineRows = state.loans.filter(function (l) {
        return l.memberId === memberId && (l.returnDate ? l.fine > 0 : LibraryStore.accruedFine(l) > 0);
      });
      if (!fineRows.length) fineHost.appendChild(text("li", "You have no fines."));
      fineRows.forEach(function (l) {
        var amount = l.returnDate ? l.fine : LibraryStore.accruedFine(l);
        var status = l.returnDate ? (l.finePaid ? "Paid" : "Unpaid") : "Accruing (book not returned)";
        fineHost.appendChild(text("li", titleOf(state, l.copyId).title + " — " + amount + " EGP — " + status));
      });

      /* ---- history ---- */
      var histHost = $("borrowing-history-list");
      histHost.textContent = "";
      var mine = state.loans.filter(function (l) { return l.memberId === memberId; }).slice().reverse();
      if (!mine.length) histHost.appendChild(text("li", "No borrowing history yet."));
      mine.forEach(function (l) {
        var status = l.lost ? "Lost" : (l.returnDate ? "Returned" : (l.dueDate < today ? "Overdue" : "Borrowed"));
        histHost.appendChild(text("li", titleOf(state, l.copyId).title + " — " + status + " — Borrowed: " + l.issueDate +
          " — Due: " + l.dueDate + (l.returnDate ? " — Closed: " + l.returnDate : "")));
      });
    }

    /* ---- reservation form (FR-13) ---- */
    var form = $("reservation-form"), input = $("reservation-book"), box = $("reservation-suggestions"), msg = $("reservation-message");
    var books = LibraryStore.load().books;
    input.addEventListener("input", function () {
      var q = input.value.trim().toLowerCase();
      box.replaceChildren();
      msg.textContent = "";
      if (!q) return;
      var matches = books.filter(function (b) { return b.title.toLowerCase().indexOf(q) >= 0; }).slice(0, 6);
      if (!matches.length) { msg.textContent = "No books found in the catalog."; return; }
      matches.forEach(function (b) {
        var s = text("button", b.title, "reservation-suggestion");
        s.type = "button";
        s.addEventListener("click", function () { input.value = b.title; box.replaceChildren(); });
        box.appendChild(s);
      });
    });
    form.addEventListener("submit", function (event) {
      event.preventDefault();
      var typed = input.value.trim().toLowerCase();
      var book = books.filter(function (b) { return b.title.toLowerCase() === typed; })[0];
      if (!book) { msg.textContent = "This book is not in the catalog. Choose a suggested book."; return; }
      var result = LibraryStore.reserve(memberId, book.isbn);
      msg.textContent = result.message;
      if (result.ok) { input.value = ""; box.replaceChildren(); render(); }
    });

    render();
  });
})();
