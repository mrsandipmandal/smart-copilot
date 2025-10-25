const vscode = require("vscode");
const { ChatViewProvider } = require("./chatView");
const { toggleAutocomplete } = require("./autocomplete");
const { ensureAPIKeys } = require("./settings");


async function activate(context) {
  console.log("Smart Copilot activated 🚀");

  // Ensure API keys exist before anything
  await ensureAPIKeys(context);

  // Create provider BEFORE registering it
  const provider = new ChatViewProvider(context.extensionUri, context);

  console.log('Registering ChatViewProvider for id: smartCopilotChat');
  // Register the provider
  let disposable = vscode.window.registerWebviewViewProvider(
    "smartCopilotChat",
    provider,
    { webviewOptions: { retainContextWhenHidden: false } }
  );

  context.subscriptions.push(disposable);
  console.log("smartCopilotChat activated and provider registered.");

  // TEMP: force-reveal the activity container to trigger resolveWebviewView (remove later)
  setTimeout(() => {
    try {
      // container id from package.json: smartCopilot
      vscode.commands.executeCommand('workbench.view.extension.smartCopilot')
        .then(() => console.log('Attempted to reveal smartCopilot container'));
    } catch (e) {
      console.error('Failed to execute reveal command', e);
    }
  }, 800);

  // Status bar toggle
  const statusBar = vscode.window.createStatusBarItem(
    vscode.StatusBarAlignment.Right,
    100
  );
  statusBar.text = "$(robot) Copilot: On";
  statusBar.tooltip = "Toggle Smart Copilot Autocomplete";
  statusBar.command = "smartCopilot.toggleAutocomplete";
  statusBar.show();

  let autocompleteEnabled = true;

  context.subscriptions.push(
    vscode.commands.registerCommand("smartCopilot.toggleAutocomplete", () => {
      autocompleteEnabled = !autocompleteEnabled;
      statusBar.text = autocompleteEnabled
        ? "$(robot) Copilot: On"
        : "$(circle-slash) Copilot: Off";
      vscode.window.showInformationMessage(
        `Autocomplete ${autocompleteEnabled ? "enabled" : "disabled"}`
      );
      toggleAutocomplete(autocompleteEnabled);
    })
  );

  return context.subscriptions;
}
function deactivate() { }

module.exports = { activate, deactivate };
