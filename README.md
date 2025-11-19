# My Panel Extension — Setup & Troubleshooting Guide

This project is a minimal VS Code extension that opens a right-side panel and echoes text.
This README walks you through setup **and fixes the exact issues you encountered** when compiling and running the extension for the first time.

---

## 📦 1. Unzip the Project

Extract:

```
my-panel-extension.zip
```

You should now have:

```
my-panel-extension/
  src/
  package.json
  tsconfig.json
```

Open the folder in VS Code:

```
File → Open Folder → my-panel-extension
```

---

## 📥 2. Install Dependencies

In the VS Code terminal (Ctrl + \`):

```bash
npm install
```

This installs TypeScript, VS Code typings, and build tools.

---

## 🔧 3. Fix Node Typings (Important)

You previously saw errors like:

```
Interface 'Buffer' incorrectly extends interface 'Uint8Array'
Type 'Buffer' does not satisfy the constraint 'ArrayBufferView'
```

This happens when **@types/node is too new** for the version of Node that VS Code extensions use.

Fix:

```bash
npm uninstall @types/node
npm install --save-dev @types/node@16
```

VS Code 1.80 uses Node 16 internally, so this resolves the incompatibility.

---

## ⚙️ 4. Ensure tsconfig.json Is Correct

Use this exact `tsconfig.json`:

```jsonc
{
  "compilerOptions": {
    "target": "es6",
    "module": "commonjs",
    "outDir": "out",
    "rootDir": "src",
    "strict": true,
    "types": ["vscode", "node"],
    "typeRoots": ["./node_modules/@types"]
  },
  "include": ["src"]
}
```

This ensures that TypeScript compiles your extension into the `out/` directory and does not pick up global Node typings.

---

## 🛠️ 5. Compile the Extension

Run:

```bash
npm run compile
```

or:

```bash
npx tsc
```

You should now see:

```
out/
  extension.js
```

If the `out/` folder does not appear, repeat the Node steps above.

---

## 🧷 6. Fix: “JSON with Comments Debugger” Error When Pressing F5

If you saw this popup:

```
You don't have an extension for debugging "JSON with Comments"
```

VS Code didn't detect your project as a VS Code extension.

Add:

```
.vscode/launch.json
```

With this content:

```jsonc
{
  "version": "0.2.0",
  "configurations": [
    {
      "name": "Run Extension",
      "type": "extensionHost",
      "request": "launch",
      "runtimeExecutable": "${execPath}",
      "args": ["--extensionDevelopmentPath=${workspaceFolder}"]
    }
  ]
}
```

This tells VS Code to run your extension inside the Extension Development Host window instead of trying to debug a JSON file.

---

## 🚀 7. Run the Extension

Press:

```
F5
```

VS Code opens a new window:

```
Extension Development Host
```

Inside that window:

1. Open the command palette (Ctrl+Shift+P)  
2. Type:

```
Open My Panel
```

Your right-side echo panel now appears.

---

## 💬 8. Use the Panel

- Type text  
- Press **Send**  
- The extension echoes it back  

This is now a working template for building your custom MCP / agent UI.

---

## 🟦 Summary of Issues You Encountered (and Fixed)

| Issue | Cause | Fix |
|------|-------|-----|
| TypeScript Buffer / ArrayBuffer errors | Wrong @types/node version | Install `@types/node@16` |
| `out/extension.js` missing | TS failed to compile | Fix typings + run `npm run compile` |
| Windows Script Host syntax error | You double-clicked `extension.js` | Never run `.js` directly; use F5 |
| “JSON with Comments debugger” popup | No `launch.json` present | Add correct VS Code debug config |
| Extension didn’t start | VS Code didn’t know it was an extension | Use F5 after adding `launch.json` |

---

## 🎉 Your environment is now fully fixed

If you'd like help adding:
- Chat UI  
- Streaming  
- MCP calls  
- Sidebar icon  
- A more advanced webview

Just let me know!
