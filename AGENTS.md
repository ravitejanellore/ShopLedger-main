# Repository Guidelines

## Project Structure

- `server.js` starts the Express app and mounts API routers from `routes/`.
- `lib/` contains business logic for orders, inventory, pricing, GST, Khata, invoices, reports, dates, and JSON persistence.
- `public/` contains the browser app (`index.html`, `js/`, and `css/`).
- `config.js` contains shop and application settings; `data/db.json` is the local file-backed data store.
- `docs/` contains project documentation and diagrams. There is no repository-level test directory or configured test framework at present.

## Development Commands

- `npm start` runs the app with `node server.js` (default port is configured in `config.js`).
- `npm test` is a placeholder that exits with an error; no test suite is configured.
- No build, lint, or formatting scripts are currently defined. Avoid running package installation unless dependencies need to be deliberately changed.

## Coding Style

Use the existing CommonJS style (`require` / `module.exports`), two-space indentation, semicolons, and single-quoted JavaScript strings. Use `camelCase` for functions and variables, and keep route paths and module filenames lowercase. Keep business rules in `lib/` and HTTP request/response handling in `routes/`. Preserve established product and order field names such as `id`, `sku`, `price`, `stock`, `reserved`, and `qty`.

## Testing Guidelines

There is no configured test framework or test command yet. For behavior changes, add focused tests with Node’s built-in test runner if introducing tests, and document the command used. At minimum, manually review edge cases around stock availability and release, coupon/GST totals, date filters, and Khata balances. Do not describe unrun checks as passing.

## Data and Configuration

`lib/store.js` reads and writes the whole `data/db.json` file. Use a copy of the data for local experiments and review that file for unintended changes before submitting work. Keep secrets out of source control; `config.js` currently contains an admin key and shop settings that should be handled carefully.

## Commits and Pull Requests

Git history is not present in this checkout, so no repository commit convention could be confirmed. Use a concise imperative subject, for example `Fix stock release on cancellation`. Pull requests should explain the behavior changed, list validation performed, link related work when available, and include UI screenshots for visible changes.
