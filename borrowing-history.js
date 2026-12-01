// Borrowing History: reads and updates the same localStorage records as Book Details.
document.addEventListener("DOMContentLoaded", function () {
  const tableBody = document.getElementById("historyBody");
  const search = document.getElementById("history-search");
  const filter = document.getElementById("status-filter");
  if (!tableBody || typeof BOOKS === "undefined") return;

  const $ = function (id) { return document.getElementById(id); };
  const store = window.LibraryStore;

  function findBook(id) {
    return BOOKS.find(function (book) { return String(book.id) === String(id); });
  }
  function dateText(value) {
    return value ? new Date(value + "T00:00:00").toLocaleDateString("en-GB") : "—";
  }
  function todayISO() {
    const d = new Date();
    return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
  }
  function statusOf(record) {
    if (record.returnDate) return "Returned";
    return record.dueDate < todayISO() ? "Overdue" : "Borrowed";
  }
  function records() {
    return store ? store.getRecords() : [];
  }
  function cell(row, text) {
    const td = document.createElement("td");
    td.textContent = text;
    row.appendChild(td);
    return td;
  }
  function render(list) {
    tableBody.innerHTML = "";
    if (!list.length) {
      const row = document.createElement("tr");
      const td = cell(row, "No borrowing records found.");
      td.colSpan = 7;
      td.className = "empty";
      tableBody.appendChild(row);
      return;
    }

    list.forEach(function (record) {
      const book = findBook(record.bookId);
      if (!book) return;
      const status = statusOf(record);
      const row = document.createElement("tr");
      cell(row, book.title);
      cell(row, book.author);
      cell(row, dateText(record.borrowDate));
      cell(row, dateText(record.dueDate));
      cell(row, dateText(record.returnDate));

      const statusCell = cell(row, "");
      const badge = document.createElement("span");
      badge.className = "badge " + status.toLowerCase();
      badge.textContent = status;
      statusCell.appendChild(badge);

      const actionCell = cell(row, "");
      const details = document.createElement("a");
      details.className = "view-details";
      details.href = "book_details.html?id=" + book.id;
      details.textContent = "View Details";
      actionCell.appendChild(details);

      if (!record.returnDate) {
        const returnBtn = document.createElement("button");
        returnBtn.type = "button";
        returnBtn.className = "history-return-btn";
        returnBtn.textContent = "Return";
        returnBtn.addEventListener("click", function () {
          if (store && store.returnBook(record.id)) refresh();
        });
        actionCell.appendChild(returnBtn);
      }
      tableBody.appendChild(row);
    });
  }
  function updateStats(allRecords) {
    let borrowed = 0, returned = 0, overdue = 0;
    allRecords.forEach(function (record) {
      const status = statusOf(record);
      if (status === "Borrowed") borrowed++;
      if (status === "Returned") returned++;
      if (status === "Overdue") overdue++;
    });
    if ($("statBorrowed")) $("statBorrowed").textContent = borrowed + overdue;
    if ($("statReturned")) $("statReturned").textContent = returned;
    if ($("statOverdue")) $("statOverdue").textContent = overdue;
  }
  function refresh() {
    const all = records();
    updateStats(all);
    const term = (search ? search.value : "").toLowerCase().trim();
    const selected = filter ? filter.value : "all";
    const visible = all.filter(function (record) {
      const book = findBook(record.bookId);
      if (!book) return false;
      const matchesText = (book.title + " " + book.author).toLowerCase().includes(term);
      const matchesStatus = selected === "all" || statusOf(record) === selected;
      return matchesText && matchesStatus;
    });
    render(visible);
  }

  if (search) search.addEventListener("input", refresh);
  if (filter) filter.addEventListener("change", refresh);
  refresh();
});
