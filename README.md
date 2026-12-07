# Library Management System

A front-end library management system built with **HTML, CSS and vanilla JavaScript** (no backend required).
All data is stored in the browser's `localStorage`, seeded with demo members, books and loans.
The front end follows the team's Requirements Analysis (FR-01 to FR-16) and the five diagrams.

## Roles

- **Guest:** search and browse the catalog without logging in.
- **Member:** register, log in, request to borrow, reserve, renew, and view loans, history and fines.
- **Librarian:** manage books and copies, approve members, issue and return books, mark books as lost, record fine payments, generate reports.
- **Administrator:** manage librarian accounts, set system rules (loan period, borrowing limit, daily fine rate), generate reports.
- **Notification Service (simulated):** reminders, overdue alerts and reservation notices appear in the notification bell. The password-reset code is shown on screen instead of being e-mailed.

## Requirements coverage

| FR | Where in the front end |
| --- | --- |
| FR-01 Register + approval | `login.html` (name, email, phone, National ID...), then Librarian Dashboard > Members > Approve |
| FR-02 Login + reset password | `login.html` (email login, "Forgot password?" with a reset code) |
| FR-03 Manage books and copies | Librarian Dashboard > Manage Books / Book Copies |
| FR-04 Librarian accounts + system rules | `admin.html` |
| FR-05 Search | `catalog.html`, header search (title, author, ISBN, category) |
| FR-06 Copy status | Available / Borrowed / Reserved / Lost on copies and book pages |
| FR-07 Borrow Book | The member sends **Request to borrow**; the **librarian issues** the copy (Issue Book) |
| FR-08 Eligibility rule | Borrowing limit and unpaid fines are checked on request and again on issue |
| FR-09 Return Book | Librarian: `return.html` or Librarian Dashboard > Return Books (also **Mark Lost**) |
| FR-10 Fine calculation | Daily fine rate from the administrator's settings, everywhere |
| FR-11 Fine payment | Librarian Dashboard > Fine Payments; members see their balance |
| FR-12 Renew | Member Dashboard (once, blocked if another member reserved the book) |
| FR-13 Reserve | Member Dashboard / Book Details, only for books on loan; "ready" notice on return |
| FR-14 Notifications | Notification bell (reminder 2 days before the due date, overdue alerts, reservation ready) |
| FR-15 Loans / history / reservations / fines | Member Dashboard, Borrowing History |
| FR-16 Reports | Librarian and Administrator dashboards (borrowed, overdue, popular, member activity, fines collected) |

## Run locally

No installation needed. Either open `index.html` in your browser, or serve the folder:

```bash
python -m http.server 8000
# then open http://localhost:8000
```

## Demo accounts

| Role          | Email (or username)                     | Password       |
| ------------- | --------------------------------------- | -------------- |
| Administrator | `admin@library.local` (`admin`)         | `Admin123`     |
| Librarian     | `librarian@library.local` (`librarian`) | `Librarian123` |
| Member        | `hala.mostafa@example.com` (`hala1`)    | `Hala123`      |

Every seeded member uses `FirstName123` as the password (for example `Omar123`). Passwords are stored only as SHA-256 hashes.

> These are front-end demo credentials for presentation purposes only. Do not use real passwords.

## Project structure

```
index.html             entry point (redirects to home.html)
home.html              landing page
login.html             log in / sign up / forgot password
catalog.html           book catalog
book_details.html      single book page (request to borrow / reserve)
member-dashboard.html  member dashboard (loans, renew, requests, reservations, fines, history)
borrowing-history.html
return.html            return a book (librarian)
librarian.html         librarian dashboard
admin.html             administrator dashboard
app.js                 main application logic
library-store.js       data store, business rules and accounts (localStorage + seed data)
member.js / return.js / librarian.js / admin.js / reports.js
style.css / librarian.css
images/                book covers (bookNN.jpg) and placeholder
members/               member photos
```

## Deploy on GitHub Pages

1. Push the repo to GitHub.
2. Go to **Settings > Pages**.
3. Under **Build and deployment**, choose **Deploy from a branch**, select `main` and `/ (root)`, then **Save**.
4. After a minute the site is live at `https://<username>.github.io/<repo-name>/`.
