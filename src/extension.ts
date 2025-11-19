import * as vscode from 'vscode';
import * as path from 'path';
import * as fs from 'fs';

export function activate(context: vscode.ExtensionContext) {
    context.subscriptions.push(
        vscode.commands.registerCommand('myPanel.open', () => {
            MyPanel.createOrShow(context);
        })
    );
}

class MyPanel {
    public static currentPanel: MyPanel | undefined;
    private readonly panel: vscode.WebviewPanel;
    private readonly extensionUri: vscode.Uri;

    private constructor(panel: vscode.WebviewPanel, extensionUri: vscode.Uri) {
        this.panel = panel;
        this.extensionUri = extensionUri;

        this.panel.webview.html = this.getHtml();

        this.panel.webview.onDidReceiveMessage(async (msg) => {
            if (msg.type === 'echo') {
                const id = msg.id;
                const text = typeof msg.text === 'string' ? msg.text : '';
                const words = text.split(/\s+/).filter(Boolean);
                const transformed = words.map((w: string) => `${w} banana`).join(' ');

                // Simulate async response delay (5 seconds)
                await new Promise(resolve => setTimeout(resolve, 5000));

                this.panel.webview.postMessage({
                    type: 'echoResponse',
                    text: transformed,
                    id
                });
            }
        });
    }

    public static createOrShow(context: vscode.ExtensionContext) {
        const column = vscode.ViewColumn.Beside;

        if (MyPanel.currentPanel) {
            MyPanel.currentPanel.panel.reveal(column);
            return;
        }

        const panel = vscode.window.createWebviewPanel(
            'myPanel',
            'My Panel',
            column,
            { enableScripts: true }
        );

        MyPanel.currentPanel = new MyPanel(panel, context.extensionUri);

        panel.onDidDispose(() => {
            MyPanel.currentPanel = undefined;
        });
    }

    private getHtml() {
        const htmlPath = path.join(this.extensionUri.fsPath, 'src', 'panel.html');
        return fs.readFileSync(htmlPath, 'utf8');
    }
}