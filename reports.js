/* Shared reports for Librarian and Administrator (FR-16). */
(function () {
  "use strict";
  function esc(t) { return String(t).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  function money(n) { return n + " EGP"; }
  function table(headers, rows) {
    var head = headers.map(function (h) { return "<th>" + h + "</th>"; }).join("");
    var body = rows.length ? rows.join("") : '<tr><td colspan="' + headers.length + '" style="text-align:center;padding:18px">No records.</td></tr>';
    return '<div class="lib-table-wrap"><table><thead><tr>' + head + "</tr></thead><tbody>" + body + "</tbody></table></div>";
  }
  function row(cells) { return "<tr>" + cells.map(function (c) { return "<td>" + esc(c) + "</td>"; }).join("") + "</tr>"; }

  window.LibraryReports = {
    types: [
      { id: "borrowed", label: "Borrowed Books" },
      { id: "overdue", label: "Overdue Books" },
      { id: "popular", label: "Most Popular" },
      { id: "activity", label: "Member Activity" },
      { id: "fines", label: "Fines Collected" }
    ],
    html: function (type) {
      var s = LibraryStore.load();
      var today = LibraryStore.todayISO();
      function member(l) { var m = s.members.filter(function (x) { return x.id === l.memberId; })[0]; return m ? m.name : "Unknown"; }
      function book(l) {
        var c = s.copies.filter(function (x) { return x.id === l.copyId; })[0];
        var b = c && s.books.filter(function (x) { return x.isbn === c.isbn; })[0];
        return b ? b.title : "Unknown";
      }
      var active = s.loans.filter(function (l) { return !l.returnDate; });

      if (type === "borrowed") {
        return "<h3>Borrowed Books</h3>" + table(["Member", "Book", "Issued", "Due"], active.map(function (l) {
          return row([member(l), book(l), l.issueDate, l.dueDate]);
        }));
      }
      if (type === "overdue") {
        return "<h3>Overdue Books</h3>" + table(["Member", "Book", "Due", "Days late", "Fine"], active.filter(function (l) { return l.dueDate < today; }).map(function (l) {
          return row([member(l), book(l), l.dueDate, LibraryStore.daysBetween(l.dueDate, today), money(LibraryStore.accruedFine(l))]);
        }));
      }
      if (type === "popular") {
        var counts = {};
        s.loans.forEach(function (l) { var t = book(l); counts[t] = (counts[t] || 0) + 1; });
        var ranked = Object.keys(counts).map(function (t) { return [t, counts[t]]; }).sort(function (a, b) { return b[1] - a[1]; }).slice(0, 10);
        return "<h3>Most Popular Books</h3>" + table(["Rank", "Book", "Times borrowed"], ranked.map(function (r, i) { return row([i + 1, r[0], r[1]]); }));
      }
      if (type === "activity") {
        return "<h3>Member Activity</h3>" + table(["Member", "Total loans", "Open loans", "Overdue", "Unpaid fines"], s.members.map(function (m) {
          var mine = s.loans.filter(function (l) { return l.memberId === m.id; });
          var open = mine.filter(function (l) { return !l.returnDate; });
          return row([m.name, mine.length, open.length, open.filter(function (l) { return l.dueDate < today; }).length, money(LibraryStore.memberFine(m.id))]);
        }));
      }
      var paid = s.loans.filter(function (l) { return l.finePaid && l.fine > 0; });
      var total = paid.reduce(function (sum, l) { return sum + l.fine; }, 0);
      return "<h3>Fines Collected · <span>" + money(total) + "</span></h3>" + table(["Member", "Book", "Closed", "Fine paid"], paid.map(function (l) {
        return row([member(l), book(l), l.returnDate, money(l.fine)]);
      }));
    }
  };
})();
