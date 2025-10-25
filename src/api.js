const axios = require("axios");
const { getAPIKeys } = require("./settings");

async function sendChatRequest(model, text, context) {
  const keys = getAPIKeys(context);

  try {
    if (model === "openai") {
      const res = await axios.post(
        "https://api.openai.com/v1/chat/completions",
        {
          model: "gpt-3.5-turbo",
          messages: [{ role: "user", content: text }],
        },
        {
          headers: {
            Authorization: `Bearer ${keys.openaiKey}`,
          },
        }
      );
      return res.data.choices[0].message.content;
    } else {
      const res = await axios.post(
        `https://generativelanguage.googleapis.com/v1beta/models/gemini-pro:generateContent?key=${keys.geminiKey}`,
        {
          contents: [{ parts: [{ text }] }],
        }
      );
      return res.data.candidates[0].content.parts[0].text;
    }
  } catch (err) {
    return `❌ Error: ${err.message}`;
  }
}

module.exports = { sendChatRequest };
