# ShopLab - Playwright Automation Testing lab

A small local shop (`server.js`) and the Playwright tests for each lab in the manual.

## Run

```powershell
npm install
```

```powershell
npx playwright install
```

```powershell
npx playwright test
```

```powershell
npx playwright show-report
```

`npm start` serves ShopLab at http://127.0.0.1:3000. Demo login: `student@example.com` / `Test123`.

## Windows note

Playwright's Firefox and headed Chromium do not start from a user folder with a space in its
name. Copies of the browsers are kept in `C:\Users\Public`. The config finds the Firefox copy
by itself. Before `--headed`, `--debug`, `--ui` or `codegen`, set this in the same terminal:

```powershell
$env:PLAYWRIGHT_BROWSERS_PATH = "C:\Users\Public\pw-browsers"
```

## Folders

| Folder | Contents |
| --- | --- |
| `tests/` | one spec per lab; `tests/agents/` from the agent exercise |
| `pages/`, `fixtures/`, `test-data/` | page objects, custom fixtures, data files |
| `specs/` | test plan saved by the Planner tools |
| `evidence/` | screenshots, run logs, MCP and agent session records |
| `.github/` | CI workflow and agent definitions |
