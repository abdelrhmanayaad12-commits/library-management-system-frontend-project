// Displays one selected book and uses the shared LibraryStore for borrowing.
document.addEventListener("DOMContentLoaded", function () {
  const box = document.getElementById("bookDetails");
  if (!box || typeof BOOKS === "undefined") return;

  const $ = function (id) { return document.getElementById(id); };
  const params = new URLSearchParams(window.location.search);
  const requestedId = params.get("id") || "1";
  const book = BOOKS.find(function (item) { return String(item.id) === String(requestedId); });

  function valueOrFallback(value) {
    return value === undefined || value === null || value === "" ? "Not available" : value;
  }
  function renderStatus() {
    const status = book.availability || "Available";
    $("book-status").textContent = status;
    $("book-status").className = "badge " + status.toLowerCase();
    const btn = $("borrow-btn");
    btn.disabled = status !== "Available";
    btn.textContent = status === "Available" ? "Borrow this book" : "Currently Borrowed";
  }
  function showMissingBook() {
    $("book-title").textContent = "Book Not Found";
    $("book-author").textContent = "The requested book could not be found.";
    $("book-category").textContent = "—";
    $("book-year").textContent = "—";
    $("book-pages").textContent = "—";
    $("book-chapters").textContent = "—";
    $("book-cover").hidden = true;
    $("book-status").textContent = "Unavailable";
    $("borrow-btn").hidden = true;
    $("borrow-msg").textContent = "Please return to the catalog and select a valid book.";
    const back = document.createElement("a");
    back.className = "btn secondary";
    back.href = "catalog.html";
    back.textContent = "Back to Catalog";
    box.querySelector(".detail-info").appendChild(back);
  }

  if (!book) {
    showMissingBook();
    return;
  }

  document.title = "Library System | " + book.title;
  $("book-title").textContent = book.title;
  $("book-author").textContent = valueOrFallback(book.author);
  $("book-category").textContent = valueOrFallback(book.category);
  $("book-year").textContent = valueOrFallback(book.year);
  $("book-pages").textContent = valueOrFallback(book.pages);
  $("book-chapters").textContent = valueOrFallback(book.chapters);

  if (book.isbn) {
    $("book-isbn").textContent = book.isbn;
    $("book-isbn").hidden = false;
    $("isbn-label").hidden = false;
  }
  if (book.description) {
    $("book-description").textContent = book.description;
    $("description-box").hidden = false;
  }

  const cover = $("book-cover");
  cover.src = typeof coverOf === "function" ? coverOf(book) : "images/" + book.id + ".jpg";
  cover.alt = "Cover of " + book.title;
  cover.onerror = function () {
    this.onerror = null;
    this.alt = "Cover image unavailable for " + book.title;
    this.classList.add("cover-missing");
  };

  renderStatus();

  $("borrow-btn").addEventListener("click", function () {
    if (!window.LibraryStore) {
      $("borrow-msg").textContent = "Borrowing is unavailable. Please reload the page.";
      $("borrow-msg").className = "form-msg error";
      return;
    }
    const result = window.LibraryStore.borrow(book);
    $("borrow-msg").textContent = result.message;
    $("borrow-msg").className = "form-msg " + (result.ok ? "ok" : "error");
    renderStatus();
  });
});
