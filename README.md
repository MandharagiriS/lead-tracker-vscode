# Lead Tracker

A lead management app for tracking students from Pending to Win. Built for day-to-day counselling work at Brand Monk Academy.

Plain HTML, CSS and JavaScript. No build step, no installs.

## Run it in VS Code

1. Open this folder in VS Code (`File > Open Folder`).
2. Install the **Live Server** extension (VS Code will suggest it).
3. Right-click `index.html` and choose **Open with Live Server**.

Without Live Server you can also double-click `index.html`, or run `python -m http.server 5500` in this folder and open http://localhost:5500.

On the login page use **Try the demo account** to see sample leads.

## Folder structure

```
lead-tracker/
  index.html        page layout (login screen, Dashboard, Leads, Follow-ups, lead form)
  css/styles.css    all styling (colours are CSS variables at the top, dark mode included)
  js/auth.js        login, sign up, demo account, log out
  js/app.js         the whole app (sections are marked with // ===== headers)
  .vscode/          recommended extensions and format-on-save
```

`auth.js` must load before `app.js` (it sets `ME`, the logged-in user). The order is already set in `index.html`.

## Where to change what

| I want to change | Look in `js/app.js` |
| --- | --- |
| Courses, lead sources, payment methods, dead reasons | the lists at the top (`CO`, `SRC`, `PAY`, `BG`, `QUAL`, `DEADR`) |
| Course colours | `CC` |
| Syllabus Google Drive links | `SYL_DEF` |
| WhatsApp message texts | `TPL` (placeholders: `{name}`, `{course}`, `{me}`, `{value}`, `{syllabus}`, `{info}`, `{fee}`) |
| Course details used in the "Course details" message | `CI` and `CN` |
| Sample (demo) leads | `seed()` |
| Filters on the Leads page | `FD` (the list of filters) and `pass()` (the matching rules) |
| Lead form fields | `FM` plus the form markup in `index.html` and `openForm()` |
| Follow-up rules (who shows up today) | `isDue()` and `queue()` |
| CSV columns and import rules | `CSVH`, `SYN`, and the `csvin` handler |
| Dashboard reports | `renderDash()`, `renderSrc()`, `renderDead()`, `renderMT()` |

Colours, fonts and spacing are in `css/styles.css`. The theme variables are at the top (`:root`).

## How data is stored

Everything is saved in the browser's `localStorage`, separately for each account:

- `leadtracker:users` accounts (passwords are hashed with PBKDF2)
- `leadtracker:v3:<email>` the leads
- `leadtracker:fu:<email>` follow-up settings (daily and monthly targets, syllabus link overrides, messages sent per day)

This means data stays in one browser on one device. Clearing browser data deletes it, so use **Export CSV** as a backup.

The login is a demo login, not real security. For real student data the next step is a backend (Node.js, Express, MongoDB, JWT).

## Pages

- **Dashboard** win rate, win value, open pipeline, follow-ups due, monthly win target, course report, lead source report, reasons leads were lost, and overdue follow-up reminders that play the MP3 in assets/overdue-reminder.mp3. Open the app through Live Server or another local web server, click **Enable sound reminders**, and keep the app open. Allow browser notifications if you also want desktop alerts.
- **Leads** 12 filters, including next follow-up time, click a lead to view its details and edit it, change status from the dropdown, call and WhatsApp links, duplicate phone check, CSV import and export.
- **Follow-ups** daily list (overdue first), notes and next follow-up date/time, WhatsApp composer with templates and the course syllabus link, daily target tracker.

## Publish on GitHub Pages

1. Push this folder to a GitHub repository (keep `index.html` at the top level).
2. Repository `Settings > Pages`, source `Deploy from a branch`, branch `main`, folder `/ (root)`.
3. Your site will be at `https://<username>.github.io/<repository>/`.

## Ideas for next steps

- Backend with login and a database so data is shared across devices
- Split `js/app.js` into modules (leads, followups, dashboard, csv)
- Background reminders when the app is closed (service worker/push notifications)
