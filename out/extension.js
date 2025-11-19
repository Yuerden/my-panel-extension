"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.activate = activate;
const vscode = require("vscode");
const path = require("path");
const fs = require("fs");
function activate(context) {
    context.subscriptions.push(vscode.commands.registerCommand('myPanel.open', () => {
        MyPanel.createOrShow(context);
    }));
}
class MyPanel {
    constructor(panel, extensionUri) {
        this.panel = panel;
        this.extensionUri = extensionUri;
        this.panel.webview.html = this.getHtml();
        this.panel.webview.onDidReceiveMessage((msg) => __awaiter(this, void 0, void 0, function* () {
            if (msg.type === 'echo') {
                const id = msg.id;
                const text = typeof msg.text === 'string' ? msg.text : '';
                const words = text.split(/\s+/).filter(Boolean);
                const transformed = words.map((w) => `${w} banana`).join(' ');
                // Simulate async response delay (5 seconds)
                yield new Promise(resolve => setTimeout(resolve, 5000));
                this.panel.webview.postMessage({
                    type: 'echoResponse',
                    text: transformed,
                    id
                });
            }
        }));
    }
    static createOrShow(context) {
        const column = vscode.ViewColumn.Beside;
        if (MyPanel.currentPanel) {
            MyPanel.currentPanel.panel.reveal(column);
            return;
        }
        const panel = vscode.window.createWebviewPanel('myPanel', 'My Panel', column, { enableScripts: true });
        MyPanel.currentPanel = new MyPanel(panel, context.extensionUri);
        panel.onDidDispose(() => {
            MyPanel.currentPanel = undefined;
        });
    }
    getHtml() {
        const htmlPath = path.join(this.extensionUri.fsPath, 'src', 'panel.html');
        return fs.readFileSync(htmlPath, 'utf8');
    }
}
