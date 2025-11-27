# Capalyx – Confluence Space Bootstrap

This project automates the creation and initialization of the **Capalyx Confluence space**, including pages, structure, and bootstrap content. It is designed to run as an **Atlassian Forge app** and can be executed in **dry-run** or **live** mode.

---

## 🚀 Purpose

The goal of this project is to:

- Automatically create a Confluence space for **Capalyx**
- Scaffold standard pages (Home, Architecture, Runbooks, ADRs, etc.)
- Enforce consistent structure across environments
- Support safe testing via **dry-run mode**

---

## 🧱 Architecture Overview

This project is built using:

- Atlassian **Forge**
- Forge **UI Kit v2 (React)**
- Forge **Resolvers**
- Confluence REST APIs

Key components:

| Component     | Purpose                    |
|--------------|----------------------------|
| `index.jsx`  | UI frontend                |
| `src/index.js` | Forge resolver           |
| `manifest.yml` | App configuration        |
| Helper modules | Bootstrap logic          |

---

## 📁 Project Structure

```
capalyx-confluence-bootstrap/
├── src/
│   └── index.js          # Forge resolver logic
├── static/
│   └── app/
│       └── index.jsx     # UI Kit v2 frontend
├── manifest.yml
├── package.json
└── README.md
```

---

## ⚙️ Setup

### 1. Install Dependencies

```bash
npm install
```

### 2. Login to Forge

```bash
forge login
```

### 3. Register the App

\`\`\bash
forge register
\`\`\`

---

## ▶️ Running the App

### Local Development

```bash
forge tunnel
```

### Deploy to Confluence

```bash
forge deploy
forge install
```

---

## 🧪 Dry Run Mode

The UI provides a **Dry Run** toggle.

When enabled:

- ✅ No real pages are created  
- ✅ API calls are simulated  
- ✅ Output is shown as JSON preview  

This is ideal for testing new structures safely.

---

## 🏗 Real Execution Mode

When dry-run is disabled, the app will:

- Create the Capalyx space (if missing)
- Generate parent pages
- Create child page trees
- Log all actions in the response output

---

## 🔐 Permissions

The app requires the following scopes (defined in `manifest.yml`):

- `read:confluence-space.summary`
- `write:confluence-content`
- `manage:confluence-configuration`

Make sure these are granted when installing the app.

---

## 🧩 Configuration

You can configure:

- Space key
- Space name
- Initial page hierarchy
- Bootstrap content templates

Configuration typically lives in:

```text
src/config.js
```

Example (conceptual):

```js
export const SPACE_CONFIG = {
  key: "CPX",
  name: "Capalyx",
  pages: [
    { title: "Home", children: [
      { title: "Architecture" },
      { title: "Runbooks" },
      { title: "ADRs" },
      { title: "Onboarding" }
    ] }
  ]
};
```

---

## 🧯 Troubleshooting

### 1. Error: "Element type is invalid"

Usually caused by missing or incorrect React exports.

- Make sure your UI entry file exports a default component:

  ```js
  const App = () => {
    // ...
  };

  export default App;
  ```

### 2. Error: "unknown component pre"

UI Kit v2 does not support raw `<pre>` tags.

- Replace with supported components such as:
  - `<Text />`
  - `<Code />`
  - `<Inline />`

or use a Forge-supported code component instead of plain `<pre>`.

### 3. Changes not reflected while tunneling

Try:

```bash
forge deploy
forge install --upgrade
```

Then restart:

```bash
forge tunnel
```

---

## ✅ Example Dry-Run Output

Example JSON response from the resolver in **dry-run** mode:

```json
{
  "ok": true,
  "dryRun": true,
  "spaceKey": "CPX",
  "actions": [
    "Would create space CPX (Capalyx)",
    "Would create Home page",
    "Would create Architecture page",
    "Would create Runbooks page",
    "Would create ADRs page"
  ]
}
```

---

## 🧭 Roadmap

Planned improvements:

- Page template versioning
- Multi-space support (e.g., per environment or team)
- Content localization
- Diff-based updates (update only changed sections)
- Optional tagging of bootstrap pages for easy cleanup

---

## 🤝 Contributing

1. Create a feature branch:

   ```bash
   git checkout -b feat/cpx-123-improve-bootstrap
   ```

2. Commit changes:

   ```bash
   git commit -m "feat(CPX-123): improve confluence space bootstrap structure"
   ```

3. Push and open a PR:
   - Use a descriptive title
   - Link to the relevant JIRA ticket (e.g., \`CPX-123\`)
   - Add screenshots or sample JSON output for UI / behavior changes

---

## 📄 License

MIT © Hatware / Capalyx
