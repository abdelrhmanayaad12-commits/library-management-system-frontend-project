(function () {
  var KEY = "libraryState";
  var SEED = {"members": [{"id": 1, "name": "Hala Mostafa", "photo": "members/member1.jpg"}, {"id": 2, "name": "Omar Ali", "photo": "members/member2.jpg"}, {"id": 3, "name": "Mariam Hassan", "photo": "members/member3.jpg"}, {"id": 4, "name": "Youssef Samir", "photo": "members/member4.jpg"}, {"id": 5, "name": "Nour Adel", "photo": "members/member5.jpg"}, {"id": 6, "name": "Karim Mostafa", "photo": "members/member6.jpg"}, {"id": 7, "name": "Farida Hany", "photo": "members/member7.jpg"}, {"id": 8, "name": "Ali Hassan", "photo": "members/member8.jpg"}, {"id": 9, "name": "Salma Tarek", "photo": "members/member9.jpg"}, {"id": 10, "name": "Ziad Mahmoud", "photo": "members/member10.jpg"}, {"id": 11, "name": "Mariam Essam", "photo": "members/member11.jpg"}, {"id": 12, "name": "Omar Fathy", "photo": "members/member12.jpg"}, {"id": 13, "name": "Hana Wael", "photo": "members/member13.jpg"}, {"id": 14, "name": "Adam Sherif", "photo": "members/member14.jpg"}, {"id": 15, "name": "Laila Mostafa", "photo": "members/member15.jpg"}, {"id": 16, "name": "Yassin Ahmed", "photo": "members/member16.jpg"}, {"id": 17, "name": "Dina Ashraf", "photo": "members/member17.jpg"}, {"id": 18, "name": "Amr Khaled", "photo": "members/member18.jpg"}, {"id": 19, "name": "Mona Samy", "photo": "members/member19.jpg"}, {"id": 20, "name": "Mostafa Nabil", "photo": "members/member20.jpg"}, {"id": 21, "name": "Aya Emad", "photo": "members/member21.jpg"}, {"id": 22, "name": "Hassan Tamer", "photo": "members/member22.jpg"}, {"id": 23, "name": "Nada Ibrahim", "photo": "members/member23.jpg"}, {"id": 24, "name": "Bassem Adel", "photo": "members/member24.jpg"}, {"id": 25, "name": "Rana Samir", "photo": "members/member25.jpg"}], "loans": [{"memberId": 1, "isbn": "978-1-79320-681-7", "issueDate": "2026-11-18", "dueDate": "2026-12-10", "legacyId": "member1-book0"}, {"memberId": 1, "isbn": "978-1-56791-200-5", "issueDate": "2026-11-18", "dueDate": "2026-12-14", "legacyId": "member1-book1"}, {"memberId": 2, "isbn": "978-1-22131-359-9", "issueDate": "2026-11-10", "dueDate": "2026-12-18", "legacyId": "member2-book0"}, {"memberId": 3, "isbn": "978-1-94917-115-0", "issueDate": "2026-11-12", "dueDate": "2026-12-20", "legacyId": "member3-book0"}, {"memberId": 3, "isbn": "978-1-56791-200-5", "issueDate": "2026-11-16", "dueDate": "2026-12-20", "legacyId": "member3-book1"}, {"memberId": 3, "isbn": "978-1-81053-718-4", "issueDate": "2026-11-22", "dueDate": "2026-12-20", "legacyId": "member3-book2"}, {"memberId": 4, "isbn": "978-1-25597-433-9", "issueDate": "2026-11-30", "dueDate": "2026-12-22", "legacyId": "member4-book0"}, {"memberId": 4, "isbn": "978-1-18665-285-6", "issueDate": "2026-12-01", "dueDate": "2026-12-22", "legacyId": "member4-book1"}, {"memberId": 5, "isbn": "978-1-70655-496-7", "issueDate": "2026-11-17", "dueDate": "2026-12-21", "legacyId": "member5-book0"}, {"memberId": 6, "isbn": "978-1-11733-137-9", "issueDate": "2026-11-22", "dueDate": "2026-12-23", "legacyId": "member6-book0"}, {"memberId": 6, "isbn": "978-1-67189-422-8", "issueDate": "2026-11-17", "dueDate": "2026-12-23", "legacyId": "member6-book1"}, {"memberId": 7, "isbn": "978-1-34262-618-9", "issueDate": "2026-11-03", "dueDate": "2026-12-24", "legacyId": "member7-book0"}, {"memberId": 7, "isbn": "978-1-60257-274-4", "issueDate": "2026-11-28", "dueDate": "2026-12-24", "legacyId": "member7-book1"}, {"memberId": 8, "isbn": "978-1-87985-866-4", "issueDate": "2026-11-11", "dueDate": "2026-12-25", "legacyId": "member8-book0"}, {"memberId": 9, "isbn": "978-1-35995-655-2", "issueDate": "2026-11-04", "dueDate": "2026-12-26", "legacyId": "member9-book0"}, {"memberId": 9, "isbn": "978-1-65456-385-1", "issueDate": "2026-11-13", "dueDate": "2026-12-26", "legacyId": "member9-book1"}, {"memberId": 10, "isbn": "978-1-55058-163-8", "issueDate": "2026-11-13", "dueDate": "2026-12-27", "legacyId": "member10-book0"}, {"memberId": 10, "isbn": "978-1-51592-988-8", "issueDate": "2026-11-18", "dueDate": "2026-12-27", "legacyId": "member10-book1"}, {"memberId": 11, "isbn": "978-1-77587-644-1", "issueDate": "2026-11-28", "dueDate": "2026-12-28", "legacyId": "member11-book0"}, {"memberId": 12, "isbn": "978-1-44660-840-1", "issueDate": "2026-11-06", "dueDate": "2026-12-29", "legacyId": "member12-book0"}, {"memberId": 12, "isbn": "978-1-30796-544-5", "issueDate": "2026-11-05", "dueDate": "2026-12-29", "legacyId": "member12-book1"}, {"memberId": 13, "isbn": "978-1-61990-311-1", "issueDate": "2026-11-04", "dueDate": "2026-12-30", "legacyId": "member13-book0"}, {"memberId": 13, "isbn": "978-1-20398-322-2", "issueDate": "2026-11-10", "dueDate": "2026-12-30", "legacyId": "member13-book1"}, {"memberId": 14, "isbn": "978-1-15199-211-6", "issueDate": "2026-11-04", "dueDate": "2026-12-31", "legacyId": "member14-book0"}, {"memberId": 14, "isbn": "978-1-53325-126-8", "issueDate": "2026-11-04", "dueDate": "2026-12-31", "legacyId": "member14-book1"}, {"memberId": 14, "isbn": "978-1-68922-459-8", "issueDate": "2026-11-03", "dueDate": "2026-12-31", "legacyId": "member14-book2"}, {"memberId": 15, "isbn": "978-1-91451-940-6", "issueDate": "2026-11-20", "dueDate": "2027-01-02", "legacyId": "member15-book0"}, {"memberId": 15, "isbn": "978-1-16932-248-6", "issueDate": "2026-11-10", "dueDate": "2027-01-02", "legacyId": "member15-book1"}, {"memberId": 16, "isbn": "978-1-49859-951-1", "issueDate": "2026-11-07", "dueDate": "2027-01-03", "legacyId": "member16-book0"}, {"memberId": 16, "isbn": "978-1-42927-803-4", "issueDate": "2026-11-09", "dueDate": "2027-01-03", "legacyId": "member16-book1"}, {"memberId": 17, "isbn": "978-1-32529-581-4", "issueDate": "2026-11-03", "dueDate": "2027-01-04", "legacyId": "member17-book0"}, {"memberId": 17, "isbn": "978-1-75854-607-1", "issueDate": "2026-11-22", "dueDate": "2027-01-04", "legacyId": "member17-book1"}, {"memberId": 18, "isbn": "978-1-37728-692-1", "issueDate": "2026-11-14", "dueDate": "2027-01-05", "legacyId": "member18-book0"}, {"memberId": 18, "isbn": "978-1-29063-507-3", "issueDate": "2026-11-23", "dueDate": "2027-01-05", "legacyId": "member18-book1"}, {"memberId": 19, "isbn": "978-1-10000-100-5", "issueDate": "2026-11-23", "dueDate": "2027-01-06", "legacyId": "member19-book0"}, {"memberId": 19, "isbn": "978-1-23864-396-2", "issueDate": "2026-11-11", "dueDate": "2027-01-06", "legacyId": "member19-book1"}, {"memberId": 20, "isbn": "978-1-27330-470-5", "issueDate": "2026-11-03", "dueDate": "2027-01-07", "legacyId": "member20-book0"}, {"memberId": 20, "isbn": "978-1-46393-877-2", "issueDate": "2026-11-12", "dueDate": "2027-01-07", "legacyId": "member20-book1"}, {"memberId": 20, "isbn": "978-1-74121-570-0", "issueDate": "2026-11-11", "dueDate": "2027-01-07", "legacyId": "member20-book2"}, {"memberId": 21, "isbn": "978-1-89718-903-0", "issueDate": "2026-11-05", "dueDate": "2027-01-08", "legacyId": "member21-book0"}, {"memberId": 21, "isbn": "978-1-13466-174-9", "issueDate": "2026-11-08", "dueDate": "2027-01-08", "legacyId": "member21-book1"}, {"memberId": 22, "isbn": "978-1-84519-792-6", "issueDate": "2026-11-11", "dueDate": "2027-01-09", "legacyId": "member22-book0"}, {"memberId": 22, "isbn": "978-1-58524-237-5", "issueDate": "2026-11-16", "dueDate": "2027-01-09", "legacyId": "member22-book1"}, {"memberId": 22, "isbn": "978-1-93184-977-7", "issueDate": "2026-11-18", "dueDate": "2027-01-09", "legacyId": "member22-book2"}, {"memberId": 23, "isbn": "978-1-82786-755-7", "issueDate": "2026-11-28", "dueDate": "2027-01-10", "legacyId": "member23-book0"}, {"memberId": 23, "isbn": "978-1-86252-829-1", "issueDate": "2026-11-18", "dueDate": "2027-01-10", "legacyId": "member23-book1"}, {"memberId": 23, "isbn": "978-1-39461-729-6", "issueDate": "2026-11-05", "dueDate": "2027-01-10", "legacyId": "member23-book2"}, {"memberId": 24, "isbn": "978-1-41194-766-5", "issueDate": "2026-11-14", "dueDate": "2027-01-11", "legacyId": "member24-book0"}, {"memberId": 24, "isbn": "978-1-79320-681-7", "issueDate": "2026-11-09", "dueDate": "2027-01-11", "legacyId": "member24-book1"}, {"memberId": 24, "isbn": "978-1-22131-359-9", "issueDate": "2026-11-02", "dueDate": "2027-01-11", "legacyId": "member24-book2"}, {"memberId": 25, "isbn": "978-1-72388-533-4", "issueDate": "2026-11-12", "dueDate": "2027-01-12", "legacyId": "member25-book0"}, {"memberId": 25, "isbn": "978-1-63723-348-1", "issueDate": "2026-11-26", "dueDate": "2027-01-12", "legacyId": "member25-book1"}, {"memberId": 25, "isbn": "978-1-48126-914-8", "issueDate": "2026-11-25", "dueDate": "2027-01-12", "legacyId": "member25-book2"}, {"memberId": 25, "isbn": "978-1-94917-115-0", "issueDate": "2026-11-16", "dueDate": "2027-01-12", "legacyId": "member25-book3"}]};
  var DEFAULT_SETTINGS = { loanDays: 14, borrowLimit: 3, finePerDay: 5 };
  var SETTINGS_KEY = "librarySystemSettings";
  function getSettings() {
    try { return Object.assign({}, DEFAULT_SETTINGS, JSON.parse(localStorage.getItem(SETTINGS_KEY) || "{}")); }
    catch (e) { return Object.assign({}, DEFAULT_SETTINGS); }
  }
  function saveSettings(settings) {
    var current = getSettings();
    var next = { loanDays: Math.max(1, Number(settings.loanDays) || current.loanDays), borrowLimit: Math.max(1, Number(settings.borrowLimit) || current.borrowLimit), finePerDay: Math.max(0, Number(settings.finePerDay) || 0) };
    localStorage.setItem(SETTINGS_KEY, JSON.stringify(next));
    return next;
  }
  var DAY = 86400000;
  var cache = null;

  function pad(n) { return n < 10 ? "0" + n : "" + n; }

  function todayISO() {
    var d = new Date();
    return d.getFullYear() + "-" + pad(d.getMonth() + 1) + "-" + pad(d.getDate());
  }

  function addDays(iso, days) {
    var p = iso.split("-");
    var d = new Date(+p[0], +p[1] - 1, +p[2] + days);
    return d.getFullYear() + "-" + pad(d.getMonth() + 1) + "-" + pad(d.getDate());
  }

  function daysBetween(fromISO, toISO) {
    var a = fromISO.split("-"), b = toISO.split("-");
    var x = new Date(+a[0], +a[1] - 1, +a[2]);
    var y = new Date(+b[0], +b[1] - 1, +b[2]);
    return Math.round((y - x) / DAY);
  }

  function slug(isbn) { return isbn.replace(/\D/g, "").slice(-6); }

  function build() {
    var books = [], copies = [], members = [], loans = [];

    (window.BOOKS || []).forEach(function (b) {
      books.push({
        isbn: b.isbn, title: b.title, author: b.author, category: b.category,
        year: b.year, pages: b.pages, chapters: b.chapters, image: b.image
      });
      var gone = b.copies - b.available;
      for (var i = 1; i <= b.copies; i++) {
        var status = "Available";
        if (i > b.available) {
          var k = i - b.available;
          if (b.status === "Lost") status = "Lost";
          else if (b.status === "Reserved" && k === 1) status = "Reserved";
          else status = "Borrowed";
        }
        copies.push({ id: "BK" + slug(b.isbn) + "-" + i, isbn: b.isbn, status: status });
      }
    });

    SEED.members.forEach(function (m) {
      members.push({
        id: m.id, name: m.name,
        email: m.name.toLowerCase().replace(/[^a-z ]/g, "").replace(/\s+/g, ".") + "@example.com",
        phone: "", photo: m.photo, status: "Approved"
      });
    });
    members.push({ id: SEED.members.length + 1, name: "Mona Samir", email: "mona.samir@example.com", phone: "", photo: "", status: "Pending" });

    var nextLoan = 1;
    SEED.loans.forEach(function (l) {
      var pool = copies.filter(function (c) { return c.isbn === l.isbn && !c.taken; });
      var copy = pool.filter(function (c) { return c.status === "Borrowed"; })[0] ||
                 pool.filter(function (c) { return c.status === "Available"; })[0] || pool[0];
      if (!copy) return;
      copy.status = "Borrowed";
      copy.taken = true;
      loans.push({
        id: nextLoan++, memberId: l.memberId, copyId: copy.id,
        issueDate: l.issueDate, dueDate: l.dueDate, returnDate: null,
        fine: 0, finePaid: true, legacyId: l.legacyId
      });
    });
    copies.forEach(function (c) { delete c.taken; });

    return {
      version: 1, books: books, copies: copies, members: members, loans: loans,
      nextLoan: nextLoan, nextMember: members.length + 1, nextBook: 1
    };
  }

  function readJSON(key, fallback) {
    try { return JSON.parse(localStorage.getItem(key) || fallback); } catch (e) { return JSON.parse(fallback); }
  }

  function parseLongDate(text) {
    var d = new Date(text);
    if (isNaN(d)) return todayISO();
    return d.getFullYear() + "-" + pad(d.getMonth() + 1) + "-" + pad(d.getDate());
  }

  function reconcile(state) {
    var ids = readJSON("libraryReturnedBooks", "[]");
    var dates = readJSON("libraryReturnedDates", "{}");
    var changed = false;
    ids.forEach(function (id) {
      var loan = state.loans.filter(function (l) { return l.legacyId === id && !l.returnDate; })[0];
      if (!loan) return;
      finishReturn(state, loan, dates[id] ? parseLongDate(dates[id]) : todayISO());
      changed = true;
    });
    return changed;
  }

  function finishReturn(state, loan, dateISO) {
    var late = Math.max(0, daysBetween(loan.dueDate, dateISO));
    loan.returnDate = dateISO;
    loan.fine = late * getSettings().finePerDay;
    loan.finePaid = loan.fine === 0;
    var copy = state.copies.filter(function (c) { return c.id === loan.copyId; })[0];
    if (copy && copy.status === "Borrowed") {
      copy.status = "Available";
      var reservations = readJSON("libraryReservations", "[]");
      var waiting = reservations.filter(function (r) { return r.isbn === copy.isbn && r.status === "Waiting"; })[0];
      if (waiting) {
        copy.status = "Reserved";
        waiting.status = "Reserved";
        waiting.date = dateISO;
        try { localStorage.setItem("libraryReservations", JSON.stringify(reservations)); } catch (e) {}
        if (window.addLibraryNotification) window.addLibraryNotification(waiting.member, "Reservation available", waiting.title + " is now available for you.");
      }
    }
  }

  function load() {
    if (cache) return cache;
    var cacheChanged = false;
    var saved = readJSON(KEY, "null");
    if (saved && saved.version === 1) {
      cache = saved;
    } else {
      cache = build();
      persist();
    }
    var knownUsers = readJSON("libraryUsers", "[]");
    cache.members.forEach(function (member) {
      var firstName = String(member.name || "member").trim().split(/\s+/)[0];
      if (!member.username) {
        var cleanName = firstName.replace(/[^a-z0-9]/gi, "").toLowerCase() || "member";
        member.username = cleanName + member.id;
        cacheChanged = true;
      }
      if (!member.passwordHash) {
        var signedUp = Array.isArray(knownUsers) ? knownUsers.filter(function (u) { return u.phone && u.phone === member.phone && u.passwordHash; })[0] : null;
        member.passwordHash = signedUp ? signedUp.passwordHash : hashPassword(member.password || (firstName + "123"));
        cacheChanged = true;
      }
      if (member.password !== undefined) { delete member.password; cacheChanged = true; }
      if (!member.memberType) { member.memberType = "Student"; cacheChanged = true; }
      if (!member.registrationDate) { member.registrationDate = todayISO(); cacheChanged = true; }
    });
    if (cacheChanged) persist();
    if (reconcile(cache)) persist();
    return cache;
  }

  function persist() {
    try { localStorage.setItem(KEY, JSON.stringify(cache)); } catch (e) {}
    syncLegacy();
  }

  function syncLegacy() {
    var map = {};
    cache.books.forEach(function (b) { map[b.isbn] = stats(b.isbn).available; });
    try { localStorage.setItem("libraryAvailableCopies", JSON.stringify(map)); } catch (e) {}
  }

  function stats(isbn) {
    var list = cache.copies.filter(function (c) { return c.isbn === isbn; });
    var count = function (s) { return list.filter(function (c) { return c.status === s; }).length; };
    var available = count("Available");
    var status = "Lost";
    if (available > 0) status = "Available";
    else if (count("Reserved") > 0) status = "Reserved";
    else if (count("Borrowed") > 0) status = "Borrowed";
    return { copies: list.length, available: available, status: status };
  }

  function applyToCatalog() {
    var s = load();
    var list = window.BOOKS;
    list.length = 0;
    s.books.forEach(function (b) {
      var st = stats(b.isbn);
      list.push({
        title: b.title, author: b.author, category: b.category, year: b.year,
        pages: b.pages, chapters: b.chapters, image: b.image, isbn: b.isbn,
        copies: st.copies, available: st.available, status: st.status
      });
    });
    return list;
  }

  function accruedFine(loan) {
    if (loan.returnDate) return 0;
    return Math.max(0, daysBetween(loan.dueDate, todayISO())) * getSettings().finePerDay;
  }

  function memberFine(memberId) {
    var s = load();
    return s.loans.reduce(function (sum, l) {
      if (l.memberId !== memberId) return sum;
      if (!l.returnDate) return sum + accruedFine(l);
      return sum + (l.finePaid ? 0 : l.fine);
    }, 0);
  }

  function longDate(iso) {
    var p = iso.split("-");
    return new Date(+p[0], +p[1] - 1, +p[2]).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" });
  }

  function publishReturn(loan) {
    if (!loan.legacyId) return;
    var ids = readJSON("libraryReturnedBooks", "[]");
    var dates = readJSON("libraryReturnedDates", "{}");
    if (ids.indexOf(loan.legacyId) < 0) ids.push(loan.legacyId);
    dates[loan.legacyId] = longDate(loan.returnDate);
    try {
      localStorage.setItem("libraryReturnedBooks", JSON.stringify(ids));
      localStorage.setItem("libraryReturnedDates", JSON.stringify(dates));
    } catch (e) {}
  }

  function accessFor(phone, nationalId) {
    var s = load();
    var m = s.members.filter(function (x) { return x.phone && (x.phone === phone || x.phone === nationalId); })[0];
    if (!m) return "Approved";
    return m.status;
  }

  /* ================= Passwords: stored only as SHA-256 hashes (NFR-02) ================= */
  function sha256(ascii) {
    function rightRotate(value, amount) { return (value >>> amount) | (value << (32 - amount)); }
    var mathPow = Math.pow, maxWord = mathPow(2, 32), i, j, result = "";
    var words = [], asciiBitLength = ascii.length * 8;
    var hash = sha256.h = sha256.h || [], k = sha256.k = sha256.k || [], primeCounter = k.length;
    var isComposite = {};
    for (var candidate = 2; primeCounter < 64; candidate++) {
      if (!isComposite[candidate]) {
        for (i = 0; i < 313; i += candidate) isComposite[i] = candidate;
        hash[primeCounter] = (mathPow(candidate, 0.5) * maxWord) | 0;
        k[primeCounter++] = (mathPow(candidate, 1 / 3) * maxWord) | 0;
      }
    }
    ascii += "\x80";
    while (ascii.length % 64 - 56) ascii += "\x00";
    for (i = 0; i < ascii.length; i++) {
      j = ascii.charCodeAt(i);
      words[i >> 2] |= j << ((3 - i) % 4) * 8;
    }
    words[words.length] = ((asciiBitLength / maxWord) | 0);
    words[words.length] = (asciiBitLength);
    for (j = 0; j < words.length;) {
      var w = words.slice(j, j += 16), oldHash = hash;
      hash = hash.slice(0, 8);
      for (i = 0; i < 64; i++) {
        var w15 = w[i - 15], w2 = w[i - 2];
        var a = hash[0], e = hash[4];
        var temp1 = hash[7] + (rightRotate(e, 6) ^ rightRotate(e, 11) ^ rightRotate(e, 25)) + ((e & hash[5]) ^ ((~e) & hash[6])) + k[i] +
          (w[i] = (i < 16) ? w[i] : (w[i - 16] + (rightRotate(w15, 7) ^ rightRotate(w15, 18) ^ (w15 >>> 3)) + w[i - 7] + (rightRotate(w2, 17) ^ rightRotate(w2, 19) ^ (w2 >>> 10))) | 0);
        var temp2 = (rightRotate(a, 2) ^ rightRotate(a, 13) ^ rightRotate(a, 22)) + ((a & hash[1]) ^ (a & hash[2]) ^ (hash[1] & hash[2]));
        hash = [(temp1 + temp2) | 0].concat(hash);
        hash[4] = (hash[4] + temp1) | 0;
      }
      for (i = 0; i < 8; i++) hash[i] = (hash[i] + oldHash[i]) | 0;
    }
    for (i = 0; i < 8; i++) {
      for (j = 3; j + 1; j--) {
        var b = (hash[i] >> (j * 8)) & 255;
        result += ((b < 16) ? 0 : "") + b.toString(16);
      }
    }
    return result;
  }
  function hashPassword(text) { return sha256(unescape(encodeURIComponent(String(text)))); }

  function notify(memberName, title, text) {
    if (window.addLibraryNotification) window.addLibraryNotification(memberName, title, text);
  }

  /* ================= Staff accounts (Administrator / Librarians) ================= */
  var ADMIN_KEY = "libraryAdminAccount", LIBRARIANS_KEY = "libraryLibrarians";
  function saveJSON(key, value) { try { localStorage.setItem(key, JSON.stringify(value)); } catch (e) {} }
  function getAdmin() {
    var a = readJSON(ADMIN_KEY, "null");
    if (!a || !a.passwordHash) {
      a = { name: "Library Administrator", email: "admin@library.local", username: "admin", passwordHash: hashPassword("Admin123") };
      saveJSON(ADMIN_KEY, a);
    }
    return a;
  }
  function getLibrarians() {
    var list = readJSON(LIBRARIANS_KEY, "null");
    var changed = false;
    if (!Array.isArray(list)) {
      list = [{ id: 1, name: "Demo Librarian", email: "librarian@library.local", phone: "", status: "Active" }];
      changed = true;
    }
    list.forEach(function (p) {
      if (!p.passwordHash) { p.passwordHash = hashPassword("Librarian123"); changed = true; }
      if (!p.username && p.id === 1) { p.username = "librarian"; changed = true; }
    });
    if (changed) saveJSON(LIBRARIANS_KEY, list);
    return list;
  }
  function saveLibrarians(list) { saveJSON(LIBRARIANS_KEY, list); }

  /* ================= Accounts: login (FR-02) and password reset ================= */
  function findAccount(login, digitsId) {
    login = String(login || "").trim().toLowerCase();
    var digits = digitsId || login.replace(/\D/g, "");
    if (!login) return null;
    var admin = getAdmin();
    if (login === admin.username || login === String(admin.email).toLowerCase()) return { kind: "admin", record: admin };
    var lib = getLibrarians().filter(function (p) {
      return (p.username && p.username === login) || String(p.email || "").toLowerCase() === login;
    })[0];
    if (lib) return { kind: "librarian", record: lib };
    var m = load().members.filter(function (x) {
      return (x.email && x.email.toLowerCase() === login) ||
        (x.username && x.username.toLowerCase() === login) ||
        (digits.length >= 10 && (x.phone === digits || x.nationalId === digits));
    })[0];
    return m ? { kind: "member", record: m } : null;
  }

  function verifyLogin(login, password, digitsId) {
    var acc = findAccount(login, digitsId);
    if (!acc || acc.record.passwordHash !== hashPassword(password)) return null;
    return acc;
  }

  function requestReset(email) {
    email = String(email || "").trim().toLowerCase();
    var acc = findAccount(email);
    if (!acc || String(acc.record.email || "").toLowerCase() !== email) return null;
    var code = String(Math.floor(100000 + Math.random() * 900000));
    var codes = readJSON("libraryResetCodes", "{}");
    codes[email] = { code: code, expires: Date.now() + 15 * 60000 };
    saveJSON("libraryResetCodes", codes);
    return code;
  }

  function resetPassword(email, code, newPassword) {
    email = String(email || "").trim().toLowerCase();
    var codes = readJSON("libraryResetCodes", "{}");
    var entry = codes[email];
    if (!entry || entry.code !== String(code).trim()) return { ok: false, message: "The reset code is not correct." };
    if (Date.now() > entry.expires) return { ok: false, message: "The reset code has expired. Request a new one." };
    if (String(newPassword).length < 6) return { ok: false, message: "Password must be at least 6 characters." };
    var acc = findAccount(email);
    if (!acc) return { ok: false, message: "Account not found." };
    acc.record.passwordHash = hashPassword(newPassword);
    if (acc.kind === "member") persist();
    else if (acc.kind === "admin") saveJSON(ADMIN_KEY, acc.record);
    else saveLibrarians(getLibrarians().map(function (p) { return p.id === acc.record.id ? acc.record : p; }));
    delete codes[email];
    saveJSON("libraryResetCodes", codes);
    return { ok: true };
  }

  /* ================= Members: registration (FR-01) and eligibility ================= */
  function registerMember(user) {
    var s = load();
    var email = String(user.email || "").trim().toLowerCase();
    var clash = s.members.some(function (m) {
      return (email && m.email && m.email.toLowerCase() === email) ||
        (user.phone && m.phone === user.phone) ||
        (user.nationalId && m.nationalId === user.nationalId);
    });
    if (clash) return { ok: false, message: "An account with this email, phone number or National ID already exists." };
    var firstName = String(user.name || "Member").trim().split(/\s+/)[0];
    var id = s.nextMember++;
    s.members.push({
      id: id, name: user.name, email: email, phone: user.phone || "", nationalId: user.nationalId || "",
      address: user.address || "", age: user.age || null, memberType: user.memberType || "Student",
      photo: user.photo || "", status: "Pending", registrationDate: todayISO(),
      username: firstName.replace(/[^a-z0-9]/gi, "").toLowerCase() + id,
      passwordHash: user.passwordHash || hashPassword(firstName + "123")
    });
    persist();
    return { ok: true, id: id };
  }

  function memberOf(memberId) {
    return load().members.filter(function (m) { return m.id === memberId; })[0];
  }

  /* Member.checkEligibility(): approved, under the borrowing limit and no unpaid fines (FR-08). */
  function checkEligibility(memberId) {
    var s = load();
    var m = memberOf(memberId);
    if (!m || m.status !== "Approved") return { ok: false, reason: "the member is not approved" };
    var open = s.loans.filter(function (l) { return l.memberId === memberId && !l.returnDate; }).length;
    var limit = getSettings().borrowLimit;
    if (open >= limit) return { ok: false, reason: "the borrowing limit of " + limit + " books is reached" };
    var fine = memberFine(memberId);
    if (fine > 0) return { ok: false, reason: "the member has unpaid fines of " + fine + " EGP" };
    return { ok: true };
  }

  /* ================= Reservations (FR-13) ================= */
  function reservations() {
    var list = readJSON("libraryReservations", "[]");
    return Array.isArray(list) ? list : [];
  }
  function saveReservations(list) { saveJSON("libraryReservations", list); }
  function isActiveReservation(r) { return r.status === "Waiting" || r.status === "Reserved"; }

  function reserve(memberId, isbn) {
    var s = load();
    var m = memberOf(memberId);
    if (!m || m.status !== "Approved") return { ok: false, message: "This member account is inactive." };
    var book = s.books.filter(function (b) { return b.isbn === isbn; })[0];
    if (!book) return { ok: false, message: "This book is not in the catalog." };
    var list = reservations();
    if (list.some(function (r) { return r.memberId === memberId && r.isbn === isbn && isActiveReservation(r); })) {
      return { ok: false, message: "You have already reserved this book." };
    }
    var copies = s.copies.filter(function (c) { return c.isbn === isbn; });
    if (copies.some(function (c) { return c.status === "Available"; })) {
      return { ok: false, message: "This book is available now, so it cannot be reserved. Send a borrow request instead." };
    }
    if (!copies.some(function (c) { return c.status === "Borrowed" || c.status === "Reserved"; })) {
      return { ok: false, message: "This book cannot be reserved because no copy is currently on loan." };
    }
    list.push({ memberId: memberId, member: m.name, isbn: isbn, title: book.title, date: todayISO(), status: "Waiting" });
    saveReservations(list);
    notify(m.name, "Book reserved", book.title + " was reserved. You will be notified when it becomes available.");
    return { ok: true, message: "Reservation saved. You will be notified when the book becomes available." };
  }

  function cancelReservation(memberId, isbn) {
    var s = load();
    var list = reservations();
    var r = list.filter(function (x) { return x.memberId === memberId && x.isbn === isbn && isActiveReservation(x); })[0];
    if (!r) return { ok: false, message: "Reservation not found." };
    var wasReserved = r.status === "Reserved";
    r.status = "Cancelled";
    if (wasReserved) {
      var copy = s.copies.filter(function (c) { return c.isbn === isbn && c.status === "Reserved"; })[0];
      if (copy) {
        var next = list.filter(function (x) { return x.isbn === isbn && x.status === "Waiting"; })[0];
        if (next) {
          next.status = "Reserved";
          notify(next.member, "Reservation available", next.title + " is now available for you.");
        } else {
          copy.status = "Available";
        }
        persist();
      }
    }
    saveReservations(list);
    return { ok: true };
  }

  /* ================= Borrow requests: the member asks, the librarian issues (FR-07) ================= */
  function requests() {
    var list = readJSON("libraryBorrowRequests", "[]");
    return Array.isArray(list) ? list : [];
  }
  function saveRequests(list) { saveJSON("libraryBorrowRequests", list); }

  function requestBorrow(memberId, isbn) {
    var s = load();
    var m = memberOf(memberId);
    var elig = checkEligibility(memberId);
    if (!elig.ok) return { ok: false, message: "Request not sent: " + elig.reason + "." };
    var book = s.books.filter(function (b) { return b.isbn === isbn; })[0];
    if (!book) return { ok: false, message: "This book is not in the catalog." };
    var holdsReserved = reservations().some(function (r) { return r.memberId === memberId && r.isbn === isbn && r.status === "Reserved"; });
    var free = s.copies.some(function (c) { return c.isbn === isbn && c.status === "Available"; });
    if (!free && !holdsReserved) return { ok: false, message: "No copy of this book is available right now. You can reserve it instead." };
    var list = requests();
    if (list.some(function (r) { return r.memberId === memberId && r.isbn === isbn && r.status === "Pending"; })) {
      return { ok: false, message: "You already have a pending request for this book." };
    }
    list.push({ id: Date.now() + "-" + list.length, memberId: memberId, member: m.name, isbn: isbn, title: book.title, date: todayISO(), status: "Pending" });
    saveRequests(list);
    notify(m.name, "Borrow request sent", "Your request for " + book.title + " was sent. A librarian will issue the book.");
    return { ok: true, message: "Request sent. A librarian will issue the book to you." };
  }

  function rejectRequest(id) {
    var list = requests();
    list.forEach(function (r) { if (r.id === id && r.status === "Pending") r.status = "Rejected"; });
    saveRequests(list);
  }

  /* ================= Circulation: issue, return, lost, renew (FR-07, 08, 09, 12) ================= */
  function issue(memberId, isbn) {
    var s = load();
    var elig = checkEligibility(memberId);
    if (!elig.ok) return { ok: false, message: "Rejected: " + elig.reason + "." };
    var list = reservations();
    var mine = list.filter(function (r) { return r.memberId === memberId && r.isbn === isbn && r.status === "Reserved"; })[0];
    var copy = mine ? s.copies.filter(function (c) { return c.isbn === isbn && c.status === "Reserved"; })[0] : null;
    if (!copy) copy = s.copies.filter(function (c) { return c.isbn === isbn && c.status === "Available"; })[0];
    if (!copy) return { ok: false, message: "Rejected: no copy of this book is available." };
    var issued = todayISO();
    var due = addDays(issued, getSettings().loanDays);
    var loan = { id: s.nextLoan++, memberId: memberId, copyId: copy.id, issueDate: issued, dueDate: due, returnDate: null, fine: 0, finePaid: true, renewalCount: 0, legacyId: null };
    s.loans.push(loan);
    copy.status = "Borrowed";
    if (mine) { mine.status = "Fulfilled"; saveReservations(list); }
    var reqs = requests();
    reqs.forEach(function (r) { if (r.memberId === memberId && r.isbn === isbn && r.status === "Pending") r.status = "Issued"; });
    saveRequests(reqs);
    persist();
    return { ok: true, loan: loan, copy: copy, dueDate: due };
  }

  function returnLoan(loanId) {
    var s = load();
    var loan = s.loans.filter(function (l) { return l.id === loanId && !l.returnDate; })[0];
    if (!loan) return { ok: false };
    finishReturn(s, loan, todayISO());
    persist();
    return { ok: true, loan: loan };
  }

  function markLost(loanId) {
    var s = load();
    var loan = s.loans.filter(function (l) { return l.id === loanId && !l.returnDate; })[0];
    if (!loan) return { ok: false };
    var today = todayISO();
    loan.returnDate = today;
    loan.lost = true;
    loan.fine = Math.max(0, daysBetween(loan.dueDate, today)) * getSettings().finePerDay;
    loan.finePaid = loan.fine === 0;
    var copy = s.copies.filter(function (c) { return c.id === loan.copyId; })[0];
    if (copy) copy.status = "Lost";
    persist();
    return { ok: true, loan: loan };
  }

  function renew(loanId) {
    var s = load();
    var loan = s.loans.filter(function (l) { return l.id === loanId && !l.returnDate; })[0];
    if (!loan) return { ok: false, message: "Loan not found." };
    if ((loan.renewalCount || 0) >= 1) return { ok: false, message: "This loan has already been renewed once." };
    var copy = s.copies.filter(function (c) { return c.id === loan.copyId; })[0];
    var blocked = copy && reservations().some(function (r) {
      return r.isbn === copy.isbn && r.memberId !== loan.memberId && isActiveReservation(r);
    });
    if (blocked) return { ok: false, message: "Another member has reserved this book, so it cannot be renewed." };
    loan.dueDate = addDays(loan.dueDate, getSettings().loanDays);
    loan.renewalCount = 1;
    persist();
    return { ok: true, loan: loan };
  }

  window.LibraryStore = {
    getSettings: getSettings,
    saveSettings: saveSettings,
    get finePerDay() { return getSettings().finePerDay; },
    get borrowLimit() { return getSettings().borrowLimit; },
    get loanDays() { return getSettings().loanDays; },
    load: load,
    save: persist,
    reset: function () { cache = null; try { localStorage.removeItem(KEY); } catch (e) {} return load(); },
    stats: function (isbn) { load(); return stats(isbn); },
    applyToCatalog: applyToCatalog,
    todayISO: todayISO,
    addDays: addDays,
    daysBetween: daysBetween,
    accruedFine: accruedFine,
    memberFine: memberFine,
    finishReturn: function (loan, dateISO) { finishReturn(load(), loan, dateISO); },
    publishReturn: publishReturn,
    registerMember: registerMember,
    accessFor: accessFor,
    longDate: longDate,
    hash: hashPassword,
    getAdmin: getAdmin,
    getLibrarians: getLibrarians,
    saveLibrarians: saveLibrarians,
    findAccount: findAccount,
    verifyLogin: verifyLogin,
    requestReset: requestReset,
    resetPassword: resetPassword,
    checkEligibility: checkEligibility,
    issue: issue,
    returnLoan: returnLoan,
    markLost: markLost,
    renew: renew,
    reservations: reservations,
    reserve: reserve,
    cancelReservation: cancelReservation,
    requests: requests,
    requestBorrow: requestBorrow,
    rejectRequest: rejectRequest
  };
})();
