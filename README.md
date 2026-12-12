# ParentTeacher Connect

A responsive, frontend-only parent-teacher communication portal. It uses realistic sample records and browser localStorage so users can try the main school workflows without a server or database.

## Features

- Role-based demo sign-in, account registration, and role-filtered navigation.
- Parent views scoped to one linked student.
- Dashboard metrics, recent updates, notifications, attendance and grade charts.
- Parent and teacher directories with search, pagination, create/edit/delete actions.
- Student progress, grade entry, attendance marking, and class assignment management with parent completion tracking.
- Inbox/outbox, compose, reply, unread state and delete.
- Fee statements, simulated checkout and printable receipt.
- Meeting booking and approval, event management, and report filters with print, CSV and PDF.
- Responsive collapsible sidebar, dark mode, accessible focus styles and toast feedback.

## Technology

HTML5, CSS3, vanilla JavaScript, localStorage, Bootstrap Icons, Inter via Google Fonts, Chart.js and jsPDF via CDN. No build step or backend.

## Run locally

Open `index.html` in a modern browser or serve this directory using `python -m http.server 8000` from the repository root, then visit `http://localhost:8000`.

## Demo credentials

| Role | Email | Password |
| --- | --- | --- |
| Admin | admin@school.test | Admin123 |
| Teacher | teacher@school.test | Teach123 |
| Parent | parent@school.test | Parent123 |

The demo parent is linked to Ishaan Sharma (S01). A newly registered parent chooses one of two demo children. Data changes persist per browser. Clear keys starting with `ptc_` from localStorage to reset.

## Folder structure

```text
index.html, dashboard.html, parents.html, teachers.html
student-profile.html, messages.html, attendance.html, grades.html
fees.html, meetings.html, events.html, reports.html, assignments.html
css/style.css
js/data.js, auth.js, app.js, pages/*.js
docs/project-report.md, docs/project-report.docx, docs/demo-script.md
DEPLOYMENT.md
```

## Assumptions and limits

Each parent sees one linked child. Payments and email notifications are simulated. Teacher access covers seeded classes. Client-side role checks and localStorage are for demonstration, not production security or shared multi-user storage. External CDN assets need an internet connection.

## Screenshot checklist

Capture these 10+ screens: sign-in, parent registration, admin dashboard, parent directory, teacher directory, student profile, inbox/compose, attendance calendar, teacher attendance entry, grades/report card, fee checkout/receipt, meeting list/booking, homework list/entry, events filter, reports export, mobile menu.

[Desktop dashboard screenshot placeholder]

[Mobile portal screenshot placeholder]
