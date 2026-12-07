(function () {
  var store = window.LibraryStore;
  var state = store.load();
  var editIsbn = null;
  var activeReport = "borrowed";
  var pendingConfirm = null;

  function $(id) { return document.getElementById(id); }
  function money(n) { return n + " EGP"; }
  function esc(text) {
    return String(text == null ? "" : text).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function bookOf(isbn) { return state.books.filter(function (b) { return b.isbn === isbn; })[0]; }
  function copyOf(id) { return state.copies.filter(function (c) { return c.id === id; })[0]; }
  function memberOf(id) { return state.members.filter(function (m) { return m.id === id; })[0]; }
  function loanBook(loan) { var c = copyOf(loan.copyId); return c ? bookOf(c.isbn) : null; }
  function openLoans(memberId) {
    return state.loans.filter(function (l) { return l.memberId === memberId && !l.returnDate; });
  }
  function slug(isbn) { return isbn.replace(/\D/g, "").slice(-6); }
  function commit() { store.save(); renderAll(); }

  function toast(text, kind) {
    var box = document.createElement("div");
    box.className = "lib-toast " + (kind || "");
    box.textContent = text;
    $("toasts").appendChild(box);
    setTimeout(function () { box.remove(); }, 3600);
  }

  function say(id, text, kind) {
    var node = $(id);
    node.textContent = text;
    node.className = "lib-msg" + (kind ? " " + kind : "");
  }

  function ask(text, label) {
    return new Promise(function (resolve) {
      $("confirmText").textContent = text;
      $("confirmYes").textContent = label || "Confirm";
      $("confirmDialog").hidden = false;
      pendingConfirm = resolve;
      $("confirmYes").focus();
    });
  }

  function closeAsk(answer) {
    $("confirmDialog").hidden = true;
    if (pendingConfirm) pendingConfirm(answer);
    pendingConfirm = null;
  }

  function nextCopyId(isbn) {
    var n = state.copies.filter(function (c) { return c.isbn === isbn; }).length + 1;
    var id = "BK" + slug(isbn) + "-" + n;
    while (copyOf(id)) { n++; id = "BK" + slug(isbn) + "-" + n; }
    return id;
  }

  function newIsbn() {
    var isbn;
    do {
      var a = String(Math.floor(10000 + Math.random() * 90000));
      var b = String(Math.floor(100 + Math.random() * 900));
      isbn = "978-1-" + a + "-" + b + "-" + Math.floor(Math.random() * 10);
    } while (bookOf(isbn));
    return isbn;
  }

  function table(rows, cols) {
    return rows.length ? rows.join("") : '<tr><td class="lib-empty" colspan="' + cols + '">Nothing to show yet.</td></tr>';
  }

  function badge(isbn) {
    var s = store.stats(isbn).status;
    return '<span class="status-badge status-' + s.toLowerCase() + '">' + s + "</span>";
  }

  function renderStats() {
    var today = store.todayISO();
    var active = state.loans.filter(function (l) { return !l.returnDate; });
    var overdue = active.filter(function (l) { return l.dueDate < today; });
    var unpaid = state.members.reduce(function (sum, m) { return sum + store.memberFine(m.id); }, 0);
    $("totalBooks").textContent = state.books.length;
    $("totalCopies").textContent = state.copies.length;
    $("totalIssued").textContent = active.length;
    $("totalOverdue").textContent = overdue.length;
    $("totalFines").textContent = money(unpaid);
    $("totalPending").textContent = state.members.filter(function (m) { return m.status === "Pending"; }).length;
  }

  function renderBooks() {
    var q = $("bookSearch").value.trim().toLowerCase();
    var list = state.books.filter(function (b) {
      return !q || (b.title + " " + b.author + " " + b.category + " " + b.isbn).toLowerCase().indexOf(q) >= 0;
    });
    $("booksTable").innerHTML = table(list.map(function (b, i) {
      var st = store.stats(b.isbn);
      return "<tr><td>" + (i + 1) + "</td><td><strong>" + esc(b.title) + '</strong><div class="lib-muted">' + esc(b.isbn) + "</div></td>" +
        "<td>" + esc(b.author) + "</td><td>" + esc(b.category) + "</td><td>" + st.copies + "</td><td>" + st.available + "</td><td>" + badge(b.isbn) + "</td>" +
        '<td><div class="lib-row-actions"><button class="lib-btn lib-small lib-blue" data-action="edit-book" data-isbn="' + esc(b.isbn) + '">Edit</button>' +
        '<button class="lib-btn lib-small lib-red" data-action="delete-book" data-isbn="' + esc(b.isbn) + '">Delete</button></div></td></tr>';
    }), 8);

    var cats = {};
    state.books.forEach(function (b) { cats[b.category] = true; });
    $("categoryList").innerHTML = Object.keys(cats).sort().map(function (c) { return '<option value="' + esc(c) + '">'; }).join("");
  }

  function renderCopies() {
    var select = $("copyBook");
    var keep = select.value;
    select.innerHTML = state.books.map(function (b) {
      return '<option value="' + esc(b.isbn) + '">' + esc(b.title) + "</option>";
    }).join("");
    if (keep && bookOf(keep)) select.value = keep;
    var isbn = select.value;
    var list = state.copies.filter(function (c) { return c.isbn === isbn; });
    $("copiesTable").innerHTML = table(list.map(function (c) {
      var b = bookOf(c.isbn);
      var options = ["Available", "Borrowed", "Reserved", "Lost"].map(function (s) {
        return "<option" + (c.status === s ? " selected" : "") + ">" + s + "</option>";
      }).join("");
      return "<tr><td>" + esc(c.id) + "</td><td>" + esc(b ? b.title : "Unknown") + "</td>" +
        '<td><select data-action="copy-status" data-id="' + esc(c.id) + '">' + options + "</select></td>" +
        '<td><button class="lib-btn lib-small lib-red" data-action="delete-copy" data-id="' + esc(c.id) + '">Delete</button></td></tr>';
    }), 4);
  }

  function renderMembers() {
    $("membersTable").innerHTML = table(state.members.map(function (m, i) {
      var avatar = m.photo ? '<img class="lib-avatar" src="' + esc(m.photo) + '" alt="">' : '<span class="lib-avatar">👤</span>';
      var actions;
      if (m.status === "Pending") {
        actions = '<button class="lib-btn lib-small lib-green" data-action="approve" data-id="' + m.id + '">Approve</button>' +
          '<button class="lib-btn lib-small lib-red" data-action="reject" data-id="' + m.id + '">Reject</button>';
      } else if (m.status === "Approved") {
        actions = '<button class="lib-btn lib-small lib-gray" data-action="deactivate" data-id="' + m.id + '">Deactivate</button>';
      } else {
        actions = '<button class="lib-btn lib-small lib-green" data-action="approve" data-id="' + m.id + '">Reactivate</button>';
      }
      return "<tr><td>" + (i + 1) + '</td><td><div class="lib-person">' + avatar + "<strong>" + esc(m.name) + "</strong></div></td>" +
        "<td>" + esc(m.email || m.phone || "—") + "</td><td>" + esc(m.username || "—") + "</td><td>" + esc(m.password || "—") + '</td><td><span class="lib-pill ' + m.status.toLowerCase() + '">' + m.status + "</span></td>" +
        "<td>" + openLoans(m.id).length + "</td><td>" + money(store.memberFine(m.id)) + '</td><td><div class="lib-row-actions">' + actions + "</div></td></tr>";
    }), 8);
  }

  function renderIssue() {
    var mKeep = $("issueMember").value, bKeep = $("issueBook").value;
    $("issueMember").innerHTML = state.members.filter(function (m) { return m.status === "Approved"; }).map(function (m) {
      return '<option value="' + m.id + '">' + esc(m.name) + "</option>";
    }).join("");
    $("issueBook").innerHTML = state.books.filter(function (b) { return store.stats(b.isbn).available > 0; }).map(function (b) {
      return '<option value="' + esc(b.isbn) + '">' + esc(b.title) + " (" + store.stats(b.isbn).available + " available)</option>";
    }).join("");
    if (mKeep) $("issueMember").value = mKeep;
    if (bKeep) $("issueBook").value = bKeep;
    var pending = store.requests().filter(function (r) { return r.status === "Pending"; });
    $("requestsTable").innerHTML = table(pending.map(function (r) {
      return "<tr><td>" + esc(r.member) + "</td><td>" + esc(r.title) + "</td><td>" + esc(r.date) + "</td><td><div class=\"lib-row-actions\">" +
        '<button class="lib-btn lib-small lib-green" data-action="issue-request" data-id="' + esc(r.id) + '" data-member="' + r.memberId + '" data-isbn="' + esc(r.isbn) + '">Issue</button>' +
        '<button class="lib-btn lib-small lib-red" data-action="reject-request" data-id="' + esc(r.id) + '">Reject</button></div></td></tr>';
    }), 4);
  }

  function renderLoans() {
    var q = $("loanSearch").value.trim().toLowerCase();
    var today = store.todayISO();
    var rows = state.loans.filter(function (l) { return !l.returnDate; }).filter(function (l) {
      var m = memberOf(l.memberId), b = loanBook(l);
      return !q || ((m ? m.name : "") + " " + (b ? b.title : "")).toLowerCase().indexOf(q) >= 0;
    }).sort(function (a, b) { return a.dueDate < b.dueDate ? -1 : 1; });
    $("loansTable").innerHTML = table(rows.map(function (l) {
      var m = memberOf(l.memberId), b = loanBook(l);
      var late = Math.max(0, store.daysBetween(l.dueDate, today));
      var status = late ? '<span class="lib-late">Overdue · ' + late + " day" + (late > 1 ? "s" : "") + "</span>" : "On time";
      return "<tr><td>" + esc(m ? m.name : "Unknown") + "</td><td>" + esc(b ? b.title : "Unknown") + "</td><td>" + esc(l.copyId) + "</td>" +
        "<td>" + l.issueDate + "</td><td>" + l.dueDate + "</td><td>" + status + "</td><td>" + money(store.accruedFine(l)) + "</td>" +
        '<td><button class="lib-btn lib-small lib-green" data-action="return" data-id="' + l.id + '">Record Return</button> <button class="lib-btn lib-small lib-red" data-action="lost" data-id="' + l.id + '">Mark Lost</button></td></tr>';
    }), 8);
  }

  function renderFines() {
    var rows = state.loans.filter(function (l) { return l.returnDate && l.fine > 0; });
    $("finesTable").innerHTML = table(rows.map(function (l) {
      var m = memberOf(l.memberId), b = loanBook(l);
      return "<tr><td>" + esc(m ? m.name : "Unknown") + "</td><td>" + esc(b ? b.title : "Unknown") + "</td><td>" + l.returnDate + "</td><td>" + money(l.fine) + "</td>" +
        '<td><span class="lib-pill ' + (l.finePaid ? "paid" : "unpaid") + '">' + (l.finePaid ? "Paid" : "Unpaid") + "</span></td>" +
        "<td>" + (l.finePaid ? "—" : '<button class="lib-btn lib-small lib-green" data-action="pay" data-id="' + l.id + '">Record Payment</button>') + "</td></tr>";
    }), 6);
  }

  function reportTable(headers, rows) {
    var head = headers.map(function (h) { return "<th>" + h + "</th>"; }).join("");
    return '<div class="lib-table-wrap"><table><thead><tr>' + head + "</tr></thead><tbody>" + table(rows, headers.length) + "</tbody></table></div>";
  }

  function renderReport() {
    $("reportOutput").innerHTML = window.LibraryReports ? LibraryReports.html(activeReport) : "";
  }

  function renderAll() {
    renderStats();
    renderBooks();
    renderCopies();
    renderMembers();
    renderIssue();
    renderLoans();
    renderFines();
    renderReport();
  }

  function clearBookForm() {
    ["title", "author", "category", "isbn", "quantity"].forEach(function (id) { $(id).value = ""; });
    editIsbn = null;
    $("formTitle").textContent = "Add New Book";
    $("saveBtn").textContent = "Add Book";
    $("cancelBtn").hidden = true;
  }

  function saveBook() {
    var title = $("title").value.trim(), author = $("author").value.trim(), category = $("category").value.trim();
    var isbn = $("isbn").value.trim(), quantity = Number($("quantity").value);
    if (!title || !author || !category || !Number.isInteger(quantity) || quantity < 1) {
      say("message", "Enter a title, author, category and at least one copy.", "bad");
      return;
    }
    if (isbn && bookOf(isbn) && isbn !== editIsbn) {
      say("message", "A book with this ISBN already exists.", "bad");
      return;
    }
    if (editIsbn === null) {
      isbn = isbn || newIsbn();
      state.books.push({ isbn: isbn, title: title, author: author, category: category, year: "—", pages: "—", chapters: "—", image: "images/cover-placeholder.svg" });
      for (var i = 0; i < quantity; i++) state.copies.push({ id: nextCopyId(isbn), isbn: isbn, status: "Available" });
      say("message", "“" + title + "” was added to the catalog.", "ok");
    } else {
      var book = bookOf(editIsbn);
      var current = state.copies.filter(function (c) { return c.isbn === editIsbn; });
      var diff = quantity - current.length;
      var spare = current.filter(function (c) { return c.status === "Available"; });
      if (diff < 0 && spare.length < -diff) {
        say("message", "Only available copies can be removed. Return or delete the others first.", "bad");
        return;
      }
      isbn = isbn || editIsbn;
      current.forEach(function (c) { c.isbn = isbn; });
      Object.assign(book, { isbn: isbn, title: title, author: author, category: category });
      if (diff > 0) for (var j = 0; j < diff; j++) state.copies.push({ id: nextCopyId(isbn), isbn: isbn, status: "Available" });
      if (diff < 0) {
        var drop = spare.slice(0, -diff).map(function (c) { return c.id; });
        state.copies = state.copies.filter(function (c) { return drop.indexOf(c.id) < 0; });
      }
      say("message", "“" + title + "” was updated.", "ok");
    }
    clearBookForm();
    commit();
  }

  function editBook(isbn) {
    var b = bookOf(isbn);
    $("title").value = b.title;
    $("author").value = b.author;
    $("category").value = b.category;
    $("isbn").value = b.isbn;
    $("quantity").value = store.stats(isbn).copies;
    editIsbn = isbn;
    $("formTitle").textContent = "Update Book";
    $("saveBtn").textContent = "Save Changes";
    $("cancelBtn").hidden = false;
    $("manage-books").scrollIntoView({ behavior: "smooth" });
    $("title").focus();
  }

  function deleteBook(isbn) {
    var b = bookOf(isbn);
    var busy = state.copies.some(function (c) { return c.isbn === isbn && c.status === "Borrowed"; });
    if (busy) {
      toast("A copy of this book is borrowed. Return it first.", "bad");
      return;
    }
    ask("Delete “" + b.title + "” and all of its copies?", "Delete").then(function (yes) {
      if (!yes) return;
      state.copies = state.copies.filter(function (c) { return c.isbn !== isbn; });
      state.books = state.books.filter(function (x) { return x.isbn !== isbn; });
      if (editIsbn === isbn) clearBookForm();
      commit();
      toast("Book deleted.", "ok");
    });
  }

  function addCopy() {
    var isbn = $("copyBook").value;
    var code = $("copyCode").value.trim();
    if (!isbn) { toast("Choose a book first.", "bad"); return; }
    if (code && copyOf(code)) { toast("This copy ID already exists.", "bad"); return; }
    state.copies.push({ id: code || nextCopyId(isbn), isbn: isbn, status: "Available" });
    $("copyCode").value = "";
    commit();
    toast("Copy added.", "ok");
  }

  function setCopyStatus(id, status) {
    var copy = copyOf(id);
    var loan = state.loans.filter(function (l) { return l.copyId === id && !l.returnDate; })[0];
    if (loan && status !== "Borrowed") {
      toast("This copy is on loan. Use Return Books to check it in.", "bad");
      renderCopies();
      return;
    }
    copy.status = status;
    commit();
  }

  function deleteCopy(id) {
    var copy = copyOf(id);
    if (copy.status === "Borrowed") { toast("Return the copy before deleting it.", "bad"); return; }
    ask("Delete copy " + id + "?", "Delete").then(function (yes) {
      if (!yes) return;
      state.copies = state.copies.filter(function (c) { return c.id !== id; });
      commit();
      toast("Copy deleted.", "ok");
    });
  }

  function addMember() {
    var name = $("memberName").value.trim(), email = $("memberEmail").value.trim();
    if (!name || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { toast("Enter a name and a valid email.", "bad"); return; }
    var id = state.nextMember++;
    var firstName = name.split(/\s+/)[0];
    var username = firstName.replace(/[^a-z0-9]/gi, "").toLowerCase() + id;
    if (state.members.some(function (m) { return m.email && m.email.toLowerCase() === email.toLowerCase(); })) { toast("A member with this email already exists.", "bad"); state.nextMember--; return; }
    state.members.push({ id: id, name: name, email: email, phone: "", photo: "", status: "Pending", memberType: "Student", registrationDate: store.todayISO(), username: username, passwordHash: store.hash(firstName + "123") });
    $("memberName").value = "";
    $("memberEmail").value = "";
    commit();
    toast("Member added as pending. Temporary password: " + firstName + "123 (the member can change it with Forgot password).", "ok");
  }

  function memberAction(action, id) {
    var m = memberOf(id);
    if (action === "approve") {
      m.status = "Approved";
      commit();
      toast(m.name + " is approved.", "ok");
    } else if (action === "reject") {
      ask("Reject the registration of " + m.name + "?", "Reject").then(function (yes) {
        if (!yes) return;
        m.status = "Rejected";
        commit();
      });
    } else if (action === "deactivate") {
      if (openLoans(id).length) { toast("This member still has books on loan.", "bad"); return; }
      m.status = "Inactive";
      commit();
    }
  }

  function issueBook() {
    var memberId = Number($("issueMember").value);
    var isbn = $("issueBook").value;
    var result = store.issue(memberId, isbn);
    if (!result.ok) return say("issueMessage", result.message, "bad");
    var member = memberOf(memberId);
    renderAll();
    if (window.addLibraryNotification && member) {
      window.addLibraryNotification(member.name, "Book borrowed", bookOf(isbn).title + " was issued to you. Due " + result.dueDate + ".");
    }
    say("issueMessage", bookOf(isbn).title + " was issued to " + (member ? member.name : "the member") + ". Due " + result.dueDate + " (copy " + result.copy.id + ").", "ok");
  }

  function issueRequest(requestId, memberId, isbn) {
    var result = store.issue(memberId, isbn);
    if (!result.ok) {
      toast(result.message, "bad");
      return;
    }
    var member = memberOf(memberId);
    renderAll();
    if (window.addLibraryNotification && member) {
      window.addLibraryNotification(member.name, "Book borrowed", bookOf(isbn).title + " was issued to you. Due " + result.dueDate + ".");
    }
    toast(bookOf(isbn).title + " issued to " + (member ? member.name : "the member") + ". Due " + result.dueDate + ".", "ok");
  }

  function markLost(id) {
    ask("Record this book as lost and close the loan?", "Mark Lost").then(function (yes) {
      if (!yes) return;
      var result = store.markLost(id);
      if (result.ok) toast("The loan was closed as lost" + (result.loan.fine ? ". Fine: " + money(result.loan.fine) + "." : "."), "ok");
      renderAll();
    });
  }

  function returnLoan(id) {
    var loan = state.loans.filter(function (l) { return l.id === id && !l.returnDate; })[0];
    if (!loan) return;
    var member = memberOf(loan.memberId);
    var book = loanBook(loan);
    var result = store.returnLoan(id);
    if (!result.ok) return;
    renderAll();
    if (window.addLibraryNotification && member) {
      window.addLibraryNotification(member.name, "Book returned", (book ? book.title : "A book") + " was returned successfully.");
    }
    var late = Math.max(0, store.daysBetween(loan.dueDate, loan.returnDate));
    toast(loan.fine ? "Returned " + late + " day(s) late. Fine: " + money(loan.fine) + "." : "Return recorded. No fine.", loan.fine ? "bad" : "ok");
  }

  function payFine(id) {
    var loan = state.loans.filter(function (l) { return l.id === id; })[0];
    if (!loan || loan.finePaid) return;
    loan.finePaid = true;
    commit();
    toast("Fine payment recorded.", "ok");
  }

  document.addEventListener("click", function (event) {
    var el = event.target.closest("[data-action]");
    if (!el || el.tagName === "SELECT") return;
    var action = el.dataset.action, id = el.dataset.id;
    if (action === "edit-book") editBook(el.dataset.isbn);
    else if (action === "delete-book") deleteBook(el.dataset.isbn);
    else if (action === "delete-copy") deleteCopy(id);
    else if (action === "return") returnLoan(Number(id));
    else if (action === "lost") markLost(Number(id));
    else if (action === "issue-request") issueRequest(id, Number(el.dataset.member), el.dataset.isbn);
    else if (action === "reject-request") { store.rejectRequest(id); renderAll(); }
    else if (action === "pay") payFine(Number(id));
    else memberAction(action, Number(id));
  });

  document.addEventListener("change", function (event) {
    var el = event.target;
    if (el.dataset && el.dataset.action === "copy-status") setCopyStatus(el.dataset.id, el.value);
  });

  $("saveBtn").addEventListener("click", saveBook);
  $("cancelBtn").addEventListener("click", clearBookForm);
  $("addCopyBtn").addEventListener("click", addCopy);
  $("addMemberBtn").addEventListener("click", addMember);
  $("issueBtn").addEventListener("click", issueBook);
  $("copyBook").addEventListener("change", renderCopies);
  $("bookSearch").addEventListener("input", renderBooks);
  $("loanSearch").addEventListener("input", renderLoans);
  $("confirmYes").addEventListener("click", function () { closeAsk(true); });
  $("confirmNo").addEventListener("click", function () { closeAsk(false); });
  $("confirmDialog").addEventListener("click", function (e) { if (e.target === $("confirmDialog")) closeAsk(false); });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape" && !$("confirmDialog").hidden) closeAsk(false); });

  $("reportTabs").addEventListener("click", function (event) {
    var chip = event.target.closest(".lib-chip");
    if (!chip) return;
    activeReport = chip.dataset.report;
    document.querySelectorAll("#reportTabs .lib-chip").forEach(function (c) { c.classList.toggle("active", c === chip); });
    renderReport();
  });

  var links = Array.prototype.slice.call(document.querySelectorAll("#panelMenu a"));
  if ("IntersectionObserver" in window) {
    var seen = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        links.forEach(function (a) { a.classList.toggle("active", a.getAttribute("href") === "#" + entry.target.id); });
      });
    }, { rootMargin: "-30% 0px -60% 0px" });
    links.forEach(function (a) {
      var target = document.querySelector(a.getAttribute("href"));
      if (target) seen.observe(target);
    });
  }

  window.addEventListener("storage", function (event) {
    if (event.key === "libraryState" || event.key === "libraryReturnedBooks") {
      location.reload();
    }
  });

  renderAll();
})();
