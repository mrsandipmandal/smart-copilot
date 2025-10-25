const vscode = require("vscode");

let disposableProvider;

function toggleAutocomplete(enabled) {
  if (!enabled && disposableProvider) {
    disposableProvider.dispose();
    disposableProvider = null;
    return;
  }

  if (enabled && !disposableProvider) {
    disposableProvider = vscode.languages.registerInlineCompletionItemProvider(
      { pattern: "**" },
      {
        async provideInlineCompletionItems(document, position) {
          const line = document.lineAt(position).text;
          if (line.trim().length < 3) return;
          // Simple mock suggestion (you can later connect this to Gemini/OpenAI)
          return [
            {
              insertText: " // Suggested by Smart Copilot",
            },
          ];
        },
      }
    );
  }
}

module.exports = { toggleAutocomplete };
