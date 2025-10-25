const vscode = require('vscode');

class ChatViewProvider {
  constructor(extensionUri, context) {
    this._extensionUri = extensionUri;
    this._context = context;
    this._view = null;
  }

  // required by registerWebviewViewProvider
  resolveWebviewView(webviewView, viewContext, token) {
    console.log('ChatViewProvider.resolveWebviewView called');
    this._view = webviewView;
    try {
      if (!this._extensionUri) {
        console.error('ChatViewProvider: extensionUri is missing');
      }

      webviewView.webview.options = {
        enableScripts: true,
        localResourceRoots: [vscode.Uri.joinPath(this._extensionUri || vscode.Uri.file('.'), 'media')]
      };

      webviewView.webview.html = this._getHtmlForWebview(webviewView.webview);
      console.log('ChatViewProvider: webview html set successfully');
    } catch (err) {
      console.error('ChatViewProvider.resolveWebviewView error:', err && err.stack ? err.stack : err);
      // Provide minimal fallback so the view does not show the "no data provider" UI
      try {
        webviewView.webview.html = `<html><body><pre>Chat load error: ${String(err)}</pre></body></html>`;
      } catch (e) {
        console.error('Failed to set fallback html:', e);
      }
    }
  }

  _getHtmlForWebview(webview) {
    const nonce = Date.now().toString();
    return `<!doctype html>
      <html>
        <head>
          <meta charset="utf-8" />
          <meta http-equiv="Content-Security-Policy" content="default-src 'none'; style-src 'unsafe-inline'; script-src 'nonce-${nonce}';">
          <meta name="viewport" content="width=device-width, initial-scale=1.0" />
          <title>Smart Copilot</title>
        </head>
        <body>
          <h3>Smart Copilot Chat</h3>
          <div id="root">Ready.</div>
          <script nonce="${nonce}">
            console.log('Smart Copilot webview script running');
          </script>
        </body>
      </html>`;
  }
}

module.exports = { ChatViewProvider };
