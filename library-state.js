// Shared browser storage for book availability and borrowing history.
// This is a front-end demo store (localStorage), not a server/database.
(function () {
  "use strict";
  const BOOK_STATE_KEY = "libraryBookState";
  const BORROWING_KEY = "libraryBorrowingRecords";

  const seedRecords = [
    { id: "seed-2", bookId: "2", borrowDate: "2026-11-10", dueDate: "2026-11-24", returnDate: null },
    { id: "seed-5", bookId: "5", borrowDate: "2026-11-18", dueDate: "2026-12-02", returnDate: null },
    { id: "seed-17", bookId: "17", borrowDate: "2026-11-15", dueDate: "2026-11-29", returnDate: null },
    { id: "seed-23", bookId: "23", borrowDate: "2026-11-01", dueDate: "2026-11-15", returnDate: "2026-11-14" },
    { id: "seed-8", bookId: "8", borrowDate: "2026-10-20", dueDate: "2026-11-03", returnDate: "2026-11-02" },
    { id: "seed-35", bookId: "35", borrowDate: "2026-11-12", dueDate: "2026-11-26", returnDate: null }
  ];

  function read(key, fallback) {
    try {
      const value = localStorage.getItem(key);
      return value ? JSON.parse(value) : fallback;
    } catch (error) {
      return fallback;
    }
  }
  function write(key, value) {
    try { localStorage.setItem(key, JSON.stringify(value)); }
    catch (error) { console.warn("Library data could not be saved in this browser.", error); }
  }

  function init() {
    if (!Array.isArray(read(BORROWING_KEY, null))) write(BORROWING_KEY, seedRecords);
    const state = read(BOOK_STATE_KEY, {});
    if (typeof state !== "object" || state === null || Array.isArray(state)) write(BOOK_STATE_KEY, {});
    if (typeof BOOKS !== "undefined") {
      const saved = read(BOOK_STATE_KEY, {});
      BOOKS.forEach(function (book) {
        if (saved[book.id] && saved[book.id].availability) {
          book.availability = saved[book.id].availability;
        }
      });
    }
  }

  function todayISO() {
    const d = new Date();
    return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
  }
  function getRecords() {
    const records = read(BORROWING_KEY, []);
    return Array.isArray(records) ? records : [];
  }
  function saveRecords(records) { write(BORROWING_KEY, records); }

  window.LibraryStore = {
    getRecords: getRecords,
    borrow: function (book) {
      if (!book) return { ok: false, message: "Book not found." };
      if (book.availability !== "Available") return { ok: false, message: "This book is currently unavailable." };

      const records = getRecords();
      const activeRecord = records.find(function (r) { return r.bookId === book.id && !r.returnDate; });
      if (activeRecord) return { ok: false, message: "This book is already borrowed." };

      const borrowDate = todayISO();
      const due = new Date();
      due.setDate(due.getDate() + 14);
      const dueDate = due.getFullYear() + "-" + String(due.getMonth() + 1).padStart(2, "0") + "-" + String(due.getDate()).padStart(2, "0");
      records.unshift({
        id: "borrow-" + Date.now(),
        bookId: book.id,
        borrowDate: borrowDate,
        dueDate: dueDate,
        returnDate: null
      });
      saveRecords(records);

      book.availability = "Borrowed";
      const state = read(BOOK_STATE_KEY, {});
      state[book.id] = { availability: "Borrowed" };
      write(BOOK_STATE_KEY, state);
      return { ok: true, message: "Book borrowed successfully. Due date: " + dueDate + "." };
    },
    returnBook: function (recordId) {
      const records = getRecords();
      const record = records.find(function (r) { return r.id === recordId; });
      if (!record || record.returnDate) return false;
      record.returnDate = todayISO();
      saveRecords(records);

      if (typeof BOOKS !== "undefined") {
        const book = BOOKS.find(function (b) { return b.id === record.bookId; });
        if (book) {
          book.availability = "Available";
          const state = read(BOOK_STATE_KEY, {});
          state[book.id] = { availability: "Available" };
          write(BOOK_STATE_KEY, state);
        }
      }
      return true;
    },
    statusFor: function (bookId) {
      const active = getRecords().some(function (r) { return r.bookId === bookId && !r.returnDate; });
      return active ? "Borrowed" : null;
    }
  };

  init();
})();
