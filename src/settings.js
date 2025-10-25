const vscode = require("vscode");

async function ensureAPIKeys(context, forcePrompt = false) {
  const config = context.globalState.get("smartCopilotKeys") || {};

  if (!config.openaiKey || !config.geminiKey || forcePrompt) {
    const openaiKey = await vscode.window.showInputBox({
      prompt: "Enter your OpenAI API Key",
      ignoreFocusOut: true,
      password: true,
      value: config.openaiKey || "",
    });

    const geminiKey = await vscode.window.showInputBox({
      prompt: "Enter your Gemini API Key",
      ignoreFocusOut: true,
      password: true,
      value: config.geminiKey || "",
    });

    await context.globalState.update("smartCopilotKeys", {
      openaiKey,
      geminiKey,
    });

    vscode.window.showInformationMessage("✅ API Keys Saved Successfully!");
  }
}

function getAPIKeys(context) {
  return context.globalState.get("smartCopilotKeys") || {};
}

module.exports = { ensureAPIKeys, getAPIKeys };
