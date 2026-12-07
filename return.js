/* Return Book page for librarians (FR-09, FR-10). */
(function () {
  "use strict";
  document.addEventListener("DOMContentLoaded", function () {
    if (!window.LibraryStore || !document.getElementById("returnTable")) return;
    var user = null;
    try { user = JSON.parse(localStorage.getItem("libraryCurrentUser") || "null"); } catch (e) {}
    if (!user || String(user.role).toLowerCase() !== "librarian") return;

    function esc(t) { return String(t).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
    var table = document.getElementById("returnTable");
    var search = document.getElementById("returnSearch");
    var message = document.getElementById("returnMessage");

    function render() {
      var state = LibraryStore.load();
      var today = LibraryStore.todayISO();
      var q = search.value.trim().toLowerCase();
      var rows = state.loans.filter(function (l) { return !l.returnDate; }).map(function (l) {
        var m = state.members.filter(function (x) { return x.id === l.memberId; })[0];
        var c = state.copies.filter(function (x) { return x.id === l.copyId; })[0];
        var b = c && state.books.filter(function (x) { return x.isbn === c.isbn; })[0];
        return { loan: l, member: m ? m.name : "Unknown", title: b ? b.title : "Unknown", copy: l.copyId };
      }).filter(function (r) {
        return !q || (r.member + " " + r.title + " " + r.copy).toLowerCase().indexOf(q) >= 0;
      }).sort(function (a, b) { return a.loan.dueDate < b.loan.dueDate ? -1 : 1; });

      if (!rows.length) { table.innerHTML = '<tr><td colspan="8" style="text-align:center;padding:20px">No open loans.</td></tr>'; return; }
      table.innerHTML = rows.map(function (r) {
        var late = Math.max(0, LibraryStore.daysBetween(r.loan.dueDate, today));
        return "<tr><td>" + esc(r.member) + "</td><td>" + esc(r.title) + "</td><td>" + esc(r.copy) + "</td><td>" + r.loan.issueDate + "</td><td>" + r.loan.dueDate + "</td><td>" +
          (late ? '<span class="lib-late">Overdue · ' + late + " day" + (late > 1 ? "s" : "") + "</span>" : "On time") + "</td><td>" + LibraryStore.accruedFine(r.loan) + " EGP</td>" +
          '<td><button class="lib-btn lib-small lib-green" data-return="' + r.loan.id + '">Record Return</button> ' +
          '<button class="lib-btn lib-small lib-red" data-lost="' + r.loan.id + '">Mark Lost</button></td></tr>';
      }).join("");
    }

    table.addEventListener("click", function (event) {
      var ret = event.target.closest("[data-return]");
      var lost = event.target.closest("[data-lost]");
      if (ret) {
        var result = LibraryStore.returnLoan(Number(ret.dataset.return));
        if (result.ok) {
          var l = result.loan;
          var late = Math.max(0, LibraryStore.daysBetween(l.dueDate, l.returnDate));
          message.textContent = l.fine ? "Returned " + late + " day(s) late. Fine: " + l.fine + " EGP." : "Return recorded. No fine.";
        }
        render();
      } else if (lost) {
        if (!confirm("Record this book as lost and close the loan?")) return;
        var res = LibraryStore.markLost(Number(lost.dataset.lost));
        if (res.ok) message.textContent = "The loan was closed as lost" + (res.loan.fine ? ". Fine: " + res.loan.fine + " EGP." : ".");
        render();
      }
    });
    search.addEventListener("input", render);
    render();
  });
})();
